import type { Chapter } from "@/lib/study/schema";
import { chapterS0 } from "./os-v2-s0";
import { chapterS1 } from "./os-v2-s1";
import { chapterS2 } from "./os-v2-s2";
import { chapterS3 } from "./os-v2-s3";
import { chapterS4 } from "./os-v2-s4";
import { chapterS5 } from "./os-v2-s5";
import { chapterS6 } from "./os-v2-s6";
import { chapterS7 } from "./os-v2-s7";
import { chapterS8 } from "./os-v2-s8";

/**
 * Operating Systems, textbook edition (29 Nov 2026): nine chapters S0 to S8 on the seven shelf rows (S0 and S1 share the processes row, S7 and S8 the file-systems row).
 * Teaching order: foundations and processes, synchronisation, deadlock, CPU scheduling, memory management, virtual memory, files and disk, then the practice chapter.
 * The shelf lists the rows in that order, so the free sample (the first chapter of the book) is the processes row.
 * Plan: docs/study-materials/v2/operating-systems/01-REVIEW-MERGE-AND-PLAN.md.
 */
const strip = (items: [string, string][]) => ({ kind: "strip" as const, items: items.map(([label, sub]) => ({ label, sub, state: "done" as const })) });
const SYL = (line: string) => [`CS · Operating System: ${line}`];
export const V2_OS_PROC: Chapter = { id: "cs.os.processes", subject: "Operating System", title: "Processes and threads", syllabus: SYL("system calls, processes, threads, inter-process communication"), pyqTopic: /process|thread|fork|system call/i, topics: [chapterS0, chapterS1], map: strip([["S0", "operating system, modes and system calls"], ["S1", "processes, threads and IPC"]]) };
export const V2_OS_SYNC: Chapter = { id: "cs.os.sync", subject: "Operating System", title: "Synchronisation", syllabus: SYL("concurrency and synchronisation"), pyqTopic: /synchroni|concurrency|semaphore/i, topics: [chapterS2], map: strip([["S2", "concurrency and synchronisation"]]) };
export const V2_OS_DEADLOCK: Chapter = { id: "cs.os.deadlock", subject: "Operating System", title: "Deadlock", syllabus: SYL("deadlock"), pyqTopic: /deadlock/i, topics: [chapterS3], map: strip([["S3", "deadlock"]]) };
export const V2_OS_SCHED: Chapter = { id: "cs.os.scheduling", subject: "Operating System", title: "CPU scheduling", syllabus: SYL("CPU and I/O scheduling"), pyqTopic: /scheduling/i, topics: [chapterS4], map: strip([["S4", "CPU scheduling"]]) };
export const V2_OS_MEMORY: Chapter = { id: "cs.os.memory", subject: "Operating System", title: "Memory management", syllabus: SYL("memory management"), pyqTopic: /memory management/i, topics: [chapterS5], map: strip([["S5", "memory management"]]) };
export const V2_OS_VM: Chapter = { id: "cs.os.vm", subject: "Operating System", title: "Virtual memory", syllabus: SYL("virtual memory"), pyqTopic: /virtual memory|memory management/i, topics: [chapterS6], map: strip([["S6", "virtual memory"]]) };
export const V2_OS_FS: Chapter = { id: "cs.os.fs", subject: "Operating System", title: "File systems and disk", syllabus: [...SYL("file systems"), ...SYL("disk scheduling")], pyqTopic: /file system|disk/i, topics: [chapterS7, chapterS8], map: strip([["S7", "file systems and disk"], ["S8", "previous-year patterns"]]) };
