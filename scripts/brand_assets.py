"""Generate raster brand assets (favicon.ico, apple-touch-icon.png, og-default.jpg) from the logo geometry."""
import sys
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1] if len(sys.argv) > 1 else 'site'
BLACK = [(26.5,181.5),(10,165),(165,10),(320,165),(165,320),(43.5,198.5)]
RED = [(304.5,197.5),(318,210),(165,360),(15,210),(165,58),(287.5,180.5)]
def mark(size, bg, ink, width_ratio=0.06, pad=0.12):
    S = size * 4
    im = Image.new('RGBA', (S, S), bg)
    d = ImageDraw.Draw(im)
    sc = S * (1 - 2 * pad) / 370
    ox = (S - 330 * sc) / 2; oy = S * pad
    w = max(2, int(S * width_ratio))
    for pts, col in ((BLACK, ink), (RED, (229, 0, 3, 255))):
        P = [(ox + x * sc, oy + y * sc) for x, y in pts]
        d.line(P, fill=col, width=w, joint='curve')
    return im.resize((size, size), Image.LANCZOS)
ico = mark(64, (255, 255, 255, 0), (26, 28, 31, 255), 0.085, 0.06)
ico.save(f'{OUT}/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
mark(180, (255, 255, 255, 255), (26, 28, 31, 255), 0.06, 0.16).convert('RGB').save(f'{OUT}/assets/img/apple-touch-icon.png')
# OG default: graphite background, mark + wordmark
W, H = 1200, 630
og = Image.new('RGB', (W, H), (20, 22, 25))
d = ImageDraw.Draw(og)
for x in range(0, W, 88): d.line([(x, 0), (x, H)], fill=(31, 33, 37))
for y in range(0, H, 88): d.line([(0, y), (W, y)], fill=(31, 33, 37))
m = mark(300, (0, 0, 0, 0), (255, 255, 255, 255), 0.05, 0.04)
og.paste(m, (110, 165), m)
font = sys.argv[2] if len(sys.argv) > 2 else None
try:
    f1 = ImageFont.truetype(font, 150); f1.set_variation_by_axes([500])
    f2 = ImageFont.truetype(font, 34); f2.set_variation_by_axes([500])
except Exception:
    f1 = f2 = ImageFont.load_default()
d.text((470, 200), 'РОМБ', font=f1, fill=(255, 255, 255))
# the cyrillic subset has no hyphen glyph: draw it as a short bar
grey = (173, 175, 178)
x = 476; d.text((x, 380), 'ПРОЕКТНО', font=f2, fill=grey)
x += d.textlength('ПРОЕКТНО', font=f2) + 4
d.rectangle([x, 401, x + 12, 404], fill=grey)
d.text((x + 16, 380), 'БУДІВЕЛЬНА КОМПАНІЯ', font=f2, fill=grey)
d.rectangle([476, 440, 556, 444], fill=(229, 0, 3))
og.save(f'{OUT}/assets/img/og-default.jpg', quality=88)
print('ok')
