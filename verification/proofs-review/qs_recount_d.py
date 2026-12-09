# Independent recount of criterion QS (two quadric slots, D Fano) for the quartic sixfold atlas (d=4, n=8).
# Own code: persistence, slots, Fano weight test, twisted signed averages, eigenspace projection, rank test mod a
# large prime p = 1 mod 4 (membership of e_a in the row space).  Compares per component with coverage_d4_n8.txt.
import sys, re, itertools, numpy as np
from math import gcd
d=int(__import__('os').environ.get('DD','4')); n,k=8,d//2
import sympy
p=next(q for q in range(10**9,10**9+10**6) if q%(4*d)==1 and sympy.isprime(q))
g0=sympy.primitive_root(p); Z4=pow(g0,(p-1)//d,p)
NTW=int(sys.argv[2]) if len(sys.argv)>2 else 60
rng=np.random.default_rng(12345)
chars=np.array([a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0])
cidx={tuple(a):i for i,a in enumerate(chars)}
HODGE=chars.sum(1)==d*(n//2)
def hnf(gens):
    rows=[list(g) for g in gens]+[[d if i==j else 0 for j in range(n)] for i in range(n)]
    H=[]
    for col in range(n):
        piv=[r for r in rows if r[col]!=0]; rest=[r for r in rows if r[col]==0]
        while len(piv)>1:
            piv.sort(key=lambda r:abs(r[col])); q0=piv[0]; new=[q0]
            for r in piv[1:]:
                r2=[x-(r[col]//q0[col])*y for x,y in zip(r,q0)]
                (new if r2[col] else rest).append(r2)
            piv=new
        q0=piv[0]
        if q0[col]<0: q0=[-x for x in q0]
        H.append(q0); rows=rest
    return np.array(H)
def red(X,H):
    X=np.array(X).copy()
    for i in range(n):
        X-=np.floor_divide(X[...,i],H[i,i])[...,None]*H[i]
    return X
def rank_member(rows,cols,targets):
    ci={c:i for i,c in enumerate(cols)}
    M=np.zeros((len(rows),len(cols)),dtype=np.int64)
    for r,row in enumerate(rows):
        for c,v in row.items(): M[r,ci[c]]=v%p
    # reduced row echelon form mod p
    piv=[]; r=0
    for c in range(M.shape[1]):
        if r==M.shape[0]: break
        nz=np.nonzero(M[r:,c])[0]
        if len(nz)==0: continue
        j=r+nz[0]; M[[r,j]]=M[[j,r]]
        M[r]=M[r]*pow(int(M[r,c]),p-2,p)%p
        f=M[:,c].copy(); f[r]=0
        nzr=np.nonzero(f)[0]
        if len(nzr): M[nzr]=(M[nzr]-(f[nzr,None]*M[r][None,:])%p)%p
        piv.append(c); r+=1
    out=set(); pc={c:i for i,c in enumerate(piv)}
    for t in targets:
        j=ci[t]
        if j in pc:
            row=M[pc[j]]
            if np.count_nonzero(row)==1: out.add(t)
    return out
rows_in=[]
for line in open(sys.argv[1]):
    m=re.match(r'\s*\|S\|=(\d+) \|P\|=(\d+) J=(\d+) QB=(\d+) J\|QB=(\d+) rec=(\d+)\s+(.*)',line)
    if m: rows_in.append((int(m[2]),int(m[4]),[w for w in m[7].split() if w.isdigit()]))
CI,CM=int(sys.argv[3]),int(sys.argv[4])
rows_in=[r for t,r in enumerate(rows_in) if t%CM==CI]
totP=totQ=0; mism=0; out=[]
for (P0,Q0,Sw) in rows_in:
    S=[tuple(int(c) for c in w) for w in Sw]
    H=hnf(S)
    lab=red(chars,H); _,inv=np.unique(lab,axis=0,return_inverse=True); inv=inv.ravel()
    bad=np.zeros(inv.max()+1,bool); np.logical_or.at(bad,inv[chars.sum(1)!=d*(n//2)],True)
    pure=~bad[inv]; pers=HODGE&pure
    for u in [u for u in range(2,d) if __import__('math').gcd(u,d)==1]:
        pers&=pure[np.array([cidx[tuple((u*a)%d)] for a in chars])]
    P=[tuple(int(x) for x in a) for a in chars[pers]]; Pset=set(P)
    key=lambda a: tuple(red(np.array(a),H))
    pairs=[(i,j) for i,j in itertools.combinations(range(n),2) if all(s[i]==s[j] for s in S)]
    singles=[(q,) for q in range(n) if all(s[q] in (0,k) for s in S)]
    slots=pairs+singles
    expg=[gcd(d,*[s[j] for s in S]) for j in range(n)]
    ok=lambda a,sl: ((a[sl[0]]-a[sl[1]])%k==0 and a[sl[0]]!=a[sl[1]]) if len(sl)==2 else a[sl[0]]==k
    TW=[tuple([0]*n)]+[tuple(int(x) for x in rng.integers(0,d,n)) for _ in range(NTW)]
    vecs={}
    for s1,s2 in itertools.combinations(slots,2):
        if set(s1)&set(s2): continue
        for a in P:
            if not(ok(a,s1) and ok(a,s2)): continue
            used=set(s1)|set(s2); extra=[]
            def ws():
                return sum(gcd(expg[j],a[j]) for j in range(n) if j not in used)+2*sum(len(s)==2 for s in (s1,s2))+(k+2)*len(extra)
            for sl in pairs:
                if ws()>d: break
                if not(set(sl)&used) and ok(a,sl): extra.append(sl); used|=set(sl)
            if ws()<=d: continue
            grp=[s for s in (s1,s2)+tuple(extra) if len(s)==2]
            elems=[]
            for bits in itertools.product([0,1],repeat=len(grp)):
                b=list(a); sg=1
                for bit,(i,j) in zip(bits,grp):
                    if bit: b[i],b[j]=b[j],b[i]; sg=-sg
                elems.append((tuple(b),sg))
            ka=key(a)
            for t in TW:
                v={}
                for b,sg in elems:
                    ph=int(sum(ti*(bi-ai) for ti,bi,ai in zip(t,b,a))%d)
                    v[b]=(v.get(b,0)+sg*pow(Z4,ph,p))%p
                v={b:c for b,c in v.items() if c and key(b)==ka}
                if v: vecs.setdefault(ka,[]).append(v)
    cov=set()
    for ka,rows in vecs.items():
        cols=sorted({b for r in rows for b in r})
        cov|=rank_member(rows,cols,[c for c in cols if c in Pset])
    Q=len(cov&Pset); totP+=len(P); totQ+=Q
    out.append((Sw,P0,len(P),Q0,Q,cov&Pset))
    print('comp',len(out),len(P),Q,P0,Q0,int(Q==len(P)),flush=True)
    if len(P)!=P0 or Q!=Q0: mism+=1; print('MISMATCH',' '.join(Sw),P0,len(P),Q0,Q,flush=True)
print('total |P|',totP,'QS',totQ,'mismatching components',mism,flush=True)
import pickle; pickle.dump([(o[0],sorted(o[5])) for o in out],open(f'/tmp/rv/qs6_cov_{CI}.pkl','wb'))
