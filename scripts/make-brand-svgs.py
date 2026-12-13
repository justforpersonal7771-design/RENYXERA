"""Builds the RENYXERA brand SVGs (vector, so they are sharp at any size; the PNGs are rendered from them by scripts/render-brand.mjs).
R mark: owner's art, redrawn as vector. Tree mark: owner's art, with the gaps beside the stem filled with a faceted geometric fill
in plain #3FCF95."""
import os
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "brand")
INK, FOREST, MINT = "#04170f", "#067f58", "#4af5bf"

R_BODY = f'''<path d="M0 0H100V17C100 33 87 48 70 48H75C90 49 100 62 100 76V100H0Z" fill="{INK}"/>
<path d="M75 0H100V17C100 33 87 48 70 48H30C22 48 16 51 12 55L54 11C61 4 68 0 75 0Z" fill="{FOREST}"/>
<path d="M0 100V75C0 60 12 48 28 48H75L24 100Z" fill="{MINT}"/>'''
r_svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="RENYXERA">{R_BODY}</svg>\n'

# the gaps beside the stem are one the same mint as the arrow-head (owner, 13 Dec 2026: one flat colour)
facets = '<rect x="0" y="50" width="46" height="50" fill="#4af5bf"/>'
GAP = "M40 50V54C40 76 28 92 6 100H46V50Z"
LEAF = "M0 58C4 50 12 44 24 43.5C34 43 40 48 40 54C40 76 28 92 6 100H0Z"
tree_svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="RENYXERA Mentor">
<defs><clipPath id="g"><path d="{GAP}"/></clipPath><clipPath id="m"><path d="M50 9L100 59V100H0V59Z"/></clipPath></defs>
<rect width="100" height="100" fill="#03241a"/>
<g class="mentor-logo-star"><path d="M50 9L100 59H0Z" fill="{MINT}"/></g>
<g class="mentor-logo-body">
<g clip-path="url(#g)">{facets}</g>
<g transform="translate(100 0) scale(-1 1)"><g clip-path="url(#g)">{facets}</g></g>
<path d="M36 50C41 50 45 53 45 60V100H55V60C55 53 59 50 64 50Z" fill="{MINT}"/>
<g class="mentor-logo-lines" clip-path="url(#m)" fill="none" stroke="#067f58" stroke-width="1.3" stroke-linejoin="miter" opacity=".55"><path d="M0 70L50 20L100 70 M0 81L50 31L100 81 M0 92L50 42L100 92 M0 103L50 53L100 103 M0 114L50 64L100 114 M0 125L50 75L100 125"/></g>
<path d="{LEAF}" fill="{FOREST}"/>
<path d="{LEAF}" transform="translate(100 0) scale(-1 1)" fill="{FOREST}"/>
</g>
</svg>
'''
open(os.path.join(OUT, "renyxera-mark.svg"), "w", encoding="utf-8").write(r_svg)
open(os.path.join(OUT, "mentor-mark.svg"), "w", encoding="utf-8").write(tree_svg)
print("ok")
