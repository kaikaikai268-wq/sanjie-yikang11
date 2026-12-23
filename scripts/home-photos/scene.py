# 用真實包裝去背照＋計算出來的柔光陰影，合成同一套商品照。單位：1 = 一般盒高。
import numpy as np, sys
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter, zoom
import os
B=os.environ.get('PACKSHOT_ROOT','C:/3J/')  # 去背照所在的本機資料夾，不進版控
OUT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../src/assets/published-site/home/products'))
Y=B+'陽明生醫單品商品頁/'
PK={ # 檔案, 高度, 前後稜線位置(0-1), 深度
'probiotic':(Y+'一家人益生菌一般版/assets/pack.png',1.0,.99,.42),
'calcium':(B+'C1好關犀鈣肽高商品頁/品牌重製版/assets/calcium-pack.png',1.08,.87,.38),
'joint':(B+'C1好關犀鈣肽高商品頁/品牌重製版/assets/joint-pack.png',1.08,.86,.38),
'enzyme':(Y+'暢快有酵/assets/pack-source.png',.92,.50,.40),
'vision':(Y+'視倍修/assets/vision-mall-pack.webp',1.04,.99,.36),
'd3':(Y+'維生素D3/assets/pack-clean.png',.98,.99,.24),
'toothpaste':(Y+'益口樂超益菌牙膏/assets/pack.webp',1.12,.99,.16),
'fish':(B+'B2一家人益生菌極醇魚油組合商品頁/assets/fish-pack.png',.90,.74,.42)}
TH=np.radians(11); S,C=np.sin(TH),np.cos(TH)
def srgb(l): return np.where(l<=.0031308,12.92*l,1.055*np.clip(l,1e-6,None)**(1/2.4)-.055)
def lin(c): c=np.array(c)/255; return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def pack(name,H,flip=False):
    im=Image.open(PK[name][0]).convert('RGBA'); im=im.crop(im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
    w=round(im.width*H/im.height); return im.resize((w,round(H)),Image.LANCZOS)
def render(items,W,HH,unit,floor_y,wall,floor,back=1.0,edge=0.0,lipy=None,samples=96,seed=3,light=(-.42,1,.62),spread=.30,key=.72):
    """items: (name,x,z,scale) x 以 unit 計、從左邊算；z 向後為正。floor_y：z=0 的畫面高度(px)。"""
    q=4; w,h=W//q,HH//q; u=unit/q; fy=floor_y/q
    xs,ys=np.meshgrid((np.arange(w)+.5)/u,(np.arange(h)+.5)); up=(fy-ys)/u
    z=up/S; onwall=z>back
    P=np.stack([xs,np.where(onwall,(up-back*S)/C,0),np.where(onwall,back,z)],-1)
    N=np.where(onwall[...,None],np.array([0,0,-1.]),np.array([0,1.,0]))
    boxes=[]
    for name,x,zz,sc in items:
        f,ht,cr,dp=PK[name]; ht*=sc; im=Image.open(f).convert('RGBA'); al=np.asarray(im.getchannel('A'))>40
        r=np.where(al.any(1))[0]; c=np.where(al.any(0))[0]; al=al[r[0]:r[-1]+1,c[0]:c[-1]+1]; hh,wd=al.shape; ww=wd/hh*ht
        low=lambda fr:(lambda col:(hh-1-np.where(col)[0][-1])/hh*ht/S if col.any() else 0)(al[:,int(fr*(wd-1))])
        zl,zr=min(low(.04),.5),min(low(.96),.5); bt_=np.where(al[int(hh*.90):int(hh*.97)].any(0))[0]; x0,x1=x-ww/2+bt_[0]/wd*ww+.015,x-ww/2+bt_[-1]/wd*ww-.015; xc=x0+(x1-x0)*cr
        if cr>.95: poly=[(x0,.02),(x1,.02),(x1,dp*sc),(x0,dp*sc)]
        else:
            poly=[(x0,zl),(xc,0.0),(x1,zr),(x0+x1-xc,zl+zr)]
        cx=np.mean([p[0] for p in poly]); cz=np.mean([p[1] for p in poly]); pl=[]
        for i in range(4):
            (ax,az),(bx,bz)=poly[i],poly[(i+1)%4]; nx,nz=bz-az,ax-bx; l=np.hypot(nx,nz)
            if l<1e-4: continue
            nx/=l; nz/=l; d=nx*ax+nz*az
            if nx*cx+nz*cz>d: nx,nz,d=-nx,-nz,-d
            pl.append((np.array([nx,0,nz]),d+nz*zz-.012))
        pl+=[(np.array([0,0,1.]),zz+.36),(np.array([0,1.,0]),ht*.96),(np.array([0,-1.,0]),0.0)]
        boxes.append(pl)
    rng=np.random.default_rng(seed)
    L=np.array(light,float); L[2]*=-1  # z 向後為正，燈在前方
    def hit(D):
        occ=np.zeros(P.shape[:2],bool)
        for b in boxes:
            t0=np.full(occ.shape,1e-3); t1=np.full(occ.shape,9.)
            for n_,d_ in b:
                den=float(n_@D); num=d_-P@n_
                if abs(den)<1e-6: t1=np.where(num<0,-1,t1)
                elif den>0: t1=np.minimum(t1,num/den)
                else: t0=np.maximum(t0,num/den)
            occ|=t1>t0
        return occ
    n=int(np.sqrt(samples)); g=(np.stack(np.meshgrid(np.arange(n),np.arange(n)),-1).reshape(-1,2)+rng.random((n*n,2)))/n
    L/=np.linalg.norm(L); t=np.cross(L,[0,1,.01]); t/=np.linalg.norm(t); bt=np.cross(L,t)
    di=np.zeros(P.shape[:2])
    for a,b in g:
        r=spread*np.sqrt(a); D=L+t*r*np.cos(6.283*b)+bt*r*np.sin(6.283*b); D/=np.linalg.norm(D); di+=~hit(D)
    di/=len(g)
    amb=np.zeros(P.shape[:2]); wt=np.zeros(P.shape[:2])
    for a,b in g:
        c=a*.98+.01; s=np.sqrt(1-c*c); D=np.array([s*np.cos(6.283*b),c,-s*np.sin(6.283*b)]) # 上半球
        ndl=np.clip(N@D,0,None); amb+=ndl*~hit(D); wt+=ndl
    amb/=np.maximum(wt,1e-6)
    di=gaussian_filter(di,1.0); amb=gaussian_filter(amb,1.4)
    corner=1-.16*np.exp(-np.abs(np.where(onwall,P[...,1],back-P[...,2]))/.22)
    base=np.where(onwall[...,None],lin(wall),lin(floor))
    fall=np.where(onwall,1.0-.10*np.clip(P[...,1]/1.8,0,1),1.0)
    sh=(key*di+(1-key)*amb)
    if edge:
        k=np.clip(np.minimum(xs,w/u-xs)/edge,0,1); k=k*k*(3-2*k); sh=1-(1-sh)*k
    lum=sh*corner*fall
    img=base*lum[...,None]
    big=np.stack([zoom(img[...,i],q,order=1) for i in range(3)],-1)[:HH,:W]
    big=srgb(big)*255+rng.normal(0,.7,(HH,W,1)); out=Image.fromarray(np.clip(big,0,255).astype('uint8')).convert('RGBA')
    for (name,x,zz,sc) in sorted(items,key=lambda i:-i[2]):
        H=PK[name][1]*sc*unit; im=pack(name,H); X=round(x*unit-im.width/2); Yb=round(floor_y-zz*S*unit)
        # 接觸陰影
        a=im.getchannel('A'); base_sh=Image.new('L',(W,HH),0); foot=a.crop((0,int(im.height*.90),im.width,im.height)); base_sh.paste(foot,(X,Yb-foot.height+4)); base_sh=base_sh.filter(ImageFilter.GaussianBlur(unit*.012)).point(lambda v:int(v*.22))
        out=Image.composite(Image.new('RGBA',(W,HH),(22,34,52,255)),out,base_sh)
        # 由左到右些微明暗，讓各包裝光線一致
        arr=np.asarray(im).astype(float); g2=np.linspace(1.03,.93,im.width)[None,:,None]; v=np.linspace(1.02,.96,im.height)[:,None,None]
        arr[...,:3]=np.clip(arr[...,:3]*g2*v,0,255); im=Image.fromarray(arr.astype('uint8'))
        out.alpha_composite(im,(max(X,0),max(Yb-im.height,0)),(max(-X,0),max(im.height-Yb,0)))
    return out.convert('RGB')
