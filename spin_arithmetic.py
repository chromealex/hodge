"""Independent finite-field traces for the parabolic elliptic spin model.

Finite checks of the primitive wedge comparison; not a Hodge-rationality test.
"""
from fractions import Fraction
from math import comb
import json
import numpy as np
import sympy as sp

class Field:
    def __init__(self,p,degree=1):
        if p<5 or not sp.isprime(p) or degree not in (1,2):
            raise ValueError('require prime >3 and degree 1 or 2')
        self.p=p;self.q=p**degree;self.degree=degree
        if self.q>2500:raise ValueError('table implementation limited to q <= 2500')
        d=next(i for i in range(2,p) if pow(i,(p-1)//2,p)==p-1)
        self.d=d
        x=np.arange(self.q,dtype=np.int32);a=x%p;b=x//p
        self.add=(a[:,None]+a[None,:])%p+p*((b[:,None]+b[None,:])%p)
        self.mul=(a[:,None]*a[None,:]+d*b[:,None]*b[None,:])%p+p*((a[:,None]*b[None,:]+b[:,None]*a[None,:])%p)
        self.neg=(-a)%p+p*((-b)%p)
        self.inv=np.zeros(self.q,dtype=np.int32)
        for i in range(1,self.q):
            if degree==1:self.inv[i]=pow(i,-1,p)
            else:
                c=pow(int((a[i]**2-d*b[i]**2)%p),-1,p)
                self.inv[i]=int(a[i]*c%p)+p*int(-b[i]*c%p)
        self.chi=np.full(self.q,-1,dtype=np.int32);self.chi[self.mul[x,x]]=1;self.chi[0]=0
        self.x=x
    def const(self,n):
        n=Fraction(n);return n.numerator*pow(n.denominator,-1,self.p)%self.p
    def div(self,a,b):
        if np.any(np.asarray(b)==0):raise ZeroDivisionError
        return self.mul[a,self.inv[b]]
    def roots(self,z):
        c=self.const(4*z-2);u=self.x
        return [int(v) for v in u[self.add[self.add[self.mul[u,u],self.mul[c,u]],1]==0]]
    def elliptic_traces(self):
        u=self.x;u2=self.mul[u,u];u3=self.mul[u2,u]
        e=self.add[self.add[u3,self.mul[self.const(-3),u]],2]
        a=np.empty(self.q,dtype=np.int64);b=np.empty_like(a)
        for q in u:
            a[q]=-int(self.chi[self.add[e,self.mul[self.const(-4),q]]].sum())
            w=self.add[u,self.mul[self.const(Fraction(1,27)),q]]
            b[q]=-int(self.chi[self.add[u3,self.mul[self.const(Fraction(1,4)),self.mul[w,w]]]].sum())
        return a,b
    def parabolic_trace(self,r,traces=None):
        if r in (0,1):raise ValueError('bad configuration')
        a,b=self.elliptic_traces() if traces is None else traces
        v=self.x[(self.x!=0)&(self.x!=1)&(self.x!=r)]
        q1=self.div(v,self.add[v,self.neg[1]])
        q2=self.div(r,self.add[r,self.neg[v]])
        # At v=0: E1(q=0) and E2(q=1). At infinity: E1(q=1) and E2(q=0).
        # The tensor of two nodal unipotent systems has invariant eigenvalues
        # sign1*sign2 times 1 and q; the signs are tangent-cone square classes.
        boundary=(self.q+1)*(int(self.chi[3])*int(self.chi[self.const(Fraction(-1,12))])+int(self.chi[self.const(-3)]))
        return -int(np.dot(a[q1],b[q2]))-boundary


def polynomial(p,t1,t2):
    if (t1*t1-t2)%2:raise ArithmeticError('nonintegral e2')
    e2=(t1*t1-t2)//2
    return [1,-t1,e2,-p**3*t1,p**6]


def primitive_wedge_polynomial(p,coeff):
    # Symplectic eigenvalues a,b,p^3/a,p^3/b. The 6 exterior products
    # include p^3 twice; divide out one Tate factor and twist by one.
    x=sp.Symbol('x')
    # Exact characteristic polynomial of the wedge matrix.
    A=sp.zeros(4)
    for i in range(3):A[i+1,i]=1
    for i in range(4):A[i,3]=-coeff[4-i]
    from itertools import combinations
    pairs=list(combinations(range(4),2))
    W=sp.Matrix(6,6,lambda i,j:A.extract(pairs[i],pairs[j]).det())
    P=sp.Poly(W.charpoly(x).as_expr(),x)
    Q,rem=sp.div(P,sp.Poly(x-p**3,x),domain=sp.QQ)
    if not rem.is_zero:raise ArithmeticError('missing Tate factor')
    P=sp.Poly(Q.as_expr().subs(x,p*x)/p**5,x)
    if any(v.q!=1 for v in P.all_coeffs()):raise ArithmeticError('nonintegral primitive wedge')
    return list(map(int,P.all_coeffs()))


def dwork_polynomial(p,t1,t2,eps):
    n=p*p;a=eps*n-t1;b=(t1*t1-t2)//2+eps*n*a
    x=sp.Symbol('x');return list(map(int,sp.Poly((x-eps*n)*(x**4+a*x**3+b*x*x+a*n*n*x+n**4),x).all_coeffs()))

def quotient_trace(F,z):
    """Independent projective Dwork quotient count; no twisted Fourier sums."""
    n=F.q
    if F.const(z) in (0,1):raise ValueError('bad Dwork reduction')
    if n>400:raise ValueError('direct triple enumeration limited to q <= 400')
    prods=F.mul[1:,1:].ravel();sums=F.add[1:,1:].ravel()
    H=np.zeros((n,n),dtype=np.int64)
    for a in F.x[1:]:np.add.at(H,(F.mul[a,prods],F.add[a,sums]),1)
    k=F.const(1/z);s=F.add[F.const(6),F.neg]
    torus=int(np.sum(H[1:,:]*H[F.mul[k,F.inv[1:]],:][:,s]))
    boundary=sum(comb(6,k)*((n-1)**k+(n-1)*(-1)**k)//(n*(n-1)) for k in range(1,6))
    return torus+boundary-sum(n**k for k in range(5))


def independent_controls():
    rows=[];r=2;z=Fraction(-1,8)
    for p in (5,7,11,13,17):
        F=Field(p);E=Field(p,2)
        t=F.parabolic_trace(r);s=E.parabolic_trace(r)
        Q=primitive_wedge_polynomial(p,polynomial(p,t,s))
        direct=[quotient_trace(F,z),quotient_trace(E,z)]
        if [-Q[1],Q[1]**2-2*Q[2]]!=direct:raise ArithmeticError('independent trace mismatch')
        rows.append(dict(p=p,r=r,z=str(z),spin_traces=[t,s],dwork_traces=direct))
    return rows


# Stage-34 independently counted witnesses, only split cover primes here.
WITNESSES=((Fraction(1331,8),31,1087,1456787,1),(Fraction(125,27),31,1087,1456787,1),(Fraction(125,27),13,79,56369,1))


def certificate():
    rows=[]
    for p in sorted({v[1] for v in WITNESSES}):
        F=Field(p);E=Field(p,2);tr=F.elliptic_traces();tr2=E.elliptic_traces()
        for z,pp,t1,t2,eps in WITNESSES:
            if pp!=p:continue
            target=dwork_polynomial(p,t1,t2,eps);rr=F.roots(z)
            if len(rr)!=2:raise ArithmeticError('expected split cover')
            for r in rr:
                T=F.parabolic_trace(r,tr);S=E.parabolic_trace(r,tr2)
                P=polynomial(p,T,S);Q=primitive_wedge_polynomial(p,P)
                sign=1 if Q==target else (-1 if [v*(-1)**i for i,v in enumerate(Q)]==target else 0)
                if not sign:raise ArithmeticError(('comparison mismatch',z,p,r,T,S,Q,target))
                rows.append(dict(z=str(z),p=p,r=r,spin_trace=T,spin_square_trace=S,spin_polynomial=P,primitive_wedge=Q,comparison_sign=sign))
    return {'witnesses':rows,'independent_controls':independent_controls(),
            'ordinary_hodge_rank':'unknown: 0 or 1'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
