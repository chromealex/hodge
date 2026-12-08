#!/usr/bin/env python3
"""Exact degree-14 genus-2 descent data; not a rational-point solver."""
import argparse
import json
from pathlib import Path
import sympy as sp

v, x = sp.symbols('v x')
P = v*v+3*v+9
R = v**4+3*v**3+5*v*v-4*v-4
N = v*(x**3-3*x-1)-9*x*(x+1)
D = x**3+3*x*x-1+v*x*(x+1)
d = (v+2)**2+4
G = (N+2*D)**2+4*D**2
C = N+(2+2*sp.I)*D
Cb = N+(2-2*sp.I)*D
TARGETS = [('864a1', -3, 6, 5, (17,10,4)),
           ('864b1', -24, 48, 7, (5,3,2)),
           ('864c1', 24, -16, 31, (5,3,2))]


def require(condition, label):
    if not condition:
        raise ValueError(label)


def same(lhs, rhs):
    return sp.expand(lhs-rhs) == 0


def factors(z):
    return {str(p): int(e) for p,e in sp.factorint(abs(int(z))).items()}


def coefficients(f):
    return [int(a) for a in sp.Poly(f,v).all_coeffs()]


def generate():
    # Formula checks over the universal polynomial ring, not sampled values.
    require(same(G, C*Cb), 'branch factorization')
    require(same(sp.discriminant(C,x), (3+2*sp.I)**2*P**2), 'cyclic cubic discriminant')
    require(same(sp.discriminant(G,x), -692224*P**10), 'sextic discriminant')
    require(same(sp.resultant(C,Cb,x), -64*sp.I*P**3), 'branch resultant')
    require(same(sp.resultant(N,D,x), -P**3), 'map resultant')
    require(same(N.subs(x,0), -v) and D.subs(x,0)==-1 and same(G.subs(x,0),d), 'tautological point')
    require(same(sp.Poly(G,x).LC(),d), 'sextic leading coefficient')
    # The untwisted X1(13) double cover and order-3 action on its x-coordinate.
    N0=-x**3-3*x*x+1; D0=x*(x+1)
    require(same((N0+2*D0)**2+4*D0**2,(x**3+x*x+1)**2+4*x*(x+1)), 'untwisted equation')
    tau=-1/(x+1)
    require(sp.cancel((N/D).subs(x,tau)-N/D)==0, 'degree-three deck transformation')
    require(sp.cancel(tau.subs(x,sp.cancel(tau.subs(x,tau)))-x)==0, 'order-three action')
    require(same(sp.Poly(P*R**3,v).LC(),1), 'j numerator monic')
    rows=[]
    for name,A,B,p0,(p,r,i) in TARGETS:
        j=sp.Rational(1728*4*A**3,4*A**3+27*B**2)
        require(j.q==1 and j not in (0,1728), 'target j')
        f=sp.Poly(P*R**3-j*(v-1),v)
        require(f.degree()==14 and f.LC()==1, 'degree 14')
        require(sp.Poly(f,v,modulus=p0).is_irreducible,'irreducibility witness')
        # A real embedding implies i is not already in K.
        real_interval=(sp.Rational(0),sp.Rational(1)) if j<0 else (sp.Rational(0),sp.Rational(1,2))
        signs=[f.eval(t) for t in real_interval]
        require(signs[0]*signs[1]<0,'real embedding')
        # Reduction at a degree-one prime in K(i). A simple root of f mod p
        # and a simple root of i^2+1 lift in Q_p; the cubic LC must be a unit.
        require(sp.isprime(p) and p%4==1 and (i*i+1)%p==0,'quadratic residue witness')
        require(f.eval(r)%p==0 and f.diff().eval(r)%p!=0,'degree-one local embedding')
        cubic=sp.Poly((N+(2+2*i)*D).subs(v,r),x,modulus=p)
        require(cubic.degree()==3 and cubic.is_irreducible,'relative cubic irreducibility')
        disc=int(sp.discriminant(f)); normd=int(sp.resultant(f,d)); normP=int(sp.resultant(f,P))
        require(normd!=0 and normP!=0 and disc!=0,'nondegeneracy')
        support=sorted(set(factors(disc))|set(factors(normd))|set(factors(normP)),key=int)
        require(support==['2','3','13'],'bad-prime support')
        rows.append(dict(name=name,j=int(j),field_polynomial_descending=coefficients(f.as_expr()),
                         irreducibility_prime=p0,real_interval=list(map(str,real_interval)),
                         real_endpoint_values=list(map(str,signs)),
                         cubic_witness=dict(p=p,v=r,i=i,coefficients_descending=[int(c) for c in cubic.all_coeffs()]),
                         polynomial_discriminant_factors=factors(disc),norm_d_factors=factors(normd),
                         norm_P_factors=factors(normP),bad_prime_support=support,
                         field_degrees=[14,28,84],genus=2,known_point=['0','(v+2)^2+4']))
    return dict(status='PASS',scope='explicit relative descent fields; not Selmer or rational point classification',
                symbolic_checks=11,models=rows)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out',type=Path)
    args=parser.parse_args()
    result=json.dumps(generate(),indent=2)+'\n'
    if args.out: args.out.write_text(result)
    else: print(result,end='')
