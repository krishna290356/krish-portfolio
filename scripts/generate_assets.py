from __future__ import annotations

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

PRIMARY = (37, 99, 235)
PRIMARY_HOVER = (59, 130, 246)
ACCENT = (34, 211, 238)
MIDNIGHT = (3, 7, 18)
SURFACE = (8, 17, 31)
SURFACE_HOVER = (13, 27, 47)
SLATE = (148, 163, 184)
WHITE = (248, 250, 252)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
    ]
    for candidate in candidates:
        path = Path(candidate)
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def gradient(size: tuple[int, int], accent: tuple[int, int, int]) -> Image.Image:
    width, height = size
    image = Image.new("RGB", size, MIDNIGHT)
    pixels = image.load()
    for y in range(height):
        for x in range(width):
            vx = x / width
            vy = y / height
            glow = max(0, 1 - ((vx - 0.72) ** 2 + (vy - 0.28) ** 2) * 5)
            cyan_glow = max(0, 1 - ((vx - 0.18) ** 2 + (vy - 0.82) ** 2) * 7)
            base = int(8 + 18 * vy)
            r = min(255, int(base + accent[0] * glow * 0.34 + ACCENT[0] * cyan_glow * 0.12))
            g = min(255, int(base + accent[1] * glow * 0.27 + ACCENT[1] * cyan_glow * 0.18))
            b = min(255, int(base + accent[2] * glow * 0.34 + ACCENT[2] * cyan_glow * 0.18))
            pixels[x, y] = (r, g, b)
    return image.filter(ImageFilter.GaussianBlur(0.3))


