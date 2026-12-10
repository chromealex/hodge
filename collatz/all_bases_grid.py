import pickle, math, numpy as np
S,K=pickle.load(open('SK.pkl','rb'))
S=np.array(S); K=np.array(K)
n=np.arange(1,len(S),2); N=len(n)
rng=np.random.default_rng(1)
shifts=rng.integers(1000,N-1000,size=40)
def Gst(x,A,y,B):
  t=np.bincount(x*B+y,minlength=A*B).reshape(A,B).astype(float)
  e=np.outer(t.sum(1),t.sum(0))/N
  m=t>0
  return 2*(t[m]*np.log(t[m]/e[m])).sum()
res={}
bases=range(2,17)
for a in bases:
  j=max(1,int(math.log(1024)/math.log(a)))
  x=(n % a**j).astype(np.int64); A=a**j
  for b in bases:
    for name,arr in (('S',S[n]),('K',K[n])):
      y=(arr%b).astype(np.int64)
      g=Gst(x,A,y,b)
      null=np.array([Gst(x,A,np.roll(y,sh),b) for sh in shifts])
      res[(a,b,name)]=((g-null.mean())/null.std(), g, null.mean())
pickle.dump(res,open('grid2.pkl','wb'))
zs=sorted(res.items(), key=lambda kv:-kv[1][0])
for kk,v in zs[:10]: print(kk, [round(t,2) for t in v])
print('min', zs[-1])
import collections
print('count z>4:', sum(v[0]>4 for v in res.values()), 'of', len(res))
