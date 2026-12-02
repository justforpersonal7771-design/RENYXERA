"""Dumps the tagged PYQs of the given chapter rows (text, key, images) to a text file for working. Usage: dump-pyq-rows.py OUT row1,row2,..."""
import json, re, sys
m = json.load(open("D:/0-UI/r2ma-stable/lib/study/pyq-chapter-map.json", encoding="utf-8"))["map"]
a = json.load(open("D:/0-UI/r2ma-stable/data/Aggregated_Output.json", encoding="utf-8"))
Q = {}
for sh in a:
    for q in sh["questions"]:
        Q[q["question_id"]] = q
out = []
for r in sys.argv[2].split(","):
    for qid, row in m.items():
        if row != r or qid not in Q:
            continue
        q = Q[qid]
        ans = "".join(o["option_id"] for o in q["options"] if o.get("is_correct")) if q["options"] else q.get("nat_answer_range")
        imgs = sorted(set(re.findall(r"IMAGE_Q_[0-9A-Z_]+", json.dumps(q))))
        out.append("=== %s | %s | %s %sm | ANS=%s | img=%s\n%s\n%s" % (r, qid[8:], q["question_type"], q["marks"], ans, imgs, q["question_text"], "\n".join("  %s) %s" % (o["option_id"], o["text"]) for o in q["options"])))
open(sys.argv[1], "w", encoding="utf-8").write("\n\n".join(out))
print(len(out))
