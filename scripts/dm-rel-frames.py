"""Warshall's algorithm as frames on the relation {(1,2),(2,3),(3,4),(5,4)} on {1..5} (GATE 1989 1-iv). Prints the TypeScript figure block and checks the closure."""
import json, sys, itertools
sys.stdout.reconfigure(encoding="utf-8")
n = 5; R = {(1, 2), (2, 3), (3, 4), (5, 4)}
M = [[1 if (i + 1, j + 1) in R else 0 for j in range(n)] for i in range(n)]
frames = []
def fig(M, title, new=()):
    tones = {f"{i},{j}": "ok" for i in range(n) for j in range(n) if M[i][j]}
    for (i, j) in new: tones[f"{i},{j}"] = "hl"
    return {"kind": "array", "title": title, "data": [[("1" if M[i][j] else "0") for j in range(n)] for i in range(n)], "rowLabels": ["1", "2", "3", "4", "5"], "colLabels": ["1", "2", "3", "4", "5"], "tones": tones}
frames.append({"caption": "The matrix of the relation: a 1 in row i, column j means (i, j) is in R. Warshall's algorithm lets one element at a time be a stop on the way: for k = 1 to 5, if i reaches k and k reaches j, then i reaches j.", "fig": fig(M, "Start: R itself")})
for k in range(n):
    new = []
    for i in range(n):
        for j in range(n):
            if M[i][k] and M[k][j] and not M[i][j]: new.append((i, j))
    for (i, j) in new: M[i][j] = 1
    cap = f"k = {k + 1}: " + (("new pairs " + ", ".join(f"({i + 1},{j + 1})" for i, j in new) + " (shaded)") if new else "nothing new") + "."
    if k == 3: cap += " Element 4 has no way out, so it adds nothing as a stop."
    frames.append({"caption": cap, "fig": fig(M, f"After stop k = {k + 1}", new)})
closure = {(i + 1, j + 1) for i in range(n) for j in range(n) if M[i][j]}
# independent check: repeated composition
C = set(R)
while True:
    nxt = C | {(a, d) for (a, b) in C for (c, d) in C if b == c}
    if nxt == C: break
    C = nxt
assert closure == C == {(1, 2), (2, 3), (3, 4), (5, 4), (1, 3), (1, 4), (2, 4)}, closure
frames[-1]["caption"] += " Final closure has 7 pairs: the 4 given and (1,3), (1,4), (2,4)."
out = {"kind": "frames", "title": "Warshall: transitive closure one stop at a time", "frames": frames}
print('    { type: "figure", id: "rx-f1", caption: "Warshall\'s algorithm on the relation {(1,2), (2,3), (3,4), (5,4)}. Each frame allows one more element as a stop; shaded cells are the pairs that frame adds.", alt: "Six frames of a five by five matrix of ones and zeros, new ones shaded.", fig: %s },' % json.dumps(out, ensure_ascii=False))
