"""Точная проверка: оператор L = sum z^j P_j(θ) инвариантен при z -> c/z с калибровкой y = z^{-e} u (e = показатель в ∞)?"""
from sympy import *
import sys
X=symbols('X')
def ops():
    for l in open('aesz_ops.txt'):
        a,nn,ps=l.strip().split('|'); yield a,nn,[expand(p) for p in sympify(ps)]
want=set(sys.argv[1:])
for a,nn,P in ops():
    if want and a not in want: continue
    d=len(P)-1
    if d<2: continue
    P=[p/Poly(P[0],X).LC() for p in P]
    # c from leading: P_d(X) ~ lc_d ; under symmetry c^d P_d(-X-e) ∝ P_0=X^4 -> e = root of P_d
    rts=roots(Poly(P[d],X))
    for e,m in rts.items():
        if m!=4: continue
        e=-e  # P_d(-X-e) = const*X^4 needs P_d root at -e ... root r of P_d: P_d(-X-e) has root X=-e-r=0 -> e=-r
        for sgn in (1,-1):
            # c^d * lc(P_d) = lc normalization; find c: ratio Q_d-j vs P_j; Q_k = c^{d-k} P_{d-k}(-X-e)/norm, norm = c^d*P_d(-X-e)/X^4
            # c from j=1: c^{-1} * lc(P_{d-1}(-X-e)) / lc(P_d) * ... ; solve numerically for c via lead coefficients
            c=symbols('c')
            norm=Poly(expand(P[d].subs(X,-X-e)),X).LC()
            eqs=[]
            Q=[expand(c**(-k)*P[d-k].subs(X,-X-e)/norm) for k in range(d+1)]  # dividing by c^d*norm
            # require Q[k]==P[k]
            sol=solve(Poly(Q[1]-P[1],X).coeffs()[0],c)
            for cc in sol:
                if all(simplify(Q[k].subs(c,cc)-P[k])==0 for k in range(d+1)):
                    print(a,nn,'symmetric: c =',cc,' e =',e, ' fixed pts ±', sqrt(cc))
            break
