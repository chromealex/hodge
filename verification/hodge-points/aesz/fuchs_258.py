"""Строгая неприводимость L(AESZ 258) над C(z): у правого множителя порядка k показатели — подмножества показателей L,
в любой другой точке дефект sum(e)-k(k-1)/2 >= 0, а соотношение Фукса требует sum_p (sum e(p) - k(k-1)/2) = -k(k-1)."""
from fractions import Fraction as F
from itertools import combinations
E = {'0': [0,0,0,0], '1/1024': [0,1,1,2], '1/256': [0,1,1,2], '-1/512 (app)': [0,1,3,4], 'inf': [F(1,2)]*4}
# проверка для самого L
print('L:', sum(sum(v)-6 for v in E.values()), '== -12')
for k in (1,2,3):
    best = None
    choices = [set(sum(c) for c in combinations(v, k)) for v in E.values()]
    import itertools
    for sel in itertools.product(*choices):
        tot = sum(s - F(k*(k-1),2) for s in sel)
        # дополнительные точки дают дефект >= 0 (целый); нужно tot + extra == -k(k-1), extra>=0 целое
        need = -k*(k-1) - tot
        if need >= 0 and need == int(need): best = sel; break
    print('k=%d: right factor possible? %s' % (k, best))
# точные индициальные уравнения
from sympy import symbols, sympify, Rational, expand, diff, factor, simplify, Poly, together, S, series, roots
X, z, t, rho = symbols('X z t rho')
l=[x for x in open('aesz_ops.txt') if x.startswith('258|')][0].strip().split('|')[2]
P=[expand(p) for p in sympify(l)]
from sympy.functions.combinatorial.numbers import stirling
from sympy import ff as FF
q=[0]*5
for jj,p in enumerate(P):
    for k,c in enumerate(Poly(p,X).all_coeffs()[::-1]):
        for m in range(k+1):
            q[m]+=c*stirling(k,m)*z**(jj+m)
def indicial(s):
    g=expand(sum(expand(q[m].subs(z,s+t))*FF(rho,m)*t**(4-m) for m in range(5)))
    pw=Poly(g,t); low=min(mm[0] for mm in pw.monoms())
    return factor(pw.coeff_monomial(t**low))
for s in [Rational(1,1024), Rational(1,256), Rational(-1,512)]:
    print(s, indicial(s))
# в ∞: w=1/z, y=w^rho: θ_z = -θ_w ; ведущий член P_4(-rho)
print('inf', factor(P[4].subs(X, -rho)))
print('0', factor(P[0].subs(X, rho)))
