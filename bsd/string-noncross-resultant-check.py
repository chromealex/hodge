# Exact rational resultant certificates for STRING-19; no floating point.
import sympy as s
from itertools import product
import json
X,Y,Z,T,a,b,l,r=s.symbols('X Y Z T a b l r')
qd=l-a*(l-1); pd=b*r-r+1
P=(b*r*X-l*pd*Y)*((r-1)*qd*(X-Z)-(l-qd)*(Y-Z))
Q=(r*qd*X-l*Y)*((b*r-pd)*(X-Z)-(l-1)*pd*(Y-Z))
A=s.Poly(P-a*Q,X,Y,Z); B=s.Poly(P-b*Q,X,Y,Z)
coeffs=[A.coeff_monomial(X*Y), A.coeff_monomial(Y*Z), B.coeff_monomial(X*Y), B.coeff_monomial(X*Z)]
assert max(s.Poly(f,a,b).total_degree() for f in coeffs)<=3
H=[s.Rational(-1),s.Rational(2),s.Rational(1,2)]
trans=[T,1/T,1-T,1/(1-T),T/(T-1),(T-1)/T]
rows=[]
for i,h,j,n in product(range(6),H,H,H):
    L=s.Rational(7); R=trans[i].subs(T,L); av=L/(L+j*(1-L)); bv=R/(R+n*(1-R))
    c=[f.subs({l:L,r:R,b:a/h}) for f in coeffs]
    f=s.Poly(c[0]*av+c[1],a,domain=s.QQ); g=s.Poly(c[2]*bv+c[3],a,domain=s.QQ)
    assert f.degree()==g.degree()==3
    res=s.resultant(f,g)
    assert res!=0, (i,h,j,n)
    rows.append(res)
assert len(rows)==162
print(json.dumps({'status':'PASS_EXACT_NONCROSS_RESULTANTS','cases':len(rows),'nonzero':sum(bool(x) for x in rows),'degree_bound':3,'specialization':7}))
