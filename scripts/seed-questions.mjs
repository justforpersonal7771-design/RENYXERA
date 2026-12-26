// Module 4B: load data/Aggregated_Output.json into Postgres with the public/private split.
// questions + question_options are public; correct answers go only to question_answers
// (RLS on, zero policies). Needs SUPABASE_SERVICE_ROLE_KEY in .env.local. Idempotent (upsert).
//   node scripts/seed-questions.mjs                 # CSE (data/Aggregated_Output.json)
//   node scripts/seed-questions.mjs --branch ECE    # data/pyq/EC/gate_ec_pyqs.json (multi-branch)
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing");
const db = createClient(url, key, { auth: { persistSession: false } });

const PAPERS = { CSE: "CS", ECE: "EC", EE: "EE", ME: "ME", CE: "CE", DA: "DA" }; // = lib/branches.ts
const bi = process.argv.indexOf("--branch");
const BRANCH = (bi > 0 ? process.argv[bi + 1] : "CSE").toUpperCase();
if (!PAPERS[BRANCH]) throw new Error(`unknown branch ${BRANCH}`);
const source = BRANCH === "CSE" ? "data/Aggregated_Output.json" : `data/pyq/${PAPERS[BRANCH]}/gate_${PAPERS[BRANCH].toLowerCase()}_pyqs.json`;
const papers = JSON.parse(readFileSync(source, "utf8"));
console.log(`seeding ${BRANCH} from ${source}`);
const questions = [], options = [], answers = [];
let multiRange = 0;

for (const paper of papers) {
  const [yearStr, session] = (paper.exam_metadata?.["year-shift"] ?? "").split("-");
  for (const q of paper.questions) {
    questions.push({
      id: q.question_id, branch_code: BRANCH, year: Number(yearStr) || null, session: session || null,
      question_no: q.question_no, question_type: q.question_type, marks: q.marks,
      section: q.section, subject: q.subject, topic: q.topic, difficulty: q.difficulty,
      question_text: q.question_text, has_image: !!q.has_image,
      image_paths: q.images_required ?? [],
    });
    for (const o of q.options ?? []) {
      options.push({ question_id: q.question_id, option_id: o.option_id, text: o.text ?? "" });
    }
    let natRanges = null;
    if (q.nat_answer_range) {
      natRanges = String(q.nat_answer_range).split(/\s+OR\s+/i).map((r) => {
        const nums = r.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
        return [nums[0] ?? null, nums[1] ?? nums[0] ?? null];
      });
      if (natRanges.length > 1) multiRange++;
    }
    answers.push({
      question_id: q.question_id,
      correct_option_ids: (q.options ?? []).filter((o) => o.is_correct).map((o) => o.option_id),
      nat_min: natRanges?.[0][0] ?? null, nat_max: natRanges?.[0][1] ?? null,
      nat_ranges: natRanges,
    });
  }
}

async function upsert(table, rows, onConflict) {
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await db.from(table).upsert(rows.slice(i, i + 500), { onConflict });
    if (error) throw new Error(`${table}: ${error.message}`);
  }
  console.log(`${table}: ${rows.length}`);
}

await upsert("questions", questions, "id");
await upsert("question_options", options, "question_id,option_id");
// Keys corrected in the admin console win over the file, so a re-seed cannot undo them.
const { data: fixed, error: fixedErr } = await db.from("admin_audit_log").select("detail").eq("action", "question.key");
if (fixedErr && !/admin_audit_log/.test(fixedErr.message)) throw new Error(`admin_audit_log: ${fixedErr.message}`);
const keep = new Set((fixed ?? []).map((r) => r.detail.question));
if (keep.size) console.log(`kept ${keep.size} keys corrected in the admin console`);
await upsert("question_answers", answers.filter((a) => !keep.has(a.question_id)), "question_id");
await db.from("branches").update({ question_count: questions.length }).eq("code", BRANCH);
console.log(`NAT questions with an "A OR B" answer (all ranges in nat_ranges): ${multiRange}`);
