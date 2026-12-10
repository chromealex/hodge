import numpy as np
M=1<<24; raw=np.fromfile('sk24.bin',dtype=np.uint16); S=raw[:M].astype(np.int64)
n=np.arange(M>>1|1, M, 2); s=S[n]
k=10; A=1<<k; B=13
x=n%A
t=np.zeros((A,B)); np.add.at(t,(x,s%B),1)
rows=np.arange(A)[t.sum(1)>0]; t=t[rows]
p=t/t.sum(1,keepdims=True); P=t.sum(0)/t.sum()
dev=np.abs(p-P).sum(1)*50   # total variation distance in pp
# noise reference: random split
rng=np.random.default_rng(0); xr=rng.integers(0,len(rows),len(n))
tr=np.zeros((len(rows),B)); np.add.at(tr,(xr,s%B),1); pr=tr/tr.sum(1,keepdims=True)
noise=np.abs(pr-P).sum(1)*50
print('TV distance per class: median %.2f  max %.2f   noise median %.2f max %.2f'%(np.median(dev),dev.max(),np.median(noise),noise.max()))
# first-k Terras steps signature
def sig(r):
  a=0; x=r
  # track (3^a r + c)/2^j exactly using r as representative; parity of x valid for j<k
  for j in range(k):
    if x%2: x=(3*x+1)//2; a+=1
    else: x//=2
  return a
a=np.array([sig(r) for r in rows])
print('classes:',len(rows))
for av in sorted(set(a)):
  m=a==av
  print(f'a={av:2d}  classes={m.sum():3d}  mean TV={dev[m].mean():.2f}')
# how much of class profile is explained by a: compare each class to its a-group mean profile
res=[]
for i in range(len(rows)):
  g=p[a==a[i]].mean(0); res.append(np.abs(p[i]-g).sum()*50)
print('TV to own a-group mean: median %.2f max %.2f (noise median %.2f)'%(np.median(res),max(res),np.median(noise)))
