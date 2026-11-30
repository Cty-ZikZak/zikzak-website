# Tạo chân dung học viên theo phong cách ZikZak (tách nền bằng rembg, tô hai tông xanh tím, nền vàng + xanh đậm).
# Cách dùng: pip install rembg onnxruntime pillow numpy; sửa IM/SRC trỏ tới ảnh gốc rồi chạy: python make-portraits.py [tên-học-viên ...]
import sys, numpy as np
from PIL import Image, ImageFilter, ImageOps, ImageDraw
from rembg import remove, new_session
IM='/tmp/claude-0/-home-user-zikzak-website/2c8ca93e-8a7c-52dd-b073-d705624c3fe4/images/'
SRC={'quoc-khanh':'7.webp','thuy-nhi':'8.jpg','my-co':'9.jpg','ngoc-thao':'10.webp','van-kiet':'11.webp'}
sess=new_session('u2net_human_seg') if False else new_session('isnet-general-use')
IND=(25,0,200)
YEL=(255,240,0)
S=900

def cutout(name):
    im=Image.open(IM+SRC[name])
    if im.mode=='RGBA' and np.array(im)[...,3].min()<250:
        return im.convert('RGBA')
    out=remove(im.convert('RGB'),session=sess,alpha_matting=True,alpha_matting_foreground_threshold=235,alpha_matting_background_threshold=15,alpha_matting_erode_size=6)
    return out.convert('RGBA')

def duotone(rgb, alpha):
    g=ImageOps.grayscale(rgb)
    a=np.array(alpha)>40
    arr=np.array(g).astype(float)
    lo,hi=np.percentile(arr[a],[2,98]) if a.any() else (0,255)
    arr=np.clip((arr-lo)/(hi-lo+1e-6),0,1)**0.95
    stops=[(0.0,(20,0,150)),(0.45,(88,70,232)),(0.78,(170,160,255)),(1.0,(240,236,255))]
    out=np.zeros(arr.shape+(3,))
    for (p0,c0),(p1,c1) in zip(stops,stops[1:]):
        m=(arr>=p0)&(arr<=p1); t=((arr-p0)/(p1-p0))[m][:,None]
        out[m]=np.array(c0)*(1-t)+np.array(c1)*t
    return Image.fromarray(out.astype('uint8'),'RGB')

def compose(name):
    cut=cutout(name)
    bbox=cut.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
    cut=cut.crop(bbox)
    cw,ch=cut.size
    if ch>1.12*cw: cut=cut.crop((0,0,cw,int(1.12*cw)))  # chỉ lấy nửa người trên
    rgb=cut.convert('RGB'); alpha=cut.getchannel('A')
    tone=duotone(rgb,alpha)
    sub=tone.convert('RGBA'); sub.putalpha(alpha)
    # scale: subject width 86% of canvas, anchored bottom-centre; limit height to 96%
    w,h=sub.size
    sc=min(S*0.9/w, S*0.97/h)
    sub=sub.resize((int(w*sc),int(h*sc)),Image.LANCZOS)
    bg=Image.new('RGB',(S,S),IND)
    d=ImageDraw.Draw(bg)
    cx,cy,r=int(S*0.46),int(S*0.12),int(S*0.60)
    d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=YEL)
    # soft lavender glow around the subject
    x=(S-sub.width)//2; y=S-sub.height
    layer=Image.new('RGBA',(S,S),(0,0,0,0)); layer.paste(sub,(x,y),sub)
    a=layer.getchannel('A')
    glow=Image.new('RGBA',(S,S),(150,140,255,0)); glow.putalpha(a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(14)).point(lambda v:int(v*0.55)))
    bg=Image.alpha_composite(bg.convert('RGBA'),glow)
    bg=Image.alpha_composite(bg,layer).convert('RGB')
    return bg

if __name__=='__main__':
    names=sys.argv[1:] or list(SRC)
    for n in names:
        im=compose(n); im.save(f'/tmp/stu_{n}.png'); print(n,'ok')
