# Independent check of criterion FT (k3-quotients K3-3): own persistence, own group construction,
# brute-force verification (family preserved, v_a fixed, PGL pseudo-reflections, h^{4,0}, h^{3,1} of invariants)
# and own mod-p rank certificate for e_a.
import sys, itertools, random, numpy as np
from math import gcd, comb
from functools import reduce
d=int(sys.argv[1]); S=[tuple(int(c) for c in w.split(',')) for w in sys.argv[2].split(';')]; n=6
SAMPLE=int(sys.argv[3]) if len(sys.argv)>3 else 20
random.seed(1)
# --- persistence (cosets of <S>+dZ^n pure middle type, Galois stable)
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
Hn=hnf(S)
def label(X):
    X=np.array(X,dtype=np.int64).reshape(-1,n).copy()
    for i in range(n):
        q=np.floor_divide(X[:,i],Hn[i,i]); X-=q[:,None]*Hn[i][None,:]
    return X
chars=np.array([a for a in itertools.product(range(1,d),repeat=n) if sum(a)%d==0],dtype=np.int64)
cidx={tuple(a):i for i,a in enumerate(chars)}
L=label(chars); _,lab=np.unique(L,axis=0,return_inverse=True); lab=lab.ravel()
middle=chars.sum(1)==3*d
bad=np.zeros(lab.max()+1,bool); np.logical_or.at(bad,lab[~middle],True); Q=~bad[lab]
ok=Q.copy()
for u in range(1,d):
    if gcd(u,d)==1: ok&=Q[[cidx[tuple((u*a)%d)] for a in chars]]
P=[tuple(int(x) for x in chars[i]) for i in np.nonzero(ok)[0]]
Pset=set(P); labof=lambda b: int(lab[cidx[b]])
print('d',d,'S',S,'|P|',len(P),flush=True)
# --- prime p = 1 mod d, root of unity
p=10**9+7
while True:
    p+=1
    if p%d==1 and all(p%k for k in range(2,int(p**.5)+1)): break
