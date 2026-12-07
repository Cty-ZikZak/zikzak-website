"""Tạo src/site/components/sheepArt.js từ file gốc (cừu nhảy hàng rào .eps, cừu đứng sau hàng rào .eps, cừu đứng đủ 4 chân .ai).
Dùng: python3 extract-sheep.py <jump.eps> <stand.eps> <walk.ai>
Mỗi file → PDF → SVG (pdftocairo) rồi cắt theo thứ tự vẽ."""
import re, subprocess, sys, tempfile, os, json

def to_svg(eps, tmp, name):
    pdf = os.path.join(tmp, name + '.pdf'); svg = os.path.join(tmp, name + '.svg')
    subprocess.check_call(['gs', '-q', '-dNOPAUSE', '-dBATCH', '-sDEVICE=pdfwrite', '-dEPSCrop', '-sOutputFile=' + pdf, eps])
    subprocess.check_call(['pdftocairo', '-svg', pdf, svg])
    return open(svg).read()

def paths(svg, keep_all=False):
    out = []
    for m in re.finditer(r'<path ([^>]*?)/>', svg):
        a = m.group(1)
        d = re.search(r' d="([^"]*)"', a).group(1)
        r = re.search(r'fill="rgb\(([\d.]+)%, ([\d.]+)%, ([\d.]+)%\)"', a)
        if not r:
            if keep_all:
                out.append(None)
            continue
        col = '#%02x%02x%02x' % tuple(int(float(x) * 2.55 + .5) for x in r.groups())
        d = re.sub(r'-?\d+\.\d+', lambda n: ('%.1f' % float(n.group(0))).rstrip('0').rstrip('.'), d)
        out.append([col, d])
    return out

jump, stand, walk = sys.argv[1], sys.argv[2], sys.argv[3]
with tempfile.TemporaryDirectory() as tmp:
    a = paths(to_svg(jump, tmp, 'a'))
    b = paths(to_svg(stand, tmp, 'b'))
    svg = os.path.join(tmp, 'c.svg')
    subprocess.check_call(['pdftocairo', '-svg', walk, svg])
    c = paths(open(svg).read(), keep_all=True)
# Cừu đi bộ (.ai, mặt hướng phải): 0–9 nằm trong mặt nạ, 10 nền; 11–20 chân sau phía xa, 21–29 chân trước phía xa,
# 30–37 đuôi và thân, 38–47 chân sau phía gần, 48–57 chân trước phía gần, 58–102 đầu.
walker = {'farHind': c[11:21], 'farFore': c[21:30], 'body': c[30:38], 'nearHind': c[38:48], 'nearFore': c[48:58], 'head': c[58:103]}
assert all(p for part in walker.values() for p in part)
# Cừu nhảy: path 0–99 là cừu (kèm vạch chuyển động), 100– là hàng rào và cỏ.
# Cừu đứng sau rào: 93–123 là hàng rào và cỏ (124– là chân cừu thò qua thanh ngang, bỏ).
data = {'air': a[0:100], 'walk': walker, 'fence': b[93:124]}
js = '// Tạo bằng tools/sheep/extract-sheep.py từ file gốc; không sửa tay.\nexport const SHEEP = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/site/components/sheepArt.js'), 'w').write(js)
print(len(js))
