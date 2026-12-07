"""Tạo src/site/components/sheepArt.js từ hai file EPS (cừu nhảy hàng rào, cừu đứng sau hàng rào).
Dùng: python3 extract-sheep.py <jump.eps> <stand.eps>
Mỗi EPS → PDF (gs) → SVG (pdftocairo) rồi cắt theo thứ tự vẽ: cừu / hàng rào."""
import re, subprocess, sys, tempfile, os, json

def to_svg(eps, tmp, name):
    pdf = os.path.join(tmp, name + '.pdf'); svg = os.path.join(tmp, name + '.svg')
    subprocess.check_call(['gs', '-q', '-dNOPAUSE', '-dBATCH', '-sDEVICE=pdfwrite', '-dEPSCrop', '-sOutputFile=' + pdf, eps])
    subprocess.check_call(['pdftocairo', '-svg', pdf, svg])
    return open(svg).read()

def paths(svg):
    out = []
    for m in re.finditer(r'<path ([^>]*?)/>', svg):
        a = m.group(1)
        d = re.search(r' d="([^"]*)"', a).group(1)
        r = re.search(r'fill="rgb\(([\d.]+)%, ([\d.]+)%, ([\d.]+)%\)"', a)
        if not r:
            continue
        col = '#%02x%02x%02x' % tuple(int(float(x) * 2.55 + .5) for x in r.groups())
        d = re.sub(r'-?\d+\.\d+', lambda n: ('%.1f' % float(n.group(0))).rstrip('0').rstrip('.'), d)
        out.append([col, d])
    return out

jump, stand = sys.argv[1], sys.argv[2]
with tempfile.TemporaryDirectory() as tmp:
    a = paths(to_svg(jump, tmp, 'a'))
    b = paths(to_svg(stand, tmp, 'b'))
# Cừu nhảy: path 0–99 là cừu (kèm vạch chuyển động), 100– là hàng rào và cỏ.
# Cừu đứng: path 0–1 nền; 2 bóng; 3–93 cừu; 94–124 hàng rào và cỏ; 125–131 móng cừu thò qua thanh ngang.
ground = [b[2]] + b[3:94] + b[125:132]
def xmin(g): return min(float(x) for x in re.findall(r'-?\d+\.?\d*', g[1])[0::2])
ground = [g for g in ground if not (g[0] == '#b07e4f' and xmin(g) > 3000)]  # bỏ cọc hàng rào thò ra sau lưng cừu
data = {'air': a[0:100], 'ground': ground, 'fence': b[94:125]}
js = '// Tạo bằng tools/sheep/extract-sheep.py từ hai file EPS; không sửa tay.\nexport const SHEEP = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/site/components/sheepArt.js'), 'w').write(js)
print({k: len(v) for k, v in data.items()}, len(js))
