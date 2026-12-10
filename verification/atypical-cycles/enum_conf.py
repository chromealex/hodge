# enumerate 6-point configs in {-1,0,1}^3 (affine rank 3), up to translation/GL3(Z) roughly via matroid invariant
import itertools, sys
from fractions import Fraction
pts=list(itertools.product((-1,0,1),repeat=3))
def nf(v):
    g=next(a for a in v if a); return tuple(Fraction(a,g) for a in v)
def det3(a,b,c): return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
seen={}; maxf=int(sys.argv[1])
for S in itertools.combinations(pts,6):
    if S[0]!=(-1,-1,-1) and min(S)[0]>-1: pass
    d=[tuple(b[k]-a[k] for k in range(3)) for a,b in itertools.combinations(S,2)]
    if max(abs(det3(*t)) for t in itertools.combinations(d[:5],3))==0 and max(abs(det3(*t)) for t in itertools.combinations(d,3))==0: continue
    forms={}
    for v in d: forms[nf(v)]=forms.get(nf(v),0)+1
    if len(forms)>maxf: continue
    # invariant: affine matroid of the 6 points (which 4-subsets coplanar, which 3-subsets collinear) + form multiplicities
    cop=sorted(sum(1 for q in itertools.combinations(range(6),4) if i in q and det3(*[tuple(S[j][k]-S[q[0]][k] for k in range(3)) for j in q[1:]])==0) for i in range(6))
    col=sorted(sum(1 for q in itertools.combinations(range(6),3) if i in q and all(a==0 for a in (lambda u,v:(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]))(tuple(S[q[1]][k]-S[q[0]][k] for k in range(3)),tuple(S[q[2]][k]-S[q[0]][k] for k in range(3))))) for i in range(6))
    key=(len(forms),tuple(sorted(forms.values())),tuple(cop),tuple(col))
    if key not in seen: seen[key]=S
for k,S in sorted(seen.items()): print(k[0],repr([list(p) for p in S]),k[1:])
print(len(seen),file=sys.stderr)
