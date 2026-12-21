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

# Mentor mark (13 Dec 2026): a four-petal leaf pinwheel, drawn from the R's two greens (no sparkle, no speech bubble, no gradient). Two mint petals and two forest
# petals turn around a small open centre on the deep ink tile; in the app the petals open and turn like an aperture while the Mentor works.
PET = "M52 48C52 28 66 16 84 16V48Z"
tree_svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="RENYXERA Mentor">
<path class="mentor-logo-petal p1" style="--dx:1;--dy:-1" transform="rotate(0 50 50)" d="M52 48C52 28 66 16 84 16V48Z" fill="#4af5bf" stroke="#063d2a" stroke-width="3" stroke-linejoin="round"/><path class="mentor-logo-petal p2" style="--dx:1;--dy:1" transform="rotate(90 50 50)" d="M52 48C52 28 66 16 84 16V48Z" fill="#067f58" stroke="#063d2a" stroke-width="3" stroke-linejoin="round"/><path class="mentor-logo-petal p3" style="--dx:-1;--dy:1" transform="rotate(180 50 50)" d="M52 48C52 28 66 16 84 16V48Z" fill="#4af5bf" stroke="#063d2a" stroke-width="3" stroke-linejoin="round"/><path class="mentor-logo-petal p4" style="--dx:-1;--dy:-1" transform="rotate(270 50 50)" d="M52 48C52 28 66 16 84 16V48Z" fill="#067f58" stroke="#063d2a" stroke-width="3" stroke-linejoin="round"/>
</svg>
'''
open(os.path.join(OUT, "renyxera-mark.svg"), "w", encoding="utf-8").write(r_svg)
open(os.path.join(OUT, "mentor-mark.svg"), "w", encoding="utf-8").write(tree_svg)
print("ok")
