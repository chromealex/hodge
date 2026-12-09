# Own recount of CI coverage (pairs, quad+pairs, two quads) for sampled sextic sixfold components.
# Own persistence (HNF cosets of <S>+6Z^8, middle type sum=24, Galois u=5), own design enumeration,
# char-0 quad supports (q6s_quads_char0.json), pair patterns from exact root-of-unity sums.
import sys, re, json, itertools, glob, random, numpy as np
d,n=6,8
def hnf(gens):
    rows=[list(g) for g in gens]+[[d if i==j else 0 for j in range(n)] for i in range(n)]
    H=[]
    for col in range(n):
        piv=[r for r in rows if r[col]]; rest=[r for r in rows if not r[col]]
        while len(piv)>1:
            piv.sort(key=lambda r:abs(r[col])); p=piv[0]; new=[p]
            for r in piv[1:]:
                q=r[col]//p[col]; r2=[x-q*y for x,y in zip(r,p)]
                (new if r2[col] else rest).append(r2)
            piv=new
        p=piv[0]; p=[-x for x in p] if p[col]<0 else p; H.append(p); rows=rest
    return np.array(H,dtype=np.int64)
chars=np.array([a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0],dtype=np.int64)
W=6**np.arange(n)[::-1]
code=chars@W
cidx=-np.ones(6**n,dtype=np.int64); cidx[code]=np.arange(len(chars))
gal=cidx[((5*chars)%d)@W]; middle=chars.sum(1)==24
def P_of(S):
    Hn=hnf(S); X=chars.copy()
    for i in range(n):
        q=np.floor_divide(X[:,i],Hn[i,i]); X-=q[:,None]*Hn[i][None,:]
    _,lab=np.unique(X,axis=0,return_inverse=True); lab=lab.ravel()
    bad=np.zeros(lab.max()+1,bool); np.logical_or.at(bad,lab[~middle],True); Q=~bad[lab]
    return Q&Q[gal]
# pair patterns: {b : sum_{z in T} z^b != 0}, z^6=-1, exact via integer check on cyclotomic reps (use high-precision floats)
import cmath
roots=[cmath.exp(1j*cmath.pi*(2*k+1)/6) for k in range(6)]
PATS=sorted({tuple(b for b in range(1,6) if abs(sum(roots[k]**b for k in T))>1e-9) for r in range(1,6) for T in itertools.combinations(range(6),r)},key=lambda t:(len(t),t))
PATS=[p for p in PATS if p]
print('pair patterns',PATS)
QL={k:[tuple(x) for x in v] for k,v in json.load(open('/tmp/rv/q6/q6s_quads_char0.json')).items()}
def matchings(vs):
    if not vs: yield []; return
    a=vs[0]
    for b in vs[1:]:
        for m in matchings([v for v in vs if v not in (a,b)]): yield [(a,b)]+m
designs=set()
def add(sup):
    designs.add(frozenset(sup))
for mt in matchings(list(range(8))):
    for pats in itertools.product(PATS,repeat=4):
        sup=[]
        for bs in itertools.product(*pats):
            a=[0]*8
            for (i,j),b in zip(mt,bs): a[i]=b; a[j]=6-b
            sup.append(tuple(a))
        add(sup)
quadarr=[]  # (vars tuple ordered, local support)
for Qv in itertools.combinations(range(8),4):
    for k,L in QL.items():
        for perm in itertools.permutations(Qv):
            quadarr.append((Qv,perm,L))
for Qv,perm,L in quadarr:
    Rv=[v for v in range(8) if v not in Qv]
    for mt in matchings(Rv):
        for p1 in PATS:
            for p2 in PATS:
                sup=[]
                for l in L:
                    for b1 in p1:
                        for b2 in p2:
                            a=[0]*8
                            for v,x in zip(perm,l): a[v]=x
                            (i,j),(k2,m2)=mt; a[i]=b1;a[j]=6-b1;a[k2]=b2;a[m2]=6-b2
                            sup.append(tuple(a))
                add(sup)
qd={}
for Qv,perm,L in quadarr: qd.setdefault(Qv,[]).append((perm,L))
for Qv in qd:
    Rv=tuple(v for v in range(8) if v not in Qv)
    if Qv>Rv: continue
    for perm1,L1 in qd[Qv]:
        for perm2,L2 in qd[Rv]:
            sup=[]
            for l1 in L1:
                for l2 in L2:
                    a=[0]*8
                    for v,x in zip(perm1,l1): a[v]=x
                    for v,x in zip(perm2,l2): a[v]=x
                    sup.append(tuple(a))
            add(sup)
designs=list(designs)
lens=np.array([len(s) for s in designs]); flat=np.array([cidx[np.array(a)@W] for s in designs for a in s])
assert (flat>=0).all()
offs=np.concatenate([[0],np.cumsum(lens)[:-1]])
print('distinct designs',len(designs),'total support entries',len(flat),flush=True)
# their per-component numbers
theirs={}
for line in open('/home/user/hodge/verification/semiregularity/sixfolds/ci6_cover_10009.txt'):
    m=re.match(r'(\(\(.*\)\)) \|P\| (\d+) pairs (\d+) all CI (\d+)',line)
    if m: theirs[frozenset(eval(m[1]))]=(int(m[2]),int(m[3]),int(m[4]))
comps=[]
for f in sorted(glob.glob('/home/user/hodge/verification/diagonal/data/qb_d6_n8_part*.txt')):
    for line in open(f):
        m=re.match(r'\s*\|S\|=(\d+) \|P\|=(\d+) .*?rec=\d+\s+((?:\d{8}\s*)+)',line)
        if m: comps.append((int(m[2]),[tuple(int(c) for c in w) for w in m[3].split()]))
print('components',len(comps),flush=True)
random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 0)
NS=int(sys.argv[2]) if len(sys.argv)>2 else 30
sample=random.sample(comps,NS)
mism=0; totP=totC=0
for P0,S in sample:
    P=P_of(S)
    ok=np.logical_and.reduceat(P[flat],offs)
    cov=np.zeros(len(chars),bool); cov[flat[np.repeat(ok,lens)]]=True
    t=theirs.get(frozenset(S))
    line=(len(S),int(P.sum()),P0,int(cov.sum()),t)
    if t is None or P.sum()!=P0 or t[0]!=P0 or cov.sum()!=t[2]: mism+=1; print('MISMATCH',line,flush=True)
    else: print('ok',line,flush=True)
    totP+=P.sum(); totC+=cov.sum()
print('full',sum(1 for _ in []),'sample',NS,'|P|',int(totP),'covered',int(totC),'mismatches',mism)
