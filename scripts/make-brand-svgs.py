"""Builds the RENYXERA brand SVGs (vector, so they are sharp at any size; the PNGs are rendered from them by scripts/render-brand.mjs).
R mark: owner's art, redrawn as vector. Tree mark: owner's art, with the gaps beside the stem filled with a faceted geometric fill
whose facets step between #3FCF95 and #0F6B4A."""
import os
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "brand")
INK, FOREST, MINT = "#04170f", "#067f58", "#4af5bf"

R_BODY = f'''<path d="M0 0H100V17C100 33 87 48 70 48H75C90 49 100 62 100 76V100H0Z" fill="{INK}"/>
<path d="M75 0H100V17C100 33 87 48 70 48H30C22 48 16 51 12 55L54 11C61 4 68 0 75 0Z" fill="{FOREST}"/>
<path d="M0 100V75C0 60 12 48 28 48H75L24 100Z" fill="{MINT}"/>'''
r_svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="RENYXERA">{R_BODY}</svg>\n'

# facets of the gap, from the stem (bright #3FCF95) out to the leaf and the corner (deep #0F6B4A)
P = {1:(40,50), 2:(46,50), 3:(46,66), 4:(36,64), 5:(46,82), 6:(30,80), 7:(46,100), 8:(20,100), 9:(0,100), 10:(10,90), 11:(0,60), 12:(30,50)}
F = [((12,2,3),"#3FCF95"),((1,3,4),"#37BE88"),((4,3,5),"#2FAB7C"),((4,5,6),"#289A71"),((6,5,7),"#208865"),((6,7,8),"#1A7959"),((10,6,8),"#15704F"),((10,8,9),"#0F6B4A"),((11,12,4),"#2FAB7C"),((11,4,10),"#1E8362"),((10,4,6),"#25936C"),((11,10,9),"#12684A")]
def pts(t): return " ".join(f"{P[i][0]},{P[i][1]}" for i in t)
facets = "\n".join(f'<polygon points="{pts(t)}" fill="{c}" stroke="{c}" stroke-width=".35" stroke-linejoin="round"/>' for t, c in F)
GAP = "M40 50V54C40 76 28 92 6 100H46V50Z"
LEAF = "M0 58C4 50 12 44 24 43.5C34 43 40 48 40 54C40 76 28 92 6 100H0Z"
tree_svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="RENYXERA Mentor">
<defs><clipPath id="g"><path d="{GAP}"/></clipPath></defs>
<rect width="100" height="100" fill="#03241a"/>
<g class="mentor-logo-star"><path d="M50 9L100 59H0Z" fill="{MINT}"/></g>
<g class="mentor-logo-body">
<g clip-path="url(#g)">{facets}</g>
<g transform="translate(100 0) scale(-1 1)"><g clip-path="url(#g)">{facets}</g></g>
<path d="M36 50C41 50 45 53 45 60V100H55V60C55 53 59 50 64 50Z" fill="{MINT}"/>
<path d="{LEAF}" fill="{FOREST}"/>
<path d="{LEAF}" transform="translate(100 0) scale(-1 1)" fill="{FOREST}"/>
</g>
</svg>
'''
open(os.path.join(OUT, "renyxera-mark.svg"), "w", encoding="utf-8").write(r_svg)
open(os.path.join(OUT, "mentor-mark.svg"), "w", encoding="utf-8").write(tree_svg)
print("ok")
