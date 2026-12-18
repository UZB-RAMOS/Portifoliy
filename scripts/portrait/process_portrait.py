"""
Portret rasmidan sayt uchun fonsiz portret va ulashish rasmini tayyorlaydi.

Kirish:  assets-src/portrait-original.jpg  (oq studiya fonidagi rasm)
Chiqish: public/portrait/portrait.webp      (fonsiz rang, RGBA — "Men haqimda" sahifasida)
         public/portrait/portrait-sm.webp   (kichik nusxa)
         public/og-image.jpg                (ijtimoiy tarmoq ko'rinishi, 1200x630)

Ishga tushirish (loyiha ildizidan):
    python scripts/portrait/process_portrait.py [--debug <papka>]
    python scripts/portrait/process_portrait.py --og-only   # faqat og-image.jpg ni qayta chizish

Hech qanday tashqi model yoki internet kerak emas: fon OpenCV GrabCut bilan ajratiladi.
Boshqa rasm qo'ysangiz, HINTS ichidagi koordinatalarni moslang.
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets-src" / "portrait-original.jpg"
OUT = ROOT / "public" / "portrait"

# Avtomatik ajratish adashadigan joylar uchun qo'lda ko'rsatmalar (asl rasm koordinatalari).
HINTS = {
    # Oq ko'ylak yoqasi fonga tegib turadi — uni majburan "odam" deb belgilaymiz.
    "fg": [
        [(440, 345), (470, 325), (492, 316), (498, 340), (497, 380), (485, 405), (445, 405), (430, 375)],
    ],
    # Qo'l va tana orasidan ko'rinib turgan oq fon bo'laklari.
    "bg": [
        [(610, 636), (626, 685), (602, 706), (600, 690), (603, 655)],  # tirsak va tana orasi
        [(259, 978), (264, 978), (267, 1062), (262, 1062)],  # chap qo'l va shim orasi
        [(227, 1021), (238, 1017), (242, 1030), (242, 1045), (233, 1047), (226, 1040)],  # barmoqlar orasi
        [(429, 1099), (448, 1152), (418, 1152)],  # oyoqlar orasi
    ],
}


def polygon_mask(shape, polys) -> np.ndarray:
    m = np.zeros(shape, np.uint8)
    for p in polys:
        cv2.fillPoly(m, [np.array(p, np.int32)], 1)
    return m.astype(bool)


def log(msg: str) -> None:
    print(f"[portrait] {msg}")


def background_model(img: np.ndarray) -> np.ndarray:
    """Chet piksellaridan silliq (kvadratik) fon modelini quradi."""
    h, w, _ = img.shape
    ys, xs = np.mgrid[0:h, 0:w]
    border = np.zeros((h, w), bool)
    b = 10
    border[:b, :] = True
    border[:, :b] = True
    border[:, -b:] = True
    border[-b:, : w // 5] = True
    border[-b:, -w // 5 :] = True
    lum = img.mean(axis=2)
    sel = border & (lum > 200)
    x = xs[sel] / w
    y = ys[sel] / h
    A = np.stack([np.ones_like(x), x, y, x * x, y * y, x * y], axis=1)
    model = np.zeros_like(img, dtype=np.float32)
    Xf = xs / w
    Yf = ys / h
    Afull = np.stack([np.ones_like(Xf), Xf, Yf, Xf * Xf, Yf * Yf, Xf * Yf], axis=-1)
    for c in range(3):
        coef, *_ = np.linalg.lstsq(A, img[..., c][sel], rcond=None)
        model[..., c] = Afull @ coef
    return model


def largest_component(mask: np.ndarray) -> np.ndarray:
    n, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
    if n <= 1:
        return mask
    idx = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    return labels == idx


def fill_holes(mask: np.ndarray) -> np.ndarray:
    """Chetga tegmaydigan teshiklarni to'ldiradi."""
    inv = (~mask).astype(np.uint8)
    n, labels = cv2.connectedComponents(inv, connectivity=4)
    h, w = mask.shape
    edge_labels = set(np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]])))
    out = mask.copy()
    for lab in range(1, n):
        if lab not in edge_labels:
            out[labels == lab] = True
    return out


