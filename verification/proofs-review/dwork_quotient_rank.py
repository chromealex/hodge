# Independent check of the second proof (Sec. "quotient") of paper/dwork-hodge.tex:
# rank of projections to W-blocks of e_{H'} v_a over pair groups D x D and triple groups W(D3) x W(D3), incl. torus conjugates.
from itertools import product, permutations, combinations
p=(1<<61)-1
# element of order 6 in F_p
for g0 in range(2,100):
    z=pow(g0,(p-1)//6,p)
    if pow(z,2,p)!=1 and pow(z,3,p)!=1: break
A=[a for a in product(range(1,6),repeat=6) if sum(a)%6==0]
key=lambda a: min(tuple((v+k)%6 for v in a) for k in range(6))
blocks={}
for a in A: blocks.setdefault(key(a),[]).append(a)
Pi=set(v for b in blocks.values() if all(sum(x)==18 for x in b) for v in b)
def compose(g,h):  # substitution x_k -> z^{e_k} x_{pi(k)}; (g o h)^* = h^* g^* ; we only need the group as a set
    pg,eg=g; ph,eh=h
    # apply h then g as substitutions: x_k -h-> z^{eh_k} x_{ph(k)} -g-> z^{eh_k+eg_{ph(k)}} x_{pg(ph(k))}
    return (tuple(pg[ph[k]] for k in range(6)), tuple((eh[k]+eg[ph[k]])%6 for k in range(6)))
def closure(gens):
    e=(tuple(range(6)),(0,)*6); S={e}; frontier=[e]
    while frontier:
        new=[]
        for s in frontier:
            for g in gens:
                c=compose(g,s)
                if c not in S: S.add(c); new.append(c)
        frontier=new
    return S
def sgn(pm):
    s=1; pm=list(pm)
    for i in range(6):
        while pm[i]!=i:
            j=pm[i]; pm[i],pm[j]=pm[j],pm[i]; s=-s
    return s
def act(g,a):  # g^* v_a = sgn * z^{sum e_k a_k} v_b, b_{pi(k)}=a_k
    pm,e=g; b=[0]*6
    for k in range(6): b[pm[k]]=a[k]
    return tuple(b), (sgn(pm)*pow(z,sum(e[k]*a[k] for k in range(6))%6,p))%p
def eH(H,a):
    v={}
    for g in H:
        b,c=act(g,a); v[b]=(v.get(b,0)+c)%p
    return {b:c for b,c in v.items() if c}
def gen_perm(i,j,ei=0,ej=0):
    pm=list(range(6)); pm[i],pm[j]=j,i; e=[0]*6; e[i]=ei; e[j]=ej; return (tuple(pm),tuple(e))
def gen_diag(d):
    return (tuple(range(6)),tuple(d))
vecs={}  # block key -> list of vectors (dict over block members)
def add(v,tau=None,a=None):
    for b,c in v.items():
        pass
    byblock={}
    for b,c in v.items():
        if tau is not None:
            c=c*pow(z,(sum(tau[k]*(b[k]-a[k]) for k in range(6)))%6,p)%p
        byblock.setdefault(key(b),{})[b]=c
    for k_,w in byblock.items(): vecs.setdefault(k_,[]).append(w)
def rank_mod(rows,cols):
    M=[[r.get(c,0) for c in cols] for r in rows]; rk=0; ncol=len(cols)
    for c in range(ncol):
        piv=next((i for i in range(rk,len(M)) if M[i][c]),None)
        if piv is None: continue
        M[rk],M[piv]=M[piv],M[rk]; inv=pow(M[rk][c],p-2,p)
        for i in range(len(M)):
            if i!=rk and M[i][c]:
                f=M[i][c]*inv%p; M[i]=[(x-f*y)%p for x,y in zip(M[i],M[rk])]
        rk+=1
    return rk
def total_rank():
    tot=0
    for k_,rows in vecs.items():
        cols=sorted(set(b for r in rows for b in r)); tot+=rank_mod(rows,cols)
    return tot
# ---- pair groups
idx=range(6)
pairings=set()
for i,j in combinations(idx,2):
    for k,l in combinations([m for m in idx if m not in (i,j)],2):
        pairings.add(frozenset([(i,j),(k,l)]))
for P_ in pairings:
    (i,j),(k,l)=sorted(P_)
    for c1 in range(6):          # swap coefficient (zeta^c1, zeta^-c1): covers lambda=+-1 and all torus conjugates
        for c2 in range(6):
            d1=[0]*6; d1[i]=2; d1[j]=4
            d2=[0]*6; d2[k]=2; d2[l]=4
            H=closure([gen_diag(d1),gen_perm(i,j,c1,(-c1)%6),gen_diag(d2),gen_perm(k,l,c2,(-c2)%6)])
            assert len(H)==36
            for a in Pi:
                v=eH(H,a)
                if v: add(v)
r_pairs=total_rank()
print('pair groups: rank',r_pairs)
pairvecs=dict(vecs); vecs.clear()
# ---- triple groups W(D3) x W(D3) with torus conjugates tau (mod scalars per triple)
tri_rank_noconj=None
def tri_gens(T):
    i,j,k=T; g=[gen_perm(i,j),gen_perm(j,k)]
    d=[0]*6; d[i]=3; d[j]=3; g.append(gen_diag(d))
    d=[0]*6; d[j]=3; d[k]=3; g.append(gen_diag(d))
    return g
parts=set()
for T in combinations(idx,3):
    T2=tuple(m for m in idx if m not in T); parts.add(frozenset([T,T2]))
for conj in (False,True):
    vecs.clear()
    for P_ in parts:
        T,T2=sorted(P_)
        H=closure(tri_gens(T)+tri_gens(T2)); assert len(H)==576
        for a in Pi:
            v=eH(H,a)
            if not v: continue
            if not conj: add(v); continue
            for t1 in product(range(6),repeat=2):
                for t2 in product(range(6),repeat=2):
                    tau=[0]*6; tau[T[1]],tau[T[2]]=t1; tau[T2[1]],tau[T2[2]]=t2
                    add(v,tau,a)
    print('triple groups, conjugates' if conj else 'triple groups, no conjugates','rank',total_rank())
tri=dict(vecs)
for k_,rows in pairvecs.items(): vecs.setdefault(k_,[]).extend(rows)
print('combined rank',total_rank(),'of |Pi|',len(Pi))
