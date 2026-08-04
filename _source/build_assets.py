"""
Extracts and optimises website image assets from the supplied brochure PDF.

Source of truth: _source/Yojit Enterprises.pdf
Output:          public/images/**

Re-runnable. Every asset below is traceable to a PDF page + image xref so the
client can verify provenance. See README.md for the replacement checklist.
"""

import os
import subprocess
import sys

import pymupdf
from PIL import Image

PDF = "_source/Yojit Enterprises.pdf"
PUB = "public/images"

doc = pymupdf.open(PDF)

# xref -> soft-mask xref, so transparent artwork (logo, cut-outs) keeps its alpha
SMASK = {}
for _page in doc:
    for _img in _page.get_images(full=True):
        if _img[1]:
            SMASK[_img[0]] = _img[1]


def load(xref: int) -> Image.Image:
    pix = pymupdf.Pixmap(doc, xref)
    if pix.n - pix.alpha >= 4:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    if xref in SMASK:
        pix = pymupdf.Pixmap(pix, pymupdf.Pixmap(doc, SMASK[xref]))
    mode = "RGBA" if pix.alpha else "RGB"
    return Image.frombytes(mode, (pix.width, pix.height), pix.samples)


def trim_alpha(im: Image.Image, pad: int = 0) -> Image.Image:
    """Crop fully-transparent margins so logos sit flush in their container."""
    if im.mode != "RGBA":
        return im
    box = im.getchannel("A").point(lambda a: 255 if a > 6 else 0).getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop(
        (max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad))
    )


def trim_white(im: Image.Image, thresh: int = 246, pad: int = 2) -> Image.Image:
    """Crop near-white margins from logos supplied on a solid white background."""
    rgb = im.convert("RGB")
    mask = rgb.convert("L").point(lambda v: 0 if v >= thresh else 255)
    box = mask.getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop(
        (max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad))
    )


