"""Generates app/looks-studio.css: six Design Studio Looks (Sticker Bento, Liquid Glass, Acid Mono, Tactile Console, Terminal, Manuscript).
Each look = a set of tokens (light + dark) feeding one shared set of surface/button/input rules. Re-run to regenerate. Never edit the CSS by hand."""
import sys
sys.stdout.reconfigure(encoding="utf-8")
IDS = ["sticker", "liquid", "acid", "tactile", "terminal", "manuscript"]
# token names: bg, surf, surf2, ink, ink2, line, acc, accink (text on acc), cardborder, cardradius, cardshadow, btnradius, btnshadow, headfont, headweight, headtrack, upper (text-transform of buttons), cardfilter
L = {
 "sticker": dict(
  light=dict(bg="#fff3d6", surf="#fffdf6", surf2="#ffe9b8", ink="#1b1530", ink2="#4a4166", line="#1b1530", acc="#ffd23f", accink="#1b1530"),
  dark=dict(bg="#171227", surf="#241d3b", surf2="#30274d", ink="#fff6e0", ink2="#cfc6e8", line="#fff6e0", acc="#ffd23f", accink="#1b1530"),
  cardborder="2px solid var(--lk-line)", cardradius="24px", cardshadow="0 5px 0 var(--lk-line)", btnradius="999px", btnshadow="0 3px 0 var(--lk-line)",
  headfont="var(--font-archivo), var(--font-display), sans-serif", headweight="400", headtrack="0", upper="none", filt="none",
  bgimg="radial-gradient(rgba(27,21,48,.16) 1.3px, transparent 1.6px)", bgsize="22px 22px"),
 "liquid": dict(
  light=dict(bg="#e8f1ff", surf="rgba(255,255,255,.72)", surf2="rgba(255,255,255,.5)", ink="#14233d", ink2="#3b4d6b", line="rgba(255,255,255,.8)", acc="#2a5ee8", accink="#ffffff"),
  dark=dict(bg="#0b1020", surf="rgba(40,52,92,.62)", surf2="rgba(60,74,124,.5)", ink="#eef3ff", ink2="#d3ddf8", line="rgba(255,255,255,.22)", acc="#7fa8ff", accink="#0b1020"),
  cardborder="1.5px solid transparent", cardradius="26px", cardshadow="0 18px 40px -18px rgba(40,70,160,.45), inset 0 1px 0 rgba(255,255,255,.8)", btnradius="999px", btnshadow="0 8px 18px -8px rgba(42,94,232,.6), inset 0 1px 0 rgba(255,255,255,.5)",
  headfont="var(--font-outfit), var(--font-display), sans-serif", headweight="700", headtrack="-0.02em", upper="none", filt="blur(22px) saturate(1.5)",
  bgimg="radial-gradient(700px 480px at 8% 0%, rgba(255,190,225,.7), transparent 62%), radial-gradient(640px 460px at 96% 10%, rgba(170,205,255,.8), transparent 62%), radial-gradient(700px 520px at 55% 105%, rgba(190,245,225,.7), transparent 62%)", bgsize="auto",
  bgimgdark="radial-gradient(700px 480px at 8% 0%, rgba(190,60,150,.35), transparent 62%), radial-gradient(640px 460px at 96% 10%, rgba(60,100,230,.38), transparent 62%), radial-gradient(700px 520px at 55% 105%, rgba(40,170,140,.28), transparent 62%)",
  edge="conic-gradient(from 210deg, #9fd3ff, #ffc2e0, #d4c2ff, #b9f5e0, #fff1b8, #9fd3ff)"),
 "acid": dict(
  light=dict(bg="#f3f3ee", surf="#ffffff", surf2="#e9e9e2", ink="#0a0a0a", ink2="#3d3d38", line="#0a0a0a", acc="#c6ff00", accink="#0a0a0a", brand="#0a0a0a"),
  dark=dict(bg="#0a0a0a", surf="#131313", surf2="#1d1d1d", ink="#f3f3ee", ink2="#bdbdb4", line="#f3f3ee", acc="#c6ff00", accink="#0a0a0a"),
  cardborder="1px solid var(--lk-line)", cardradius="0px", cardshadow="none", btnradius="0px", btnshadow="none",
  headfont="var(--font-mono), var(--font-display), monospace", headweight="800", headtrack="-0.04em", upper="uppercase", filt="none", bgimg="none", bgsize="auto"),
 "tactile": dict(
  light=dict(bg="#d6d3cb", surf="#ebe8e0", surf2="#cfccc3", ink="#1f1d19", ink2="#37332c", line="#b3afa4", acc="#c2410c", accink="#ffffff"),
  dark=dict(bg="#1c1b19", surf="#2a2926", surf2="#222120", ink="#efece4", ink2="#bdb8ac", line="#46443f", acc="#ff7a3d", accink="#1c1b19"),
  cardborder="1px solid var(--lk-line)", cardradius="14px", cardshadow="0 2px 0 rgba(255,255,255,.7) inset, 0 -2px 0 rgba(0,0,0,.12) inset, 0 8px 14px -8px rgba(0,0,0,.4)", btnradius="10px", btnshadow="0 2px 0 rgba(255,255,255,.35) inset, 0 -3px 0 rgba(0,0,0,.28) inset, 0 5px 8px -3px rgba(0,0,0,.45)",
  headfont="var(--font-grotesk), var(--font-display), sans-serif", headweight="700", headtrack="-0.02em", upper="uppercase", filt="none", bgimg="repeating-linear-gradient(0deg, rgba(0,0,0,.025) 0 1px, transparent 1px 3px)", bgsize="auto"),
 "terminal": dict(
  light=dict(bg="#eef1e6", surf="#f8faf2", surf2="#e1e6d4", ink="#0d2416", ink2="#2f4a38", line="#0d2416", acc="#0b6b35", accink="#ffffff"),
  dark=dict(bg="#050b07", surf="#0a1410", surf2="#0f1d16", ink="#6df2a1", ink2="#47b878", line="#1f6a43", acc="#3ddc84", accink="#04110a"),
  cardborder="1px solid var(--lk-line)", cardradius="0px", cardshadow="none", btnradius="0px", btnshadow="none",
  headfont="var(--font-mono), var(--font-display), monospace", headweight="700", headtrack="0", upper="uppercase", filt="none", bgimg="repeating-linear-gradient(0deg, rgba(61,220,132,.04) 0 1px, transparent 1px 3px)", bgsize="auto", allmono=True),
 "manuscript": dict(
  light=dict(bg="#efe5cf", surf="#f8f0dc", surf2="#e7dbc0", ink="#2a1c10", ink2="#5a4630", line="#6b4f33", acc="#7a1f2b", accink="#fbf3e2"),
  dark=dict(bg="#17120c", surf="#221b13", surf2="#2c241a", ink="#f0e3c6", ink2="#c9b794", line="#8a7350", acc="#e08a93", accink="#1c1208"),
  cardborder="3px double var(--lk-line)", cardradius="2px", cardshadow="none", btnradius="2px", btnshadow="none",
  headfont="var(--font-serif), Georgia, serif", headweight="600", headtrack="-0.01em", upper="none", filt="none", bgimg="none", bgsize="auto"),
}
CARDS = ".card-pastel, .card-well, .card-glass, .card-band, .folder-panel, .ai-panel, .card-metal, .popover-surface, .tile"
ALL = ", ".join(f'[data-look="{i}"]' for i in IDS)
out = ["/* GENERATED by scripts/gen-looks-studio.py. Design Studio Looks: Sticker Bento, Liquid Glass, Acid Mono, Tactile Console, Terminal, Manuscript. Do not edit by hand. */"]
def toks(v):
    return f"--lk-bg:{v['bg']};--lk-surf:{v['surf']};--lk-surf2:{v['surf2']};--lk-ink:{v['ink']};--lk-ink2:{v['ink2']};--lk-line:{v['line']};--lk-acc:{v['acc']};--lk-accink:{v['accink']};--lk-brand:{v.get('brand', v['acc'])};"
