"""Finite certificates for the involution-only K3 complement to parity Hesse.
No claim that finite checks prove the Chow decomposition theorem.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import permutations, product
import json
import sympy as sp

H=((1,-1,0,0,0,0),(1,0,-1,0,0,0))
G=(0,0,0,3,-3,0)
PH=((3,3,0,0,0,0),(0,0,3,3,0,0))
PG=(1,1,-1,-1,0,0)
M=sp.Matrix([[4,-2,-2,0,0],[-2,4,-2,0,0],[1,1,1,0,0],[0,0,0,1,0],[0,0,0,0,1]])
def key(a):return tuple((v-a[-1])%6 for v in a[:-1])
def phase(a,e):return sum(x*y for x,y in zip(a,e))%6
def eligible(a,h,g):return all(phase(a,e)==0 for e in h) and phase(a,g)!=0
def group(gens):
    return {key(tuple(sum(c*e[i] for c,e in zip(cs,gens)) for i in range(6))) for cs in product(range(6),repeat=len(gens))}
def blocks():
    out=defaultdict(list)
    for a in product(range(1,6),repeat=6):
        if sum(a)%6==0:out[key(a)].append(a)
    return out

def census():
    bs=blocks();seen=set();rows=[]
    for k,aa in sorted(bs.items()):
        if k in seen:continue
        ps=set(permutations(aa[0]));orb={key(p) for p in ps};orb|={tuple(-v%6 for v in b) for b in orb};seen|=orb
        rep=min(tuple(sorted(a)) for b in orb for a in bs[b]);d=len(aa);cap=sum(sum(a)==18 for a in aa)
        if any(len(bs[b])!=d or sum(sum(a)==18 for a in bs[b])!=cap for b in orb):raise ArithmeticError('nonuniform orbit')
        h=min((p for p in ps if eligible(p,PH,PG)),default=None)
        i=min((p for p in ps if eligible(p,H,G)),default=None)
        rows.append(dict(rep=rep,blocks=len(orb),dimension=d,h22=cap,hesse=h,involution=i))
    return sorted(rows,key=lambda a:a['rep'])

def projector():
    h=group(H);k=group((*H,G));p={e:Fraction(int(e in h),len(h))-Fraction(1,len(k)) for e in k}
    q=defaultdict(Fraction)
    for a,c in p.items():
        for b,d in p.items():q[tuple((x+y)%6 for x,y in zip(a,b))]+=c*d
    if {a:c for a,c in q.items() if c}!=p or any(p.get(tuple(-x%6 for x in a))!=c for a,c in p.items()):raise ArithmeticError('bad projector')
    return p

def geometry():
    x,y,z,a,b,c=sp.symbols('x y z a b c',nonzero=True);t=sp.Symbol('t');A,U,Q=sp.symbols('A U Q')
    u=x*y*z;r=x**6/u**2;s=y**6/u**2
    f=sum(v**6 for v in (x,y,z,a,b,c))-6*t*u*a*b*c
    g=(r+s+1/(r*s))*u**2+a**6+b**6+c**6-6*t*u*a*b*c
    if sp.cancel(f-g)!=0:raise ArithmeticError('quotient identity')
    S=a**6+b**6+c**6;P=a*b*c
    if sp.expand(A*(A*U**2+S-6*t*U*P)-((A*U-3*t*P)**2-(9*t**2*P**2-A*S)))!=0:raise ArithmeticError('double plane identity')
    if sp.expand((Q**2-9*t**2*P**2+A*S).subs({a:-a,b:-b},simultaneous=True)-(Q**2-9*t**2*P**2+A*S))!=0:raise ArithmeticError('involution not preserving equation')
    # The residue numerator determinant is +1; the defining equation and Q are fixed.
    if M.det()!=36 or tuple(v%6 for v in M*sp.Matrix(key(G)))!=(0,0,0,3,3):raise ArithmeticError('map or action mismatch')
    ker={e for e in product(range(6),repeat=5) if all(v%6==0 for v in M*sp.Matrix(e))}
    if ker!=group(H):raise ArithmeticError('kernel mismatch')
    return dict(degree=36,kernel_order=len(ker),larger_group_order=len(group((*H,G))),fiber_involution='[a:b:c:Q] -> [-a:-b:c:Q]',good_base='A != 0 and A^3 != 27*t^6')

def certificate():
    rows=census();p=projector();h=Counter(sum(a)//6-1 for aa in blocks().values() for a in aa if eligible(a,H,G))
    missing=[r for r in rows if not r['hesse'] and not r['involution']];extra=[r for r in rows if not r['hesse'] and r['involution']]
    return dict(geometry=geometry(),projector_terms=len(p),projector_coefficients={str(k):v for k,v in Counter(p.values()).items()},fixed_hodge_vector=[h[i] for i in range(5)],additional_blocks=sum(r['blocks'] for r in extra),additional_h22=sum(r['blocks']*r['h22'] for r in extra),covered_blocks=sum(r['blocks'] for r in rows if r['hesse'] or r['involution']),missing=missing,orbits=rows,invariant_hodge_rank='unknown')
if __name__=='__main__':print(json.dumps(certificate(),indent=2))
