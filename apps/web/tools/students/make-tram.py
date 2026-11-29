import sys, numpy as np
sys.path.insert(0,'stu')
from PIL import Image
from rembg import remove, new_session
import make as M
from scipy import ndimage as ndi
im=Image.open('/tmp/claude-0/-home-user-zikzak-website/2c8ca93e-8a7c-52dd-b073-d705624c3fe4/images/12.jpg').convert('RGB')
m=np.array(remove(im,session=new_session('birefnet-portrait'),only_mask=True).convert('L')).astype(float)/255
b=m>0.5
lab,n=ndi.label(b); sizes=ndi.sum(b,lab,range(1,n+1)); b=lab==(1+int(np.argmax(sizes)))
b=ndi.binary_fill_holes(b)
b=ndi.binary_closing(ndi.binary_opening(b,np.ones((3,3)),iterations=2),np.ones((3,3)),iterations=3)
b=ndi.gaussian_filter(b.astype(float),3)>0.5
b=ndi.binary_erosion(b,iterations=2)
a=np.clip((ndi.gaussian_filter(b.astype(float),1.3)-0.15)/0.7,0,1)
cut=im.convert('RGBA'); cut.putalpha(Image.fromarray((a*255).astype('uint8')))
bb=cut.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox(); cut=cut.crop(bb)
cw,ch=cut.size
cut=cut.crop((0,0,cw,int(min(ch,0.95*cw))))   # chỉ lấy đầu và phần vai trên
rgb=cut.convert('RGB'); al=cut.getchannel('A')
tone=M.duotone(rgb,al).convert('RGBA'); tone.putalpha(al)
W,H=800,900; w,h=tone.size; sc=min(W/w,H/h)
tone=tone.resize((int(w*sc),int(h*sc)),Image.LANCZOS)
c=Image.new('RGBA',(W,H),(0,0,0,0)); c.paste(tone,((W-tone.width)//2,H-tone.height),tone)
c.save('/home/user/zikzak-website/apps/web/public/brand/students/khanh-ngoc-tram.webp','WEBP',quality=90,method=6)
bg=Image.new('RGBA',(W,H),(255,230,0,255)); bg.alpha_composite(c); bg.convert('RGB').save('/tmp/tram.png')
