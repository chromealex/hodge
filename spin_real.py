"""Exact conjugation and reduced real period kernel, stages 69–70."""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, product
from math import factorial, prod
import sympy as sp

H = sp.Matrix(5,5,lambda i,j:(2,-6,15,-20,15)[abs(i-j)])
A = sp.zeros(5)
for i in range(4):
    A[i+1,i] = 1
A[:,4] = sp.Matrix([-1]*5)
e = sp.eye(5)[:,0]
K = sp.Matrix.hstack(*[-(A**((-j)%6))*e for j in range(5)])
R = sp.eye(5)-e*(e.T*H)
B = sp.Matrix([[1,0,0],[0,2,0],[0,2,-1],[0,1,0],[0,0,1]])

@lru_cache(None)
def gamma_bounds(k):
    if k not in range(1,6):
        raise ValueError("k must be 1..5")
    # Integrate even Taylor polynomial on [0,2], then use the odd
    # truncation for a lower bound and exp(-64)<2**(-64) for the tail.
    x=Q(64); term=6*Q(2)**k; total=Q(0)
    for j in range(301):
        total += term/(k+6*j)
        term *= -x/(j+1)
    lo=total+term/(k+6*301)
    hi=total+Q(1,2**64)
    D=10**14
    return Q((lo*D)//1,D),Q(-((-hi*D)//1),D)

def residue_sum(k,steps=20):
    """Enclose the signed sum of the k-th residue-class series at t=1."""
    if steps<0:
        raise ValueError("nonnegative steps required")
    lo,hi=gamma_bounds(k)
    n=k-1; w=(1,-27,64,-27,1)[n]
    fac=Q(abs(w)*6**n,factorial(n))
    low,high=fac*lo**6,fac*hi**6
    a=b=Q(0)
    for j in range(steps+1):
        a+=low; b+=high
        if j==steps:
            break
        ratio=Q((n+1)**5,prod(n+i for i in range(2,7)))
        low*=ratio; high*=ratio; n+=6
    b+=high*Q(n+1,6)
    return (a,b) if w>0 else (-b,-a)

def candidate_intervals():
    sums=[residue_sum(k) for k in range(1,6)]
    out={}
    for b,c in product((1,-1),repeat=2):
        signs=(1,b,c,b,1)
        lo=sum(t[0] if sg==1 else -t[1] for sg,t in zip(signs,sums))
        hi=sum(t[1] if sg==1 else -t[0] for sg,t in zip(signs,sums))
        out[(b,c)]=(lo,hi)
    return out

def certificate():
    x,n,z=sp.symbols('x n z')
    I5=sp.eye(5)
    assert K*K==R*R==I5 and K*R==R*K
    assert A.T*H*A==K.T*H*K==R.T*H*R==H
    assert K*A*K==A.inv()
    assert sp.expand((A*R).charpoly(x).as_expr()-(x-1)**5)==0
    assert sp.Poly(prod(n+j for j in range(2,7))-(n+1)**3*(n+7)**2,n).all_coeffs()==[3,61,390,883,671]
    mod=z*z-z+1
    red=lambda a: sp.rem(sp.expand(a),mod,z)
    F=sp.Matrix(5,5,lambda i,j:red(z**((i+1)*j)))
    lam=(sp.Integer(6),-sp.Rational(2,9),sp.Rational(3,32),-sp.Rational(2,9),sp.Integer(6))
    assert (F*H.inv()*F.T).applyfunc(red)==sp.diag(*lam)*sp.eye(5)[:,::-1]
    residues=[]
    for k in range(1,6):
        a=red(z**k)
        den=red(2*a*sum(j*a**(j-1) for j in range(1,6)))
        residues.append(red(red((a-1)**5)*sp.invert(den,mod,z)))
    assert all(red(r*l)==sp.Rational(1,2) for r,l in zip(residues,lam))
    bounds=candidate_intervals()
    assert bounds[(1,1)][0]<0<bounds[(1,1)][1]
    assert all(lo>0 or hi<0 for key,(lo,hi) in bounds.items() if key!=(1,1))
    C=R*K
    assert C*C==I5 and C.trace()==1
    assert C*B==B and B.rank()==3 and (C-I5).rank()==2
    assert B.T*H*B==sp.Matrix([[2,-2,0],[-2,6,-2],[0,-2,-26]])
    return bounds

def reduced_ratios(periods):
    """Use exact real-conjugation constraints and 2x3 interval cofactors."""
    from invariant_periods import I
    rows=[]
    for row in periods:
        for component in ("r","i"):
            v=[getattr(x,component) for x in row]
            rows.append([v[0],v[1].scale(2)+v[2].scale(2)+v[3],v[4]-v[2]])
    cof=[]
    for u,v in combinations(rows,2):
        cof.append([u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]])
    _,pivot=max(((row[j].absmin(),j) for row in cof for j in range(3)))
    valid=[row for row in cof if row[pivot].absmin()>0]
    if not valid:
        raise ArithmeticError("cannot certify reduced kernel rank two")
    quotients=[[I(1) if j==pivot else row[j]/row[pivot] for j in range(3)] for row in valid]
    reduced=[I(max(row[j].lo for row in quotients),min(row[j].hi for row in quotients)) for j in range(3)]
    a,b,d=reduced
    return (0,3,4)[pivot],[a,b.scale(2),b.scale(2)-d,b,d]

def special_certificate():
    from invariant_periods import FIBERS,SQUARES,SCALE,evaluate,line_ratios
    from spin_height import best_bounds
    out=[]
    for z,square in zip(FIBERS,SQUARES):
        periods,M=evaluate(z,square)
        p0,r0=line_ratios(periods)
        p,r=reduced_ratios(periods)
        # Compare using a common projective normalization.
        if r[p0].absmin()<=0:
            raise ArithmeticError("cannot compare projective charts")
        normalized=[v/r[p0] for v in r]
        if any(max(a.lo,b.lo)>min(a.hi,b.hi) for a,b in zip(r0,normalized)):
            raise ArithmeticError("full and reduced period intervals disjoint")
        out.append({"z":str(z),"scale":SCALE,"max_majorant":M,"pivot":p,
                    "ratios":[[v.lo,v.hi] for v in r],
                    "bounds":best_bounds(r,p),
                    "unrestricted_invariant_hodge_rank":"unknown: 0 or 1"})
    return out

if __name__=="__main__":
    import argparse,json
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--special",action="store_true")
    args=parser.parse_args()
    if args.special:
        print(json.dumps(special_certificate(),indent=2))
    else:
        print(json.dumps({str(k):[str(v) for v in b] for k,b in certificate().items()},indent=2))