def segment(img: np.ndarray, bg: np.ndarray) -> np.ndarray:
    dist = np.linalg.norm(img - bg, axis=2)
    h, w = dist.shape

    # Chetga ulangan, fonga yaqin piksellar = fon.
    near = (dist < 16).astype(np.uint8)
    n, labels = cv2.connectedComponents(near, connectivity=4)
    border_labels = set(np.unique(np.concatenate([labels[0], labels[:, 0], labels[:, -1], labels[-1, : w // 5], labels[-1, -w // 5 :]])))
    border_labels.discard(0)
    bg_conn = np.isin(labels, list(border_labels))

    gc = np.full((h, w), cv2.GC_PR_FGD, np.uint8)
    gc[bg_conn] = cv2.GC_PR_BGD
    sure_bg = bg_conn & (dist < 7)
    sure_bg = cv2.erode(sure_bg.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
    gc[sure_bg] = cv2.GC_BGD
    fg0 = ~bg_conn
    sure_fg = cv2.erode(fg0.astype(np.uint8), np.ones((15, 15), np.uint8)).astype(bool)
    gc[sure_fg] = cv2.GC_FGD
    hint_fg = polygon_mask((h, w), HINTS["fg"])
    hint_bg = polygon_mask((h, w), HINTS["bg"])
    gc[hint_fg] = cv2.GC_FGD
    gc[hint_bg] = cv2.GC_BGD

    bgd = np.zeros((1, 65), np.float64)
    fgd = np.zeros((1, 65), np.float64)
    img8 = np.clip(img, 0, 255).astype(np.uint8)
    cv2.grabCut(img8, gc, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    mask = (gc == cv2.GC_FGD) | (gc == cv2.GC_PR_FGD)
    mask = largest_component(mask)
    mask = fill_holes(mask)
    # Mayda tishlarni tekislash (kichik yadro: tor fon yoriqlarini yopib qo'ymaslik uchun)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    mask = cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_OPEN, k).astype(bool)
    mask = cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_CLOSE, k).astype(bool)
    mask |= hint_fg
    mask &= ~hint_bg
    return largest_component(mask)


def soft_alpha(img: np.ndarray, bg: np.ndarray, mask: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Chegara zonasida alfa-ni rang ayirmasidan hisoblaydi va oq hoshiyani tozalaydi."""
    m8 = mask.astype(np.uint8)
    inner = cv2.erode(m8, np.ones((5, 5), np.uint8)).astype(bool)
    outer = cv2.dilate(m8, np.ones((5, 5), np.uint8)).astype(bool)
    band = outer & ~inner

    # Mahalliy oldingi fon (foreground) rangi: ichki piksellarning normallashgan xiralashuvi
    wgt = inner.astype(np.float32)
    num = cv2.GaussianBlur(img * wgt[..., None], (0, 0), 6)
    den = cv2.GaussianBlur(wgt, (0, 0), 6)[..., None]
    F = num / np.maximum(den, 1e-4)
    F = np.where(den > 1e-3, F, img)

    d = F - bg
    denom = np.sum(d * d, axis=2)
    a_est = np.sum((img - bg) * d, axis=2) / np.maximum(denom, 1e-3)
    a_est = np.clip(a_est, 0, 1)
    reliable = denom > 40 * 40  # oldingi rang fondan yetarlicha farq qilsa
    hard_soft = cv2.GaussianBlur(mask.astype(np.float32), (0, 0), 1.1)

    alpha = np.where(inner, 1.0, 0.0).astype(np.float32)
    alpha = np.where(band, np.where(reliable, 0.5 * a_est + 0.5 * hard_soft, hard_soft), alpha)
    alpha = np.clip(alpha, 0, 1)

    # Rangni fondan "ajratish": C = (I - (1-a)B) / a
    a3 = alpha[..., None]
    C = (img - (1 - a3) * bg) / np.maximum(a3, 1e-3)
    C = np.where(a3 > 0.25, C, F)
    C = np.where(band[..., None], np.clip(C, 0, 255), img)
    return alpha, C


# Sayt palitrasi (src/index.css bilan bir xil)
INK = (14, 16, 19)  # #0E1013
FG = (242, 244, 247)  # #F2F4F7
MUTED = (152, 161, 172)  # #98A1AC
ACCENT = (143, 161, 179)  # #8FA1B3


def make_og(rgba: Image.Image, out: Path) -> None:
    from PIL import ImageFilter

    W, H = 1200, 630
    og = Image.new("RGB", (W, H), INK)
    # Portret ortida yumshoq po'lat-ko'k nur
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse((740, 30, 1200, 520), fill=64)
    glow = glow.filter(ImageFilter.GaussianBlur(100))
    og = Image.composite(Image.new("RGB", (W, H), ACCENT), og, glow)

    p = rgba.copy()
    scale = 600 / p.height
    p = p.resize((int(p.width * scale), 600), Image.LANCZOS)
    # pastki qismini fonga singdirish
    a = np.asarray(p.split()[-1]).astype(np.float32)
    fade = np.clip((p.height - np.arange(p.height)) / 160.0, 0, 1)[:, None]
    p.putalpha(Image.fromarray((a * fade).astype(np.uint8)))
    og.paste(p, (975 - p.width // 2, 40), p)

    draw = ImageDraw.Draw(og)
    fonts = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
    try:
        serif = ImageFont.truetype(str(fonts / "georgia.ttf"), 76)
        sans = ImageFont.truetype(str(fonts / "segoeui.ttf"), 29)
        sans_b = ImageFont.truetype(str(fonts / "segoeuib.ttf"), 25)
    except OSError:
        serif = sans = sans_b = ImageFont.load_default()
    draw.text((80, 128), "Portfolio", font=sans_b, fill=ACCENT)
    draw.text((80, 190), "Javohirbek", font=serif, fill=FG)
    draw.text((80, 278), "G\u2018iyosov", font=serif, fill=FG)
    draw.line((82, 392, 142, 392), fill=ACCENT, width=2)
    draw.text((82, 414), "Frontend Developer  /  React  /  AI Engineering", font=sans, fill=MUTED)
    og.save(out, quality=88)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--debug", type=Path, default=None)
    ap.add_argument("--og-only", action="store_true", help="mavjud portrait.webp dan faqat og-image.jpg ni chizish")
    args = ap.parse_args()

    if args.og_only:
        make_og(Image.open(OUT / "portrait.webp").convert("RGBA"), ROOT / "public" / "og-image.jpg")
        log("og-image.jpg yangilandi")
        return

    OUT.mkdir(parents=True, exist_ok=True)
    img = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float32)
    h, w, _ = img.shape
    log(f"manba {w}x{h}")

    bg = background_model(img)
    mask = segment(img, bg)
    alpha, color = soft_alpha(img, bg, mask)

    ys, xs = np.where(alpha > 0.02)
    pad = 28
    x0 = max(int(xs.min()) - pad, 0)
    x1 = min(int(xs.max()) + pad, w)
    y0 = max(int(ys.min()) - pad, 0)
    y1 = h  # pastki qism kadr chetida kesilgan, shuning uchun oxirigacha
    # Kenglikni juft songa keltirish
    if (x1 - x0) % 2:
        x1 -= 1
    log(f"kesim x={x0}..{x1} y={y0}..{y1} -> {x1 - x0}x{y1 - y0}")

    rgba = np.dstack([np.clip(color, 0, 255), alpha * 255]).astype(np.uint8)[y0:y1, x0:x1]
    portrait = Image.fromarray(rgba, "RGBA")
    portrait.save(OUT / "portrait.webp", quality=90, method=6)
    sm = portrait.resize((portrait.width // 2, portrait.height // 2), Image.LANCZOS)
    sm.save(OUT / "portrait-sm.webp", quality=88, method=6)

    make_og(portrait, ROOT / "public" / "og-image.jpg")

    if args.debug:
        args.debug.mkdir(parents=True, exist_ok=True)
        dark = np.full_like(img, 19)
        comp = (color * alpha[..., None] + dark * (1 - alpha[..., None])).astype(np.uint8)
        Image.fromarray(comp[y0:y1, x0:x1]).save(args.debug / "cutout_on_dark.png")
        log(f"debug -> {args.debug}")

    for f in sorted(OUT.iterdir()):
        log(f"{f.name}: {f.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
