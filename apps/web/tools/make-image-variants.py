"""Tạo bản ảnh nhỏ (WebP) cho ảnh tin tức và tranh học viên, để trình duyệt chỉ tải cỡ vừa đủ nét với chỗ hiển thị.

Dùng: python3 tools/make-image-variants.py   (chạy lại mỗi khi thêm/đổi ảnh trong public/brand/posts hoặc public/artworks)
- Ảnh gốc giữ nguyên; bản nhỏ nằm ở public/v/<rộng>/<đường dẫn gốc>.webp
- Danh sách bản nhỏ ghi vào src/site/data/imageVariants.js (component dùng qua srcSet, trình duyệt tự chọn cỡ).
"""
import json, os
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PUBLIC = os.path.join(ROOT, 'public')
SOURCES = ['brand/posts', 'artworks']
WIDTHS = [240, 480, 800]
EXTS = ('.jpg', '.jpeg', '.png', '.webp')

manifest = {}
for base in SOURCES:
    for folder, _, files in os.walk(os.path.join(PUBLIC, base)):
        for name in sorted(files):
            if not name.lower().endswith(EXTS):
                continue
            path = os.path.join(folder, name)
            rel = os.path.relpath(path, PUBLIC).replace(os.sep, '/')
            with Image.open(path) as im:
                im = ImageOps.exif_transpose(im)
                width, height = im.size
                made = []
                for w in WIDTHS:
                    if w > width * 0.7:  # gần bằng ảnh gốc thì dùng luôn ảnh gốc (bản nhỏ không tiết kiệm bao nhiêu)
                        break
                    out = os.path.join(PUBLIC, 'v', str(w), os.path.splitext(rel)[0] + '.webp')
                    if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(path):
                        os.makedirs(os.path.dirname(out), exist_ok=True)
                        small = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB').resize((w, round(height * w / width)), Image.LANCZOS)
                        small.save(out, 'WEBP', quality=84, method=6)
                    made.append(w)
            if made:
                manifest['/' + rel] = [width, height, made]

js = ('// Tạo bằng tools/make-image-variants.py; không sửa tay.\n'
      '// đường dẫn ảnh gốc → [rộng gốc, cao gốc, [các chiều rộng đã có bản nhỏ ở /v/<rộng>/…webp]]\n'
      'export const imageVariants = ' + json.dumps(manifest, separators=(',', ':')) + ';\n')
open(os.path.join(ROOT, 'src/site/data/imageVariants.js'), 'w').write(js)
print(len(manifest), 'ảnh')
