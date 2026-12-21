"""Generate the social cards (public/og/*.png, og/share, og/result) and the round branch badges (public/brand/branch/*.png).
Swiss Poster look to match the app: paper ground, ink panel, forest and mint, square corners, offset ink shadows, mono labels.
Run: python scripts/make-og.py   (fonts in scripts/fonts, mark in public/brand/renyxera-mark-1920.png)"""
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
FD = "scripts/fonts/"
PAPER, PAPER2 = (240, 238, 227), (251, 250, 242)
INK, FOREST, MINT, MUTED = (14, 26, 20), (15, 107, 74), (74, 245, 191), (70, 84, 76)
DEEP = (4, 23, 15)

def var(path, sz, axes):
    f = ImageFont.truetype(FD + path, sz); f.set_variation_by_axes(axes); return f
brico = lambda sz, w=800: var("Bricolage.ttf", sz, [min(96, max(12, sz // 2)), w, 100])
manrope = lambda sz, w=600: var("Manrope.ttf", sz, [w])
mono = lambda sz, w=600: var("JetBrainsMono.ttf", sz, [w])
bruno = lambda sz: ImageFont.truetype(FD + "BrunoAceSC-Regular.ttf", sz)
MARK = Image.open("public/brand/renyxera-mark-1920.png").convert("RGBA")

# slug: (title, subtitle, code on cards, short paper code, questions, years)
BR = {
    "gate-cse": ("GATE CS 2027", "Computer Science & IT", "CSIT", "CS", "975", "2017-2026"),
    "gate-ece": ("GATE ECE 2027", "Electronics & Communication", "EC", "EC", "390", "2021-2026"),
    "gate-ee": ("GATE EE 2027", "Electrical Engineering", "EE", "EE", "390", "2021-2026"),
    "gate-me": ("GATE ME 2027", "Mechanical Engineering", "ME", "ME", "520", "2021-2026"),
    "gate-ce": ("GATE Civil 2027", "Civil Engineering", "CE", "CE", "780", "2021-2026"),
    "gate-da": ("GATE DA 2027", "Data Science & AI", "DA", "DA", "195", "2024-2026"),
}

def mark(h):
    return MARK.resize((h, h), Image.LANCZOS)

def lockup(im, x, y, h, dark_bg=False):
    """Mark + RENYXERA set in the brand face (ERA in forest or mint)."""
    if dark_bg:  # the mark has a dark body, so on an ink ground it sits on a paper tile
        ImageDraw.Draw(im).rectangle((x - 8, y - 8, x + h + 8, y + h + 8), fill=PAPER)
    im.alpha_composite(mark(h), (x, y))
    f = bruno(int(h * 0.62)); d = ImageDraw.Draw(im)
    tx = x + h + int(h * 0.22); ty = y + int(h * 0.17)
    d.text((tx, ty), "RENYX", font=f, fill=(240, 238, 227) if dark_bg else INK)
    d.text((tx + d.textlength("RENYX", font=f), ty), "ERA", font=f, fill=MINT if dark_bg else FOREST)

def offset_box(d, box, fill, outline=INK, shadow=INK, off=6, width=2):
    x0, y0, x1, y1 = box
    d.rectangle((x0 + off, y0 + off, x1 + off, y1 + off), fill=shadow)
    d.rectangle(box, fill=fill, outline=outline, width=width)

def chip(d, x, y, text, solid=False, size=18):
    f = mono(size, 700); w = int(d.textlength(text, font=f)) + 36; h = 46
    offset_box(d, (x, y, x + w, y + h), fill=FOREST if solid else PAPER2, off=4)
    d.text((x + w // 2, y + h // 2 + 1), text, font=f, fill=(255, 255, 255) if solid else INK, anchor="mm")
    return x + w + 22

def panel_branch(im, code, qs, years):
    """Right-hand ink panel: the paper code, big."""
    d = ImageDraw.Draw(im)
    px = 800
    d.rectangle((px, 0, W, H), fill=DEEP)
    d.rectangle((px, 0, W, 14), fill=FOREST)
    d.text((px + 44, 64), "YOUR PAPER", font=mono(18, 700), fill=MINT)
    d.text((px + 40, 112), code, font=brico(210 if len(code) < 4 else 150, 800), fill=(240, 238, 227))
    d.line((px + 44, 410, W - 44, 410), fill=(240, 238, 227), width=2)
    d.text((px + 44, 436), qs, font=brico(64, 800), fill=MINT)
    d.text((px + 44, 512), "OFFICIAL QUESTIONS", font=mono(16, 700), fill=(240, 238, 227))
    d.text((px + 44, 544), years, font=mono(16, 500), fill=(170, 190, 178))

def panel_all(im):
    """Default card: every paper as a square tile."""
    d = ImageDraw.Draw(im)
    px = 800
    d.rectangle((px, 0, W, H), fill=DEEP)
    d.rectangle((px, 0, W, 14), fill=FOREST)
    d.text((px + 44, 52), "SIX PAPERS", font=mono(18, 700), fill=MINT)
    tw, th, gx, gy = 150, 150, 26, 26
    for i, (slug, v) in enumerate(BR.items()):
        x = px + 44 + (i % 2) * (tw + gx); y = 112 + (i // 2) * (th + gy)
        d.rectangle((x, y, x + tw, y + th), outline=(240, 238, 227), width=2)
        d.text((x + tw // 2, y + th // 2 - 8), v[2], font=brico(54 if len(v[2]) < 4 else 40, 800), fill=MINT, anchor="mm")
        d.text((x + tw // 2, y + th - 24), "GATE", font=mono(14, 700), fill=(170, 190, 178), anchor="mm")

def base_card():
    im = Image.new("RGBA", (W, H), PAPER + (255,)); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 799, 14), fill=FOREST)
    lockup(im, 64, 48, 64)
    d.text((64 + 64 + 18, 120), "A NEW ERA OF INTELLIGENT LEARNING", font=mono(13, 600), fill=MUTED)
    return im, d

def branch_card(slug, share=False):
    t, sub, code, short, qs, years = BR[slug]
    im, d = base_card()
    d.text((60, 178), t, font=brico(84 if len(t) < 14 else 76, 800), fill=INK)
    d.text((64, 292), sub, font=manrope(34, 700), fill=FOREST)
    if not share:
        x = chip(d, 64, 440, "2,400+ OFFICIAL PYQS"); chip(d, x, 440, "AI MENTOR", solid=True)
        d.text((64, 556), "gate.renyxera.workers.dev", font=mono(20, 600), fill=INK)
    panel_branch(im, code, qs, years)
    os.makedirs("public/og/share", exist_ok=True)
    im.convert("RGB").save(f"public/og/share/{slug}.png" if share else f"public/og/{slug}.png", optimize=True)

def default_card(out, custom=False):
    im, d = base_card()
    d.text((60, 178), "GATE 2027", font=brico(112, 800), fill=INK)
    d.text((64, 322), "PYQs, mocks and an AI mentor", font=manrope(36, 700), fill=FOREST)
    if not custom:
        x = chip(d, 64, 440, "PRACTISE FREE"); chip(d, x, 440, "UPGRADE WHEN READY", solid=True)
    d.text((64, 556), "gate.renyxera.workers.dev", font=mono(20, 600), fill=INK)
    panel_all(im)
    im.convert("RGB").save(out, optimize=True)

def result_base(slug):
    """Portrait 1080x1350 base for the share-result image. The app draws the title, branch line, score tiles and name on top
    (components/share/share-result-button.tsx): the ink header holds the lockup and the paper code, everything below is paper."""
    RW, RH = 1080, 1350
    t, sub, code, short, qs, years = BR[slug]
    im = Image.new("RGBA", (RW, RH), PAPER + (255,)); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, RW, 250), fill=DEEP); d.rectangle((0, 250, RW, 262), fill=FOREST)
    lockup(im, 80, 84, 80, dark_bg=True)
    d.text((RW - 72, 170), code, font=brico(150 if len(code) < 4 else 112, 800), fill=MINT, anchor="rm")
    d.text((RW - 72, 56), "YOUR PAPER", font=mono(18, 700), fill=(170, 190, 178), anchor="rm")
    d.text((72, 1268), "gate.renyxera.workers.dev", font=mono(28, 600), fill=INK)
    os.makedirs("public/og/result", exist_ok=True)
    im.convert("RGB").save(f"public/og/result/{slug}.png", optimize=True)

def badge(code, size):
    """Round branch badge: ink disc, mint ring, the mark, GATE + code."""
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.ellipse((0, 0, S - 1, S - 1), fill=DEEP + (255,))
    d.ellipse((S * .03, S * .03, S * .97, S * .97), outline=MINT + (255,), width=max(4, S // 60))
    m = int(S * .40); im.alpha_composite(MARK.resize((m, m), Image.LANCZOS), ((S - m) // 2, int(S * .17)))
    d.text((S // 2, int(S * .70)), "GATE", font=bruno(int(S * .085)), fill=PAPER + (255,), anchor="mm")
    d.text((S // 2, int(S * .82)), code, font=bruno(int(S * .115)), fill=MINT + (255,), anchor="mm")
    return im.resize((size, size), Image.LANCZOS)

os.makedirs("public/og", exist_ok=True); os.makedirs("public/brand/branch", exist_ok=True)
for slug, v in BR.items():
    branch_card(slug); branch_card(slug, share=True); result_base(slug)
    badge(v[2], 512).save(f"public/brand/branch/{slug}.png", optimize=True)
default_card("public/og/default.png")
default_card("public/og/custom-base.png", custom=True)
print("done")
