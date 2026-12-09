import sys
from sympy import *
t,x,y=symbols('t x y')
def setup(m,bs,D):
    pts=[t, t-1, None, t-x, t-y]
    def P(e):
        r=Integer(1)
        for j,ej in enumerate(e):
            if pts[j] is not None: r*=pts[j]**ej
        return expand(r)
    Ps=[P(e) for e in bs]; P6=P(m)
    cols=[[Poly(q,t).coeff_monomial(t**i) for i in range(D+1)] for q in Ps]+[[Poly(-P6,t).coeff_monomial(t**i) for i in range(D+1)]]
    M=Matrix(D+1,7,lambda r,c: cols[c][r]); ns=M.nullspace(); assert len(ns)==1
    v=ns[0]/ns[0][6]; c=[factor(v[i]) for i in range(7)]
    cv=factor(prod(c[:6])); return Ps,P6,c,cv
def parse(s):
    m=[int(ch) for ch in s.split()[0][2:]]; bs=[[int(ch) for ch in w] for w in s.split()[1][2:].split(',')]; return m,bs
T=sys.argv[1]; c0=Rational(sys.argv[2])
m,bs=parse(T); Ps,P6,c,cv=setup(m,bs,5)
num,den=fraction(together(cv-c0))
fl=factor_list(num)[1]
print('components', [(degree(f,x),degree(f,y)) for f,_ in fl])
for f,_ in fl:
    if total_degree(f)<=3: print(' small comp:', f)
