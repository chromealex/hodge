# Independent recount of ATL-2: subgroups L of G={g in (Z/6)^6: sum g=0} with P(L) nonempty and <T1(P(L))> = L.
# P(L) = {a in A : every a+l (l in L) with no zero entry has sum 18}  (Galois-stability automatic: B_{-a} = -B_a, L=-L)
# T1(P) = degree-6 monomials m, not x_i^6 / x_i^5 x_j, with: for all a in P exists i: m_i + a_i >= 6.
import numpy as np, itertools, sys, time
from collections import Counter
A=[a for a in itertools.product(range(1,6),repeat=6) if sum(a)%6==0]
A_np=np.array(A)
Gel=[g for g in itertools.product(range(6),repeat=6) if sum(g)%6==0]
gidx={g:i for i,g in enumerate(Gel)}
G_np=np.array(Gel)
# bad[a,g] = a+g has no zero entry and sum != 18
S_=(A_np[:,None,:]+G_np[None,:,:])%6
bad=((S_!=0).all(2)) & (S_.sum(2)!=18)
del S_
def subspaces(p):
    # all subspaces of the hyperplane {sum=0} in F_p^6, as lists of vectors (tuples mod p)
    hyp=[v for v in itertools.product(range(p),repeat=6) if sum(v)%p==0]
    basis=[tuple(1 if j==i else (p-1 if j==5 else 0) for j in range(6)) for i in range(5)]
    seen=set(); out=[]
    # enumerate via RREF in coordinates w.r.t. basis
    def vec(c): return tuple(sum(c[i]*basis[i][j] for i in range(5))%p for j in range(6))
    for k in range(6):
        for piv in itertools.combinations(range(5),k):
            free=[(r,c) for r in range(k) for c in range(5) if c>piv[r] and c not in piv]
            for vals in itertools.product(range(p),repeat=len(free)):
                rows=[[0]*5 for _ in range(k)]
                for r in range(k): rows[r][piv[r]]=1
                for (r,c),v in zip(free,vals): rows[r][c]=v
                span=set()
                for coef in itertools.product(range(p),repeat=k):
                    c=[sum(coef[r]*rows[r][j] for r in range(k))%p for j in range(5)]
                    span.add(vec(c))
                out.append(frozenset(span))
    return out
t0=time.time()
S2=subspaces(2); S3=subspaces(3)
print('subspaces',len(S2),len(S3),time.time()-t0); sys.stdout.flush()
def emb2(v): return tuple(3*x%6 for x in v)
def emb3(w): return tuple(4*x%6 for x in w)
def Pmask(Lels):
    idx=np.array([gidx[g] for g in Lels])
    return ~bad[:,idx].any(1)
P2=[Pmask([emb2(v) for v in L]) for L in S2]
P3=[Pmask([emb3(w) for w in L]) for L in S3]
print('P2/P3 done',time.time()-t0); sys.stdout.flush()
mons=[m for m in itertools.product(range(7),repeat=6) if sum(m)==6 and max(m)<6 and not (max(m)==5)]
M_np=np.array(mons)
def rank_mod(vecs,p):
    M=[[int(x) for x in v] for v in vecs]; rk=0
    for c in range(6):
        piv=next((i for i in range(rk,len(M)) if M[i][c]%p),None)
        if piv is None: continue
        M[rk],M[piv]=M[piv],M[rk]; inv=pow(M[rk][c],p-2,p)
        for i in range(len(M)):
            if i!=rk and M[i][c]%p:
                f=M[i][c]*inv%p; M[i]=[(x-f*y)%p for x,y in zip(M[i],M[rk])]
        rk+=1
    return rk
comps=[]
P2b=[np.packbits(x) for x in P2]; P3b=[np.packbits(x) for x in P3]
for i2,L2 in enumerate(S2):
    for i3,L3 in enumerate(S3):
        if not (P2b[i2]&P3b[i3]).any(): continue
        cand=np.nonzero(P2[i2]&P3[i3])[0]
        Lels=[tuple((x+y)%6 for x,y in zip(emb2(v),emb3(w))) for v in L2 for w in L3]
        idx=np.array([gidx[g] for g in Lels])
        ok=cand[~bad[np.ix_(cand,idx)].any(1)]
        if len(ok)==0: continue
        Pa=A_np[ok]
        # T1: m such that for all a in P exists i with m_i+a_i>=6
        T1=((M_np[:,None,:]+Pa[None,:,:])>=6).any(2).all(1)
        S=M_np[T1]
        if len(S)==0: continue
        # <S> == L ?  compare mod-2 and mod-3 spans
        if rank_mod([tuple(x%2 for x in m) for m in S],2)!=(len(L2).bit_length()-1): continue
        if rank_mod([tuple(x%3 for x in m) for m in S],3)!=round(np.log(len(L3))/np.log(3)): continue
        # spans contained in L? (rank equal + containment => equal)
        L2s=set(L2); L3s=set(L3)
        if not all(tuple(x%2 for x in m) in L2s for m in S): continue
        if not all(tuple(x%3 for x in m) in L3s for m in S): continue
        comps.append((frozenset(map(tuple,S)),len(ok)))
print('components (labelled)',len(comps),time.time()-t0)
# S6 orbits
def canon(S):
    return min(tuple(sorted(tuple(m[p[i]] for i in range(6)) for m in S)) for p in itertools.permutations(range(6)))
orb={}
for S,np_ in comps:
    c=canon(S); orb.setdefault(c,np_)
print('up to S6',len(orb))
print('by |S|',sorted(Counter(len(c) for c in orb).items()))
print('|P| multiset (top)',sorted(orb.values(),reverse=True)[:12])
import pickle; pickle.dump(orb,open('/tmp/atlas_orbits.pkl','wb'))
