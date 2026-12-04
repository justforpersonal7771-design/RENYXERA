"""Builds per-book PYQ index docs from the 'Topic wise PYQs Volumes' PDFs.
Each question is tagged to one v3 chapter by (section, topic) via the maps below.
Run:  python -I scripts/volumes-pyq-index.py
Outputs docs/study-materials/v3/books/<book>-pyq-index.md and prints counts.
"""
import sys, re, collections, json
import fitz

sys.stdout.reconfigure(encoding="utf-8")
VOL = "reference material/PYQs/Topic wise PYQs Volumes/VOLUME {}.pdf"
OUT = "docs/study-materials/v3/books/{}-pyq-index.md"

BOOKS = {
 "computer-networks": dict(vol=3, section="Computer Networks", chapters={
   1: "Layers, devices, switching and delays", 2: "Data link: errors and flow control", 3: "Medium access and LANs",
   4: "IP addressing, subnetting and the IP packet", 5: "Routing", 6: "Transport: TCP, UDP, congestion", 7: "Application layer and protocols"},
  map={1: ["Network Layering", "Network Switching", "Communication", "Serial Communication", "Routers Bridge Hubs Switches"],
       2: ["Crc Polynomial", "Error Detection", "Hamming Code", "Stop And Wait", "Sliding Window", "Go Back N"],
       3: ["Csma Cd", "Ethernet", "Lan Technologies", "Mac Protocol", "Pure Aloha", "Token Ring", "Bridges", "Wifi"],
       4: ["Ip Address", "Ip Addressing", "Subnetting", "Ip Packet", "Icmp"],
       5: ["Routing", "Distance Vector Routing", "Link State Routing", "Network Flow"],
       6: ["Tcp", "Udp", "Congestion Control", "Sockets", "Token Bucket"],
       7: ["Application Layer Protocols", "Network Protocols", "(section start)"]}),
 "computer-organisation": dict(vol=3, section="CO and Architecture", chapters={
   1: "Foundations, performance and number formats", 2: "Instructions and addressing modes", 3: "Data path, control unit and microprogramming",
   4: "Pipelining and hazards", 5: "Memory: cache, main memory, virtual memory", 6: "I/O: interrupts and DMA"},
  map={1: ["Clock Frequency", "Speedup", "Ieee Representation", "Cisc Risc Architecture", "Runtime Environment", "Assembly Code"],
       2: ["Addressing Modes", "Machine Instructions", "Instruction Format", "Instruction Execution"],
       3: ["Data Path", "Control Unit", "Microprogramming"],
       4: ["Pipelining", "Data Dependency", "Stall"],
       5: ["Cache Memory", "Conflict Misses", "Direct Mapping", "Dram", "Memory Interleaving", "Memory Interfacing", "Virtual Memory"],
       6: ["Dma", "Interrupts", "Io Handling"]}),
 "databases": dict(vol=3, section="Databases", chapters={
   1: "ER model and the relational model", 2: "Relational algebra and calculus", 3: "SQL", 4: "Functional dependencies, keys and normal forms",
   5: "File organisation and indexing (B and B+ trees)", 6: "Transactions and concurrency control"},
  map={1: ["Er Diagram", "Relational Model", "Referential Integrity", "Data Independence"],
       2: ["Relational Algebra", "Relational Calculus", "Joins", "Natural Join", "Safe Query"],
       3: ["Sql"],
       4: ["Candidate Key", "Database Normalization", "Multivalued Dependency 4nf"],
       5: ["B Tree", "Indexing"],
       6: ["Transaction And Concurrency", "Conflict Serializable", "Timestamp Ordering"]}),
 "algorithms": dict(vol=2, section="Algorithms", chapters={
   1: "Asymptotics, recurrences and what a function computes", 2: "Searching and sorting", 3: "Hashing",
   4: "Design techniques: divide and conquer, greedy, dynamic programming", 5: "Graph algorithms and spanning trees"},
  map={1: ["Asymptotic Notations", "Recurrence Relation", "Time Complexity", "Space Complexity", "Recursion", "Identify Function"],
       2: ["Binary Search", "Searching", "Sorting", "Insertion Sort", "Merge Sort", "Quick Sort", "Heap Sort", "Inversion", "Maximum Minimum"],
       3: ["Hashing", "Uniform Hashing"],
       4: ["Algorithm Design", "Algorithm Design Techniques", "Dynamic Programming", "Greedy Algorithm", "Huffman Code"],
       5: ["Graph Algorithms", "Graph Search", "Breadth First Search", "Directed Acyclic Graph", "Minimum Spanning Tree", "Spanning Tree"]}),
}

# Discrete Maths spans four sections of volume 1 (keys are (section, topic)).
DM = dict(vol=1, chapters={
   1: "Propositional and first-order logic, proofs", 2: "Sets, relations and functions", 3: "Partial orders and lattices",
   4: "Algebraic structures, groups and number theory", 5: "Graph theory", 6: "Combinatorics and recurrences"},
  map={(4, 1): [], })