for i in IDS:
    d = L[i]
    out.append(f'[data-look="{i}"] {{ {toks(d["light"])} --lk-cardborder:{d["cardborder"]}; --lk-cardradius:{d["cardradius"]}; --lk-cardshadow:{d["cardshadow"]}; --lk-btnradius:{d["btnradius"]}; --lk-btnshadow:{d["btnshadow"]}; --lk-headfont:{d["headfont"]}; --lk-headweight:{d["headweight"]}; --lk-headtrack:{d["headtrack"]}; --lk-upper:{d["upper"]}; --lk-filter:{d["filt"]}; --lk-bgimg:{d["bgimg"]}; --lk-bgsize:{d["bgsize"]};' + (f' --lk-edge:{d["edge"]};' if "edge" in d else "") + (" --lk-body:var(--font-mono), ui-monospace, monospace;" if d.get("allmono") else "") + " }")
    dk = f':is(.dark[data-look="{i}"], .dark [data-look="{i}"])'
    out.append(f'{dk} {{ {toks(d["dark"])}' + (f' --lk-bgimg:{d["bgimgdark"]};' if "bgimgdark" in d else "") + " }")
# shared rules
out.append(f"""
:is({ALL}) {{
  --background: var(--lk-bg); --surface: var(--lk-surf); --surface-secondary: var(--lk-surf2); --surface-elevated: var(--lk-surf);
  --text-primary: var(--lk-ink); --text-secondary: var(--lk-ink2); --text-muted: var(--lk-ink2);
  --border: var(--lk-line); --border-subtle: var(--lk-line); --border-strong: var(--lk-line); --ink: var(--lk-ink);
  --accent: var(--lk-acc); --accent-foreground: var(--lk-accink); --card-radius: var(--lk-cardradius);
  --brand-blue: var(--lk-brand); --brand-cyan: var(--lk-brand); --brand-violet: var(--lk-brand); --brand-magenta: var(--lk-brand);
  --color-violet-500: var(--lk-brand); --color-violet-600: var(--lk-brand); --color-violet-700: var(--lk-brand);
  --color-indigo-500: var(--lk-brand); --color-indigo-600: var(--lk-brand); --color-indigo-700: var(--lk-brand);
  --color-purple-500: var(--lk-brand); --color-purple-600: var(--lk-brand); --color-purple-700: var(--lk-brand);
  --btn: var(--lk-acc); --btn-fg: var(--lk-accink);
  accent-color: var(--lk-acc);
}}
[data-look="terminal"] {{ --font-sans: var(--font-mono), ui-monospace, monospace; }}
:is({ALL}) :is(h1, h2, h3, .font-display) {{ font-family: var(--lk-headfont) !important; font-weight: var(--lk-headweight); letter-spacing: var(--lk-headtrack); }}
:is({ALL})[data-look] .font-num {{ font-variant-numeric: tabular-nums; }}
html:is({ALL}) body, :is({ALL})[data-look] .ambient-gradient {{ background-color: var(--lk-bg) !important; background-image: var(--lk-bgimg) !important; background-size: var(--lk-bgsize) !important; }}
:is({ALL})[data-look] .ambient-gradient::before, :is({ALL})[data-look] .ambient-gradient::after {{ display: none !important; }}
:is({ALL})[data-look] .page-shell, :is({ALL})[data-look] .page-shell[data-section] {{ background: transparent !important; border: 0 !important; box-shadow: none !important; }}
:is({ALL})[data-look] .page-shell::before, :is({ALL})[data-look] .page-shell::after {{ opacity: 0 !important; }}
/* surfaces */
:is({ALL})[data-look] :is({CARDS}) {{ background: var(--lk-surf) !important; color: var(--lk-ink); border: var(--lk-cardborder) !important; border-radius: var(--lk-cardradius) !important; box-shadow: var(--lk-cardshadow) !important; backdrop-filter: var(--lk-filter); -webkit-backdrop-filter: var(--lk-filter); transform: none; }}
:is({ALL})[data-look] .card-inset {{ background: var(--lk-surf2) !important; border: 1px solid var(--lk-line) !important; border-radius: calc(var(--lk-cardradius) * .6) !important; box-shadow: none !important; }}
:is({ALL})[data-look] :is({CARDS})::after, :is({ALL})[data-look] .tile-mark {{ display: none !important; }}
:is({ALL})[data-look] :is(.card-pastel, .card-well, .card-band)[data-tint] {{ background: color-mix(in srgb, var(--tint, var(--lk-surf)) 38%, var(--lk-surf)) !important; }}
:is({ALL})[data-look] .topbar-island {{ background: var(--lk-surf) !important; border: 0 !important; border-bottom: var(--lk-cardborder) !important; border-radius: 0 !important; box-shadow: none !important; backdrop-filter: var(--lk-filter); top: 0 !important; left: 0 !important; right: 0 !important; }}
:is({ALL})[data-look] .topbar-island :is(.logo-halo, .logo-ripple, .logo-sweep) {{ display: none !important; }}
:is({ALL})[data-look] .topbar-island .main-dock {{ background: var(--lk-surf2) !important; border-radius: var(--lk-btnradius) !important; box-shadow: none !important; }}
:is({ALL})[data-look] .nav-active-pill {{ background: var(--lk-acc) !important; border-radius: var(--lk-btnradius) !important; box-shadow: none !important; }}
:is({ALL})[data-look] :has(> .nav-active-pill) {{ color: var(--lk-accink) !important; }}
:is({ALL})[data-look] .topbar-island .main-dock [data-tint] svg {{ color: currentColor; }}
:is({ALL})[data-look] :is({CARDS}) {{ --btn: var(--lk-acc); --btn-fg: var(--lk-accink); }}
/* buttons */
:is({ALL})[data-look] :is(.btn-main, .pill-ink, .plan-cta),
:is({ALL})[data-look] main :is(button, a):is([class*="bg-indigo-600"], [class*="bg-violet-600"], [class*="bg-blue-600"], [class*="bg-emerald-600"], [class*="from-indigo-6"], .grad-brand):not([role="tab"]):not([role="radio"]):not(:disabled) {{
  background: var(--lk-acc) !important; background-image: none !important; color: var(--lk-accink) !important; border: var(--lk-cardborder) !important; border-radius: var(--lk-btnradius) !important; box-shadow: var(--lk-btnshadow) !important; text-transform: var(--lk-upper); font-weight: 800; }}
:is({ALL})[data-look] :is(.btn-main, .pill-ink, .plan-cta) :is(svg, span) {{ color: inherit !important; }}
:is({ALL})[data-look] :is(.btn-soft, .pill-soft) {{ background: var(--lk-surf) !important; color: var(--lk-ink) !important; border: var(--lk-cardborder) !important; border-radius: var(--lk-btnradius) !important; box-shadow: var(--lk-btnshadow) !important; text-transform: var(--lk-upper); }}
:is({ALL})[data-look] :is(.btn-main, .pill-ink, .btn-soft, .pill-soft):active {{ transform: translateY(2px); }}
:is({ALL})[data-look] .grad-brand:not(button):not(a):not(span) {{ background: var(--lk-surf) !important; background-image: none !important; color: var(--lk-ink) !important; border: var(--lk-cardborder) !important; border-radius: var(--lk-cardradius) !important; box-shadow: var(--lk-cardshadow) !important; }}
:is({ALL})[data-look] span.grad-brand {{ background: none !important; -webkit-text-fill-color: currentColor !important; color: var(--lk-ink) !important; }}
/* fields */
:is({ALL})[data-look] :is(input, textarea, select):not([type="checkbox"], [type="radio"], [type="range"]) {{ background: var(--lk-surf2) !important; color: var(--lk-ink) !important; border: 1px solid var(--lk-line) !important; border-radius: calc(var(--lk-cardradius) * .5) !important; box-shadow: none !important; }}
:is({ALL})[data-look] :is(a, button, input, select, textarea, [tabindex]):focus-visible {{ outline: 3px solid var(--lk-acc); outline-offset: 2px; }}
:is({ALL})[data-look] [role="tab"][aria-selected="true"] {{ background: var(--lk-acc) !important; color: var(--lk-accink) !important; }}
:is({ALL})[data-look] :is([role="menu"], [role="listbox"], [role="dialog"]) {{ border-radius: var(--lk-cardradius); border: var(--lk-cardborder); background: var(--lk-surf); }}
:is({ALL})[data-look] .section-label {{ background: transparent !important; color: var(--lk-ink2) !important; text-transform: uppercase; letter-spacing: .08em; }}
/* look-specific */
[data-look="sticker"][data-look] :is({CARDS}):hover {{ transform: translateY(-2px) !important; box-shadow: 0 7px 0 var(--lk-line) !important; }}
[data-look="liquid"][data-look] :is(.card-pastel, .card-well, .card-glass, .card-band) {{ background: linear-gradient(var(--lk-surf), var(--lk-surf)) padding-box, var(--lk-edge) border-box !important; }}
[data-look="tactile"][data-look] :is(input, textarea, select):not([type="checkbox"], [type="radio"], [type="range"]) {{ box-shadow: inset 0 2px 5px rgba(0,0,0,.28), inset 0 -1px 0 rgba(255,255,255,.5) !important; }}
[data-look="terminal"], [data-look="terminal"] body {{ font-family: var(--font-mono), ui-monospace, monospace; }}
[data-look="terminal"][data-look] :is(.card-pastel, .card-well)::before {{ content: none; }}
[data-look="manuscript"][data-look] .card-pastel, [data-look="manuscript"][data-look] .card-well {{ background-image: linear-gradient(transparent 31px, color-mix(in srgb, var(--lk-line) 14%, transparent) 32px) !important; background-size: 100% 32px; }}
html[data-in-exam]:is({ALL}) :is({CARDS}):hover {{ transform: none !important; }}
@media (prefers-reduced-motion: reduce) {{ :is({ALL}) * {{ transition: none !important; }} }}
""")

