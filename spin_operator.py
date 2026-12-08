"""Exact scalar exterior-square and Hadamard pullback for the sextic system."""
from fractions import Fraction as Q
from itertools import combinations
from math import comb, prod
import json
import sympy as sp

x, r, h = sp.symbols('x r h')
a, b = sp.Rational(1,6), sp.Rational(1,3)
s, p = a*(1-a)+b*(1-b), a*(1-a)*b*(1-b)


def operators():
    L5 = sp.Poly(h**5-x*sp.prod(h+sp.Rational(j,6) for j in range(1,6)),h)
    L4 = sp.Poly(h**4-x*(2*(h+sp.Rational(1,2))**4+(s+3)*(h+sp.Rational(1,2))**2/2-p/4+s/8)
                +x*x*sp.prod(h+sp.Rational(1,2)+(v+w)/2 for v in (a,1-a) for w in (b,1-b)),h)
    Lh = sp.Poly(h**4-r*(2*h**4+8*h**3-2*(s-4)*h**2-2*(s-2)*h+p-s+1)
                 -r**2*(h**4-12*h**3-26*h**2+4*(s-5)*h+4*p-s*s+4*s-7)
                 +r**3*(4*h**4+8*h**3-4*(s+3)*h**2-4*(s+4)*h-6*p+2*s*s+2*s-8)
                 -r**4*(h**4+16*h**3+16*h**2-4*(s-2)*h+4*p-s*s)
                 -r**5*(2*h**4-2*(s+2)*h**2-2*(s+2)*h+p-s-1)+r**6*(h+1)**4,h)
    return L5,L4,Lh


def connection(L):
    n=L.degree();A=sp.zeros(n)
    for i in range(n-1):A[i,i+1]=1
    for i in range(n):A[n-1,i]=sp.cancel(-L.nth(i)/L.LC())
    return A


def wedge_connection(A):
    n=A.rows; pairs=list(combinations(range(n),2)); B=sp.zeros(len(pairs))
    for k,(i,j) in enumerate(pairs):
        for l in range(n):
            if l!=j:B[k,pairs.index(tuple(sorted((l,j))))]+=A[i,l]*(1 if l<j else -1)
            if l!=i:B[k,pairs.index(tuple(sorted((i,l))))]+=A[j,l]*(1 if i<l else -1)
    return B


def exterior_certificate():
    L5,L4,_=operators(); B=wedge_connection(connection(L4))
    # g=(1-x)^(3/2) * (y_i theta y_j-y_j theta y_i).
    # Rows for theta^k g divided by the common algebraic scalar.
    logd=3*x/(2*(x-1)); row=sp.Matrix([[1,0,0,0,0,0]])
    rows=[row]
    for k in range(5):rows.append((x*rows[-1].diff(x)+rows[-1]*B+logd*rows[-1]).applyfunc(sp.cancel))
    residual=sum((L5.nth(k)*rows[k] for k in range(6)),sp.zeros(1,6)).applyfunc(sp.cancel)
    if residual!=sp.zeros(1,6):raise ArithmeticError('not the sextic exterior square')
    M=sp.Matrix.vstack(*rows[:5]);sample=M.subs(x,sp.Rational(1,2))
    cols=list(sample.rref()[1]);minor=sample[:,cols].det()
    if len(cols)!=5 or not minor:raise ArithmeticError('not full rank five')
    return {'rank':5,'sample_minor':str(minor),'minor_columns':cols,'gauge':'(1-x)^(3/2)','exact_identity':True}


def hadamard_certificate():
    _,L4,Lh=operators(); phi=-4*r/(1-r)**2; gauge=(1+r)/(1-r)**2
    A=connection(L4).subs(x,phi).applyfunc(sp.cancel)
    chain=sp.cancel(r*sp.diff(phi,r)/phi)
    logd=sp.cancel(r*sp.diff(gauge,r)/gauge)
    rows=[sp.Matrix([[1,0,0,0]])]
    for k in range(4):rows.append((r*rows[-1].diff(r)+chain*rows[-1]*A+logd*rows[-1]).applyfunc(sp.cancel))
    residual=sum((Lh.nth(k)*rows[k] for k in range(5)),sp.zeros(1,4)).applyfunc(sp.cancel)
    if residual!=sp.zeros(1,4):raise ArithmeticError('Hadamard pullback failed')
    minor=sp.factor(sp.Matrix.vstack(*rows[:4]).det())
    if minor==0:raise ArithmeticError('noninvertible change of jets')
    return {'parameter':str(phi),'gauge':str(gauge),'jet_determinant':str(minor),'exact_identity':True}


def analytic_coefficients(L,var,N):
    """Unique normalized analytic series for an operator sum P_j(theta)*var^j."""
    polys=sp.Poly(L.as_expr(),var); c=[Q(1)]
    for n in range(1,N+1):
        den=Q(polys.nth(0).subs(h,n))
        if not den:raise ArithmeticError('recurrence singular')
        c.append(-sum(Q(polys.nth(j).subs(h,n-j))*c[n-j] for j in range(1,min(n,polys.degree())+1))/den)
    return c