def save(im: Image.Image, rel: str, *, width: int | None = None, quality: int = 82,
         lossless: bool = False) -> None:
    """Write a WebP asset, downscaling only (never upscaling past source size)."""
    path = os.path.join(PUB, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if width and im.width > width:
        h = round(im.height * width / im.width)
        im = im.resize((width, h), Image.LANCZOS)
    kwargs = {"lossless": True} if lossless else {"quality": quality, "method": 6}
    im.save(path, "WEBP", **kwargs)
    print(f"  {rel:<58} {im.width}x{im.height}  {os.path.getsize(path) // 1024} KB")


# ---------------------------------------------------------------------------
# Logo  (PDF p.12, xref 759 — 1254x1254 with alpha, the highest-quality copy)
# ---------------------------------------------------------------------------
print("logo/")
logo = trim_alpha(load(759))
save(logo, "logo/yojit-enterprises-logo.webp", width=768, quality=90)
save(logo, "logo/yojit-enterprises-logo-sm.webp", width=256, quality=92)

# PNG fallbacks / favicon sources
os.makedirs("public/images/logo", exist_ok=True)
logo.resize((512, round(logo.height * 512 / logo.width)), Image.LANCZOS).save(
    "public/images/logo/yojit-enterprises-logo.png"
)

# ---------------------------------------------------------------------------
# Hero  (PDF p.1, xref 27 — pasteurisation skid, 1280x847, best photo in file)
# ---------------------------------------------------------------------------
print("hero/")
hero = load(27)
save(hero, "hero/milk-pasteurization-plant-hero.webp", width=1280, quality=84)

# ---------------------------------------------------------------------------
# Product photographs
# ---------------------------------------------------------------------------
print("products/")
PRODUCTS = [
    (289, "milk-pasteurization-plant.webp", 803),
    (290, "milk-pasteurization-skid.webp", 798),
    (352, "paneer-processing-plant.webp", 502),
    (353, "dairy-products-range.webp", 610),
    (407, "milk-storage-silos.webp", 667),
    (463, "cip-system.webp", 600),
    (518, "packaging-machine.webp", 415),
    (574, "stainless-steel-pipeline.webp", 698),
    (575, "pipeline-valve-manifold.webp", 716),
    (576, "pipeline-fabrication-spools.webp", 542),
]
for xref, name, w in PRODUCTS:
    im = load(xref)
    if im.mode == "RGBA":  # p.8 packaging shot is cut out on white
        bg = Image.new("RGB", im.size, "white")
        bg.paste(im, mask=im.getchannel("A"))
        im = bg
    save(im, f"products/{name}", width=w, quality=84)

# Automation & electrical: cropped from the p.4 skid photo, which shows the
# PLC/MCC control panel in full. Same source photo, framed on the panel.
panel = load(290).crop((330, 20, 798, 475))
save(panel, "products/control-panel-automation.webp", quality=84)

# ---------------------------------------------------------------------------
# SS304 / SS316 dairy fittings  (PDF p.10, xrefs 631-645)
# ---------------------------------------------------------------------------
print("products/fittings/")
FITTINGS = {
    631: "bend-90-degree-long-radius",
    632: "bend-90-degree-tc-ends",
    633: "u-bend-180-degree-tc",
    634: "equal-tee",
    635: "u-bend-180-degree",
    636: "tee-with-tc-ferrules",
    637: "cross-fitting",
    638: "tc-ferrule",
    639: "tc-ferrule-flange",
    640: "threaded-tc-adapter",
    641: "tc-clamp",
    642: "sight-glass",
    643: "stainless-steel-tubes",
    644: "lateral-y-tee",
    645: "concentric-reducer",
}
for xref, name in FITTINGS.items():
    im = trim_white(load(xref).convert("RGB"))
    save(im, f"products/fittings/{name}.webp", width=520, quality=86)

# ---------------------------------------------------------------------------
# Customer / industry logos  (PDF p.11)
# Third-party trademarks. Publish only with written permission — see README.
# ---------------------------------------------------------------------------
print("customers/")
CUSTOMERS = {
    710: "real-dairy",
    712: "krishna-milk",
    713: "odisha-dairy",
    714: "nature-delight",
    715: "govind-milk",
    716: "nandini",
    717: "lactalis-india",
    719: "anik",
    720: "gokul",
    721: "warana",
    722: "shivprasad-dairy-foods",
    724: "dilicia",
    725: "mother-dairy",
    727: "amul",
    729: "cream-bell",
    730: "prabhat",
    731: "bossqueen",
    732: "daivatam",
    733: "granaducas",
    734: "rufil",
    735: "dairy-power",
    736: "goma",
    737: "kelvion",
    738: "omfed",
    739: "yashwant",
    740: "dairylane",
    741: "mauli-milk",
    743: "hamba",
    744: "patanjali",
    745: "id-fresh",
}
# Two logos were placed in the brochure as screenshots of transparent artwork,
# so the grey/white "transparency checkerboard" is baked into their pixels.
# Flattening that neutral light-grey band to white removes the artefact without
# touching the logos' own colours (yellow, brown, teal). Higher-quality
# originals should still be requested from the client — see README.
DECHECKER = {741, 745}


def flatten_checkerboard(im: Image.Image) -> Image.Image:
    """Replaces the near-neutral light-grey checker squares with pure white."""
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b = px[x, y][:3]
            lo, hi = min(r, g, b), max(r, g, b)
            if hi - lo <= 14 and 188 <= lo <= 252:
                px[x, y] = (255, 255, 255)
    return im


for xref, name in CUSTOMERS.items():
    im = load(xref)
    if im.mode == "RGBA":
        im = trim_alpha(im)
        bg = Image.new("RGB", im.size, "white")
        bg.paste(im, mask=im.getchannel("A"))
        im = bg
    else:
        im = im.convert("RGB")
        if xref in DECHECKER:
            im = flatten_checkerboard(im)
            # The same screenshots carry a thin dark frame around the artwork.
            # Shave a few pixels off each edge so no stray rule reaches the grid.
            inset = 4
            im = im.crop((inset, inset, im.width - inset, im.height - inset))
        im = trim_white(im)
    save(im, f"customers/{name}.webp", width=360, quality=88)

# ---------------------------------------------------------------------------
# Certification / origin marks  (PDF p.12)
# Publish only against current documentary proof — see README.
# ---------------------------------------------------------------------------
print("certifications/")
save(trim_white(load(775).convert("RGB")), "certifications/iso-9001-2015.webp",
     width=240, quality=90)
save(trim_alpha(load(790)), "certifications/make-in-india.webp", width=340,
     quality=90)

# ---------------------------------------------------------------------------
# Open Graph card: hero photo + navy scrim, composed at build time
# ---------------------------------------------------------------------------
print("og/")
og = load(27).convert("RGB").resize((1200, 794), Image.LANCZOS).crop((0, 47, 1200, 677))
scrim = Image.new("RGB", og.size, (1, 34, 69))
og = Image.blend(og, scrim, 0.55)
save(og, "og/og-default.webp", quality=86)
og.save("public/images/og/og-default.jpg", "JPEG", quality=88)
print(f"  og/og-default.jpg{'':<41} {og.width}x{og.height}"
      f"  {os.path.getsize('public/images/og/og-default.jpg') // 1024} KB")

print("\nDone.")
