"""
Generates favicon / app-icon assets from the company logo.

Two different crops, because one image cannot serve both sizes:

  - Large icons (180px, 512px) use the "YOJIT" wordmark band from the badge.
    At that size all five letters and the milk-drop motif stay readable.

  - The 16-32px favicon uses a white "Y" monogram silhouetted on brand navy.
    The wordmark itself is navy blue, so shrinking it onto a navy tile produced
    navy-on-navy mush; taking the letter's alpha channel and painting it white
    keeps the mark crisp down to 16px, which is the size that actually appears
    in a browser tab.

Outputs (Next.js serves these from /public automatically):
    public/favicon.ico     16 / 32 / 48 / 64 px  — white Y monogram
    public/icon.png        512 px                — wordmark
    public/apple-icon.png  180 px                — wordmark
"""

import os

from PIL import Image

SRC = "public/images/logo/yojit-enterprises-logo.png"
NAVY = (1, 34, 69)

logo = Image.open(SRC).convert("RGBA")
w, h = logo.size

# The "YOJIT" wordmark band: full width, roughly 40%-65% down the square badge.
band = logo.crop((int(w * 0.04), int(h * 0.40), int(w * 0.96), int(h * 0.65)))

# The leading "Y" alone, for the small favicon.
letter_y = logo.crop((int(w * 0.05), int(h * 0.415), int(w * 0.22), int(h * 0.625)))


def tile_from(art: Image.Image, size: int, coverage: float) -> Image.Image:
    """Centres `art` on a navy square, scaled to `coverage` of the tile width."""
    tile = Image.new("RGBA", (size, size), NAVY + (255,))
    target_w = max(1, int(size * coverage))
    scaled = art.resize(
        (target_w, max(1, round(art.height * target_w / art.width))), Image.LANCZOS
    )
    tile.alpha_composite(scaled, ((size - scaled.width) // 2, (size - scaled.height) // 2))
    return tile


def monogram(size: int) -> Image.Image:
    """White 'Y' silhouette on navy — legible at favicon sizes."""
    # Trim to the letter's own ink, then use its alpha as a stencil for white.
    alpha = letter_y.getchannel("A")
    box = alpha.point(lambda a: 255 if a > 40 else 0).getbbox()
    glyph_alpha = alpha.crop(box) if box else alpha

    target_h = max(1, int(size * 0.62))
    target_w = max(1, round(glyph_alpha.width * target_h / glyph_alpha.height))
    glyph_alpha = glyph_alpha.resize((target_w, target_h), Image.LANCZOS)

    white = Image.new("RGBA", glyph_alpha.size, (255, 255, 255, 255))
    white.putalpha(glyph_alpha)

    tile = Image.new("RGBA", (size, size), NAVY + (255,))
    tile.alpha_composite(
        white, ((size - target_w) // 2, (size - target_h) // 2)
    )
    return tile


os.makedirs("public", exist_ok=True)

tile_from(band, 512, 0.86).save("public/icon.png")
tile_from(band, 180, 0.86).convert("RGB").save("public/apple-icon.png")

monogram(256).save(
    "public/favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
)

for path in ("public/favicon.ico", "public/icon.png", "public/apple-icon.png"):
    print(f"  {path:<28} {os.path.getsize(path) // 1024} KB")
