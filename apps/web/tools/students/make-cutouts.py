import sys, numpy as np
sys.path.insert(0,'stu')
from PIL import Image
import make as M
W,H=800,900
for n in (sys.argv[1:] or list(M.SRC)):
    cut=M.cutout(n)
    bbox=cut.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
    cut=cut.crop(bbox); cw,ch=cut.size
    if ch>1.12*cw: cut=cut.crop((0,0,cw,int(1.12*cw)))
    rgb=cut.convert('RGB'); alpha=cut.getchannel('A')
    tone=M.duotone(rgb,alpha).convert('RGBA'); tone.putalpha(alpha)
    w,h=tone.size; sc=min(W/w,H/h)
    tone=tone.resize((int(w*sc),int(h*sc)),Image.LANCZOS)
    canvas=Image.new('RGBA',(W,H),(0,0,0,0))
    canvas.paste(tone,((W-tone.width)//2,H-tone.height),tone)
    canvas.save(f'/tmp/cut_{n}.png'); print(n,tone.size)
