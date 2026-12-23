"""Builds every RENYXERA reel as a HyperFrames project, plus its script.

Run:  python reels/build.py            (writes reels/<slug>/index.html and reels/scripts/<NN>-<slug>.md)
Then: npx hyperframes render reels/<slug> -o reels/final/<NN>-<slug>.mp4 -q delivery

Design rules (from the Dec 2026 research, docs/reports/REELS-DESIGN-RESEARCH.md):
 - the hook is on screen at frame 0; the number or the problem is in the first line
 - one idea per reel, 25 to 35 s, text big enough to read on mute, held long enough to read
 - a "save" cue on reference content and a "send to a friend" cue at the end
 - the end card is the brand (mark + wordmark) and ONE keyword with ONE benefit
 - everything inside the 120 to 888 x 288 to 1248 safe band; texture only outside it
"""
import json, os, shutil, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(ROOT)
SHARED = os.path.join(ROOT, "_shared")

# ---------------------------------------------------------------- scene builders (each returns html, step)
def hook(s):
    base = {"h1": 104, "big": 214, "acc": 92}
    def fit(cls, txt):
        n = len(re.sub(r"<[^>]+>|&[a-z]+;", "", txt))
        return min(base[cls], int(740 / (0.54 * max(n, 1))))
    lines = "".join(f'<div class="disp {l[0]}" style="font-size:{fit(l[0], l[1])}px">{l[1]}</div>' for l in s["lines"])
    return f'<div class="mono k0">{s["label"]}</div><div class="hookbox">{lines}</div>'

def say(s):
    return f'<div class="mono it">{s.get("label","")}</div><div class="disp say it">{s["text"]}</div>' + (f'<div class="sub it">{s["sub"]}</div>' if s.get("sub") else "")

def stat(s):
    bars = s["bars"]; mx = max(n for _, n in bars); unit = 340 / mx
    cols = ""
    for i, (lab, n) in enumerate(bars):
        x = i * 71 + 3
        cols += (f'<div class="colv" style="left:{x}px;height:{n*unit:.0f}px"></div>'
                 f'<div class="cnt" style="left:{x}px;bottom:{44+n*unit+8:.0f}px">{n}</div>'
                 f'<div class="yr" style="left:{x}px">\'{lab}</div>')
    return (f'<div class="mono it">{s["label"]}</div>'
            f'<div class="statrow it"><span class="disp bignum count" data-to="{s["to"]}">0</span><span class="disp unit">{s["unit"]}<small>{s["sub"]}</small></span></div>'
            f'<div class="chart it"><div class="axis"></div>{cols}</div>'
            f'<div class="note it">{s["note"]}</div>')

def cards(s):
    out = f'<div class="disp title it">{s["title"]}</div>'
    for c in s["cards"]:
        cls = "card it " + c.get("kind", "")
        out += f'<div class="{cls}"><div class="tag">{c["tag"]}</div><p>{c["html"]}</p></div>'
    if s.get("foot"):
        out += f'<div class="note it">{s["foot"]}</div>'
    return out

def formula(s):
    rows = "".join(f'<div class="row it">{r[0]}<em>{r[1]}</em></div>' for r in s["rows"])
    return (f'<div class="mono it">{s["label"]}</div><div class="disp fmain it">{s["main"]}</div>'
            f'<div class="rows">{rows}</div>' + (f'<div class="note it">{s["note"]}</div>' if s.get("note") else ""))

def rank(s):
    mx = max(i["n"] for i in s["items"])
    rows = ""
    for k, it in enumerate(s["items"]):
        rows += (f'<div class="rk it"><div class="rkn">{k+1}</div><div class="rkb"><div class="rkname">{it["name"]}</div>'
                 f'<div class="rktrack"><div class="barh" style="width:{100*it["n"]/mx:.0f}%"></div></div>'
                 f'<div class="rksub">{it["sub"]}</div></div><div class="rkv">{it["n"]}</div></div>')
    return f'<div class="mono it">{s["label"]}</div><div class="rklist">{rows}</div>' + (f'<div class="note it">{s["foot"]}</div>' if s.get("foot") else "")

def shot(s):
    return (f'<div class="disp title it">{s["title"]}</div>'
            f'<div class="phone it"><img class="shotimg" src="assets/{s["img"]}" style="margin-top:-{s.get("y",0)}px" alt=""/></div>'
            f'<div class="chip it">{s["chip"]}</div>')

