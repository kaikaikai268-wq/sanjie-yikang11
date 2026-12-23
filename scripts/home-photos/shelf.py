import sys; sys.stdout.reconfigure(encoding='utf-8')
from scene import *
from concurrent.futures import ProcessPoolExecutor
WALL=(206,219,231); FLOOR=(238,243,247)
IDS=[('probiotic','yangming-probiotic-30'),('calcium','yangming-calcium-probiotic-30'),('joint','yangming-joint-30'),('enzyme','yangming-enzyme-60'),('vision','yangming-vision-30'),('d3','yangming-d3-20ml'),('toothpaste','yangming-toothpaste-120g'),('fish','lodes-fish-oil-60')]
def one(a):
    n,i=a; im=Image.open(PK[n][0]).convert('RGBA'); b=im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox()
    unit=520; w=(b[2]-b[0])/(b[3]-b[1])*PK[n][1]+.26; W=int(round(w*unit/4)*4)
    r=render([(n,W/unit/2-.02,.30,1)],W,720,unit,684,WALL,FLOOR,back=.95,edge=.12); r.save(f'{OUT}/{i}.jpg',quality=93,subsampling=0); return i,W
if __name__=='__main__':
    with ProcessPoolExecutor(1) as e: R=list(e.map(one,IDS))
    print(R)
