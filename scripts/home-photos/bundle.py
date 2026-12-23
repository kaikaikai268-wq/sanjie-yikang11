import sys; sys.stdout.reconfigure(encoding='utf-8')
from scene import *
from concurrent.futures import ProcessPoolExecutor
WALL=(24,58,92); FLOOR=(38,78,116)
J=[('bundle-c1',[('joint',.50,.10,1.0),('calcium',1.24,.34,.98),('calcium',1.90,.52,.98)]),
   ('bundle-b2',[('probiotic',.60,.30,1.10),('fish',1.42,.34,1.02),('d3',2.00,.08,.72)]),
   ('bundle-b3',[('vision',.58,.30,1.06),('fish',1.40,.34,1.02),('toothpaste',1.98,.08,.82)])]
def one(a):
    i,it=a; W=1200; HH=900; r=render(it,W,HH,500,780,WALL,FLOOR,back=1.25,edge=.1,light=(-.5,1,.55),spread=.34,key=.8); r.save(f'{OUT}/{i}.jpg',quality=93,subsampling=0); return i
if __name__=='__main__':
    with ProcessPoolExecutor(1) as e: list(e.map(one,J))