def end(s):
    return (f'<div class="brand it"><img class="mk" src="assets/mark.svg" alt=""/><img class="wm" src="assets/wordmark.svg" alt="RENYXERA"/></div>'
            f'<div class="mono it" style="margin-top:66px">Comment karo</div>'
            f'<div class="kwbox it"><div class="disp kw">{s["kw"]}</div></div>'
            f'<div class="benefit it">{s["benefit"]}</div>'
            f'<div class="mono tail it">Save karo &middot; Dost ko bhejo</div>'
            f'<div class="handle it">@renyxera</div>')

BUILD = dict(hook=hook, say=say, stat=stat, cards=cards, formula=formula, rank=rank, shot=shot, end=end)

CSS = """
@font-face{font-family:"Bricolage";src:url("assets/fonts/BricolageGrotesque.ttf");font-weight:200 800}
:root{--deep:#04170f;--paper:#f0eee3;--ink:#0e1a14;--forest:#0f6b4a;--mint:#4af5bf;--rose:#ff8f85}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:var(--deep)}
#root{position:relative;width:1080px;height:1920px;background:var(--deep);font-family:"JetBrains Mono",monospace;color:var(--paper)}
#rules{position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,rgba(240,238,227,.05) 0 2px,transparent 2px 96px)}
#ptrack{position:absolute;left:120px;top:236px;width:768px;height:6px;background:rgba(240,238,227,.18)}
#pfill{position:absolute;left:120px;top:236px;width:768px;height:6px;background:var(--mint);transform-origin:left}
.scene{position:absolute;left:120px;top:288px;width:768px;height:960px}
.mono{font-family:"JetBrains Mono",monospace;font-weight:700;text-transform:uppercase;letter-spacing:.08em;font-size:28px;color:var(--mint)}
.disp{font-family:"Bricolage",sans-serif;font-weight:800;letter-spacing:-.03em;line-height:.98}
b.m{color:var(--mint);font-weight:inherit}
.note{margin-top:26px;font-size:28px;color:var(--paper);opacity:.85;font-weight:500;line-height:1.35;letter-spacing:.01em}
.sub{margin-top:30px;font-size:36px;font-weight:500;line-height:1.35;color:var(--paper)}
/* hook */
.k0{position:absolute;top:0;left:0}
.hookbox{position:absolute;top:150px;left:0;width:768px}
.h1{font-size:104px}.big{font-size:214px;margin-top:6px;border-bottom:4px solid var(--paper);padding-bottom:28px;margin-bottom:34px}.acc{font-size:92px;color:var(--mint)}
.say{font-size:112px;margin-top:40px}
/* stat */
.statrow{position:relative;height:210px;margin-top:10px}
.bignum{position:absolute;left:0;top:0;font-size:230px;line-height:1}
.unit{position:absolute;left:330px;top:84px;font-size:76px;color:var(--mint);line-height:1}
.unit small{display:block;font-family:"JetBrains Mono",monospace;font-size:28px;letter-spacing:.08em;text-transform:uppercase;color:var(--paper);margin-top:14px;font-weight:700}
.chart{position:relative;height:430px;margin-top:20px}
.axis{position:absolute;left:0;bottom:36px;width:768px;height:3px;background:var(--paper)}
.colv{position:absolute;bottom:44px;width:58px;background:var(--mint);transform-origin:bottom}
.cnt{position:absolute;width:58px;text-align:center;font-weight:700;font-size:32px}
.yr{position:absolute;bottom:0;width:58px;text-align:center;font-weight:700;font-size:28px;opacity:.8}
/* cards */
.title{font-size:84px;margin-bottom:34px}
.card{position:relative;width:768px;background:var(--paper);color:var(--ink);border:3px solid var(--paper);padding:26px 30px 30px;box-shadow:12px 12px 0 var(--forest);margin-bottom:36px}
.card .tag{font-weight:700;font-size:28px;letter-spacing:.06em;text-transform:uppercase;color:var(--forest)}
.card p{margin-top:14px;font-family:"Bricolage",sans-serif;font-weight:600;font-size:40px;line-height:1.18;letter-spacing:-.01em}
.card b{background:var(--mint);padding:0 6px;font-weight:800}
.card.bad{box-shadow:12px 12px 0 #8a2a22}.card.bad .tag{color:#b3261e}.card.bad b{background:#ffd0cb}
/* formula */
.fmain{font-size:100px;margin-top:26px}.fmain span{color:var(--mint)}
.rows{margin-top:44px}
.row{border-top:3px solid var(--paper);padding-top:16px;margin-bottom:24px;font-size:52px;font-weight:700}
.row i{font-style:normal;color:var(--mint)}
.row em{font-style:normal;font-size:28px;opacity:.8;display:block;margin-top:6px;letter-spacing:.04em;font-weight:500}
/* rank */
.rklist{margin-top:22px}
.rk{display:flex;align-items:center;gap:18px;border-top:3px solid var(--paper);padding:14px 0 12px}
.rkn{font-family:"Bricolage",sans-serif;font-weight:800;font-size:64px;width:52px;color:var(--mint);line-height:1}
.rkb{flex:1}.rkname{font-family:"Bricolage",sans-serif;font-weight:700;font-size:38px;line-height:1.05;letter-spacing:-.01em}
.rktrack{height:12px;background:rgba(240,238,227,.16);margin:8px 0 6px}.barh{height:12px;background:var(--mint);transform-origin:left}
.rksub{font-size:28px;font-weight:500;opacity:.8}
.rkv{font-family:"Bricolage",sans-serif;font-weight:800;font-size:64px;line-height:1;width:92px;text-align:right}
/* shot */
.phone{position:relative;width:700px;height:620px;margin-left:34px;overflow:hidden;border:6px solid var(--paper);background:#000;box-shadow:14px 14px 0 var(--forest)}
.shotimg{display:block;width:688px;transform-origin:top center}
.chip{margin-top:46px;margin-left:0;font-family:"Bricolage",sans-serif;font-weight:700;font-size:44px;line-height:1.14;letter-spacing:-.01em}
.chip b{color:var(--mint)}
/* end */
.brand{display:flex;align-items:center;gap:26px;height:110px}
.mk{width:104px;height:104px}.wm{width:560px}
.kwbox{margin-top:16px;border:3px solid var(--paper);box-shadow:12px 12px 0 var(--forest);padding:28px 30px 34px;background:var(--deep)}
.kw{font-size:168px;color:var(--mint);letter-spacing:-.02em;line-height:1}
.benefit{margin-top:44px;font-family:"Bricolage",sans-serif;font-weight:700;font-size:48px;line-height:1.12;letter-spacing:-.01em}
.tail{margin-top:38px;color:var(--paper)}
.handle{margin-top:20px;font-size:32px;font-weight:700;opacity:.85}
"""