g=2
while True:
    z=pow(g,(p-1)//d,p)
    if all(pow(z,d//f,p)!=1 for f in range(2,d+1) if d%f==0 and all(f%e for e in range(2,f))): break
    g+=1
cols={}
for i in range(n): cols.setdefault(tuple(m[i] for m in S),[]).append(i)
T=[t for t in cols.values() if len(t)>=2]
bexp=[reduce(gcd,[d]+[m[j] for m in S]) for j in range(n)]
def perm_sign(pm):
    s=1; seen=set()
    for i in range(len(pm)):
        if i in seen: continue
        j=i; L_=0
        while j not in seen: seen.add(j); j=pm[j]; L_+=1
        s*=(-1)**(L_-1)
    return s
# group element: (pi tuple, c tuple) : x_i -> zeta^{c_i} x_{pi(i)}
def mul(g1,g2):  # apply g2 then g1 as substitution: (g1*g2)(x) = g2 substituted into g1
    p1,c1=g1; p2,c2=g2
    # x_i -> z^{c1_i} x_{p1(i)} -> z^{c1_i} z^{c2_{p1(i)}} x_{p2(p1(i))}
    return (tuple(p2[p1[i]] for i in range(n)), tuple((c1[i]+c2[p1[i]])%d for i in range(n)))
def act(gm,b):   # pullback of e_b: returns (coef exponent, sign, new char)
    pm,c=gm; nb=[0]*n
    for i in range(n): nb[pm[i]]=b[i]
    return sum(ci*bi for ci,bi in zip(c,b))%d, perm_sign(pm), tuple(nb)
def gens_for(a,choice):
    G=[]; used=set()
    for U in choice:
        used|=set(U)
        q=reduce(gcd,[bexp[i] for i in U]+[a[i] for i in U]); rp=reduce(gcd,[d]+[a[i]-a[U[0]] for i in U])
        for x,y in zip(U,U[1:]):
            pm=list(range(n)); pm[x],pm[y]=y,x
            for c in range(0,d,d//rp):
                cc=[0]*n; cc[x]=c; cc[y]=(-c)%d; G.append((tuple(pm),tuple(cc)))
        for i in U:
            cc=[0]*n; cc[i]=d//q; G.append((tuple(range(n)),tuple(cc)))
    for j in range(n):
        if j not in used:
            r=gcd(bexp[j],a[j]); cc=[0]*n; cc[j]=d//r; G.append((tuple(range(n)),tuple(cc)))
    return G
def closure(G):
    e=(tuple(range(n)),(0,)*n); seen={e}; fr=[e]
    while fr:
        nf=[]
        for x in fr:
            for gg in G:
                y=mul(x,gg)
                if y not in seen: seen.add(y); nf.append(y)
        fr=nf
    return seen
def is_pseudorefl(gm):
    pm,c=gm; moved=[i for i in range(n) if pm[i]!=i]
    if not moved:
        vals={}
        for x in c: vals[x]=vals.get(x,0)+1
        return len(vals)==2 and min(vals.values())==1
    if len(moved)!=2: return False
    i,j=moved; fix=[k for k in range(n) if pm[k]==k]
    if len({c[k] for k in fix})!=1: return False
    lam=c[fix[0]]  # 2-cycle eigenvalues: square roots of z^{c_i+c_j}; need lam to be one: 2lam = c_i+c_j
    return (2*lam-(c[i]+c[j]))%d==0
def kbound(a,choice):
    used=set(i for U in choice for i in U); N=0
    for U in choice:
        q=reduce(gcd,[bexp[i] for i in U]+[a[i] for i in U]); rp=reduce(gcd,[d]+[a[i]-a[U[0]] for i in U])
        N+=rp*comb(len(U),2)+(q-1)*len(U)
    N+=sum(gcd(bexp[j],a[j])-1 for j in range(n) if j not in used)
    return d-6-N
def subsets(Tc,a):
    out=[()]
    for r in range(2,len(Tc)+1):
        for U in itertools.combinations(Tc,r):
            if len({a[i] for i in U})==r: out.append(U)
    return out
zc=np.exp(2j*np.pi/d)
Vk={k:[tuple(int(x) for x in b) for b in chars if b.sum()==k*d] for k in (1,2)}
TW=[(0,)*n]+[tuple(random.randrange(d) for _ in range(n)) for _ in range(6)]
vecs={}; acc=0; checked=0; fails=[]
cnt=0
for a in P:
    for choice in itertools.product(*[subsets(t,a) for t in T]):
        choice=[U for U in choice if U]
        if not choice: continue
        K=kbound(a,choice)
        if K>=0: continue
        acc+=1
        orbit={}
        for perms in itertools.product(*[list(itertools.permutations(U)) for U in choice]):
            pm=list(range(n))
            for U,pu in zip(choice,perms):
                for x,y in zip(U,pu): pm[x]=y
            pm=tuple(pm); b=[0]*n
            for i in range(n): b[pm[i]]=a[i]
            orbit[tuple(b)]=perm_sign(pm)
        assert all(b in Pset for b in orbit)
        cnt+=1
        if cnt%SAMPLE==1:   # brute-force verification
            checked+=1
            Gr=closure(gens_for(a,choice))
            # family preserved
            for gm in Gr:
                pm,c=gm
                for m in S:
                    mm=[0]*n
                    for i in range(n): mm[pm[i]]=m[i]
                    assert tuple(mm) in S or tuple(mm)==m and False or tuple(mm)==m, 'monomial moved'
                    assert sum(c[i]*m[i] for i in range(n))%d==0, 'phase on monomial'
                # fixes v_a
                img={}
                for b,sg in orbit.items():
                    ph,s2,nb=act(gm,b); img[nb]=img.get(nb,0)+sg*s2*zc**ph
                assert all(abs(img.get(b,0)-sg)<1e-9 for b,sg in orbit.items()) and set(img)<=set(orbit), 'v_a not fixed'
            # pseudo-reflections in PGL (mod scalars in group)
            scal={gm for gm in Gr if gm[0]==tuple(range(n)) and len(set(gm[1]))==1}
            refl={gm for gm in Gr if is_pseudorefl(gm)}
            # classes mod scalars
            cls=set()
            for gm in refl:
                cls.add(min(mul(gm,s) for s in scal))
            Ktrue=d-6-len(cls)
            h={}
            for k in (1,2):
                tr=0
                for gm in Gr:
                    pm,c=gm
                    if k==1 or True:
                        sg=perm_sign(pm)
                        for b in Vk[k]:
                            if all(b[pm[i]]==b[i] for i in range(n)):
                                tr+=sg*zc**(sum(c[i]*b[i] for i in range(n))%d)
                h[k]=round((tr/len(Gr)).real,6)
            if Ktrue>K or h[1]!=0: fails.append((a,choice,K,Ktrue,h))
            if checked<=3 or Ktrue!=K: print('check',a,choice,'|G|',len(Gr),'Kformula',K,'Ktrue',Ktrue,'h40',h[1],'h31',h[2],flush=True)
        la=labof(a)
        for t in TW:
            w={}
            for b,sg in orbit.items():
                if labof(b)!=la: continue
                w[b]=(sg*pow(z,sum(t[i]*b[i] for i in range(n))%d,p))%p
            if w: vecs.setdefault(la,[]).append(w)
print('accepted (a,choice)',acc,'brute-checked',checked,'fails',len(fails),flush=True)
for f in fails[:5]: print('FAIL',f)
# rank certificate mod p
def rank_mod(M):
    M=[r[:] for r in M]; rk=0; ncol=len(M[0]) if M else 0
    for col in range(ncol):
        piv=next((i for i in range(rk,len(M)) if M[i][col]%p),None)
        if piv is None: continue
        M[rk],M[piv]=M[piv],M[rk]; inv=pow(M[rk][col],p-2,p)
        M[rk]=[x*inv%p for x in M[rk]]
        for i in range(len(M)):
            if i!=rk and M[i][col]%p:
                f=M[i][col]; M[i]=[(x-f*y)%p for x,y in zip(M[i],M[rk])]
        rk+=1
    return rk,M
cov=0
for la,ws in vecs.items():
    cs=sorted({b for w in ws for b in w}); ci={b:i for i,b in enumerate(cs)}
    M=[[0]*len(cs) for _ in ws]
    for r,w in enumerate(ws):
        for b,v in w.items(): M[r][ci[b]]=v
    rk,R=rank_mod(M)
    R=R[:rk]
    # e_b in rowspace iff RREF has a row equal to unit vector at b
    for b in cs:
        j=ci[b]
        if any(row[j]==1 and sum(1 for x in row if x)==1 for row in R): cov+=1
print('covered',cov,'of',len(P),flush=True)