def draw_dashboard(draw: ImageDraw.ImageDraw, box: tuple[int, int, int, int], title: str, accent: tuple[int, int, int]):
    x0, y0, x1, y1 = box
    draw.rounded_rectangle(box, radius=22, fill=SURFACE, outline=(34, 55, 88), width=2)
    draw.rectangle((x0, y0, x1, y0 + 58), fill=SURFACE_HOVER)
    draw.text((x0 + 28, y0 + 16), title, font=font(24, True), fill=WHITE)
    for i in range(3):
        draw.ellipse((x1 - 112 + i * 28, y0 + 22, x1 - 98 + i * 28, y0 + 36), fill=(42, 64, 96))

    left = x0 + 28
    top = y0 + 92
    for i, label in enumerate(["Revenue", "Projects", "Velocity"]):
        card = (left + i * 205, top, left + i * 205 + 178, top + 120)
        draw.rounded_rectangle(card, radius=16, fill=SURFACE_HOVER, outline=(42, 64, 96))
        draw.text((card[0] + 18, card[1] + 18), label, font=font(18, True), fill=SLATE)
        draw.text((card[0] + 18, card[1] + 54), f"{84 + i * 7}%", font=font(34, True), fill=accent)

    chart = (left, top + 155, x1 - 34, y1 - 34)
    draw.rounded_rectangle(chart, radius=18, fill=(5, 12, 24), outline=(42, 64, 96))
    for i in range(6):
        gx = chart[0] + 34 + i * ((chart[2] - chart[0] - 68) // 5)
        draw.line((gx, chart[1] + 24, gx, chart[3] - 24), fill=(28, 46, 72), width=1)
    points = []
    for i in range(8):
        px = chart[0] + 42 + i * ((chart[2] - chart[0] - 84) // 7)
        py = chart[3] - 50 - ((i * 37 + len(title) * 13) % 130)
        points.append((px, py))
    draw.line(points, fill=accent, width=5, joint="curve")
    for point in points:
        draw.ellipse((point[0] - 5, point[1] - 5, point[0] + 5, point[1] + 5), fill=WHITE)


def make_asset(filename: str, title: str, subtitle: str, accent: tuple[int, int, int], size=(1280, 720), dashboard=False):
    image = gradient(size, accent).convert("RGBA")
    overlay = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    draw.rectangle((0, 0, size[0], size[1]), fill=(3, 7, 18, 74))
    draw.rectangle((0, int(size[1] * 0.62), size[0], size[1]), fill=(3, 7, 18, 138))

    if dashboard:
        draw_dashboard(draw, (int(size[0] * 0.38), int(size[1] * 0.16), int(size[0] * 0.94), int(size[1] * 0.78)), title, accent)
    else:
        for i in range(5):
            x = int(size[0] * (0.44 + i * 0.09))
            h = int(size[1] * (0.22 + ((i * 23) % 30) / 100))
            draw.rounded_rectangle((x, int(size[1] * 0.62) - h, x + 62, int(size[1] * 0.62)), radius=16, fill=accent + (120,))
        draw.rounded_rectangle((int(size[0] * 0.54), int(size[1] * 0.2), int(size[0] * 0.9), int(size[1] * 0.52)), radius=26, fill=SURFACE + (220,), outline=accent + (160,), width=3)
        for row in range(4):
            draw.rounded_rectangle((int(size[0] * 0.58), int(size[1] * 0.25) + row * 45, int(size[0] * 0.84), int(size[1] * 0.27) + row * 45), radius=6, fill=SLATE + (150,))

    draw.text((64, int(size[1] * 0.58)), title.upper(), font=font(58 if size[0] > 900 else 34, True), fill=WHITE)
    draw.text((66, int(size[1] * 0.58) + (70 if size[0] > 900 else 44)), subtitle, font=font(24 if size[0] > 900 else 16, False), fill=SLATE)
    draw.rounded_rectangle((66, int(size[1] * 0.58) - 50, 194, int(size[1] * 0.58) - 16), radius=8, fill=PRIMARY)
    draw.text((82, int(size[1] * 0.58) - 44), "BUILD", font=font(17, True), fill=WHITE)

    image.alpha_composite(overlay)
    image.convert("RGB").save(OUT / filename, quality=92)


assets = [
    ("quotexa-banner.png", "Quotexa", "Interior estimation OS", PRIMARY, (1800, 1000), True),
    ("quotexa-thumb.png", "Quotexa", "Vertical SaaS", PRIMARY, (900, 520), True),
    ("quotexa-shot-1.png", "Quotexa", "BOQ workspace", PRIMARY, (1000, 620), True),
    ("quotexa-shot-2.png", "Quotexa", "Quotation pipeline", PRIMARY_HOVER, (1000, 620), True),
    ("tradecatchr-thumb.png", "TradeCatchr", "AI trading signals", ACCENT, (900, 520), False),
    ("tradecatchr-banner.png", "TradeCatchr", "Market intelligence", ACCENT, (1400, 780), False),
    ("novachat-thumb.png", "NovaChat AI", "Persistent AI chat", PRIMARY_HOVER, (900, 520), False),
    ("novachat-banner.png", "NovaChat AI", "Assistant workspace", PRIMARY_HOVER, (1400, 780), False),
    ("green-freight-thumb.png", "Green Freight", "Logistics platform", ACCENT, (900, 520), False),
    ("green-freight-banner.png", "Green Freight", "Business operations", ACCENT, (1400, 780), False),
    ("discovery-interiors-thumb.png", "Discovery Interiors", "Interior business", PRIMARY, (900, 520), False),
    ("discovery-interiors-banner.png", "Discovery Interiors", "Premium services", PRIMARY, (1400, 780), False),
    ("three-d-portfolio-thumb.png", "3D Portfolio", "Cinematic portfolio", PRIMARY_HOVER, (900, 520), False),
    ("three-d-portfolio-banner.png", "3D Portfolio", "Creative interface", PRIMARY_HOVER, (1400, 780), False),
    ("og.png", "KRISH.DEV", "Krishna's premium developer portfolio", PRIMARY, (1200, 630), True),
]

for asset in assets:
    make_asset(*asset)

print(f"Generated {len(assets)} assets in {OUT}")
