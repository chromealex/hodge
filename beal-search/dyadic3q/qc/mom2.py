import sys, numpy as np
def primes(N):
    s=np.ones(N+1,bool); s[:2]=0
    for i in range(2,int(N**.5)+1):
        if s[i]: s[i*i::i]=0
    return np.nonzero(s)[0]
def ap(p,q,c=2):
    x=np.arange(p,dtype=np.int64)
    cube=np.bincount(x*x%p*x%p,minlength=p)
    y=np.ones(p,dtype=np.int64)
    for _ in range(q): y=y*x%p
    return p+1-(cube[(c-y)%p].sum()+1)
N=int(sys.argv[1])
for q in map(int,sys.argv[2:]):
    M=3*q; v=[]
    for p in primes(N):
        if p%M==1: v.append(ap(int(p),q)**2/p)
    v=np.array(v); g=q-1
    print(q,len(v),"m=",v.mean()/(2*g),"+-",v.std()/np.sqrt(len(v))/(2*g),flush=True)
