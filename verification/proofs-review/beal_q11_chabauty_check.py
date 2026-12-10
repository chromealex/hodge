"""Own check of beal-search/dyadic3q/q11 (feature/beal-search ac8e2e5): conditional Chabauty on C: x^3+y^11=2.
Own parametrisation near infinity: x = T^-11 h^-7, y = -T^-3 h^-2, T = -y^7/x^2, h = 1 + Z h^22, Z = 2T^33
(h = sum C(22j,j)/(21j+1) Z^j); valid for all 2-adic T with v(T)>=0 and y a unit (h = 1 - 2/y^11 = 1 mod 2).
Basis omega_(i,j) = x^i y^j dx / y^10, 11i+3j <= 19, d = 19-11i-3j, omega = (-1)^j T^(d-1)(-11 h^m - 7 h^(m-1) Dh) dT,
m = 12-7i-2j, Dh = 33 Z dh/dZ.  Points: P=(1,1) (T=-1), D = roots of y^4-y^3+3y^2-2y+1, x=y^3+y^2-y+2.
(1) logs; (2) Chabauty in disc v(T)>=1 for all triples (unique min term, tail bound); (3) same in the disc of P (T=-1+2u)."""
from fractions import Fraction as Fr
from math import comb
import itertools, sympy as sp
J = 45
h = [Fr(comb(22*j, j), 21*j+1) for j in range(J+1)]
assert all(x.denominator == 1 for x in h)
h = [int(x) for x in h]
def mul(a, b):
    c = [0]*(J+1)
    for i, x in enumerate(a):
        if x:
            for j in range(J+1-i): c[i+j] += x*b[j]
    return c
def pw(a, n):
    r = [1]+[0]*J
    for _ in range(n): r = mul(r, a)
    return r
# check h = 1 + Z h^22
h22 = pw(h, 22); assert h == [1] + h22[:J]
hinv = [Fr(0)]*(J+1); hinv[0] = Fr(1)
for n in range(1, J+1): hinv[n] = -sum(h[k]*hinv[n-k] for k in range(1, n+1))
Dh = [33*j*h[j] for j in range(J+1)]
def mulF(a, b):
    c = [Fr(0)]*(J+1)
    for i, x in enumerate(a):
        if x:
            for j in range(J+1-i): c[i+j] += x*b[j]
    return c
rows = {}
for i in range(2):
    for jj in range(7):
        if 11*i + 3*jj <= 19:
            d = 19-11*i-3*jj; m = 12-7*i-2*jj
            hm1 = pw(h, m-1) if m >= 1 else hinv
            hm = pw(h, m)
            G = [(-1)**jj*(-11*a - 7*b) for a, b in zip(hm, mulF(hm1, Dh))]
            rows[d] = G
ds = sorted(rows); print('d =', ds)
# parametrisation sanity check with sympy
T = sp.symbols('T'); hs = sum(h[j]*(2*T**33)**j for j in range(3))
xs = T**-11*hs**-7; ys = -T**-3*hs**-2
print('param: x^3+y^11-2 = O(T^high):', sp.series(sp.expand((xs**3+ys**11-2)*T**33), T, 0, 90).removeO() == 0)
def v2(q):
    q = Fr(q)
    if q == 0: return 10**9
    a, b, k = q.numerator, q.denominator, 0
    while a % 2 == 0: a //= 2; k += 1
    while b % 2 == 0: b //= 2; k -= 1
    return k
def coeffs(d): return {d+33*k: Fr(rows[d][k]*2**k, d+33*k) for k in range(J+1)}   # integral of omega_d = sum c_n T^n
def logat(d, powsum): return sum(c*powsum(n) for n, c in coeffs(d).items())
logP = {d: logat(d, lambda n: (-1)**n) for d in ds}
y = sp.symbols('y'); q4 = y**4-y**3+3*y**2-2*y+1; xq = y**3+y**2-y+2
print('quartic divides x^3+y^11-2:', sp.rem(sp.expand(xq**3+y**11-2), q4, y) == 0,
      '; irreducible mod 2:', sp.Poly(q4, y, modulus=2).is_irreducible, '; irreducible over Q:', sp.Poly(q4, y).is_irreducible)
Tel = sp.rem(sp.expand(-y**7*sp.invert(xq**2, q4, y)), q4, y)
Tmin = sp.Poly(sp.resultant(sp.Symbol('t')*sp.Poly(1, y).as_expr() - 0, q4, y), sp.Symbol('t')) if False else None
cols = []
for k in range(4):
    e = sp.Poly(sp.rem(sp.expand(Tel*y**k), q4, y), y)
    cols.append([Fr(str(e.coeff_monomial(y**r))) for r in range(4)])
Mt = [[cols[c][r] for c in range(4)] for r in range(4)]
charp = sp.Matrix([[sp.Rational(str(Mt[r][c])) for c in range(4)] for r in range(4)]).charpoly().as_expr()
print('char poly of T on D:', sp.factor(charp), ' (2-integral => in the T-region)')
def mm(A, B): return [[sum(A[r][k]*B[k][c] for k in range(4)) for c in range(4)] for r in range(4)]
need = sorted({n for d in ds for n in coeffs(d)}); trs = {}; Pm = [[Fr(int(r == c)) for c in range(4)] for r in range(4)]
for n in range(1, need[-1]+1):
    Pm = mm(Pm, Mt)
    if n in trs or n in need: trs[n] = sum(Pm[r][r] for r in range(4))
logD = {d: logat(d, lambda n: trs[n]) for d in ds}
print('v2 logP:', [v2(logP[d]) for d in ds]); print('v2 logD:', [v2(logD[d]) for d in ds])
print('P, D independent (some 2x2 minor != 0):', any(logP[a]*logD[b] != logP[b]*logD[a] for a, b in itertools.combinations(ds, 2)))
good = []; goodP = []
for tr in itertools.combinations(ds, 3):
    d1, d2, d3 = tr
    M = {d1: logP[d2]*logD[d3]-logP[d3]*logD[d2], d2: -(logP[d1]*logD[d3]-logP[d3]*logD[d1]), d3: logP[d1]*logD[d2]-logP[d2]*logD[d1]}
    co = {}
    for d in tr:
        for n, c in coeffs(d).items(): co[n] = co.get(n, 0) + M[d]*c
    ns = sorted(n for n in co if co[n] != 0)
    if not ns: continue
    n0 = ns[0]; v0 = v2(co[n0])
    # disc v(T)=t>=1: term valuation v(c_n)+n t; truncated tail n > 19+33J has valuation >= J+1 + n - log2 n >> v0+n0
    if all(v2(co[n]) - v0 > -(n-n0) for n in ns[1:]): good.append((tr, n0, v0))
    # disc of P: T=-1+2u, F(T)=sum_n b_n u^n, b_n = 2^n sum_m co_m C(m,n) (-1)^(m-n)
    b = [sum(c*comb(m, n)*(-1)**(m-n) for m, c in co.items())*2**n for n in range(0, 12)]
    vb = [v2(x) for x in b]
    if b[0] == 0 and all(vb[1] < vb[n] for n in range(2, 12)): goodP.append((tr, vb[:5]))
print('disc v(T)>=1: good triples', len(good), good[:5])
print('disc of P (T=-1+2u), Strassmann with b1 strict min among n<12:', len(goodP), goodP[:3])
