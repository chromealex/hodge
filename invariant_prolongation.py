"""Sixth-order scalar period on the character-fixed deformation slice.

Excludes nonconstant symmetric Hodge deformations of the real invariant
(2,2) line, not existence of a rational class at the original point.
"""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from math import factorial, prod
import json
import sympy as sp
from invariant_deformations import T, E, character, quotient, tangent_kernel, invariant_residue
from invariant_periods import C, GRID, SCALE, FIBERS, SQUARES, initial, step, line_ratios, sum_c

U,B,C3,D=sp.symbols('u b c d')
X,Y,Z=sp.symbols('X Y z')
ORDER=150

@lru_cache(None)
def fixed_slice():
    a=tangent_kernel()[0];chi=character(a)
    rows=tuple(tuple(m for m in quotient(6)[1]
                     if character(m)==tuple(j*x%6 for x in chi)) for j in range(6))
    expected=(((0,0,0,0,0,6),),((0,0,0,1,2,3),),((0,0,0,2,4,0),),
              ((0,0,0,3,0,3),),((0,0,0,4,2,0),),())
    if rows!=expected:raise ArithmeticError('unexpected fixed slice')
    if quotient(6)[0][(1,)*6][0]!=rows[0][0]:raise ArithmeticError('wrong invariant coordinate')
    return rows

@lru_cache(None)
def higher_eta():
    coeff=(1,31,90,65,15)
    e5=sp.cancel(T*sum(c*T**k*6**k*factorial(k)*E[k] for k,c in enumerate(coeff))
                 /(6**5*factorial(5)*(1-T**6)))
    e6=sp.cancel((sp.diff(e5,T)+sum(sp.diff(e5,e)*6*(k+1)*v
                 for k,(e,v) in enumerate(zip(E,(*E[1:],e5)))))/36)
    return (*E,e5,e6)

@lru_cache(None)
def residue(m):
    if len(m)!=6 or min(m)<0 or len({v%6 for v in m})!=1 or sum(m)%6:
        raise ValueError('invariant monomial required')
    k=sum(m)//6
    if k>6:raise ValueError('pole order exceeds certificate')
    if k<=4:return invariant_residue(m)
    if len(set(m))==1:return higher_eta()[k]
    i=next(i for i,v in enumerate(m) if v>=6)
    a=tuple(v+1-6*(j==i) for j,v in enumerate(m))
    b=tuple(v-6*(j==i) for j,v in enumerate(m))
    return sp.cancel(T*residue(a)+sp.Rational(m[i]-5,6*k)*residue(b))