def questions(doc, lo, hi):
    txt = "\n".join(doc[i].get_text() for i in range(lo, hi))
    pat = r"^(?:(?:\d+(?:\.\d+)*\s+)?(?P<topic>[A-Za-z0-9 ]+): )?GATE (?P<ex>CSE|IT) (?P<year>\d{4})(?P<set>[^|\n]*)\| Question: (?P<q>[^\n]+)\n(?:top☝\n)?"
    head = re.compile(pat, re.M)
    out, last = [], "(section start)"
    for m in head.finditer(txt):
        q = m.group("q").replace("top☝", "").strip().rstrip(",").split(",")[0].strip()
        st = m.group("set").strip()
        ref = m.group("year") + ("IT" if m.group("ex") == "IT" else "") + (("-" + st.replace("Set", "S").replace(" ", "")) if st else "") + "-" + q
        if m.group("topic"):
            last = m.group("topic").strip()
        out.append((last, ref))
    # older or other-exam headers on one line (e.g. 'Topic: GATE1987-2-i top') that the pattern above does not match
    odd = re.compile(r'^(?:\d+(?:\.\d+)*\s+)?(?P<topic>[A-Za-z0-9 ]+): (?P<ref>(?!GATE (?:CSE|IT) \d{4}).+?) top☝$', re.M)
    for m in odd.finditer(txt):
        if 'Question:' in m.group('ref'):
            continue
        out.append((m.group('topic').strip(), re.sub(r'\s+', ' ', m.group('ref')).strip()))
    return out


def sections(doc):
    toc = doc.get_toc()
    secs = []
    for i, (l, t, p) in enumerate(toc):
        if l == 1 and re.match(r"^\d+ ", t):
            nxt = next((pp for ll, tt, pp in toc[i + 1:] if ll == 1), len(doc) + 1)
            secs.append((t, p - 1, nxt - 1))
    return secs


def write(book, title, chapters, tagged, extra=""):
    by = collections.defaultdict(lambda: collections.defaultdict(list))
    for ch, topic, ref in tagged:
        by[ch][topic].append(ref)
    total = sum(len(r) for c in by.values() for r in c.values())
    out = [f"# {title}: Volume question index and chapter tags ({total})\n",
           "Every Volume question for this book, tagged to one v3 chapter by its topic name (the volume's own bookmark). Reference = year-(set)-question number as printed in the volume (IT = GATE IT). Topics that mix several ideas are assigned to the closest chapter and may be linked from a second one while the exercise is written. " + extra + "\n",
           "| Chapter | Questions |", "|---|---|"]
    for k in sorted(by):
        out.append(f"| {k} {chapters[k]} | {sum(len(r) for r in by[k].values())} |")
    out.append(f"| Total | {total} |\n")
    for k in sorted(by):
        n = sum(len(r) for r in by[k].values())
        out.append(f"## {k} {chapters[k]} ({n})\n")
        for tpc, refs in by[k].items():
            out.append(f"- **{tpc} ({len(refs)}):** " + ", ".join(refs))
        out.append("")
    open(OUT.format(book), "w", encoding="utf-8").write("\n".join(out))
    return total, {k: sum(len(r) for r in by[k].values()) for k in sorted(by)}


def main():
    for book, cfg in BOOKS.items():
        d = fitz.open(VOL.format(cfg["vol"]))
        secs = [s for s in sections(d) if cfg["section"] in s[0]]
        assert len(secs) == 1, (book, secs)
        _, lo, hi = secs[0]
        qs = questions(d, lo, hi)
        lookup = {t: ch for ch, ts in cfg["map"].items() for t in ts}
        tagged, miss = [], collections.Counter()
        for topic, ref in qs:
            ch = lookup.get(topic)
            if ch is None:
                miss[topic] += 1; ch = 0
            tagged.append((ch, topic, ref))
        chapters = dict(cfg["chapters"]); chapters[0] = "UNMAPPED (check)"
        tot, counts = write(book, book.replace("-", " ").title(), chapters, tagged)
        print(book, tot, counts, dict(miss))
    # Discrete maths
    d = fitz.open(VOL.format(1))
    secs = sections(d)
    chap = {  # (section number, topic) -> chapter
        (3, "First Order Logic"): 1, (3, "Logical Reasoning"): 1, (3, "Propositional Logic"): 1, (4, "Mathematical Induction"): 1,
        (4, "Set Theory"): 2, (4, "Relations"): 2, (4, "Functions"): 2, (4, "Equivalence Class"): 2, (4, "Countable Uncountable Set"): 2, (4, "Binary Operation"): 2,
        (4, "Partial Order"): 3, (4, "Lattice"): 3,
        (4, "Group Theory"): 4, (4, "Number Theory"): 4, (4, "Polynomials"): 4, (1, "Modular Arithmetic"): 4,
        (2, "Counting"): 5, (2, "Degree Of Graph"): 5, (2, "Graph Coloring"): 5, (2, "Graph Connectivity"): 5, (2, "Graph Matching"): 5, (2, "Graph Planarity"): 5, (2, "Hard"): 5,
        (1, "(section start)"): 6, (1, "Balls In Bins"): 6, (1, "Counting"): 6, (1, "Generating Functions"): 6, (1, "Pigeonhole Principle"): 6, (1, "Recurrence Relation"): 6, (1, "Summation"): 6,
    }
    tagged, miss = [], collections.Counter()
    for idx, (t, lo, hi) in enumerate(secs[:4], start=1):
        for topic, ref in questions(d, lo, hi):
            ch = chap.get((idx, topic))
            if ch is None:
                miss[(idx, topic)] += 1; ch = 0
            tagged.append((ch, topic, ref))
    chapters = dict(DM["chapters"]); chapters[0] = "UNMAPPED (check)"
    tot, counts = write("discrete-mathematics", "Discrete Mathematics", chapters, tagged)
    print("discrete-mathematics", tot, counts, dict(miss))


main()
