/**
 * Questions from other branches' papers. A GATE student in one branch can practise the General Aptitude and shared maths
 * (linear algebra, calculus, probability) questions that other branches' papers asked. They are tagged with the paper they came from,
 * and only the familiar ones are offered: a question is familiar when it belongs to a topic this branch studies (for Computer Science:
 * when it is tagged to a chapter of the books in lib/study/pyq-chapter-map.json). Vector calculus, Fourier series and the like are not.
 */
import { BRANCHES, branchOfPaper, branchOfQuestionId, type BranchCode, type BranchInfo } from "@/lib/branches";
import tagFile from "@/lib/study/pyq-chapter-map.json";

const FAMILIAR_CS = tagFile.map as Record<string, string>;

type Tagged = { question_id: string; origin_branch?: string };

/** The branch whose paper asked this question, when that is NOT the account's branch; otherwise undefined (it is the branch's own). */
export function foreignBranch(q: { question_id?: string; origin_branch?: string }, current: BranchCode): BranchInfo | undefined {
  // The shared pool says which paper a question came from; otherwise the paper code in its id ("GATE_EC_2024_Q7") does. Forge and Spark ids have none.
  const code = q.origin_branch ? branchOfPaper(q.origin_branch) : q.question_id ? branchOfQuestionId(q.question_id) : undefined;
  return code && code !== current ? BRANCHES.find((b) => b.code === code) : undefined;
}

/** Whether a question from another branch is on a topic this branch studies. Own questions are always familiar. */
export function isFamiliar(q: Tagged, current: BranchCode): boolean {
  if (!foreignBranch(q, current)) return true;
  return current === "CSE" ? q.question_id in FAMILIAR_CS : true;
}

/** Short label for a chip: "ECE paper". */
export const paperChipLabel = (b: BranchInfo) => `${b.code} paper`;
