"""
PWA ikonlarını marka logosundan üretir.

Kaynak : public/brand/logo-white.webp  (infinity_gym_website reposundaki logo)
Çıktılar: public/brand/mark.webp        (yalnızca kettlebell işareti, şeffaf)
          public/icons/*.png            (PWA / Apple ikonları)
          public/favicon.ico

Kullanım: npm run icons   (Python 3 + Pillow gerekir: pip install pillow)
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
BRAND_DIR = ROOT / "public" / "brand"
ICON_DIR = ROOT / "public" / "icons"

INK = (12, 13, 12, 255)  # --color-ink  (#0c0d0c)
BRAND = (106, 182, 58)  # --color-brand (#6ab63a)
SUPERSAMPLE = 4


def extract_mark(logo: Image.Image) -> Image.Image:
    """Logodaki metinden önceki ilk opak sütun bloğunu (kettlebell) keser."""
    alpha = logo.getchannel("A")
    width, height = logo.size
    in_mark = False
    for x in range(width):
        has_pixel = any(alpha.getpixel((x, y)) > 20 for y in range(height))
        if has_pixel and not in_mark:
            in_mark = True
        elif not has_pixel and in_mark:
            mark = logo.crop((0, 0, x, height))
            return mark.crop(mark.getchannel("A").getbbox())
    raise ValueError("Logoda işaret bulunamadı")


def fit_mark(mark: Image.Image, box: int) -> Image.Image:
    """İşareti oranını koruyarak box x box alana sığdırır ve hafifçe keskinleştirir."""
    scale = box / max(mark.size)
    size = (round(mark.width * scale), round(mark.height * scale))
    resized = mark.resize(size, Image.LANCZOS)
    return resized.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))


def glow_layer(size: int) -> Image.Image:
    """Arka plana markanın yeşilinden çok hafif bir ışıma ekler."""
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    radius = size * 0.42
    center = size / 2
    draw.ellipse(
        (center - radius, center - radius * 0.7, center + radius, center + radius * 1.1),
        fill=(*BRAND, 46),
    )
    return layer.filter(ImageFilter.GaussianBlur(size * 0.12))


def compose(mark: Image.Image, size: int, mark_ratio: float, rounded: bool) -> Image.Image:
    big = size * SUPERSAMPLE
    canvas = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    background = Image.new("RGBA", (big, big), INK)
    background.alpha_composite(glow_layer(big))

    mask = Image.new("L", (big, big), 0)
    radius = int(big * 0.225) if rounded else 0
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, big - 1, big - 1), radius=radius, fill=255)
    canvas.paste(background, (0, 0), mask)

    canvas = canvas.resize((size, size), Image.LANCZOS)
    fitted = fit_mark(mark, round(size * mark_ratio))
    offset = ((size - fitted.width) // 2, (size - fitted.height) // 2)
    canvas.alpha_composite(fitted, offset)
    return canvas


def main() -> None:
    ICON_DIR.mkdir(parents=True, exist_ok=True)
    logo = Image.open(BRAND_DIR / "logo-white.webp").convert("RGBA")
    mark = extract_mark(logo)
    mark.save(BRAND_DIR / "mark.webp", lossless=True)

    targets = {
        "pwa-192x192.png": (192, 0.62, True),
        "pwa-512x512.png": (512, 0.62, True),
        "maskable-512x512.png": (512, 0.5, False),
        "apple-touch-icon-180x180.png": (180, 0.6, False),
    }
    for name, (size, ratio, rounded) in targets.items():
        compose(mark, size, ratio, rounded).save(ICON_DIR / name, optimize=True)
        print(f"  ✓ icons/{name}")

    favicon = compose(mark, 256, 0.66, True)
    favicon.save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print("  ✓ favicon.ico")


if __name__ == "__main__":
    main()