def legendrian(alpha,N):
    beta=1-alpha;d=[Q(1)]
    for n in range(N):d.append(d[-1]*(n+alpha)*(n+beta)/(n+1)**2)
    return [sum((-1)**k*comb(n,k)*d[k] for k in range(n+1)) for n in range(N+1)]


def special_parameters():
    out=[]
    for z in (Q(1331,8),Q(125,27)):
        xx=1/z;f=sp.Poly(xx*r*r+(4-2*xx)*r+xx,r)
        ds=sp.discriminant(f.as_expr(),r)
        q=sp.Rational(1)-xx
        squareclass=prod(int(k) for k,v in sp.factorint(int(q.p*q.q)).items() if v%2)
        if f.nth(0)!=f.LC() or sp.cancel(ds-16*q)!=0:raise ArithmeticError('wrong quadratic cover')
        out.append({'z':str(z),'x':str(xx),'cover_polynomial':str(f.clear_denoms()[1].as_expr()),'quadratic_squareclass':squareclass})
    return out


def all_order_hadamard():
    """Verify the Hadamard recurrence as a rational matrix identity in n."""
    _,_,Lh=operators();n=sp.Symbol('n');coeff=sp.Poly(Lh.as_expr(),r)
    def step(v,k):
        return sp.Matrix([[2*k*k-2*k+1-v*(1-v),-(k-1)**2],[k*k,0]])
    # Start with (f_(n-6),f_(n-7)) tensor (g_(n-6),g_(n-7)).
    state=sp.eye(4);rows=[state[0,:]]
    for k in range(5,-1,-1):
        state=(sp.kronecker_product(step(a,n-k),step(b,n-k))*state).applyfunc(sp.expand)
        rows.append(state[0,:])
    residual=sum((coeff.nth(j).subs(h,n-j)*prod((n-k)**4 for k in range(j))*rows[6-j] for j in range(7)),sp.zeros(1,4)).applyfunc(sp.expand)
    if residual!=sp.zeros(1,4):raise ArithmeticError('recurrence identity failed')
    init=analytic_coefficients(Lh,r,6)
    if init!=[u*v for u,v in zip(legendrian(Q(1,6),6),legendrian(Q(1,3),6))]:
        raise ArithmeticError('initial recurrence failed')
    return {'symbolic_recurrence_zero':True,'valid_for_n_at_least':7,'initial_orders_checked':7}


def elliptic_models():
    q,u=sp.symbols('q u')
    models=[(a,u**3-3*u+2*(1-2*q),sp.Rational(2,3)+(sp.Rational(2,9)-4*q/9)*u-7*u*u/6+5*u**4/18),
            (b,u**3+(u+q/27)**2/4,(-q*q/13122+q/2916)*u+(q/243+sp.Rational(1,108))*u*u+4*u**3/27+4*u**4/9)]
    out=[]
    for alpha,P,R in models:
        numerator=q*(1-q)*(3*sp.diff(P,q)**2/4-sp.diff(P,q,2)*P/2)-(1-2*q)*sp.diff(P,q)*P/2-alpha*(1-alpha)*P**2
        if sp.expand(numerator-sp.diff(R,u)*P+3*R*sp.diff(P,u)/2)!=0:
            raise ArithmeticError('elliptic Picard-Fuchs identity failed')
        out.append({'alpha':str(alpha),'cubic':str(P),'exact_differential_numerator':str(R),'discriminant':str(sp.factor(sp.discriminant(P,u)))})
    J=sp.Matrix([[1,1],[0,1]]);fixed=[4-(sp.kronecker_product(J,J)-sp.eye(4)).rank(),0,0,4-(sp.kronecker_product(J,J)-sp.eye(4)).rank()]
    # H^0=H^2=0 since one local finite monodromy has no eigenvalue 1.
    return {'models':out,'local_fixed_dimensions':fixed,'parabolic_rank':8-sum(fixed)}


def certificate(N=24):
    _,L4,Lh=operators(); c=analytic_coefficients(Lh,r,N)
    had=[v*w for v,w in zip(legendrian(Q(1,6),N),legendrian(Q(1,3),N))]
    if c!=had:raise ArithmeticError('Hadamard series mismatch')
    return {'spin_operator':str(L4.as_expr()),'exterior_square':exterior_certificate(),
            'hadamard_pullback':hadamard_certificate(),'all_order_hadamard':all_order_hadamard(),'elliptic_models':elliptic_models(),'coefficient_orders_checked':N+1,
            'first_hadamard_coefficients':[str(v) for v in c[:5]],'special_parameters':special_parameters(),
            'ordinary_invariant_rational_hodge_rank':'unknown: 0 or 1'}

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
