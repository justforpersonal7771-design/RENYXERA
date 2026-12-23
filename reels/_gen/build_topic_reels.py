"""Builds reels 2-7 (one topic each) as HyperFrames projects under reels/<slug>/.
Run from repo root:  python -I reels/_gen/build_topic_reels.py
All answers are the ones checked in docs/growth/marketing/WEEK-01-VERIFIED-ANSWERS-2026-12-04.md.
ASCII only inside step lines (Space Mono has no math glyphs).
"""
import os, shutil, json

PAPERS = ["2026-FN","2026-AN","2025-FN","2025-AN","2024-FN","2024-AN","2023-FN","2022-FN","2021-FN","2021-AN","2020-FN","2019-FN","2018-FN","2017-FN","2017-AN"]

REELS = [
 dict(slug="cache-tag-test", word="CACHE", topic="cache mapping", missing=["2024-AN"], total_q=27, link="computer-organization-and-architecture-coa",
  rule_title="Tag bits ka formula", rule=["Tag = address bits - log2(cache / ways)","Direct-mapped: ways = 1","Index + offset = log2(cache / ways)"],
  qs=[
   dict(tag="GATE 2021 FN · 1 mark", q="2^32 byte memory, direct-mapped cache 32 KB, block 64 bytes. Tag kitne bit?", steps=["Cache / ways = 32 KB = 2^15","Index + offset = 15 bit","Tag = 32 - 15"], ans="Answer: 17 bits"),
   dict(tag="GATE 2023 FN · 2 marks", q="8-way set associative cache 64 KB, 32-bit address. Tag kitne bit?", steps=["Cache / ways = 64 KB / 8 = 2^13","Index + offset = 13 bit","Tag = 32 - 13"], ans="Answer: 19 bits"),
   dict(tag="GATE 2021 AN · 1 mark", q="Cache 2 KB, block 64 bytes, 32-bit address, tag 22 bit. Associativity?", steps=["Index + offset = 32 - 22 = 10","Cache / ways = 2^10 = 1 KB","2 KB / ways = 1 KB"], ans="Answer: 2-way"),
  ]),
 dict(slug="dfa", word="DFA", topic="DFA", missing=[], total_q=26, link="theory-of-computation-toc",
  rule_title="Yaad rakho", rule=["NFA: n states","Min DFA <= 2^n states","Kam bhi ho sakta hai"],
  qs=[
   dict(tag="GATE 2026 FN · 1 mark", q="6-state NFA. Minimal DFA ke states kitne NAHI ho sakte?", steps=["Max = 2^6 = 64","65 > 64: nahi ho sakta","128 > 64: nahi ho sakta"], ans="Answer: 65 aur 128"),
   dict(tag="GATE 2025 FN · 1 mark", q="n-state NFA ka language L. Kaun sa statement galat?", steps=["DFA <= 2^n states hamesha","'Har DFA > 2^n states' galat"], ans="Answer: option D galat"),
   dict(tag="GATE 2025 AN · 2 marks", q="prod(x) mod 7 = 2 ka minimum DFA kitne states?", steps=["Symbols 1,2,3,4 ka product","Reachable: 1,2,4,3,6,5","6 residues, sab alag"], ans="Answer: 6 states"),
  ]),
 dict(slug="parsing", word="PARSING", topic="parsing", missing=[], total_q=30, link="compiler-design",
  rule_title="Yaad rakho", rule=["LR(0) < SLR < LALR < CLR","Reduce + shift = conflict","Lexical / syntax / semantic"],
  qs=[
   dict(tag="GATE 2026 FN · 1 mark", q='char *s1 = "Hello;  aur  int *s3 = "Hello";  Error kaunsa?', steps=["S1: quote band nahi","Token hi nahi bana: lexical","S3: int* me string: semantic"], ans="Answer: S1 lexical, S3 semantic"),
   dict(tag="GATE 2025 AN · 2 marks", q="S -> Aa | bAc | dc | bda,  A -> d. LALR(1) ya SLR(1)?", steps=["State {A->d. , S->bd.a}","FOLLOW(A) = {a, c}","'a' pe clash: SLR nahi","LALR lookahead sirf c: LALR"], ans="Answer: LALR(1), SLR(1) nahi"),
   dict(tag="GATE 2026 AN · 2 marks", q="LR(0) table me shift-reduce conflicts kitne?", steps=["Grammar ke 11 LR(0) states","Reduce wale states me shift bhi","Har pair ginte hain"], ans="Answer: 5 conflicts"),
  ]),
 dict(slug="ieee", word="IEEE", topic="IEEE 754", missing=[], total_q=26, link="digital-logic",
  rule_title="Single precision", rule=["1 sign | 8 exp | 23 mantissa","Bias = 127","Value = 1.m x 2^(e-127)"],
  qs=[
   dict(tag="GATE 2026 AN · 1 mark", q="0xC2710000 ka decimal value?", steps=["Sign = 1: negative","Exp = 132: 2^5","1.1110001 x 2^5 = 111100.01"], ans="Answer: -60.25"),
   dict(tag="GATE 2025 AN · 2 marks", q="X = 0xC1100000, Y = 0x40C00000, Z = 0x41400000. Sahi kaun?", steps=["X = -9,  Y = 6,  Z = 12","4(X+Y)+Z = -12+12 = 0","2Y - Z = 0","4X + 3Z = -36+36 = 0"], ans="Answer: A, B, C sahi"),
   dict(tag="GATE 2026 FN · 2 marks", q="X = 0x35C00000, Y = 0x34A00000. Z = X + Y ka hex?", steps=["X = 1.5 x 2^-20","Y = 1.25 x 2^-22","Sum = 1.8125 x 2^-20","= 1.1101 x 2^-20"], ans="Answer: 0x35E80000"),
  ]),
 dict(slug="heap", word="HEAP", topic="heap aur BST", missing=["2026-FN"], total_q=21, link="data-structures",
  rule_title="Yaad rakho", rule=["n keys ka heap","Height = floor(log2 n)","Build-heap = O(n)"],
  qs=[
   dict(tag="GATE 2025 FN · 1 mark", q="Min-heap me 32 keys. Height (edges) kitni?", steps=["Height = floor(log2 32)","log2 32 = 5"], ans="Answer: 5"),
   dict(tag="GATE 2024 FN · 2 marks", q="[82,101,90,11,111,75,33,131,44,93] heapify. Pehle 3 elements?", steps=["Max-heap, neeche se upar sift","131, 111, 90, 101, 93 ...","Root = max = 131"], ans="Answer: 131, 111, 90"),
   dict(tag="GATE 2025 AN · 2 marks", q="Meld ka worst-case: list, array min-heap, BST?", steps=["List: tail jodo = Theta(1)","Heap: merge + build = Theta(n)","BST: Theta(n)"], ans="Answer: Theta(1), Theta(n), Theta(n)"),
  ]),
 dict(slug="paging", word="PAGING", topic="paging aur virtual memory", missing=["2026-FN","2017-AN"], total_q=21, link="operating-systems-os",
  rule_title="Yaad rakho", rule=["Page no = address / page size","Offset = address mod page size","PA = frame x size + offset"],
  qs=[
   dict(tag="GATE 2024 FN · 2 marks", q="Page size 2 KB. Page 1 -> frame 3. VA 2500 ka physical address?", steps=["2500 / 2048: page 1","Offset = 2500 - 2048 = 452","PA = 3 x 2048 + 452"], ans="Answer: 6596"),
   dict(tag="GATE 2026 AN · 2 marks", q="TLB reach 1 MB, page 4 KB, VA 64 GB, PA 1 GB. TLB ka size?", steps=["Page no = 36-12 = 24 bit","Frame no = 30-12 = 18 bit","Entry = 4+24+18+2 = 48 bit","Entries = 1 MB / 4 KB = 256","256 x 6 bytes"], ans="Answer: 1536 bytes"),
  ]),
 dict(slug="gantt", word="GANTT", topic="CPU scheduling", missing=["2024-FN","2018-FN"], total_q=14, link="operating-systems-os",
  rule_title="Yaad rakho", rule=["Waiting = Completion - Arrival - Burst","Pehle Gantt chart banao","Phir har process ka wait"],
  qs=[
   dict(tag="GATE 2024 AN · 2 marks", q="A(0,10) B(2,6) C(4,3) D(6,7). Avg waiting: SRTF aur NP-SJF?", steps=["NP-SJF: A, C, B, D","Waits 0, 6, 11, 13: 7.5","SRTF: A,B,C,B,D,A","Waits 16, 3, 0, 5: 6"], ans="Answer: SRTF 6, SJF 7.5"),
   dict(tag="GATE 2026 FN · 2 marks", q="A (burst 6) har 10 s, C (burst 8) har 11 s se. FCFS avg wait?", steps=["Order: A C A C A C A C A C","Waits: 0,5,4,8,8,11,12,14,16,17","Sum = 95,  95 / 10"], ans="Answer: 9.5 seconds"),
  ]),
]

