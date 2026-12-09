import sys
from sympy import *
t,tau,a,b=symbols('t tau a b')
def analyze(m,bs,D,cvals):
    pts=[t, t-1, None, t-tau]   # position 2 = infinity
    def P(e):
        r=Integer(1)
        for j,ej in enumerate(e):
            if pts[j] is not None: r*=pts[j]**ej
        return expand(r)
    Ps=[P(e) for e in bs]; P6=P(m)
    cols=[[Poly(q,t).coeff_monomial(t**i) for i in range(D+1)] for q in Ps]+[[Poly(-P6,t).coeff_monomial(t**i) for i in range(D+1)]]
    M=Matrix(D+1,7,lambda r,c: cols[c][r])
    ns=M.nullspace(); print('kernel dim',len(ns))
    ns=[simplify(v/ v[6]) if v[6]!=0 else v for v in ns]
    if len(ns)==1:
        c=[ns[0][i] for i in range(7)]
        cv=factor(prod(c[:6])/c[6]**6); print('c(tau)=',cv); return
    # projective combination: c = a*v0 + v1 normalized so c6=1 if possible
    v0,v1=ns[0],ns[1]
    c=[a*v0[i]+v1[i] for i in range(7)]
    cv=factor(prod(c[:6])/c[6]**6); print('c=',cv)
    for val in cvals:
        num,den=fraction(together(cv-val)); print(val,[(degree(f,a),degree(f,tau),f) if degree(f,a)+degree(f,tau)<4 else (degree(f,a),degree(f,tau)) for f,_ in factor_list(num)[1]])
m=[1,1,2,2]; bs=[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[3,0,1,2],[3,0,2,1]]
analyze(m,bs,6,[Rational(1,729),Rational(1,700)])
