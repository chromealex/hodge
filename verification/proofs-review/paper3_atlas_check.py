# Independent check of paper3 Theorem A data: for each listed component S (coverage_d{d}_n6.txt),
# compute P(<S>) (Galois-stable middle-type cosets), |P|, and closure S == T1(P(<S>)).
import sys, re, itertools, numpy as np
from math import gcd
d=int(sys.argv[1]); n=6
fn=sys.argv[2]
def hnf_basis(gens):
    # lattice spanned by gens + d*e_i in Z^n ; return upper-triangular basis (Hermite form) rows
    M=[list(g) for g in gens]+[[d if i==j else 0 for j in range(n)] for i in range(n)]
    H=[]
    rows=[r[:] for r in M]
    for col in range(n):
        piv=[r for r in rows if r[col]!=0]
        rest=[r for r in rows if r[col]==0]
        while len(piv)>1:
            piv.sort(key=lambda r:abs(r[col]))
            p=piv[0]; new=[p]
            for r in piv[1:]:
                q=r[col]//p[col]; r2=[x-q*y for x,y in zip(r,p)]
                (new if r2[col]!=0 else rest).append(r2)
            piv=new
        p=piv[0]
        if p[col]<0: p=[-x for x in p]
        H.append(p); rows=rest
    return np.array(H,dtype=np.int64)
def reduce(X,H):
    X=X.copy()
    for i in range(n):
        q=np.floor_divide(X[:,i],H[i,i]); X-=q[:,None]*H[i][None,:]
    return X
chars=np.array([a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0],dtype=np.int64)
cidx={tuple(a):i for i,a in enumerate(chars)}
units=[u for u in range(1,d) if gcd(u,d)==1]
gal=[np.array([cidx[tuple((u*a)%d)] for a in chars]) for u in units]
middle=chars.sum(1)==3*d
mons=np.array([m for m in itertools.product(range(0,d-1),repeat=n) if sum(m)==d],dtype=np.int64)
def P_of(gens,galois=True):
    H=hnf_basis(gens)
    R=reduce(chars,H)
    _,lab=np.unique(R,axis=0,return_inverse=True); lab=lab.ravel()
    bad=np.zeros(lab.max()+1,bool); np.logical_or.at(bad,lab[~middle],True)
    Q=~bad[lab]
    if not galois: return np.nonzero(Q)[0]
    ok=Q.copy()
    for g in gal: ok&=Q[g]
    return np.nonzero(ok)[0]
def T1(Pidx):
    P=chars[Pidx]; ok=np.ones(len(mons),bool)
    for s in range(0,len(P),2000):
        ok&=((P[s:s+2000,None,:]+mons[None,:,:]).max(2)>=d).all(0)
    return mons[ok]
tot=0; ncomp=0; badc=0; nongal=0
for line in open(fn):
    m=re.match(r'\s*\|S\|=(\d+) \|P\|=(\d+) .*all=(\d+)\s+(.*)',line)
    if not m: continue
    S=[tuple(int(c) for c in w) for w in m[4].split()]
    Pi=P_of(S); T=set(map(tuple,T1(Pi)))
    closed=(T==set(S)); ncomp+=1; tot+=len(Pi)
    if len(Pi)!=int(m[2]) or not closed: badc+=1; print('MISMATCH',m[4],m[2],len(Pi),closed,len(T))
    if len(P_of(S,False))!=len(Pi): nongal+=1
print(f'd={d}: components {ncomp}, total |P| {tot}, mismatches {badc}, components where Galois condition matters {nongal}')