# ---------------- per-look motion, effects and structure ----------------
M = 'html:not([data-in-exam])'
out.append(f"""
/* ===== MOTION + SIGNATURE DETAILS (each look moves and is composed in its own way; exams stay still) ===== */
@property --lk-angle {{ syntax: "<angle>"; inherits: false; initial-value: 0deg; }}

/* --- Sticker Bento: pop-in, wobble on hover, squish on press, tiles slightly tilted like stuck stickers --- */
@keyframes lk-pop {{ 0% {{ opacity: 0; transform: scale(.82) rotate(-3deg); }} 60% {{ opacity: 1; transform: scale(1.04) rotate(.8deg); }} 100% {{ opacity: 1; transform: scale(1) rotate(var(--lk-tilt, 0deg)); }} }}
@keyframes lk-wobble {{ 0%, 100% {{ transform: translateY(-3px) rotate(0deg); }} 25% {{ transform: translateY(-3px) rotate(-1.2deg); }} 75% {{ transform: translateY(-3px) rotate(1.2deg); }} }}
{M}[data-look="sticker"] main :is(.card-pastel, .card-well, .card-band, .card-glass) {{ animation: lk-pop .5s cubic-bezier(.34,1.56,.64,1) both; transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s; }}
{M}[data-look="sticker"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(2) {{ animation-delay: .06s; --lk-tilt: .5deg; }}
{M}[data-look="sticker"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(3) {{ animation-delay: .12s; --lk-tilt: -.5deg; }}
{M}[data-look="sticker"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(4) {{ animation-delay: .18s; --lk-tilt: .4deg; }}
{M}[data-look="sticker"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(n+5) {{ animation-delay: .24s; }}
@media (hover: hover) {{ {M}[data-look="sticker"] main :is(.card-pastel, .card-well, .card-band):hover {{ animation: lk-wobble .5s ease-in-out; }} }}
[data-look="sticker"] :is(.btn-main, .pill-ink, .btn-soft, .pill-soft, .plan-cta):active {{ transform: translateY(3px) scale(.96, .93) !important; box-shadow: 0 0 0 var(--lk-line) !important; transition: transform 90ms; }}
[data-look="sticker"]:not([data-in-exam]) main :is(.grid, .hub-top):not(.calc-root *) {{ gap: 1.1rem; }}
[data-look="sticker"] :is(h1, h2) {{ text-shadow: 2px 2px 0 var(--lk-acc); }}

/* --- Liquid Glass: cards melt in (blur to sharp), iridescent edge slowly rotates, a specular light follows the pointer --- */
@keyframes lk-melt {{ from {{ opacity: 0; filter: blur(14px); transform: translateY(14px) scale(.98); }} to {{ opacity: 1; filter: blur(0); transform: none; }} }}
@keyframes lk-spin {{ to {{ --lk-angle: 360deg; }} }}
{M}[data-look="liquid"] main :is(.card-pastel, .card-well, .card-band, .card-glass) {{ animation: lk-melt .7s cubic-bezier(.22,1,.36,1) both; }}
{M}[data-look="liquid"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(2) {{ animation-delay: .07s; }}
{M}[data-look="liquid"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(3) {{ animation-delay: .14s; }}
{M}[data-look="liquid"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(n+4) {{ animation-delay: .21s; }}
[data-look="liquid"][data-look] :is(.card-pastel, .card-well, .card-band, .card-glass) {{ position: relative; background: linear-gradient(var(--lk-surf), var(--lk-surf)) padding-box, conic-gradient(from var(--lk-angle), #9fd3ff, #ffc2e0, #d4c2ff, #b9f5e0, #fff1b8, #9fd3ff) border-box !important; animation-name: lk-melt, lk-spin; animation-duration: .7s, 14s; animation-iteration-count: 1, infinite; animation-timing-function: cubic-bezier(.22,1,.36,1), linear; }}
[data-look="liquid"] :is(.card-pastel, .card-well, .card-band, .card-glass)::before {{ content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .3s; background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,.55), transparent 60%); mix-blend-mode: soft-light; }}
@media (hover: hover) {{ [data-look="liquid"] :is(.card-pastel, .card-well, .card-band, .card-glass):hover::before {{ opacity: 1; }} [data-look="liquid"] :is(.btn-main, .pill-ink):hover {{ filter: saturate(1.25) brightness(1.06); transform: translateY(-2px); }} }}
[data-look="liquid"] :is(.btn-main, .pill-ink, .plan-cta) {{ transition: transform .25s cubic-bezier(.22,1,.36,1), filter .25s; background-image: linear-gradient(180deg, rgba(255,255,255,.4), transparent 55%) !important; }}

/* --- Acid Mono: hard cuts (stepped), invert on hover, indexed sections, crosshair corners on cards --- */
@keyframes lk-cut {{ 0% {{ opacity: 0; clip-path: inset(0 100% 0 0); }} 100% {{ opacity: 1; clip-path: inset(0 0 0 0); }} }}
{M}[data-look="acid"] main :is(.card-pastel, .card-well, .card-band, .card-glass) {{ animation: lk-cut .36s steps(6, end) both; }}
{M}[data-look="acid"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(2) {{ animation-delay: .05s; }}
{M}[data-look="acid"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(3) {{ animation-delay: .1s; }}
{M}[data-look="acid"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(n+4) {{ animation-delay: .15s; }}
[data-look="acid"] * {{ transition-timing-function: steps(3, end) !important; transition-duration: .12s !important; }}
@media (hover: hover) {{ [data-look="acid"] :is(.btn-soft, .pill-soft, a.card-pastel, .card-pastel[role="link"]):hover {{ background: var(--lk-ink) !important; color: var(--lk-bg) !important; }} [data-look="acid"] :is(.btn-main, .pill-ink):hover {{ background: var(--lk-ink) !important; color: var(--lk-acc) !important; }} }}
[data-look="acid"] main {{ counter-reset: lk-idx; }}
[data-look="acid"] main :is(.card-pastel, .card-well, .card-band) {{ counter-increment: lk-idx; position: relative; background-image: linear-gradient(var(--lk-line), var(--lk-line)), linear-gradient(var(--lk-line), var(--lk-line)); background-repeat: no-repeat; background-size: 10px 1px, 1px 10px; background-position: 100% 0, 100% 0; }}
[data-look="acid"] main :is(.card-pastel, .card-well, .card-band)::before {{ content: "/" counter(lk-idx, decimal-leading-zero) / ""; position: absolute; right: 8px; bottom: 4px; font: 700 10px/1 var(--font-mono), monospace; letter-spacing: .08em; opacity: .55; pointer-events: none; }}
[data-look="acid"] :is(h1, h2) {{ text-transform: uppercase; }}

/* --- Tactile Console: physical keys that sink, LED indicator on every panel, rack screws, panels that slide in like drawers --- */
@keyframes lk-drawer {{ from {{ opacity: 0; transform: translateY(18px); box-shadow: 0 0 0 rgba(0,0,0,0); }} to {{ opacity: 1; transform: none; }} }}
@keyframes lk-led {{ 0%, 100% {{ opacity: 1; }} 50% {{ opacity: .45; }} }}
{M}[data-look="tactile"] main :is(.card-pastel, .card-well, .card-band, .card-glass) {{ animation: lk-drawer .45s cubic-bezier(.2,.9,.3,1.1) both; }}
{M}[data-look="tactile"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(2) {{ animation-delay: .06s; }}
{M}[data-look="tactile"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(3) {{ animation-delay: .12s; }}
{M}[data-look="tactile"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(n+4) {{ animation-delay: .18s; }}
[data-look="tactile"] main :is(.card-pastel, .card-well, .card-band) {{ position: relative; background-image: radial-gradient(circle at 8px 8px, rgba(0,0,0,.32) 1.5px, transparent 2.5px), radial-gradient(circle at calc(100% - 8px) 8px, rgba(0,0,0,.32) 1.5px, transparent 2.5px), radial-gradient(circle at 8px calc(100% - 8px), rgba(0,0,0,.32) 1.5px, transparent 2.5px), radial-gradient(circle at calc(100% - 8px) calc(100% - 8px), rgba(0,0,0,.32) 1.5px, transparent 2.5px) !important; }}
[data-look="tactile"] main :is(.card-pastel, .card-well, .card-band)::before {{ content: ""; position: absolute; top: 12px; right: 22px; width: 7px; height: 7px; border-radius: 50%; background: var(--lk-acc); box-shadow: 0 0 6px var(--lk-acc), inset 0 -1px 1px rgba(0,0,0,.3); animation: lk-led 2.6s ease-in-out infinite; pointer-events: none; }}
[data-look="tactile"] :is(.btn-main, .pill-ink, .btn-soft, .pill-soft, .plan-cta) {{ transition: transform 70ms, box-shadow 70ms; }}
[data-look="tactile"] :is(.btn-main, .pill-ink, .btn-soft, .pill-soft, .plan-cta):active {{ transform: translateY(3px) !important; box-shadow: 0 1px 0 rgba(255,255,255,.3) inset, 0 -1px 0 rgba(0,0,0,.25) inset, 0 1px 2px rgba(0,0,0,.4) !important; }}
@media (hover: hover) {{ [data-look="tactile"] .card-pastel:hover {{ background-image: radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(255,255,255,.35), transparent 65%) !important; }} }}
[data-look="tactile"] .font-num {{ font-family: var(--font-mono), monospace; letter-spacing: -.03em; }}

/* --- Terminal: blinking block cursor on headings, scanlines drifting over the page, prompt marks, bracketed buttons, steps-typed reveals --- */
@keyframes lk-blink {{ 50% {{ opacity: 0; }} }}
@keyframes lk-type {{ from {{ clip-path: inset(0 100% 0 0); }} to {{ clip-path: inset(0 0 0 0); }} }}
@keyframes lk-scan {{ from {{ transform: translateY(0); }} to {{ transform: translateY(6px); }} }}
{M}[data-look="terminal"] main :is(.card-pastel, .card-well, .card-band, .card-glass) {{ animation: lk-type .5s steps(24, end) both; }}
{M}[data-look="terminal"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(2) {{ animation-delay: .08s; }}
{M}[data-look="terminal"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(n+3) {{ animation-delay: .16s; }}
{M}[data-look="terminal"] body::after {{ content: ""; position: fixed; left: 0; right: 0; top: -6px; bottom: 0; z-index: 9999; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(0,0,0,0) 0 2px, rgba(61,220,132,.06) 2px 3px); background-size: 100% 6px; animation: lk-scan .6s steps(6) infinite; will-change: transform; opacity: .6; }}
.light [data-look="terminal"] body::after, html[data-look="terminal"]:not(.dark) body::after {{ display: none; }}
[data-look="terminal"] main h1::after {{ content: "\\2588" / ""; margin-left: .25em; font-size: .8em; color: var(--lk-acc); animation: lk-blink 1.05s steps(1) infinite; }}
[data-look="terminal"] main h2::before {{ content: "> " / ""; color: var(--lk-acc); }}
[data-look="terminal"] .section-label::before {{ content: "$ " / ""; }}
[data-look="terminal"] :is(.btn-main, .pill-ink, .btn-soft, .pill-soft, .plan-cta)::before {{ content: "[" / ""; margin-right: .35em; opacity: .7; }}
[data-look="terminal"] :is(.btn-main, .pill-ink, .btn-soft, .pill-soft, .plan-cta)::after {{ content: "]" / ""; margin-left: .35em; opacity: .7; }}
[data-look="terminal"] * {{ transition-duration: .08s !important; }}
[data-look="terminal"] ::selection {{ background: var(--lk-acc); color: var(--lk-accink); }}

/* --- Manuscript: pages turn in (ink fade), headings write themselves, a red margin rule and drop caps, ornamented dividers --- */
@keyframes lk-page {{ from {{ opacity: 0; transform: translateY(10px) rotateX(6deg); transform-origin: top; }} to {{ opacity: 1; transform: none; }} }}
@keyframes lk-ink {{ from {{ opacity: 0; letter-spacing: .08em; filter: blur(2px); }} to {{ opacity: 1; letter-spacing: var(--lk-headtrack); filter: blur(0); }} }}
{M}[data-look="manuscript"] main :is(.card-pastel, .card-well, .card-band, .card-glass) {{ animation: lk-page .7s cubic-bezier(.2,.7,.2,1) both; }}
{M}[data-look="manuscript"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(2) {{ animation-delay: .1s; }}
{M}[data-look="manuscript"] main :is(.card-pastel, .card-well, .card-band, .card-glass):nth-child(n+3) {{ animation-delay: .2s; }}
{M}[data-look="manuscript"] main :is(h1, h2) {{ animation: lk-ink .9s ease-out both; }}
[data-look="manuscript"] main {{ position: relative; }}
[data-look="manuscript"] main::before {{ content: ""; position: fixed; top: 56px; bottom: 0; left: 14px; border-left: 2px solid color-mix(in srgb, var(--lk-acc) 55%, transparent); pointer-events: none; z-index: 0; }}
[data-look="manuscript"] main p:first-of-type::first-letter {{ font-family: var(--font-serif), serif; font-weight: 700; color: var(--lk-acc); }}
[data-look="manuscript"] main h2 {{ border-bottom: 1px solid var(--lk-line); padding-bottom: .25em; font-variant: small-caps; letter-spacing: .02em; }}
[data-look="manuscript"] :is(.btn-main, .pill-ink, .plan-cta) {{ font-variant: small-caps; letter-spacing: .05em; font-size: 1.05em; }}
[data-look="manuscript"][data-look="manuscript"][data-look] :is(.card-pastel, .card-well, .card-band)::after {{ content: "\\2766" / ""; display: block !important; position: absolute; right: 12px; bottom: 6px; font-size: 14px; color: var(--lk-acc); opacity: .5; pointer-events: none; }}

/* exams and reduced motion: still */
@media (prefers-reduced-motion: reduce) {{ :is({ALL}) *, :is({ALL}) *::before, :is({ALL}) *::after {{ animation: none !important; }} }}
html[data-in-exam]:is({ALL}) *, html[data-in-exam]:is({ALL}) *::before, html[data-in-exam]:is({ALL}) *::after {{ animation: none !important; }}
""")

