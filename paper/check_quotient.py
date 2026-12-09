"""Ranks of the classes reached by the reflection-group quotient (Lefschetz) argument on the sextic Dwork pencil:
(1) pair groups D3 x D3 -> 1080 characters; (2) triple groups W(D3) x W(D3) and torus conjugates -> the 90 {1,1,3,3,5,5}.
using only automorphisms that exist on EVERY member: W (product-one torus mod scalars) and S6.

For a pairing sigma = ({i,j},{k,l}) let G_sigma = D3 x D3 (swap and (om, om^-1) on each pair).
Every G_sigma-invariant Hodge class of X_t is algebraic (paper, Section 7). At t = 0, in the residue
basis v_a = res(x^(a-1) Omega / F^3), a torus element acts by prod g_i^a_i and a transposition by
v_a -> -v_{s(a)} (Omega changes sign). The G_sigma-average of v_a is zero unless a_i = a_j mod 3 on
both pairs. The W-span of a vector contains its projections to W-blocks (a ~ a + k(1,...,1)).
We collect these projections for all pairings and all a in Pi and compute the rank mod a large prime
(a lower bound for the rank over Q; the upper bound is |Pi| = 1170). Since W and S6 act on the whole
family, the span is a flat sub-local system, so its rank at t = 0 is its rank on every member.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'verification'))
from itertools import combinations
from persistent_census import characters, blocks, is_22

PR = 2**61 - 1
TWISTED = True

def blockkey(a):
    sh = [tuple((x + k) % 6 for x in a) for k in range(6)]
    return min(s for s in sh if 0 not in s)

def main():
    bl = blocks(characters())
    Pi = sorted(a for m in bl.values() if all(map(is_22, m)) for a in m)
    idx = {a: n for n, a in enumerate(Pi)}
    vecs = []
    for i, j in combinations(range(6), 2):
        rest = [k for k in range(6) if k not in (i, j)]
        for k, l in combinations(rest, 2):
            if (k, l) < (i, j): continue
            for a in Pi:
              if (a[i] - a[j]) % 3 or (a[k] - a[l]) % 3: continue
              for e1 in (0, 1):          # twisted swap (x_i,x_j) -> (lam x_j, lam^-1 x_i), lam = (-1)^e1
                for e2 in (0, 1):
                  if not TWISTED and (e1 or e2): continue
                  u = {}
                  for s1 in (0, 1):
                    for s2 in (0, 1):
                        b = list(a)
                        sg = 1
                        if s1: b[i], b[j] = b[j], b[i]; sg *= -((-1) ** (e1 * (a[i] - a[j])))
                        if s2: b[k], b[l] = b[l], b[k]; sg *= -((-1) ** (e2 * (a[k] - a[l])))
                        b = tuple(b)
                        u[b] = u.get(b, 0) + sg
                  byblock = {}
                  for b, c in u.items():
                    if c: byblock.setdefault(blockkey(b), {})[b] = c
                  for part in byblock.values():
                    vecs.append({idx[b]: c % PR for b, c in part.items()})
    # rank mod PR by sparse elimination
    pivots = {}
    for v in vecs:
        v = dict(v)
        while v:
            p = min(v)
            if p not in pivots:
                inv = pow(v[p], PR - 2, PR)
                pivots[p] = {q: c * inv % PR for q, c in v.items()}
                break
            row, c = pivots[p], v[p]
            for q, rc in row.items():
                v[q] = (v.get(q, 0) - c * rc) % PR
                if v[q] == 0: del v[q]
    print('persistent', len(Pi), 'vectors', len(vecs), 'rank', len(pivots))
    return len(pivots), len(Pi)


# ---- Triple groups W(D3)xW(D3) and their torus conjugates: the 90 characters {1,1,3,3,5,5} ----
def triples():
    import itertools
    PR=2**61-1
    for g in range(2,100):
        z=pow(g,(PR-1)//6,PR)
        if pow(z,2,PR)!=1 and pow(z,3,PR)!=1: break
    P=sorted(set(itertools.permutations((1,1,3,3,5,5))))
    idx={a:i for i,a in enumerate(P)}
    def psign(p):
        s=1
        for i in range(len(p)):
            for j in range(i+1,len(p)):
                if p[i]>p[j]: s=-s
        return s
    def tri_avg(vals,t):
        # vals: values a on triple positions 0,1,2; element x_m -> s_m t_m t_{p(m)}^-1 x_{p(m)}
        # pulls back monomial; returns {new vals tuple: coef}
        out={}
        for p in itertools.permutations(range(3)):
            for s in itertools.product((1,-1),repeat=3):
                if s[0]*s[1]*s[2]!=1: continue
                coef=psign(p); e=0
                for m in range(3):
                    coef*=s[m]**vals[m]; e+=(t[m]-t[p[m]])*vals[m]
                b=[0]*3
                for m in range(3): b[p[m]]=vals[m]
                b=tuple(b); out[b]=(out.get(b,0)+coef*pow(z,e%6,PR))%PR
        return {b:v for b,v in out.items() if v}
    def bk(a):
        return min(t for t in (tuple((x+k)%6 for x in a) for k in range(6)) if 0 not in t)
    pivots={}
    def add(v):
        v=dict(v)
        while v:
            p=min(v)
            if p not in pivots:
                inv=pow(v[p],PR-2,PR); pivots[p]={q:c*inv%PR for q,c in v.items()}; return
            row,c=pivots[p],v[p]
            for q,rc in row.items():
                v[q]=(v.get(q,0)-c*rc)%PR
                if v[q]==0: del v[q]
    nv=0; untw=None
    for T1 in itertools.combinations(range(6),3):
        if 0 not in T1: continue
        T2=tuple(k for k in range(6) if k not in T1)
        for a in P:
            v1=tuple(a[k] for k in T1); v2=tuple(a[k] for k in T2)
            if sorted(v1)!=[1,3,5] or sorted(v2)!=[1,3,5]: continue
            A1=[tri_avg(v1,(0,)+tw) for tw in itertools.product(range(6),repeat=2)]
            A2=[tri_avg(v2,(0,)+tw) for tw in itertools.product(range(6),repeat=2)]
            for d1 in A1:
                for d2 in A2:
                    byb={}
                    for b1,c1 in d1.items():
                        for b2,c2 in d2.items():
                            b=[0]*6
                            for m in range(3): b[T1[m]]=b1[m]; b[T2[m]]=b2[m]
                            b=tuple(b)
                            byb.setdefault(bk(b),{})[idx[b]]=c1*c2%PR
                    for part in byb.values(): add(part); nv+=1
        pass
    print('vectors',nv,'rank on the 90:',len(pivots))
    return len(pivots)

if __name__ == '__main__':
    main()
    triples()
