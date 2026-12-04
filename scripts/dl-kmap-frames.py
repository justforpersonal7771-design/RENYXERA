"""Verifies the GATE 2018 K-map example by brute force and prints the frames figure as JSON for dl-v2-l3.ts."""
import itertools, json, sys
sys.stdout.reconfigure(encoding='utf-8')
ON, DC = {0, 2, 5, 7, 9, 11}, {3, 8, 10, 12, 14}
V = "PQRS"
def cubes():
    out = []
    for mask in itertools.product("01-", repeat=4):
        cells = {m for m in range(16) if all(c == "-" or int(c) == (m >> (3 - i)) & 1 for i, c in enumerate(mask))}
        if cells <= ON | DC:
            out.append(("".join(mask), cells))
    return out
cs = cubes()
primes = [c for c in cs if not any(c[1] < d[1] for d in cs)]
def name(mask):
    s = "".join(V[i] + ("" if m == "1" else "̅") for i, m in enumerate(mask) if m != "-")
    return s
ess = [p for p in primes if any(sum(m in q[1] for q in primes) == 1 for m in p[1] & ON)]
print("primes", [(name(p[0]), sorted(p[1])) for p in primes], file=sys.stderr)
print("essential", [name(p[0]) for p in ess], file=sys.stderr)
gray = [0, 1, 3, 2]
def pos(m):  # row = PQ gray index, col = RS gray index
    return gray.index(m >> 2), gray.index(m & 3)
def grid(marks=None):
    d = [["·"] * 4 for _ in range(4)]
    for m in range(16):
        r, c = pos(m)
        d[r][c] = 1 if m in ON else ("X" if m in DC else 0)
    return d
def fig(tones, note=None):
    f = {"kind": "array", "title": "Rows PQ = 00 01 11 10, columns RS = 00 01 11 10", "data": grid(),
         "colLabels": ["00", "01", "11", "10"], "rowLabels": ["00", "01", "11", "10"],
         "tones": {f"{r},{c}": t for (r, c), t in tones.items()}}
    if note: f["note"] = note
    return f
frames = [{"caption": "Place the minterms from the question: 1 at 0, 2, 5, 7, 9, 11 and X (don't care) at 3, 8, 10, 12, 14. Cell numbers are the bits PQRS, so row 01 and column 11 is 0111 = 7. Cells with a dot are 0.",
           "fig": fig({pos(m): "hl" for m in ON})}]
cnt = {m: sum(m in q[1] for q in primes) for m in ON}
for p in sorted(primes, key=lambda p: (-len(p[1]), name(p[0]))):
    frames.append({"caption": f"Prime implicant {name(p[0])}: a group of {len(p[1])} cells that cannot grow (cells {', '.join(map(str, sorted(p[1])))}). A group may grow over X cells; a prime made only of X cells covers no 1 and is never needed.",
                   "fig": fig({pos(m): ("ok" if m in ON else "dim") for m in p[1]})})
tones = {}
for p in ess:
    for m in p[1]:
        tones[pos(m)] = "ok"
frames.append({"caption": "Count how many primes cover each 1: " + ", ".join(f"{m} by {cnt[m]}" for m in sorted(ON)) + ". A 1 covered by only one prime forces that prime, so it is essential. Essential primes: " + ", ".join(name(p[0]) for p in ess) + f" ({len(ess)}).",
               "fig": fig(tones, f"{len(ess)} essential prime implicants")})
print(json.dumps({"kind": "frames", "title": "GATE 2018: find the essential prime implicants", "frames": frames}, ensure_ascii=False))