# ---------------- per-look NAVIGATION (top bar on desktop, tab bar on phones) ----------------
out.append("""
/* ===== NAVIGATION: each look composes the top bar and the phone bar in its own way ===== */
/* shared: labels can be forced visible, the wordmark yields room on narrower desktops */
[data-look="acid"] .main-dock a > span:last-child, [data-look="terminal"] .main-dock a > span:last-child, [data-look="manuscript"] .main-dock a > span:last-child, [data-look="sticker"] .main-dock a > span:last-child { display: inline !important; }
@media (max-width: 1559px) { [data-look="acid"] .logo-word, [data-look="terminal"] .logo-word, [data-look="sticker"] .logo-word { display: none !important; } }

/* --- Sticker Bento: a floating pill with a hard shadow; every destination is a chunky sticker chip in its own colour --- */
[data-look="sticker"][data-look] .topbar-island { top: 10px !important; left: 12px !important; right: 12px !important; height: 56px; border: 2px solid var(--lk-line) !important; border-radius: 999px !important; box-shadow: 0 4px 0 var(--lk-line) !important; }
[data-look="sticker"] .topbar-island .main-dock { background: transparent !important; gap: 6px; border: 0 !important; }
[data-look="sticker"] .main-dock a { border: 2px solid var(--lk-line); border-radius: 999px !important; padding: 4px 10px !important; background: color-mix(in srgb, var(--item-tint, var(--lk-surf2)) 70%, var(--lk-surf)); font-size: 11.5px; box-shadow: 0 2px 0 var(--lk-line); transition: transform .18s cubic-bezier(.34,1.56,.64,1); }
[data-look="sticker"] .main-dock a:hover { transform: translateY(-3px) rotate(-2deg); }
[data-look="sticker"] .main-dock a[aria-current="page"] { background: var(--lk-acc); transform: translateY(-2px); }
[data-look="sticker"] .main-dock a svg { width: 15px; height: 15px; }

/* --- Liquid Glass: a floating glass capsule; the icon dock magnifies under the pointer like a ship's rail --- */
[data-look="liquid"][data-look] .topbar-island { top: 10px !important; left: 50% !important; right: auto !important; transform: translateX(-50%); width: min(1280px, calc(100% - 28px)); border: 1.5px solid rgba(255,255,255,.55) !important; border-radius: 999px !important; box-shadow: 0 18px 40px -16px rgba(40,70,160,.5), inset 0 1px 0 rgba(255,255,255,.8) !important; backdrop-filter: blur(24px) saturate(1.6); }
[data-look="liquid"] .main-dock { background: transparent !important; }
[data-look="liquid"] .main-dock a { transition: transform .22s cubic-bezier(.22,1,.36,1); transform-origin: 50% 80%; border-radius: 999px !important; }
@media (hover: hover) { [data-look="liquid"] .main-dock a:hover { transform: scale(1.4) translateY(-3px); z-index: 3; } [data-look="liquid"] .main-dock a:hover + a, [data-look="liquid"] .main-dock a:has(+ a:hover) { transform: scale(1.18); } }
[data-look="liquid"] .main-dock a[aria-current="page"] .nav-active-pill { background: linear-gradient(135deg, #7fb2ff, #c9a7ff 55%, #ffb7d9) !important; box-shadow: 0 6px 16px -4px rgba(120,120,255,.6) !important; }

/* --- Acid Mono: a flat index; destinations are numbered text, no icons; the active one is a lime block --- */
[data-look="acid"] .main-dock { counter-reset: lknav; gap: 0 !important; border: 0 !important; background: transparent !important; }
[data-look="acid"] .main-dock a { counter-increment: lknav; border-radius: 0 !important; padding: 6px 12px !important; border-right: 1px solid var(--lk-line); font: 700 11px/1 var(--font-mono), monospace; text-transform: uppercase; letter-spacing: .06em; }
[data-look="acid"] .main-dock a:first-child { border-left: 1px solid var(--lk-line); }
[data-look="acid"] .main-dock a > span:first-child { display: none !important; }
[data-look="acid"] .main-dock a::before { content: counter(lknav, decimal-leading-zero) " " / ""; opacity: .5; margin-right: .5em; }
[data-look="acid"] .main-dock a .nav-active-pill { border-radius: 0 !important; }
[data-look="acid"][data-look] .topbar-island { border-bottom: 2px solid var(--lk-line) !important; }

/* --- Tactile Console: the nav is a recessed key tray; each destination is a bevelled key, an LED glows above the active one --- */
[data-look="tactile"] .main-dock { background: linear-gradient(180deg, rgba(0,0,0,.28), rgba(0,0,0,.12)) !important; box-shadow: inset 0 3px 6px rgba(0,0,0,.4), 0 1px 0 rgba(255,255,255,.5) !important; border-radius: 12px !important; padding: 5px 6px !important; gap: 5px !important; border: 0 !important; }
[data-look="tactile"] .main-dock a { background: linear-gradient(180deg, var(--lk-surf), var(--lk-surf2)); border-radius: 8px !important; box-shadow: 0 2px 0 rgba(255,255,255,.7) inset, 0 -3px 0 rgba(0,0,0,.25) inset, 0 3px 4px rgba(0,0,0,.35); padding: 7px 11px !important; transition: transform 70ms, box-shadow 70ms; }
[data-look="tactile"] .main-dock a:active, [data-look="tactile"] .main-dock a[aria-current="page"] { transform: translateY(2px); box-shadow: 0 1px 0 rgba(255,255,255,.5) inset, 0 -1px 0 rgba(0,0,0,.25) inset, 0 1px 2px rgba(0,0,0,.4); }
[data-look="tactile"] .main-dock a[aria-current="page"]::after { content: ""; position: absolute; top: -4px; left: 50%; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: var(--lk-acc); box-shadow: 0 0 8px var(--lk-acc); animation: lk-led 2.6s ease-in-out infinite; }
[data-look="tactile"] .main-dock a .nav-active-pill { display: none !important; }
[data-look="tactile"] .main-dock a[aria-current="page"] { color: var(--lk-acc) !important; }

/* --- Terminal: the bar is a shell prompt; destinations are commands (./home ./study ...), the active one is inverted --- */
[data-look="terminal"] .topbar-nav::before { content: "renyxera:~$" / ""; color: var(--lk-acc); font: 700 12px var(--font-mono), monospace; margin-right: 14px; white-space: nowrap; }
[data-look="terminal"] .main-dock { background: transparent !important; border: 0 !important; gap: 2px !important; }
[data-look="terminal"] .main-dock a { border-radius: 0 !important; padding: 5px 8px !important; font: 600 12px/1 var(--font-mono), monospace; text-transform: lowercase !important; letter-spacing: 0 !important; }
[data-look="terminal"] .main-dock a > span:first-child { display: none !important; }
[data-look="terminal"] .main-dock a::before { content: "./" / ""; opacity: .55; }
[data-look="terminal"] .main-dock a[aria-current="page"] { background: var(--lk-acc) !important; color: var(--lk-accink) !important; }
[data-look="terminal"] .main-dock a .nav-active-pill { display: none !important; }
@media (max-width: 1500px) { [data-look="terminal"] .topbar-nav::before { display: none; } }

/* --- Manuscript: a masthead; small-caps serif titles divided by fleurons, the current page underlined with a double rule --- */
[data-look="manuscript"] .main-dock { background: transparent !important; border: 0 !important; gap: 0 !important; }
[data-look="manuscript"] .main-dock a { border-radius: 0 !important; padding: 6px 12px !important; font-family: var(--font-serif), serif; font-variant: small-caps; font-weight: 600; font-size: 14px !important; letter-spacing: .04em; }
[data-look="manuscript"] .main-dock a > span:first-child { display: none !important; }
[data-look="manuscript"] .main-dock a + a::before, [data-look="manuscript"] .main-dock div + a::before, [data-look="manuscript"] .main-dock a:not(:first-child)::before { content: "\\2766" / ""; position: absolute; left: -4px; top: 50%; transform: translateY(-50%); font-size: 10px; color: var(--lk-acc); opacity: .6; }
[data-look="manuscript"] .main-dock a[aria-current="page"] { border-bottom: 3px double var(--lk-acc); color: var(--lk-acc) !important; }
[data-look="manuscript"] .main-dock a .nav-active-pill { display: none !important; }
[data-look="manuscript"][data-look] .topbar-island { border-bottom: 3px double var(--lk-line) !important; }

/* --- phone tab bar --- */
[data-look="sticker"] .bottom-dock__bar { border: 2px solid var(--lk-line) !important; border-radius: 999px !important; box-shadow: 0 4px 0 var(--lk-line) !important; background: var(--lk-surf) !important; }
[data-look="sticker"] .dock-pill { background: var(--lk-acc) !important; border: 2px solid var(--lk-line); border-radius: 999px !important; }
[data-look="liquid"] .bottom-dock__bar { background: var(--lk-surf) !important; border: 1.5px solid rgba(255,255,255,.55) !important; border-radius: 999px !important; backdrop-filter: blur(24px) saturate(1.6); box-shadow: 0 16px 34px -14px rgba(40,70,160,.5) !important; }
[data-look="liquid"] .dock-pill { background: linear-gradient(135deg, #7fb2ff, #c9a7ff 55%, #ffb7d9) !important; border-radius: 999px !important; }
[data-look="acid"] .bottom-dock__bar { border-radius: 0 !important; border-top: 2px solid var(--lk-line) !important; background: var(--lk-surf) !important; }
[data-look="acid"] .dock-pill { background: var(--lk-acc) !important; border-radius: 0 !important; }
[data-look="tactile"] .bottom-dock__bar { background: linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,.1)) !important; border-radius: 14px !important; box-shadow: inset 0 3px 6px rgba(0,0,0,.4) !important; border: 0 !important; }
[data-look="tactile"] .dock-pill { background: linear-gradient(180deg, var(--lk-surf), var(--lk-surf2)) !important; border-radius: 9px !important; box-shadow: 0 -3px 0 rgba(0,0,0,.25) inset, 0 3px 4px rgba(0,0,0,.35) !important; }
[data-look="terminal"] .bottom-dock__bar { border-radius: 0 !important; background: var(--lk-acc) !important; }
[data-look="terminal"] .dock-item { color: var(--lk-accink) !important; font-family: var(--font-mono), monospace; text-transform: lowercase; }
[data-look="terminal"] .dock-pill { background: var(--lk-accink) !important; opacity: .22; border-radius: 0 !important; }
[data-look="manuscript"] .bottom-dock__bar { border-radius: 0 !important; border-top: 3px double var(--lk-line) !important; background: var(--lk-surf) !important; }
[data-look="manuscript"] .dock-pill { background: transparent !important; border-bottom: 3px double var(--lk-acc); border-radius: 0 !important; }
[data-look="manuscript"] .dock-item { font-family: var(--font-serif), serif; font-variant: small-caps; }
""")