JS = """
window.__timelines=window.__timelines||{};
const tl=gsap.timeline({paused:true});const out="expo.out";
const D=%DUR%;
tl.fromTo("#pfill",{scaleX:0},{scaleX:1,duration:D,ease:"none"},0);
const SC=%SCENES%;
SC.forEach((s,si)=>{
  const root=document.getElementById(s.id);
  const its=[...root.querySelectorAll(".it")];
  const step=s.step||0.28;
  its.forEach((el,i)=>{const t=s.start+0.12+i*step;
    tl.fromTo(el,{opacity:0,y:36},{opacity:1,y:0,duration:0.5,ease:out},t);});
  // hook: on screen at frame 0, only motion
  root.querySelectorAll(".k0,.hookbox").forEach((el)=>{tl.fromTo(el,{y:26},{y:0,duration:0.5,ease:out},s.start);});
  root.querySelectorAll(".hookbox .disp").forEach((el,i)=>{tl.fromTo(el,{y:34*(i+1)/2},{y:0,duration:0.55,ease:out},s.start+i*0.08);});
  // bars and counters start with their parent row
  root.querySelectorAll(".colv").forEach((el,i)=>{tl.fromTo(el,{scaleY:0},{scaleY:1,duration:0.5,ease:out},s.start+0.9+i*0.2);});
  root.querySelectorAll(".cnt,.yr").forEach((el,i)=>{tl.fromTo(el,{opacity:0},{opacity:1,duration:0.3,ease:out},s.start+1.1+(i>>1)*0.2);});
  root.querySelectorAll(".rk").forEach((el,i)=>{const b=el.querySelector(".barh");tl.fromTo(b,{scaleX:0},{scaleX:1,duration:0.7,ease:out},s.start+0.12+i*step+0.2);});
  root.querySelectorAll(".count").forEach((el)=>{const o={v:0};const to=+el.dataset.to;
    tl.fromTo(o,{v:0},{v:to,duration:2.4,ease:"power2.out",onUpdate:()=>{el.textContent=Math.round(o.v);}},s.start+0.9);});
  root.querySelectorAll(".shotimg").forEach((el)=>{tl.fromTo(el,{scale:1},{scale:1.07,duration:s.dur,ease:"none"},s.start);});
  // leave
  tl.fromTo(root,{opacity:1},{opacity:0,duration:0.25,ease:"power2.in"},s.start+s.dur-0.28);
});
window.__timelines["main"]=tl;tl.seek(0);
"""

