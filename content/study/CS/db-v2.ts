import type { Chapter } from "@/lib/study/schema";
import { chapterD0 } from "./db-v2-d0";
import { chapterD1 } from "./db-v2-d1";
import { chapterD2 } from "./db-v2-d2";
import { chapterD3 } from "./db-v2-d3";
import { chapterD4 } from "./db-v2-d4";
import { chapterD5 } from "./db-v2-d5";
import { chapterD6 } from "./db-v2-d6";
import { chapterD7 } from "./db-v2-d7";
import { chapterD8 } from "./db-v2-d8";
import { chapterD9 } from "./db-v2-d9";
import { chapterD10 } from "./db-v2-d10";

/**
 * Databases, textbook edition (30 Nov 2026): eleven chapters D0 to D10 on the eight shelf rows (D0 and D1 share the ER row, D5 and D6 the normal-forms row, D9 and D10 the concurrency row).
 * Teaching order: foundations, ER, relational model, algebra and calculus, SQL, functional dependencies, normal forms, indexing, transactions, concurrency control, practice.
 * Plan: docs/study-materials/v2/databases/01-REVIEW-MERGE-AND-PLAN.md.
 */
const strip = (items: [string, string][]) => ({ kind: "strip" as const, items: items.map(([label, sub]) => ({ label, sub, state: "done" as const })) });
const SYL = (line: string) => [`CS · Databases: ${line}`];
export const V2_DB_ER: Chapter = { id: "cs.db.er", subject: "Databases", title: "ER model", syllabus: SYL("ER-model"), pyqTopic: /ER model|entity|E-R/i, topics: [chapterD0, chapterD1], map: strip([["D0", "database foundations"], ["D1", "the ER model"]]) };
export const V2_DB_REL: Chapter = { id: "cs.db.rel", subject: "Databases", title: "Relational model and integrity constraints", syllabus: SYL("relational model, integrity constraints"), pyqTopic: /relational model|key|integrity|constraint/i, topics: [chapterD2], map: strip([["D2", "relational model and integrity"]]) };
export const V2_DB_RA: Chapter = { id: "cs.db.ra", subject: "Databases", title: "Relational algebra and tuple calculus", syllabus: SYL("relational algebra, tuple calculus"), pyqTopic: /relational algebra|tuple calculus|relational calculus/i, topics: [chapterD3], map: strip([["D3", "relational algebra and calculus"]]) };
export const V2_DB_SQL: Chapter = { id: "cs.db.sql", subject: "Databases", title: "SQL", syllabus: SYL("SQL"), pyqTopic: /SQL/i, topics: [chapterD4], map: strip([["D4", "SQL"]]) };
export const V2_DB_NORM: Chapter = { id: "cs.db.norm", subject: "Databases", title: "Functional dependencies and normal forms", syllabus: SYL("integrity constraints, normal forms"), pyqTopic: /normal form|normalization|normalisation|functional dependenc/i, topics: [chapterD5, chapterD6], map: strip([["D5", "functional dependencies"], ["D6", "normal forms and decomposition"]]) };
export const V2_DB_INDEX: Chapter = { id: "cs.db.index", subject: "Databases", title: "File organisation and indexing (B and B+ trees)", syllabus: SYL("file organization, indexing (e.g., B and B+ trees)"), pyqTopic: /index|B\+|B-tree|file organi/i, topics: [chapterD7], map: strip([["D7", "file organisation and indexing"]]) };
export const V2_DB_TXN: Chapter = { id: "cs.db.txn", subject: "Databases", title: "Transactions", syllabus: SYL("transactions"), pyqTopic: /transaction|serializab|schedule/i, topics: [chapterD8], map: strip([["D8", "transactions, schedules, recovery"]]) };
export const V2_DB_CC: Chapter = { id: "cs.db.cc", subject: "Databases", title: "Concurrency control", syllabus: SYL("concurrency control"), pyqTopic: /concurrency|lock|timestamp/i, topics: [chapterD9, chapterD10], map: strip([["D9", "concurrency control"], ["D10", "previous-year patterns"]]) };
