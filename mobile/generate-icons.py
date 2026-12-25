"""生成 WealthScope 移动端图标（Android / iOS / Web favicon）。"""

from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SIZE = 1024


def make_icon(rounded: bool = False) -> Image.Image:
    img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle(
        (0, 0, SIZE - 1, SIZE - 1), radius=220 if rounded else 0, fill=(37, 99, 235, 255)
    )
    # 渐变高光
    for y in range(SIZE):
        t = y / SIZE
        r = int(37 + (14 - 37) * t)
        g = int(99 + (165 - 99) * t)
        b = int(235 + (164 - 235) * t)
        draw.line([(0, y), (SIZE, y)], fill=(r, g, b, 255))
    # 白色走势折线 + 圆点（呼应净资产走势图）
    pts = [(180, 700), (360, 560), (520, 620), (700, 390), (850, 290)]
    draw.line(pts, fill=(255, 255, 255, 255), width=58, joint="curve")
    for x, y in pts:
        draw.ellipse((x - 40, y - 40, x + 40, y + 40), fill=(255, 255, 255, 255))
    return img


MANIFEST = """{
  "name": "WealthScope · 个人资产全景",
  "short_name": "WealthScope",
  "start_url": ".",
  "display": "standalone",
  "background_color": "#f4f6fb",
  "theme_color": "#0b1220",
  "icons": [
    { "src": "icon.png", "sizes": "1024x1024", "type": "image/png", "purpose": "any maskable" }
  ]
}
"""


def main() -> None:
    icon = make_icon()
    rounded = make_icon(rounded=True)
    assets = ROOT / "mobile" / "assets"
    assets.mkdir(parents=True, exist_ok=True)
    icon.save(assets / "icon.png")
    icon.save(ROOT / "icon.png")
    (ROOT / "www").mkdir(parents=True, exist_ok=True)
    icon.save(ROOT / "www" / "icon.png")
    icon.save(ROOT / "ios" / "App" / "App" / "Assets.xcassets" / "AppIcon.appiconset" / "AppIcon-512@2x.png")
    for folder in (ROOT, ROOT / "www"):
        (folder / "manifest.json").write_text(MANIFEST, encoding="utf-8")

    mipmaps = {
        "mdpi": 48,
        "hdpi": 72,
        "xhdpi": 96,
        "xxhdpi": 144,
        "xxxhdpi": 192,
    }
    res = ROOT / "android" / "app" / "src" / "main" / "res"
    for name, px in mipmaps.items():
        folder = res / ("mipmap-" + name)
        folder.mkdir(parents=True, exist_ok=True)
        small = rounded.resize((px, px), Image.LANCZOS)
        small.save(folder / "ic_launcher.png")
        mask = Image.new("L", (px, px), 0)
        ImageDraw.Draw(mask).ellipse((0, 0, px - 1, px - 1), fill=255)
        round_icon = Image.new("RGBA", (px, px), (0, 0, 0, 0))
        round_icon.paste(small, (0, 0), mask)
        round_icon.save(folder / "ic_launcher_round.png")
        # 自适应前景：保留边距，避免被系统圆形/方形裁切
        fg = Image.new("RGBA", (px, px), (0, 0, 0, 0))
        inner = icon.resize((int(px * 0.66), int(px * 0.66)), Image.LANCZOS)
        fg.paste(inner, ((px - inner.width) // 2, (px - inner.height) // 2))
        fg.save(folder / "ic_launcher_foreground.png")
    print("Icons and PWA manifest generated.")


if __name__ == "__main__":
    main()