def build_reel(spec, num):
    slug = spec["slug"]
    d = os.path.join(ROOT, slug)
    os.makedirs(os.path.join(d, "assets", "fonts"), exist_ok=True)
    for f in os.listdir(os.path.join(SHARED, "assets")):
        src = os.path.join(SHARED, "assets", f)
        if os.path.isfile(src): shutil.copy(src, os.path.join(d, "assets", f))
    shutil.copy(os.path.join(SHARED, "assets", "fonts", "BricolageGrotesque.ttf"), os.path.join(d, "assets", "fonts"))
    for img in {s["img"] for s in spec["scenes"] if s["type"] == "shot"}:
        shutil.copy(os.path.join(ROOT, "shots", img), os.path.join(d, "assets", img))
    for f in ("hyperframes.json", "package.json"):
        shutil.copy(os.path.join(SHARED, f), os.path.join(d, f))
    json.dump({"id": slug, "name": slug}, open(os.path.join(d, "meta.json"), "w"))
    t = 0.0; html = ""; sc = []
    for i, s in enumerate(spec["scenes"]):
        sid = f"s{i}"
        body = BUILD[s["type"]](s)
        html += f'<div id="{sid}" class="scene clip" data-start="{t:.2f}" data-duration="{s["dur"]}" data-track-index="1">{body}</div>\n'
        sc.append(dict(id=sid, start=round(t, 2), dur=s["dur"], step=s.get("step", 0.28)))
        t += s["dur"]
    dur = round(t, 2)
    js = JS.replace("%DUR%", str(dur)).replace("%SCENES%", json.dumps(sc))
    page = (f'<!doctype html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1080, height=1920"/>'
            f'<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script><style>{CSS}</style></head><body>'
            f'<div id="root" data-composition-id="main" data-start="0" data-duration="{dur}" data-width="1080" data-height="1920">'
            f'<div id="rules"></div><div id="ptrack"></div><div id="pfill"></div>\n{html}</div><script>{js}</script></body></html>')
    open(os.path.join(d, "index.html"), "w", encoding="utf8").write(page)
    return dur

def fname(num, spec):
    return f"{num:02d}-" + re.sub(r"[^a-z0-9]+", "-", spec["title"].lower()).strip("-")

def write_script(spec, num, dur):
    L = [f"# Reel {num:02d}: {spec['title']}", "",
         f"- File: `reels/final/{fname(num, spec)}.mp4` (1080x1920, {dur:.0f} s, silent master). Source: `reels/{spec['slug']}/`.",
         f"- Series: {spec['series']}   Comment word: **{spec['kw']}**   Benefit promised: {spec['benefit_plain']}",
         "- Language: Roman Hindi. Technical words stay in English.", ""]
    L += ["## Voice-over (read this if you record your own voice; one block per scene, about the time shown)", ""]
    t = 0.0
    for s in spec["scenes"]:
        L.append(f"**{t:4.1f} s**  {s['vo']}"); L.append("")
        t += s["dur"]
    L += ["## Text on screen, in order", ""]
    for s in spec["scenes"]:
        L.append("- " + re.sub(r"<[^>]+>", "", s["screen"]))
    L += ["", "## Instagram caption (paste)", "", spec["caption"], "",
          f"Comment **{spec['kw']}** aur {spec['benefit_plain']}", "", spec["tags"], "",
          "## DM reply (set this in your comment-to-DM tool)", "", spec["dm"], "",
          "## Where every number comes from", "", spec["source"], ""]
    os.makedirs(os.path.join(ROOT, "scripts"), exist_ok=True)
    open(os.path.join(ROOT, "scripts", f"{fname(num, spec)}.md"), "w", encoding="utf8").write("\n".join(L))

if __name__ == "__main__":
    sys.path.insert(0, ROOT)
    from specs import SPECS
    only = sys.argv[1:]
    for n, sp in enumerate(SPECS, 1):
        if only and sp["slug"] not in only: continue
        dur = build_reel(sp, n); write_script(sp, n, dur); print(n, sp["slug"], dur)
