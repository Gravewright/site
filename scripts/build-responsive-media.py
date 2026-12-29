"""Create the smaller copies of the product captures. Needs Pillow.

Run after changing a file or a crop in content/media.json, then rebuild the site.
Full captures are never changed; the page links to them. An item with `crop`
([x, y, width, height] of the full capture) shows that part on its card.
"""
import hashlib
import json
from pathlib import Path

import PIL
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'content/media.json'
OUTPUT = ROOT / 'assets/images/responsive'


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    media = json.loads(MEDIA.read_text())
    records = {}
    for item in media:
        x, y, width, height = item.get('crop') or (0, 0, item['width'], item['height'])
        item['responsive'] = {}
        for locale in ('en', 'pt'):
            source = ROOT / item.get('files', {}).get(locale, item['file'])
            picture = Image.open(source).convert('RGB').crop((x, y, x + width, y + height))
            variants = []
            for size in sorted({min(size, width) for size in item.get('widths', (480, 768, 1280))}):
                target = OUTPUT / f'{source.stem}-{size}.webp'
                name = str(target.relative_to(ROOT))
                if name not in records:
                    scaled = (size, round(size * height / width))
                    picture.resize(scaled, Image.LANCZOS).save(target, 'WEBP', quality=85, method=6)
                    records[name] = {'file': name, 'source': str(source.relative_to(ROOT)), 'crop': [x, y, width, height],
                                     'width': scaled[0], 'height': scaled[1], 'bytes': target.stat().st_size,
                                     'sha256': digest(target), 'sourceSha256': digest(source)}
                variants.append({'file': name, 'width': size})
            item['responsive'][locale] = variants
    MEDIA.write_text(json.dumps(media, ensure_ascii=False, indent=2) + '\n')
    (OUTPUT / 'provenance.json').write_text(json.dumps({
        'encoder': f'Pillow {PIL.__version__}',
        'settings': 'WebP quality 85, method 6. Cards show the recorded crop of the capture; no recoloring or interface edits. Full captures remain linked.',
        'records': list(records.values()),
    }, indent=2) + '\n')
    print(f"Prepared {len(records)} copies, {sum(r['bytes'] for r in records.values()) // 1024} KB.")


if __name__ == '__main__':
    main()
