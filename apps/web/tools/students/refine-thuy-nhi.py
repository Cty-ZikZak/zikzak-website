import sys, numpy as np
sys.path.insert(0,'stu')
from PIL import Image, ImageFilter
import make as M
from scipy import ndimage as ndi
im=Image.open(M.IM+'8.jpg').convert('RGB')
m=np.array(Image.open('/tmp/nhi_mask_birefnet-portrait.png').convert('L')).astype(float)/255
# 1) nhị phân hoá, giữ thành phần lớn nhất, lấp lỗ
b=m>0.5
lab,n=ndi.label(b); sizes=ndi.sum(b,lab,range(1,n+1)); b=lab==(1+int(np.argmax(sizes)))
b=ndi.binary_fill_holes(b)
# 2) làm mượt đường viền: mở/đóng + làm mờ rồi ngưỡng lại → mép tóc liền, không lem
b=ndi.binary_opening(b,structure=np.ones((3,3)),iterations=2)
b=ndi.binary_closing(b,structure=np.ones((3,3)),iterations=3)
f=ndi.gaussian_filter(b.astype(float),sigma=3.0)
b2=f>0.5
# 3) co nhẹ 2px để bỏ viền xanh lá, rồi làm mềm mép 1.2px
b2=ndi.binary_erosion(b2,iterations=2)
a=ndi.gaussian_filter(b2.astype(float),sigma=1.3)
a=np.clip((a-0.15)/0.7,0,1)
alpha=Image.fromarray((a*255).astype('uint8'))
cut=im.convert('RGBA'); cut.putalpha(alpha)
cut.save('/tmp/nhi_cut_src.png')
# preview on yellow
bg=Image.new('RGBA',cut.size,(255,230,0,255)); bg.alpha_composite(cut); bg.convert('RGB').crop((350,600,1400,1500)).save('/tmp/nhi_prev.png')
