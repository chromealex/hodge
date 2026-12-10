import sys, math, pickle, numpy as np, time
e=int(sys.argv[1]); M=1<<e; R=int(sys.argv[2]); NS=int(sys.argv[3]); BL=int(sys.argv[4])
raw=np.fromfile(f'sk{e}.bin',dtype=np.uint16); S=raw[:M]; K=raw[M:]
n=np.arange(1,M,2,dtype=np.int64); s=S[1::2].astype(np.int64); k=K[1::2].astype(np.int64)
nb=len(n)//BL; n=n[:nb*BL]; s=s[:nb*BL]; k=k[:nb*BL]; N=len(n)
rng=np.random.default_rng(7)
perms=[]
for _ in range(NS):
  p=rng.permutation(nb); perms.append((p[:,None]*BL+np.arange(BL)[None,:]).ravel())
def Gst(x,A,y,B):
  t=np.bincount(x*B+y,minlength=A*B).reshape(A,B).astype(float)
  e_=np.outer(t.sum(1),t.sum(0))/N; m=t>0
  return 2*(t[m]*np.log(t[m]/e_[m])).sum()
res={}; t0=time.time()
for a in range(2,17):
  j=max(1,int(round(math.log(R)/math.log(a)))); A=a**j
  x=n % A
  for b in range(2,17):
    for name,arr in (('S',s),('K',k)):
      y=arr % b
      g=Gst(x,A,y,b)
      null=np.array([Gst(x,A,y[p],b) for p in perms])
      res[(a,b,name)]=((g-null.mean())/null.std(),g,null.mean(),A)
  print(a, round(time.time()-t0), flush=True)
pickle.dump(res,open(f'grid4_{e}.pkl','wb'))
zs=sorted(res.items(), key=lambda kv:-abs(kv[1][0]))
for kk,v in zs[:10]: print(kk,[round(float(t),2) for t in v])
print('count |z|>4:', sum(abs(v[0])>4 for v in res.values()), 'of', len(res))
