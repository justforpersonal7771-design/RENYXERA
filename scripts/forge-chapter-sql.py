"""Builds supabase/migrations/0069_forge_chapter.sql: adds study_book and study_chapter to forge_items and fills them
for the local Forge batches. A Forge item gets the chapter that most past-year questions with the same topic label are
tagged to (lib/study/pyq-chapter-map.json). Items whose label has no tagged PYQ stay NULL (shown nowhere in a lesson)."""
import json, glob, collections
ROOT = "D:/0-UI/r2ma-stable/"
bank = json.load(open(ROOT + "public/data/questions.json", encoding="utf-8"))
tag = json.load(open(ROOT + "lib/study/pyq-chapter-map.json", encoding="utf-8"))["map"]
BOOK = {"Programming in C": "pds", "Data Structures": "ds", "Algorithms": "algo", "Digital Logic": "dl",
        "Computer Organization and Architecture (COA)": "coa", "Operating Systems (OS)": "os",
        "Database Management Systems (DBMS)": "dbms", "Theory of Computation (TOC)": "toc",
        "Computer Networks (CN)": "cn", "Discrete Mathematics": "dm", "Compiler Design": "cd",
        "Linear Algebra": "la", "Probability & Statistics": "prob", "Calculus": "calc"}
votes = collections.defaultdict(collections.Counter)
for e in bank:
    for q in e["questions"]:
        c = tag.get(q["question_id"])
        if c: votes[(q["subject"], q["topic"])][c] += 1
rows, miss = [], collections.Counter()
for f in sorted(glob.glob(ROOT + "data/forge/CS/batches/*.json")):
    d = json.load(open(f, encoding="utf-8"))
    items = d if isinstance(d, list) else d.get("items", d.get("questions", []))
    for i in items:
        if not isinstance(i, dict) or "id" not in i: continue
        key = (i.get("subject"), i.get("topic"))
        v = votes.get(key)
        if v and i.get("subject") in BOOK:
            rows.append((i["id"], BOOK[i["subject"]], v.most_common(1)[0][0]))
        else:
            miss[key] += 1
vals = ",\n".join("  ('%s', '%s', '%s')" % r for r in rows)
sql = f"""-- 0069: tie Forge questions to a study chapter so the lesson panel can list them next to the past-year questions.
-- Adds two nullable columns and fills {len(rows)} items from their topic label. Safe to re-run.
alter table public.forge_items add column if not exists study_book text;
alter table public.forge_items add column if not exists study_chapter text;
create index if not exists forge_items_study_idx on public.forge_items (study_book, study_chapter) where status = 'approved';

update public.forge_items f
set study_book = v.book, study_chapter = v.chapter
from (values
{vals}
) as v(id, book, chapter)
where f.id = v.id;
"""
open(ROOT + "supabase/migrations/0069_forge_chapter.sql", "w", encoding="utf-8").write(sql)
print("items", len(rows), "unmapped", sum(miss.values()))
for k, v in miss.most_common(12): print(k, v)
