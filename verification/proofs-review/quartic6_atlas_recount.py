# Independent recount of persistent classes |P| and QB-covered classes per quartic-sixfold atlas component
# (d=4, n=8), from the monomial lists in qb_d4_n8.txt. Persistence: Galois-stable pure cosets a+<S> (mod d).
import itertools, re, sys
import numpy as np
d,n,h=4,8,2
rows=[]
for line in open(sys.argv[1]):
    m=re.match(r'\s*\|S\|=(\d+) \|P\|=(\d+) J=(\d+) QB=(\d+) new=(\d+) J\|QB=(\d+)\s+(.*)',line)
    if m: rows.append((int(m[2]),int(m[4]),int(m[3]),int(m[5]),int(m[6]),m[7].split()))
chars=np.array([a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0])
HODGE=(chars.sum(1)==d*(n//2))
idx={tuple(a):i for i,a in enumerate(chars)}
def span(S):
    G={tuple([0]*n)}
    gens=[np.array(list(map(int,s)))%d for s in S]
    frontier=list(G)
    while frontier:
        new=[]
        for g in frontier:
            for v in gens:
                w=tuple((np.array(g)+v)%d)
                if w not in G: G.add(w); new.append(w)
        frontier=new
    return np.array(sorted(G))
bad=0; totP=totQ=0; badrows=[]
for (P0,Q0,J0,new0,JQ0,S) in rows:
    L=span(S)
    Sv=np.array([list(map(int,s)) for s in S])
    good=np.all(np.isin(Sv,[0,h]),axis=0)
    # pure-coset test for each character
    pure=np.zeros(len(chars),bool)
    for i,a in enumerate(chars):
        C=(a[None,:]+L)%d
        C=C[np.all(C>0,axis=1)]
        q=C.sum(1)//d
        pure[i]=(q==q[0]).all()
    pers=np.zeros(len(chars),bool)
    for i,a in enumerate(chars):
        pers[i]=HODGE[i] and all(pure[idx[tuple((t*a)%d)]] for t in (1,3))
    P=pers.sum()
    J=((chars==h)&good[None,:]).sum(1)>=4
    Q=(pers&J).sum()
    totP+=P; totQ+=Q
    if P!=P0 or Q!=Q0: bad+=1; badrows.append((P0,P,Q0,Q,' '.join(S)))
print('components',len(rows),'total |P|',totP,'total QB',totQ,'mismatches',bad)
for r in badrows[:10]: print(r)

# ---- independent J / J3 (Shioda-Katsura block pieces), own implementation of the stated criteria
def blocks_of(Sv):
    comp=list(range(n))
    def f(i):
        while comp[i]!=i: i=comp[i]
        return i
    used=set()
    for m in Sv:
        sup=[i for i in range(n) if m[i]]; used|=set(sup)
        for i in sup[1:]: comp[f(i)]=f(sup[0])
    out={}
    for i in sorted(used): out.setdefault(f(i),[]).append(i)
    return list(out.values())
def piece(c):
    s=sum(c)%d
    ch=list(c) if s==0 else list(c)+[d-s]
    return len(ch)-2, sum(ch)//d-1
T=dict(J=0,J3=0,JQ=0,J3Q=0,fJ=0,fJ3=0,fJQ=0,fJ3Q=0)
for (P0,Q0,J0,new0,JQ0,S) in rows:
    Sv=np.array([list(map(int,s)) for s in S])
    good=np.all(np.isin(Sv,[0,h]),axis=0)
    L=span(S)
    pers=np.array([HODGE[i] and all(
        (lambda a2: (lambda C: (C.sum(1)//d==C.sum(1)[0]//d).all())(((a2[None,:]+L)%d)[np.all(((a2[None,:]+L)%d)>0,axis=1)]))((t*a)%d)
        for t in (1,3)) for i,a in enumerate(chars)])
    Pc=chars[pers]
    bl=blocks_of(Sv)
    G={tuple(B):np.unique(L[:,B],axis=0) for B in bl}
    def cov(a,allow3):
        for B in bl:
            ab=a[B]; dim,p=piece(ab)
            if dim>=4 or (dim==3 and not allow3) or (dim==2 and p!=1): return False
            types=set()
            for g in G[tuple(B)]:
                c=(ab+g)%d
                if (c==0).any(): continue
                dm,pp=piece(c)
                if dm!=dim: return False
                types.add(pp)
            if len(types)>1: return False
        return True
    cj=np.array([cov(a,False) for a in Pc]); c3=np.array([cov(a,True) for a in Pc])
    q=((Pc==h)&good[None,:]).sum(1)>=4
    T['J']+=cj.sum(); T['J3']+=c3.sum(); T['JQ']+=(cj|q).sum(); T['J3Q']+=(c3|q).sum()
    T['fJ']+=cj.all(); T['fJ3']+=c3.all(); T['fJQ']+=(cj|q).all(); T['fJ3Q']+=(c3|q).all()
    if cj.sum()!=J0 or (cj|q).sum()!=JQ0: print('J mismatch',S,J0,cj.sum(),JQ0,(cj|q).sum())
print({k:int(v) for k,v in T.items()})