# ---------------- per-look SCREEN COMPOSITION: Home (Today) and Test Centre ----------------
out.append("""
/* ===== SCREENS: Home and Test Centre are recomposed per look (desktop 1024px and up; phones keep the stacked order) ===== */
@keyframes lk-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -6px; } }
@media (min-width: 1024px) {
/* ---------- HOME ---------- */
/* Sticker Bento: one 12-column bento; the next step is the big yellow sticker, the numbers are four small stickers */
[data-look="sticker"] .today-root { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; }
[data-look="sticker"] .today-root > header { grid-column: 1 / -1; }
[data-look="sticker"] .today-top, [data-look="sticker"] .today-bottom { display: contents; }
[data-look="sticker"] .today-hall { grid-column: 1 / 8; grid-row: span 2; background: var(--lk-acc) !important; color: var(--lk-accink) !important; border: 2px solid var(--lk-line); border-radius: 28px; box-shadow: 0 6px 0 var(--lk-line); transform: rotate(-.6deg); padding: 32px; }
[data-look="sticker"] .today-hall h2 { font-size: clamp(34px, 3.4vw, 52px); line-height: 1.02; }
[data-look="sticker"] .today-hall__main { background: var(--lk-ink); color: var(--lk-bg); border-radius: 999px; box-shadow: 0 4px 0 rgba(0,0,0,.35); }
[data-look="sticker"] .today-top > [aria-label="Readiness"] { grid-column: 8 / -1; transform: rotate(.7deg); }
[data-look="sticker"] .today-root > [aria-label="Your numbers"] { grid-column: 8 / -1; grid-template-columns: repeat(2, 1fr); gap: 10px; background: transparent !important; border: 0 !important; box-shadow: none !important; }
[data-look="sticker"] .today-root > [aria-label="Your numbers"] > div { border: 2px solid var(--lk-line) !important; border-radius: 18px; background: var(--lk-surf); box-shadow: 0 3px 0 var(--lk-line); }
[data-look="sticker"] .today-root > [aria-label="Your numbers"] > div:nth-child(1) { background: #ffd8e0; } [data-look="sticker"] .today-root > [aria-label="Your numbers"] > div:nth-child(2) { background: #cdeed6; } [data-look="sticker"] .today-root > [aria-label="Your numbers"] > div:nth-child(3) { background: #d3e3ff; } [data-look="sticker"] .today-root > [aria-label="Your numbers"] > div:nth-child(4) { background: #e6d7ff; }
[data-look="sticker"] .today-root > [aria-label="Your numbers"] > div * { color: #1b1530; }
[data-look="sticker"] .today-bottom > [aria-label="Today's plan"] { grid-column: 1 / 8; } [data-look="sticker"] .today-bottom > [aria-label="This week"] { grid-column: 8 / -1; }

/* Terminal: panes. Next step and readiness side by side, a one-line status strip for the numbers, plan and week as two panes */
[data-look="terminal"] .today-root { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; border: 1px solid var(--lk-line); }
[data-look="terminal"] .today-root > header { grid-column: 1 / -1; padding: 6px 12px; border-bottom: 1px solid var(--lk-line); background: var(--lk-surf2); display: flex; align-items: center; }
[data-look="terminal"] .today-root > header h1 { font-size: 14px !important; } [data-look="terminal"] .today-root > header h1::before { content: "$ whoami  # " / ""; color: var(--lk-acc); } [data-look="terminal"] .today-root > header h1::after { content: ""; }
[data-look="terminal"] .today-top, [data-look="terminal"] .today-bottom { display: contents; }
[data-look="terminal"] .today-hall { grid-column: 1 / 3; border: 0 !important; border-right: 1px solid var(--lk-line) !important; border-radius: 0 !important; background: transparent !important; color: var(--lk-ink) !important; padding: 16px 18px; }
[data-look="terminal"] .today-hall h2 { font-size: 22px !important; line-height: 1.2; } [data-look="terminal"] .today-hall h2::before { content: "> " / ""; color: var(--lk-acc); }
[data-look="terminal"] .today-hall__main { background: var(--lk-acc); color: var(--lk-accink); border-radius: 0; } [data-look="terminal"] .today-hall__ghost { border-radius: 0; border-color: var(--lk-line); }
[data-look="terminal"] .today-top > [aria-label="Readiness"] { grid-column: 3; border: 0 !important; border-radius: 0 !important; padding: 16px 18px !important; }
[data-look="terminal"] .today-root > [aria-label="Your numbers"] { grid-column: 1 / -1; display: flex !important; border: 0 !important; border-top: 1px solid var(--lk-line) !important; border-bottom: 1px solid var(--lk-line) !important; border-radius: 0 !important; background: var(--lk-surf2) !important; }
[data-look="terminal"] .today-root > [aria-label="Your numbers"] > div { flex: 1; display: flex; align-items: baseline; gap: 10px; padding: 6px 12px !important; border: 0 !important; border-right: 1px solid var(--lk-line) !important; } [data-look="terminal"] .today-root > [aria-label="Your numbers"] > div p { margin: 0 !important; font-size: 13px !important; }
[data-look="terminal"] .today-bottom > [aria-label="Today's plan"] { grid-column: 1 / 3; border: 0 !important; border-right: 1px solid var(--lk-line) !important; border-radius: 0 !important; } [data-look="terminal"] .today-bottom > [aria-label="This week"] { grid-column: 3; border: 0 !important; border-radius: 0 !important; }

/* Acid Mono: a spreadsheet. A huge uppercase headline, one inverted block for the next step, then a ruled grid with shared borders */
[data-look="acid"] .today-root { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0; }
[data-look="acid"] .today-root > header { grid-column: 1 / -1; padding: 8px 0 20px; align-items: flex-end; }
[data-look="acid"] .today-root > header h1 { font-size: clamp(56px, 8vw, 120px) !important; line-height: .88; letter-spacing: -.06em; text-transform: uppercase; }
[data-look="acid"] .today-top, [data-look="acid"] .today-bottom { display: contents; }
[data-look="acid"] .today-hall { grid-column: 1 / -1; background: var(--lk-ink) !important; color: var(--lk-bg) !important; border: 1px solid var(--lk-line); border-radius: 0 !important; padding: 36px; margin-bottom: -1px; }
[data-look="acid"] .today-hall h2 { font-size: clamp(30px, 4vw, 60px) !important; text-transform: uppercase; line-height: .95; }
[data-look="acid"] .today-hall__main { background: var(--lk-acc); color: #0a0a0a; border-radius: 0; } [data-look="acid"] .today-hall__ghost { border-radius: 0; color: var(--lk-bg); border-color: var(--lk-bg); }
[data-look="acid"] .today-top > [aria-label="Readiness"] { grid-column: 1 / 5; border-radius: 0 !important; margin: 0 -1px -1px 0; }
[data-look="acid"] .today-root > [aria-label="Your numbers"] { grid-column: 5 / -1; border-radius: 0 !important; margin: 0 0 -1px 0; }
[data-look="acid"] .today-bottom > [aria-label="Today's plan"] { grid-column: 1 / 9; border-radius: 0 !important; margin: 0 -1px 0 0; } [data-look="acid"] .today-bottom > [aria-label="This week"] { grid-column: 9 / -1; border-radius: 0 !important; }
[data-look="acid"] .today-root [role="meter"] i { border-radius: 0 !important; } [data-look="acid"] .today-root [role="meter"] i[class*="rx-blue"], [data-look="acid"] .today-root [role="meter"] i[class*="bg-["] { background: var(--lk-ink); }

/* Tactile Console: a control surface. The next step is an LCD; readiness is a segmented VU meter; the numbers are four gauge windows */
[data-look="tactile"] .today-root { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
[data-look="tactile"] .today-root > header { grid-column: 1 / -1; }
[data-look="tactile"] .today-top, [data-look="tactile"] .today-bottom { display: contents; }
[data-look="tactile"] .today-hall { grid-column: 1 / 3; background: #1b2a1c !important; color: #b9f59a !important; border-radius: 12px; border: 2px solid #0d150e; box-shadow: inset 0 3px 12px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.6); font-family: var(--font-mono), monospace; text-shadow: 0 0 6px rgba(160,255,120,.45); }
[data-look="tactile"] .today-hall h2 { font-family: var(--font-mono), monospace !important; font-size: 26px !important; font-weight: 600; letter-spacing: -.02em; }
[data-look="tactile"] .today-hall__main { background: linear-gradient(180deg, #ff7a3d, #c2410c); color: #fff; border-radius: 8px; text-shadow: none; box-shadow: 0 -3px 0 rgba(0,0,0,.3) inset, 0 4px 6px rgba(0,0,0,.5); } [data-look="tactile"] .today-hall__ghost { border-radius: 8px; border-color: #b9f59a; text-shadow: none; }
[data-look="tactile"] .today-top > [aria-label="Readiness"] { grid-column: 3; }
[data-look="tactile"] .today-root > [aria-label="Your numbers"] { grid-column: 1 / -1; background: transparent !important; border: 0 !important; box-shadow: none !important; grid-template-columns: repeat(4, 1fr); gap: 16px; }
[data-look="tactile"] .today-root > [aria-label="Your numbers"] > div { background: #1b2a1c; border: 2px solid #0d150e !important; border-radius: 10px; box-shadow: inset 0 3px 10px rgba(0,0,0,.7); } [data-look="tactile"] .today-root > [aria-label="Your numbers"] > div * { color: #b9f59a; font-family: var(--font-mono), monospace; }
[data-look="tactile"] .today-bottom > [aria-label="Today's plan"] { grid-column: 1 / 3; } [data-look="tactile"] .today-bottom > [aria-label="This week"] { grid-column: 3; }

/* Manuscript: a title page. A centred chapter opening, readiness as a marginal note, the numbers as a table of figures, the plan as contents */
[data-look="manuscript"] .today-root { display: grid; grid-template-columns: minmax(0, 1fr) 300px; column-gap: 40px; row-gap: 18px; }
[data-look="manuscript"] .today-root > header { grid-column: 1 / -1; text-align: center; justify-content: center; border-bottom: 3px double var(--lk-line); padding-bottom: 14px; }
[data-look="manuscript"] .today-root > header h1 { font-size: 40px !important; font-style: italic; font-weight: 500; }
[data-look="manuscript"] .today-top, [data-look="manuscript"] .today-bottom { display: contents; }
[data-look="manuscript"] .today-hall { grid-column: 1; background: transparent !important; color: var(--lk-ink) !important; border: 0 !important; border-radius: 0 !important; padding: 8px 0 !important; }
[data-look="manuscript"] .today-hall h2 { font-size: 42px !important; line-height: 1.12; } [data-look="manuscript"] .today-hall h2::first-letter { font-size: 1.6em; color: var(--lk-acc); float: left; line-height: .9; margin-right: .08em; }
[data-look="manuscript"] .today-hall__main { background: var(--lk-acc); color: var(--lk-accink); border-radius: 2px; } [data-look="manuscript"] .today-hall__ghost { border-radius: 2px; border-color: var(--lk-line); }
[data-look="manuscript"] .today-top > [aria-label="Readiness"] { grid-column: 2; grid-row: 2 / 4; border-style: dashed !important; background: color-mix(in srgb, var(--lk-acc) 6%, var(--lk-surf)) !important; }
[data-look="manuscript"] .today-root > [aria-label="Your numbers"] { grid-column: 1; display: grid !important; grid-template-columns: repeat(2, 1fr); border: 0 !important; background: transparent !important; box-shadow: none !important; }
[data-look="manuscript"] .today-root > [aria-label="Your numbers"] > div { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; border: 0 !important; border-bottom: 1px dotted var(--lk-line) !important; padding: 8px 4px !important; } [data-look="manuscript"] .today-root > [aria-label="Your numbers"] > div p { margin: 0 !important; }
[data-look="manuscript"] .today-bottom > [aria-label="Today's plan"] { grid-column: 1; } [data-look="manuscript"] .today-bottom > [aria-label="This week"] { grid-column: 2; }

/* Liquid Glass: layers. The next step is a tall glass sheet; readiness floats over its edge and drifts gently; the plan and week sit on different depths */
[data-look="liquid"] .today-root { gap: 22px; }
[data-look="liquid"] .today-hall { border-radius: 36px; padding: 34px; background: linear-gradient(145deg, rgba(255,255,255,.55), rgba(255,255,255,.2)) !important; border: 1.5px solid rgba(255,255,255,.7); box-shadow: 0 24px 50px -20px rgba(40,70,160,.5), inset 0 1px 0 rgba(255,255,255,.9); color: var(--lk-ink) !important; backdrop-filter: blur(22px) saturate(1.6); }
.dark [data-look="liquid"] .today-hall, [data-look="liquid"].dark .today-hall { background: linear-gradient(145deg, rgba(120,150,255,.22), rgba(255,255,255,.05)) !important; border-color: rgba(255,255,255,.22); }
[data-look="liquid"] .today-hall h2 { font-size: 44px !important; }
[data-look="liquid"] .today-hall__main { background: linear-gradient(135deg, #7fb2ff, #c9a7ff 55%, #ffb7d9); color: #14233d; border-radius: 999px; box-shadow: 0 10px 22px -8px rgba(120,120,255,.7); } [data-look="liquid"] .today-hall__ghost { border-radius: 999px; }
[data-look="liquid"] .today-top > [aria-label="Readiness"] { margin-top: 28px; margin-left: -36px; position: relative; z-index: 2; animation: lk-float 7s ease-in-out infinite; }
[data-look="liquid"] .today-root > [aria-label="Your numbers"] { border-radius: 999px !important; }
[data-look="liquid"] .today-bottom > [aria-label="This week"] { margin-top: 26px; animation: lk-float 9s ease-in-out infinite reverse; }
[data-look="liquid"] .today-root [role="meter"] i { border-radius: 999px !important; }

/* ---------- TEST CENTRE ---------- */
[data-look]:is([data-look="sticker"], [data-look="terminal"], [data-look="acid"], [data-look="tactile"], [data-look="manuscript"], [data-look="liquid"]) .hub-root { height: auto !important; }
/* Sticker: tilted colour stickers; Build a test is the big yellow one */
[data-look="sticker"] .hub-doors { gap: 16px; }
[data-look="sticker"] .hub-doors > a { border-radius: 26px !important; }
[data-look="sticker"] .hub-doors > a:nth-child(1) { background: var(--lk-acc) !important; --lk-tilt: -.5deg; } [data-look="sticker"] .hub-doors > a:nth-child(1) * { color: var(--lk-accink) !important; }
[data-look="sticker"] .hub-doors > a:nth-child(even) { --lk-tilt: .7deg; } [data-look="sticker"] .hub-doors > a:nth-child(odd):not(:first-child) { --lk-tilt: -.7deg; }
[data-look="sticker"] .hub-top > section { --lk-tilt: -.3deg; }

/* Terminal: the doors are a command list, one line each */
[data-look="terminal"] .hub-doors { display: flex !important; flex-direction: column; gap: 0; border: 1px solid var(--lk-line); }
[data-look="terminal"] .hub-doors > a { flex-direction: row !important; align-items: baseline; justify-content: flex-start; gap: 16px; padding: 10px 16px !important; border: 0 !important; border-bottom: 1px solid var(--lk-line) !important; border-radius: 0 !important; background: transparent !important; }
[data-look="terminal"] .hub-doors > a:hover { background: var(--lk-acc) !important; } [data-look="terminal"] .hub-doors > a:hover * { color: var(--lk-accink) !important; }
[data-look="terminal"] .hub-doors > a h2 { font-size: 16px !important; margin: 0 !important; } [data-look="terminal"] .hub-doors > a h2::before { content: "$ run " / ""; color: var(--lk-acc); } [data-look="terminal"] .hub-doors > a:hover h2::before { color: inherit; }
[data-look="terminal"] .hub-doors > a p, [data-look="terminal"] .hub-doors > a [class*="rotate"] { display: none; }
[data-look="terminal"] .hub-doors > a > div { display: contents; } [data-look="terminal"] .hub-doors > a > span:last-child { margin-left: auto; }
[data-look="terminal"] .hub-top { gap: 0 !important; border: 1px solid var(--lk-line); } [data-look="terminal"] .hub-top > * { border: 0 !important; border-radius: 0 !important; }

/* Acid: one ruled table; Build a test is a full-width banner, the six others are one row of equal cells */
[data-look="acid"] .hub-doors { display: grid !important; grid-template-columns: repeat(6, minmax(0, 1fr)) !important; grid-template-rows: auto !important; gap: 0 !important; }
[data-look="acid"] .hub-doors > a { grid-column: span 1 !important; grid-row: auto !important; border-radius: 0 !important; margin: 0 -1px -1px 0; min-height: 150px; }
[data-look="acid"][data-look="acid"][data-look="acid"][data-look] .hub-doors > a:first-child { grid-column: 1 / -1 !important; min-height: 220px; background: var(--lk-ink) !important; color: var(--lk-bg) !important; } [data-look="acid"][data-look="acid"][data-look] .hub-doors > a:first-child * { color: var(--lk-bg) !important; }
[data-look="acid"] .hub-doors > a:first-child h2 { font-size: clamp(48px, 7vw, 104px) !important; text-transform: uppercase; letter-spacing: -.06em; }
[data-look="acid"] .hub-doors > a:not(:first-child) h2 { font-size: 22px !important; text-transform: uppercase; }
[data-look="acid"] .hub-doors > a:hover:not(:first-child) { background: var(--lk-acc) !important; color: #0a0a0a !important; } [data-look="acid"] .hub-doors > a:hover:not(:first-child) * { color: #0a0a0a !important; }
[data-look="acid"] .hub-top { gap: 0 !important; } [data-look="acid"] .hub-top > * { border-radius: 0 !important; }

/* Tactile: a keypad. Build a test is the master key across the top; six physical keys underneath */
[data-look="tactile"] .hub-doors { display: grid !important; grid-template-columns: repeat(6, 1fr) !important; grid-template-rows: auto !important; gap: 14px !important; padding: 14px; background: linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,.08)); border-radius: 16px; box-shadow: inset 0 3px 8px rgba(0,0,0,.4); }
[data-look="tactile"] .hub-doors > a { grid-column: span 2 !important; grid-row: auto !important; min-height: 130px; border-radius: 12px !important; transition: transform 70ms, box-shadow 70ms; }
[data-look="tactile"] .hub-doors > a:first-child { grid-column: 1 / -1 !important; min-height: 150px; }
[data-look="tactile"] .hub-doors > a:active { transform: translateY(4px); box-shadow: 0 1px 0 rgba(255,255,255,.4) inset, 0 1px 2px rgba(0,0,0,.4) !important; }

/* Manuscript: a table of contents with chapter numerals and dotted leaders */
[data-look="manuscript"] .hub-doors { display: flex !important; flex-direction: column; gap: 0; counter-reset: lkch; padding: 4px 0; }
[data-look="manuscript"] .hub-doors > a { counter-increment: lkch; flex-direction: row !important; align-items: baseline; gap: 14px; padding: 14px 6px !important; border: 0 !important; border-bottom: 1px dotted var(--lk-line) !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important; animation-name: lk-page; }
[data-look="manuscript"] .hub-doors > a::before { content: counter(lkch, upper-roman) "." / ""; width: 3ch; font: 600 20px var(--font-serif), serif; color: var(--lk-acc); }
[data-look="manuscript"][data-look="manuscript"][data-look="manuscript"][data-look] .hub-doors > a::after { display: none !important; }
[data-look="manuscript"] .hub-doors > a h2 { font-size: 26px !important; margin: 0 !important; border: 0 !important; } [data-look="manuscript"] .hub-doors > a p, [data-look="manuscript"] .hub-doors > a [class*="rotate"] { display: none; }
[data-look="manuscript"] .hub-doors > a > div { display: contents; } [data-look="manuscript"] .hub-doors > a > span:last-child { margin-left: auto; font-variant: small-caps; }
[data-look="manuscript"] .hub-doors > a:hover { background: color-mix(in srgb, var(--lk-acc) 8%, transparent) !important; }

/* Liquid: bubbles at different depths */
[data-look="liquid"] .hub-doors { gap: 20px !important; }
[data-look="liquid"] .hub-doors > a { border-radius: 40px !important; }
[data-look="liquid"] .hub-doors > a:nth-child(even) { margin-top: 18px; } [data-look="liquid"] .hub-doors > a:nth-child(3n) { animation-name: lk-melt, lk-spin, lk-float; animation-duration: .7s, 14s, 8s; animation-iteration-count: 1, infinite, infinite; animation-timing-function: cubic-bezier(.22,1,.36,1), linear, ease-in-out; }
}

/* ---------- RESULTS scoreboard and REVIEW: per-look dress that never changes box sizes (results must fit one screen) ---------- */
@media (min-width:1024px) {
[data-look="sticker"] .results-tile:nth-child(odd) { transform: rotate(-1.4deg); } [data-look="sticker"] .results-tile:nth-child(even) { transform: rotate(1.2deg); }
[data-look="sticker"] .results-stat:nth-child(odd) { transform: rotate(-1deg); } [data-look="sticker"] .results-stat:nth-child(even) { transform: rotate(1deg); }
[data-look="sticker"] .results-ring { filter: drop-shadow(5px 5px 0 var(--lk-ink)); }
[data-look="liquid"] .results-ring { filter: drop-shadow(0 18px 30px rgba(80,120,255,.35)); }
[data-look="liquid"] .results-tile, [data-look="liquid"] .results-stat { border-radius: 28px !important; backdrop-filter: blur(18px) saturate(1.5); }
[data-look="acid"] .results-ring { filter: grayscale(1) contrast(1.4); }
[data-look="acid"] .results-tile, [data-look="acid"] .results-stat { border-radius: 0 !important; border: 2px solid var(--lk-ink) !important; box-shadow: none !important; }
[data-look="acid"] .results-tile:nth-child(1) { background: var(--lk-acc) !important; } [data-look="acid"] .results-tile:nth-child(1) * { color: #0a0a0a !important; }
[data-look="tactile"] .results-tile, [data-look="tactile"] .results-stat { border-radius: 8px !important; box-shadow: inset 0 2px 5px rgba(0,0,0,.35), 0 1px 0 rgba(255,255,255,.5) !important; background: var(--lk-surf2) !important; }
[data-look="tactile"] .results-ring { filter: drop-shadow(0 3px 2px rgba(0,0,0,.35)); }
[data-look="terminal"] .results-body, [data-look="terminal"] .results-body * { font-family: var(--font-mono), ui-monospace, monospace !important; }
[data-look="terminal"] .results-tile, [data-look="terminal"] .results-stat { border-radius: 0 !important; border: 1px solid var(--lk-line) !important; background: transparent !important; box-shadow: none !important; }
[data-look="manuscript"] .results-body { font-family: var(--font-serif), Georgia, serif; }
[data-look="manuscript"] .results-tile, [data-look="manuscript"] .results-stat { border-radius: 2px !important; border: 0 !important; border-bottom: 1px double var(--lk-line) !important; background: transparent !important; box-shadow: none !important; }
[data-look="manuscript"] .results-ring { filter: sepia(.35); }
}
@media (min-width:640px) {
[data-look="sticker"] .review-tabs { border: 2px solid var(--lk-ink) !important; box-shadow: 4px 4px 0 var(--lk-ink); border-radius: 999px !important; }
[data-look="liquid"] .review-tabs { border-radius: 999px !important; backdrop-filter: blur(20px) saturate(1.6); }
[data-look="acid"] .review-tabs { border-radius: 0 !important; border: 2px solid var(--lk-ink) !important; }
[data-look="acid"] .review-title { font-size: clamp(40px, 5vw, 72px) !important; text-transform: uppercase; letter-spacing: -.06em; line-height: .9; }
[data-look="tactile"] .review-tabs { border-radius: 10px !important; box-shadow: inset 0 2px 6px rgba(0,0,0,.35) !important; }
[data-look="terminal"] .review-tabs { border-radius: 0 !important; }
[data-look="terminal"] .review-title::before { content: "$ ls " / ""; color: var(--lk-acc); } [data-look="terminal"] .review-title::after { content: "/" / ""; }
[data-look="manuscript"] .review-tabs { border-radius: 0 !important; border: 0 !important; border-bottom: 3px double var(--lk-line) !important; background: transparent !important; }
[data-look="manuscript"] .review-title { font-family: var(--font-serif), serif !important; font-style: italic; font-weight: 500 !important; }
}
html[data-in-exam]:is(""" + ALL + """) .today-root *, html[data-in-exam]:is(""" + ALL + """) .hub-root * { animation: none !important; }
@media (prefers-reduced-motion: reduce) { [data-look="liquid"] .today-top > *, [data-look="liquid"] .today-bottom > * { animation: none !important; } }
""")
open("app/looks-studio.css", "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
print("ok", sum(len(x) for x in out))
