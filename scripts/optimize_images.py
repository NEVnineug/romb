"""Optimize original romb.company images into responsive WebP files.

Usage: python3 scripts/optimize_images.py <raw_dir> <list_file> <out_dir> <manifest.json>
Each line of list_file: <original_path>\t<group>
Produces <out_dir>/<group>/<name>-<w>.webp and a manifest mapping
original path -> {src, srcset widths, width, height}.
"""
import sys, os, json, re, hashlib
from PIL import Image, ImageOps

raw, lst, out, man = sys.argv[1:5]
TR = dict(zip('абвгґдеєжзиіїйклмнопрстуфхцчшщьюяыэё', ['a','b','v','h','g','d','e','ye','zh','z','y','i','yi','y','k','l','m','n','o','p','r','s','t','u','f','kh','ts','ch','sh','shch','','yu','ya','y','e','yo']))
def slug(s):
    s = s.lower()
    s = ''.join(TR.get(c, c) for c in s)
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:48] or 'img'

WIDTHS = [480, 960, 1600]
manifest = json.load(open(man)) if os.path.exists(man) else {}
for line in open(lst, encoding='utf-8'):
    line = line.rstrip('\n')
    if not line: continue
    orig, group = line.split('\t')
    src = os.path.join(raw, orig)
    if not os.path.exists(src):
        print('MISSING', orig); continue
    name = slug(os.path.splitext(os.path.basename(orig))[0]) + '-' + hashlib.md5(orig.encode()).hexdigest()[:5]
    try:
        im = Image.open(src)
        im = ImageOps.exif_transpose(im)
    except Exception as e:
        print('BAD', orig, e); continue
    alpha = im.mode in ('RGBA', 'LA', 'P') and ('transparency' in im.info or im.mode in ('RGBA','LA'))
    im = im.convert('RGBA' if alpha else 'RGB')
    w, h = im.size
    widths = [x for x in WIDTHS if x < w] + [min(w, 1600)]
    widths = sorted(set(widths))
    os.makedirs(os.path.join(out, group), exist_ok=True)
    for tw in widths:
        dst = os.path.join(out, group, f'{name}-{tw}.webp')
        if not os.path.exists(dst):
            r = im if tw == w else im.resize((tw, round(h * tw / w)), Image.LANCZOS)
            r.save(dst, 'WEBP', quality=74 if not alpha else 85, method=6)
    manifest[orig] = {'base': f'{group}/{name}', 'w': widths, 'width': w, 'height': h}
json.dump(manifest, open(man, 'w'), ensure_ascii=False, indent=0)
print('images:', len(manifest))
