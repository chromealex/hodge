"""dim of G-invariants in wedge^k(V), G=SO(6) (complexified Hodge group of a generic type III sixfold),
V = C^6 (x) C^2 with trivial action on C^2. Also SO(6)xGL2-decomposition of invariant part."""
import itertools
from collections import Counter
W6=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]
# V weights: (so6 weight, gl2 weight index 0/1)
V=[(w,t) for w in W6 for t in (0,1)]
def weyl_D3():
    out=[]
    for p in itertools.permutations(range(3)):
        sgnp=1
        for i in range(3):
            for j in range(i+1,3):
                if p[i]>p[j]: sgnp=-sgnp
        for s in itertools.product([1,-1],repeat=3):
            if s[0]*s[1]*s[2]==1:
                # det of signed perm matrix: sgnp * prod s = sgnp
                out.append((p,s,sgnp))
    return out
WG=weyl_D3(); rho=(2,1,0)
def act(g,v):
    p,s,_=g; return tuple(s[i]*v[p[i]] for i in range(3))
shifts=[(tuple(r-x for r,x in zip(rho,act(g,rho))) ,g[2]) for g in WG]
# character of wedge^k with GL2 torus grading
for k in range(0,13):
    C=Counter()
    for S in itertools.combinations(range(12),k):
        w=tuple(sum(V[i][0][c] for i in S) for c in range(3))
        t=sum(V[i][1] for i in S)   # number of weights from second copy
        C[(w,t)]+=1
    # invariant multiplicity graded by t:  m0 = sum eps(w) m(rho - w rho)
    inv=Counter()
    for t in range(k+1):
        s=0
        for sh,e in shifts:
            # multiplicity of weight (w rho - rho) = -sh
            s+=e*C.get((tuple(-x for x in sh),t),0)
        if s: inv[t]=s
    tot=sum(inv.values())
    print(k, 'dim inv =',tot, ' GL2-torus weights (t):',dict(inv))