CSS = open(os.path.join("reels","seven-topics","index.html"), encoding="utf-8").read().split("<style>")[1].split("</style>")[0]

def build(r):
    n_in = len(PAPERS) - len(r["missing"])
    # timeline
    t_intro, t_rule = 4.4, 4.6
    t = t_intro + t_rule
    qs = []
    for q in r["qs"]:
        dur = 2.4 + 0.95 * len(q["steps"]) + 1.8
        qs.append((t, dur)); t += dur
    t_cta = t; cta_dur = 6.2; total = round(t_cta + cta_dur, 1)
    tiles = "".join(f'<div class="tile" id="t{i}"><div class="on" id="k{i}"></div><span>{p[2:4]}{p[5]}</span></div>' for i, p in enumerate(PAPERS))
    lit = [i for i, p in enumerate(PAPERS) if p not in r["missing"]]
    rule_lines = "".join(f'<div class="rl" id="rl{i}">{x}</div>' for i, x in enumerate(r["rule"]))
    scenes, caps, js = "", [], []
    for qi, (q, (st, du)) in enumerate(zip(r["qs"], qs)):
        steps = "".join(f'<div class="st" id="q{qi}s{k}">{s}</div>' for k, s in enumerate(q["steps"]))
        scenes += f'''      <div id="q{qi}" class="scene clip" data-start="{st:.2f}" data-duration="{du:.2f}" data-track-index="3">
        <div class="qtag">{q["tag"]}</div>
        <div class="qtext">{q["q"]}</div>
        <div class="steps">{steps}</div>
        <div class="ans" id="q{qi}a">{q["ans"]}</div>
      </div>
'''
        js.append(f'IN("#q{qi} .qtag", {st+.1:.2f}, 20); IN("#q{qi} .qtext", {st+.35:.2f}, 30);')
        for k in range(len(q["steps"])):
            js.append(f'IN("#q{qi}s{k}", {st+2.2+k*.95:.2f}, 24);')
        ta = st + 2.2 + len(q["steps"]) * .95 + .1
        js.append(f'tl.fromTo("#q{qi}a", {{opacity:0, scale:.85}}, {{opacity:1, scale:1, duration:.35, ease:"back.out(1.7)"}}, {ta:.2f});')
        js.append(f'tl.to("#q{qi}", {{opacity:0, y:-24, duration:.25, ease:"power2.in"}}, {st+du-.3:.2f});')
        caps.append((st + .1, 1.8, ["Pehla sawaal.", "Doosra sawaal.", "Teesra sawaal."][qi]))
    caps = [(0.2, 2.6, f'{n_in} paper me <em>{r["topic"]}</em>'), (t_intro + .1, 2.0, "Ye <em>rule</em> yaad rakho.")] + caps
    caps += [(t_cta + .1, 1.4, "List <em>save</em> karo."), (t_cta + 1.7, 1.8, "Practice karni hai?"), (t_cta + 3.7, 1.4, f'Comment karo <em>{r["word"]}</em>.')]
    caphtml = "".join(f'      <div id="cap{i}" class="cap clip" data-start="{a:.2f}" data-duration="{d:.2f}" data-track-index="9"><span>{tx}</span></div>\n' for i, (a, d, tx) in enumerate(caps))
    letters = "".join(f"<i>{c}</i>" for c in r["word"])
    html = f'''<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>{CSS}
      .tile {{ position:relative; width:150px; height:84px; border-radius:0; background:rgba(255,255,255,.07); border:2px solid rgba(255,255,255,.1); display:flex; align-items:center; justify-content:center; }}
      .tile span {{ position:relative; font-family:"Space Mono",monospace; font-weight:700; font-size:30px; }}
      .tile .on {{ position:absolute; inset:-2px; border-radius:0; background:linear-gradient(135deg,var(--cyan),var(--blue)); opacity:0; }}
      #tiles {{ top:1010px; display:flex; flex-wrap:wrap; gap:18px 17px; }}
      #bignum {{ top:400px; font-weight:800; font-size:430px; line-height:1; letter-spacing:-0.05em; background:linear-gradient(180deg,#f0eee3,#4af5bf); -webkit-background-clip:text; background-clip:text; color:transparent; }}
      #bignum small {{ font-size:110px; -webkit-text-fill-color:var(--mute); letter-spacing:-0.02em; margin-left:12px; font-weight:700; }}
      #hook {{ top:860px; font-weight:700; font-size:50px; line-height:1.25; }}
      #hook em, .cap em {{ font-style:normal; font-weight:800; color:var(--cyan); }}
      .scene {{ position:absolute; left:100px; top:0; width:850px; height:1920px; }}
      #rulecard {{ top:430px; background:rgba(255,255,255,.06); border:2px solid rgba(74,245,191,.45); border-radius:0; padding:44px 46px; box-shadow:0 0 70px rgba(74,245,191,.18); }}
      #rulecard h3 {{ font-weight:800; font-size:56px; letter-spacing:-0.02em; margin-bottom:26px; }}
      .rl {{ font-family:"Space Mono",monospace; font-weight:700; font-size:40px; line-height:1.4; padding:16px 0; border-top:2px solid rgba(255,255,255,.1); color:var(--ink); }}
      .qtag {{ position:absolute; left:0; top:400px; font-family:"Space Mono",monospace; font-weight:700; font-size:30px; color:var(--cyan); }}
      .qtext {{ position:absolute; left:0; top:460px; width:850px; font-weight:700; font-size:46px; line-height:1.3; }}
      .steps {{ position:absolute; left:0; top:710px; width:850px; }}
      .st {{ font-family:"Space Mono",monospace; font-weight:700; font-size:36px; padding:18px 24px; margin-bottom:12px; border-radius:0; background:rgba(255,255,255,.07); border-left:6px solid var(--blue); white-space:nowrap; }}
      .ans {{ position:absolute; left:0; top:1190px; width:850px; font-weight:800; font-size:46px; padding:20px 28px; border-radius:0; color:var(--navy); background:linear-gradient(90deg,var(--cyan),#8ad8ff); text-align:center; }}
      #cta {{ top:470px; background:var(--card); color:var(--navy); border-radius:0; padding:46px 46px 40px; box-shadow:0 30px 80px rgba(74,245,191,.25); }}
      #cta .badge {{ position:absolute; right:36px; top:34px; background:var(--navy); color:#fff; font-weight:800; font-size:28px; padding:8px 18px; border-radius:0; }}
      #cta h2 {{ font-weight:800; font-size:70px; letter-spacing:-0.03em; margin-top:34px; }}
      #cta p {{ font-weight:600; font-size:42px; line-height:1.35; margin-top:16px; opacity:.85; }}
      #cta .field {{ margin-top:30px; background:var(--navy); border-radius:0; height:120px; display:flex; align-items:center; padding:0 18px 0 24px; gap:16px; }}
      #cta .av {{ width:46px; height:46px; border-radius:50%; background:linear-gradient(135deg,var(--cyan),var(--mag)); }}
      #cta .typed {{ color:#fff; font-weight:700; font-size:44px; flex:1; letter-spacing:.02em; }}
      #cta .typed i {{ font-style:normal; opacity:0; }}
      #cta .post {{ background:var(--blue); color:#fff; font-weight:800; font-size:34px; padding:16px 30px; border-radius:0; }}
      #cbrand {{ top:1130px; display:flex; align-items:center; gap:20px; }}
      #cbrand .mk {{ height:96px; width:96px; }}
      #cbrand .wm {{ height:50px; width:auto; }}
      #cbrand b {{ font-family:"Bruno Ace SC",sans-serif; font-weight:400; font-size:52px; letter-spacing:.04em; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{total}" data-width="1080" data-height="1920">
      <div id="glow1"></div><div id="glow2"></div>
      <div id="ghost">{r["word"]}</div>
      <div id="top" class="clip" data-start="0" data-duration="{total}" data-track-index="2">
        <div class="tag">GATE CS · 2017-2026</div>
        <div class="brand"><img class="mk" src="assets/mark.svg" alt=""/><img class="wm" src="assets/wordmark.svg" alt="RENYXERA"/></div>
      </div>

      <div id="bignum" class="blk clip" data-start="0" data-duration="{t_intro}" data-track-index="3">{n_in}<small>/ 15</small></div>
      <div id="hook" class="blk clip" data-start="0" data-duration="{t_intro}" data-track-index="4">Paper me <em>{r["topic"]}</em> ka sawaal aaya.</div>
      <div id="tiles" class="blk clip" data-start="0" data-duration="{t_intro}" data-track-index="5">{tiles}</div>

      <div id="rule" class="scene clip" data-start="{t_intro}" data-duration="{t_rule}" data-track-index="3">
        <div id="rulecard" class="blk" style="left:0">
          <h3>{r["rule_title"]}</h3>
          {rule_lines}
        </div>
      </div>
{scenes}
      <div id="cta" class="blk clip" data-start="{t_cta:.2f}" data-duration="{cta_dur}" data-track-index="3">
        <div class="badge">SAVE KARO</div>
        <h2>Ye list save karo.</h2>
        <p>Is topic ke saare GATE PYQs RENYXERA pe free practice karo.</p>
        <div class="field"><div class="av"></div><div class="typed">{letters}</div><div class="post" id="post">Post</div></div>
      </div>
      <div id="cbrand" class="blk clip" data-start="{t_cta+.9:.2f}" data-duration="{cta_dur-.9:.2f}" data-track-index="4"><img class="mk" src="assets/mark.svg" alt=""/><img class="wm" src="assets/wordmark.svg" alt="RENYXERA"/></div>

{caphtml}    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      const tl = gsap.timeline({{ paused: true }});
      const IN = (sel, t, y=40, d=.28) => tl.fromTo(sel, {{ opacity:0, y:y }}, {{ opacity:1, y:0, duration:d, ease:"power3.out" }}, t);
      tl.fromTo("#glow1", {{ x:0, y:0, scale:1 }}, {{ x:120, y:80, scale:1.15, duration:{total}, ease:"none" }}, 0);
      tl.fromTo("#glow2", {{ x:0, y:0, scale:1 }}, {{ x:-140, y:-90, scale:1.2, duration:{total}, ease:"none" }}, 0);
      tl.fromTo("#bignum", {{ scale:1.12, filter:"blur(10px)" }}, {{ scale:1, filter:"blur(0px)", duration:.5, ease:"power4.out" }}, 0);
      IN("#hook", .35, 30); IN("#tiles", .6, 30);
      const lit = {json.dumps(lit)};
      lit.forEach((i, j) => tl.fromTo("#k"+i, {{ opacity:0 }}, {{ opacity:1, duration:.12 }}, 1.0 + j*.18));
      tl.to(["#bignum","#hook","#tiles"], {{ opacity:0, y:-30, duration:.25, ease:"power2.in" }}, {t_intro-.3});
      IN("#rulecard", {t_intro+.1}, 40, .4);
      {json.dumps(list(range(len(r["rule"]))))}.forEach(i => IN("#rl"+i, {t_intro+.7} + i*.8, 20));
      tl.to("#rule", {{ opacity:0, y:-24, duration:.25, ease:"power2.in" }}, {t_intro+t_rule-.3});
      {chr(10).join("      "+x for x in js).strip()}
      IN("#cta", {t_cta+.05:.2f}, 60, .4);
      [0,1,2,3,4,5,6,7].slice(0,{len(r["word"])}).forEach((_, i) => tl.fromTo("#cta .typed i:nth-child("+(i+1)+")", {{ opacity:0 }}, {{ opacity:1, duration:.05 }}, {t_cta+3.3:.2f} + i*.2));
      tl.fromTo("#post", {{ scale:1 }}, {{ scale:1.12, duration:.2, yoyo:true, repeat:1, ease:"power2.inOut" }}, {t_cta+4.8:.2f});
      IN("#cbrand", {t_cta+1.0:.2f}, 20);
      document.querySelectorAll(".cap").forEach((el) => {{
        const s = parseFloat(el.dataset.start), d = parseFloat(el.dataset.duration);
        tl.fromTo("#"+el.id+" span", {{ opacity:0, y:18, scale:.96 }}, {{ opacity:1, y:0, scale:1, duration:.18, ease:"power3.out" }}, s);
        tl.to("#"+el.id+" span", {{ opacity:0, duration:.1 }}, s + d - .12);
      }});
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
'''
    out = os.path.join("reels", r["slug"])
    os.makedirs(os.path.join(out, "assets", "fonts"), exist_ok=True)
    for f in ("AGENTS.md", "CLAUDE.md", "hyperframes.json", "package.json", ".gitignore"):
        shutil.copy(os.path.join("reels", "seven-topics", f), os.path.join(out, f))
    shutil.copy(os.path.join("reels", "_shared", "assets", "mark.svg"), os.path.join(out, "assets", "mark.svg"))
    shutil.copy(os.path.join("reels", "_shared", "assets", "wordmark.svg"), os.path.join(out, "assets", "wordmark.svg"))
    shutil.copy(os.path.join("reels", "seven-topics", "assets", "fonts", "BrunoAceSC-Regular.ttf"), os.path.join(out, "assets", "fonts"))
    json.dump({"id": r["slug"], "name": r["slug"]}, open(os.path.join(out, "meta.json"), "w"), indent=2)
    open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(html)
    return total

if __name__ == "__main__":
    for r in REELS:
        print(r["slug"], build(r), "s")
