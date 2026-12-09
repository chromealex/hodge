import itertools, sys
import numpy as np
p=int(sys.argv[1]) if len(sys.argv)>1 else 31
# variables 0..11: a0..a3,b0..b3,c0..c3
terms=[]  # F monomials
for i,j,k in itertools.permutations(range(4),3):
    terms.append((i,4+j,8+k))
def dF(v):
    out=[]
    for t in terms:
        if v in t:
            r=list(t); r.remove(v); out.append(tuple(r))
    return out
cols0=[]
for i in range(12):
    d=dF(i)
    for j in range(12):
        cols0.append([tuple(sorted(m+(j,))) for m in d])  # coef 1 each
inv=lambda x: pow(int(x),p-2,p)
def rank_mod(M):
    M=M.copy()%p; r=0; rows,cols=M.shape
    for c in range(cols):
        piv=None
        for i in range(r,rows):
            if M[i,c]: piv=i;break
        if piv is None: continue
        M[[r,piv]]=M[[piv,r]]
        M[r]=(M[r]*inv(M[r,c]))%p
        nz=np.nonzero(M[:,c])[0]
        for i in nz:
            if i!=r: M[i]=(M[i]-M[i,c]*M[r])%p
        r+=1
        if r==rows: break
    return r
def kernel_dim(rv):
    k0=next(k for k in range(4) if rv[k]%p)
    sub={k:(-rv[k]*inv(rv[k0]))%p for k in range(4) if k!=k0}  # a_k0 = sum sub[k] a_k
    idx={}; data=[]
    for ci,col in enumerate(cols0):
        poly={}
        for m in col:
            # expand substitution
            parts=[[(x,1)] if x!=k0 else [(k,sub[k]) for k in sub] for x in m]
            for combo in itertools.product(*parts):
                key=tuple(sorted(x for x,_ in combo)); c=1
                for _,cc in combo: c=c*cc%p
                poly[key]=(poly.get(key,0)+c)%p
        for key,c in poly.items():
            if c:
                if key not in idx: idx[key]=len(idx)
                data.append((idx[key],ci,c))
    M=np.zeros((len(idx),144),dtype=np.int64)
    for r_,c_,v in data: M[r_,c_]=(M[r_,c_]+v)%p
    return 144-rank_mod(M)
if __name__=="__main__":
    pts=[]
    for v in itertools.product(range(p),repeat=4):
        if any(v):
            f=next(x for x in v if x)
            if f==1: pts.append(v)
    # orbit reps under S4
    seen=set(); reps=[]
    for v in pts:
        if v in seen: continue
        orb=set()
        for s in itertools.permutations(range(4)):
            w=[v[s[i]] for i in range(4)]; f=next(x for x in w if x); w=tuple(x*inv(f)%p for x in w)
            orb.add(w)
        seen|=orb; reps.append((v,len(orb)))
    print("p",p,"points",len(pts),"reps",len(reps),flush=True)
    from collections import Counter
    cnt=Counter(); exc=[]
    for v,o in reps:
        kd=kernel_dim(v); cnt[kd]+=o
        if kd!=14: exc.append((v,kd,o))
    print(cnt)
    for e in exc: print(e)