def to_normal(expr):
    """Normalize by t^2 eta2, with X=t eta3/eta2 and Y=t^2 eta4/eta2."""
    expr=sp.cancel((expr/(T*T*E[2])).subs({E[0]:0,E[1]:0,E[3]:X*E[2]/T,E[4]:Y*E[2]/T**2}))
    num,den=sp.fraction(expr)
    def convert(p):
        out=0
        for (k,),c in sp.Poly(p,T).terms():
            if k%6 or c.has(*E):raise ArithmeticError('unexpected normalized coefficient')
            out+=c*Z**(k//6)
        return out
    return sp.cancel(convert(num)/convert(den))

@lru_cache(None)
def potential():
    """Weight-six part of the normalized scalar period (weights 1,2,3,4)."""
    ms=[row[0] for row in fixed_slice()[1:5]];V=(U,B,C3,D);f=0
    for counts in product(range(7),repeat=4):
        if sum((i+1)*n for i,n in enumerate(counts))!=6:continue
        k=sum(counts)
        m=tuple(sum(n*a[i] for n,a in zip(counts,ms)) for i in range(6))
        coeff=sp.Rational((-1)**k*factorial(k),prod(factorial(n) for n in counts))
        f+=prod(v**n for v,n in zip(V,counts))*to_normal(coeff*residue(m))
    return sp.Poly(f,*V).as_expr()

@lru_cache(None)
def effective():
    """Eliminate normal leading coefficients, keeping all weight-six terms."""
    f=potential();b2=sp.cancel(sp.solve(sp.diff(f,D).subs(U,1),B)[0])
    c3=sp.cancel(sp.solve(sp.diff(f,C3).subs({U:1,B:b2}),C3)[0])
    g=sp.cancel(f.subs({U:1,B:b2,C3:c3}))
    if g.has(D):raise ArithmeticError('normal d coefficient failed to cancel')
    return b2,c3,g

def evaluate_jets(z,square,order=ORDER):
    """Stage-36 certified continuation retaining all five normalized jets."""
    if square**3!=z:raise ValueError('parameter mismatch')
    path=[(0,1)]*(GRID//8)+[(1,0)]*GRID+[(0,-1)]*(GRID//8)
    jet=initial(square);c=C();old=(1,0);max_M=0
    for direction in path:
        ratio=C(direction[0]*old[0]+direction[1]*old[1],direction[1]*old[0]-direction[0]*old[1])
        jet=[[v*ratio.power(k) for v in row] for k,row in enumerate(jet)]
        h=C(Q(direction[0],GRID),Q(direction[1],GRID))
        jet,M=step(jet,c,h,z,order);max_M=max(max_M,M);c=c+h;old=direction
    if c.r.lo!=SCALE or c.r.hi!=SCALE or c.i.lo or c.i.hi:raise ArithmeticError('bad endpoint')
    return [[v*C(0,GRID).power(k) for v in row] for k,row in enumerate(jet)],max_M

def period_ratios(jet):
    pivot,rs=line_ratios(jet[:2]);values=[sum_c([v*C(r) for v,r in zip(row,rs)]) for row in jet]
    if any(v.r.absmin() or v.i.absmin() for v in values[:2]):raise ArithmeticError('Hodge kernel does not enclose zero')
    if not values[2].lower():raise ArithmeticError('eta2 pairing not certified')
    x=(values[3]*values[2].reciprocal()).divint(6)
    y=(values[4]*values[2].reciprocal()).divint(36)
    return pivot,x,y

def eval_poly(p,x,y,z):
    out=C()
    for (i,j,k),a in sp.Poly(p,X,Y,Z).terms():
        out=out+C(Q(int(a.p),int(a.q)))*x.power(i)*y.power(j)*C(z).power(k)
    return out

def eval_rational(expr,x,y,z):
    a,b=sp.fraction(sp.cancel(expr));return eval_poly(a,x,y,z)*eval_poly(b,x,y,z).reciprocal()

def endpoints(v):return {'real_scaled':[v.r.lo,v.r.hi],'imag_scaled':[v.i.lo,v.i.hi]}

def fiber_certificate(z,square,order=ORDER):
    jet,M=evaluate_jets(z,square,order);pivot,x,y=period_ratios(jet)
    _,_,g=effective();v=eval_rational(g,x,y,z)
    if not v.lower():raise ArithmeticError('sixth-order coefficient not separated from zero')
    return {'z':str(z),'scale':SCALE,'taylor_order':order,'max_majorant':M,'pivot':pivot,
            'X':endpoints(x),'Y':endpoints(y),'normalized_sixth_coefficient':endpoints(v),
            'quadratic_A_nonzero':bool(x.lower()),'quadratic_B_nonzero':bool((x+C(Q(1,3))).lower()),
            'symmetric_hodge_germ_isolated':True,'unrestricted_hodge_rank':'unknown: 0 or 1'}

def certificate(order=ORDER):
    b,c,g=effective()
    return {'fixed_slice_dimensions':[len(r) for r in fixed_slice()],
            'weight_six_terms':len(sp.Poly(potential(),U,B,C3,D).terms()),
            'b2':str(b),'c3':str(c),'effective_sixth_coefficient':str(g),
            'fibers':[fiber_certificate(z,s,order) for z,s in zip(FIBERS,SQUARES)],
            'scope':'only the character-fixed slice; class existence remains unresolved'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
