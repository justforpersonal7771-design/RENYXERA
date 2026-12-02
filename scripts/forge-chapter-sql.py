"""Builds supabase/migrations/0071_forge_chapter_fill.sql: adds study_book and study_chapter to forge_items and fills them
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

# Labels with no tagged past-year question of the same name: placed by hand (2 Dec 2026) on the chapter that teaches the topic.
MANUAL = {
    ("General Aptitude", "Operational Puzzles and Systemic Reasoning"): ("analytical", "puzzles"),
    ("General Aptitude", "Elementary Statistics and Probability"): ("quant", "qprob"),
    ("General Aptitude", "Numerical Relations & Arithmetic Logic"): ("analytical", "logic"),
    ("General Aptitude", "Mensuration and Geometry"): ("quant", "mensur"),
    ("General Aptitude", "Logic Deduction and Induction Frameworks"): ("analytical", "deduction"),
    ("General Aptitude", "Numerical Computation (Percentages, Ratios)"): ("quant", "percent"),
    ("General Aptitude", "Mathematical Operations (Powers, Exponents, Logarithms)"): ("quant", "powers"),
    ("General Aptitude", "Data Interpretation (Bar Graphs, Pie Charts, Histograms)"): ("quant", "data"),
    ("General Aptitude", "Combinatorics Core (Permutations, Combinations, Series)"): ("quant", "pnc"),
    ("Database Management Systems (DBMS)", "Transactions and Concurrency Control (Serializability, 2PL)"): ("dbms", "cc"),
    ("Database Management Systems (DBMS)", "Normalization (1NF, 2NF, 3NF, BCNF Boundaries)"): ("dbms", "norm"),
    ("Digital Logic", "Boolean Algebra, Minimization and K-Maps"): ("dl", "kmap"),
    ("Algorithms", "Time Complexity: Asymptotic Notation and Recurrence Relations"): ("algo", "asym"),
    ("Computer Networks (CN)", "IP Addressing, Subnetting and CIDR"): ("cn", "ip"),
    ("Computer Organization and Architecture (COA)", "Number Representations & Floating Point"): ("dl", "arith"),
    ("Discrete Mathematics", "Sets, Relations and Functions"): ("dm", "sets"),
    ("Operating Systems (OS)", "CPU Scheduling Algorithms (FCFS, SJF, RR, Priority)"): ("os", "sched"),
    ("Computer Organization and Architecture (COA)", "Instruction Pipelining and Hazards"): ("coa", "pipeline"),
    ("Linear Algebra", "Linear Algebra: Matrices, Eigenvalues and Eigenvectors"): ("la", "eigen"),
    ("Probability & Statistics", "Probability: Conditional Probability & Bayes"): ("prob", "prob"),
    ("Algorithms", "Graph Algorithms: BFS, DFS, MST, Shortest Paths"): ("algo", "graphs"),
    ("Data Structures", "Trees: Binary Search Trees, AVL, Heaps"): ("ds", "trees"),
    ("Operating Systems (OS)", "Deadlock: Prevention, Avoidance (Banker's) and Detection"): ("os", "deadlock"),
    ("Computer Organization and Architecture (COA)", "Cache Memory: Mapping and Replacement"): ("coa", "memory-h"),
    ("Computer Networks (CN)", "Flow Control and Reliable Transmission (Sliding Window)"): ("cn", "tcp"),
    ("Compiler Design", "Syntax Analysis: FIRST, FOLLOW and Parsers"): ("cd", "parse"),
    ("Programming in C", "Recursion and Static Variables in C"): ("pds", "c2"),
    ("Algorithms", "Dynamic Programming (LCS, Knapsack, Matrix Chain)"): ("algo", "dp"),
    ("Data Structures", "Hashing: Open Addressing and Collision Resolution"): ("ds", "hash"),
}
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
        elif key in MANUAL:
            rows.append((i["id"],) + MANUAL[key])
        else:
            miss[key] += 1
vals = ",\n".join("  ('%s', '%s', '%s')" % r for r in rows)
sql = f"""-- 0071: re-fill study_book and study_chapter (all items, latest PYQ tags plus a hand map for labels with no tagged PYQ). Run after 0069; tie Forge questions to a study chapter so the lesson panel can list them next to the past-year questions.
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
open(ROOT + "supabase/migrations/0071_forge_chapter_fill.sql", "w", encoding="utf-8").write(sql)
print("items", len(rows), "unmapped", sum(miss.values()))
for k, v in miss.most_common(80): print(k, v)
