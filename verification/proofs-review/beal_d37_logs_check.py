# Own check of D37 sec. 2-4: 2-adic logs on C: x^3+y^7=2 in the disc of O (T=y^2/x), divisor P=(1,1)-O and
# D = sum over roots of y^4-y^3+3y^2+3y+3 of (y^2+y+2, y) - 4O. Exact rational series, 2-adic valuations.
from fractions import Fraction as Fr
import sympy as sp
J = 90                      # Z-degree truncation (tail valuation >= j - log2(d+21j) > 80)
NB = 2**200
# h = 1 + Z h^7 as power series in Z (integers)
h = [0]*(J+1); h[0] = 1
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
for it in range(J+1):
    h7 = pw(h, 7); h = [1] + [h7[i-1] for i in range(1, J+1)]
from math import comb
assert all(h[j] == comb(7*j, j)//(6*j+1) for j in range(J+1))
Dh = [21*j*h[j] for j in range(J+1)]                      # 21 Z dh/dZ
# basis x^i y^j dx / y^6, 7i+3j<=11 ; derive omega = (-1)^j T^(d-1) (-7 h^m - 2 h^(m-1) Dh) dT
# (re-derived: x = T^-7 h^-2, y = -T^-3 h^-1, dx/dT = T^-8 h^-3 (-7h - 2 Dh))
# symbolic sanity check of the parametrisation on truncated series
Tsym = sp.symbols('T')
hs = sum(h[j]*(2*Tsym**21)**j for j in range(3))
xs_ = Tsym**-7*hs**-2; ys_ = -Tsym**-3/hs
chk = sp.series(sp.expand(xs_**3 + ys_**7 - 2)*Tsym**21, Tsym, 0, 60)
print('param check x^3+y^7-2 (scaled) vanishes to high order:', sp.simplify(chk.removeO()) == 0 or chk)
rows = []
for i in range(2):
    for jj in range(4):
        if 7*i + 3*jj <= 11:
            d = 11 - 7*i - 3*jj; m = 4 - 2*i - jj
            G = [-7*a - 2*b for a, b in zip(pw(h, m), mul(pw(h, m-1), Dh))]
            rows.append((d, (-1)**jj, G))
rows.sort()
print('rows d =', [r[0] for r in rows])
def I(d, sg, G, Tpow):  # Tpow(n) -> value of sum of T^n over the divisor (Fraction)
    return sum(Fr(sg*G[j]*2**j, d+21*j)*Tpow(d+21*j) for j in range(J+1))
def v2(q):
    q = Fr(q)
    if q == 0: return None
    a, b = q.numerator, q.denominator; k = 0
    while a % 2 == 0: a //= 2; k += 1
    while b % 2 == 0: b //= 2; k -= 1
    return k
# P: T = 1
logP = [I(d, sg, G, lambda n: 1) for d, sg, G in rows]
# D: T_i = y_i^2/(y_i^2+y_i+2), y_i roots of quartic; power sums via exact arithmetic in Q[y]/(q4)
y = sp.symbols('y')
q4 = sp.Poly(y**4 - y**3 + 3*y**2 + 3*y + 3, y)
assert sp.expand((y**2+y+2)**3 + y**7 - 2 - (y**3+2*y**2+2*y+2)*(y**4-y**3+3*y**2+3*y+3)) == 0
print('quartic mod 2 irreducible:', sp.Poly(q4.as_expr(), y, modulus=2).is_irreducible)
# T as element of Q[y]/q4
den = sp.Poly(y**2+y+2, y)
inv = sp.invert(den.as_expr(), q4.as_expr(), y)
Tel = sp.Poly(sp.rem(sp.expand(y**2*inv), q4.as_expr(), y), y)
Tm = sp.Matrix(4, 4, lambda r, c: 0)
# multiplication matrix of T on basis 1,y,y^2,y^3 ; power sums = trace(M^n)
cols = []
for k in range(4):
    e = sp.Poly(sp.rem(sp.expand(Tel.as_expr()*y**k), q4.as_expr(), y), y)
    co = [e.coeff_monomial(y**r) for r in range(4)]
    cols.append([Fr(int(sp.fraction(c)[0]), int(sp.fraction(c)[1])) for c in co])
Mt = [[cols[c][r] for c in range(4)] for r in range(4)]
def mm(A, B): return [[sum(A[r][k]*B[k][c] for k in range(4)) for c in range(4)] for r in range(4)]
need = sorted({d+21*j for d, _, _ in rows for j in range(J+1)})
tr = {}; P_ = [[Fr(int(r == c)) for c in range(4)] for r in range(4)]; cur = 0
for n in range(1, max(need)+1):
    P_ = mm(P_, Mt)
    if n in need: tr[n] = sum(P_[r][r] for r in range(4))
logD = [I(d, sg, G, lambda n: tr[n]) for d, sg, G in rows]
ds = [r[0] for r in rows]
print('v2 log P:', [v2(x) for x in logP])
print('v2 log D:', [v2(x) for x in logD])
idx = {d: k for k, d in enumerate(ds)}
for a, b in [(1, 2), (1, 4), (1, 5), (4, 5), (1, 8), (2, 4)]:
    M = logP[idx[a]]*logD[idx[b]] - logP[idx[b]]*logD[idx[a]]
    print('v2 M_%d%d = %s' % (a, b, v2(M)))
# disc exclusion on rows (1,4,5): term valuations k+v(M45), 4k-2... computed from data
vM = {}
for a, b in [(4, 5), (1, 5), (1, 4)]:
    vM[(a, b)] = v2(logP[idx[a]]*logD[idx[b]] - logP[idx[b]]*logD[idx[a]])
for k in range(1, 8):
    terms = [k + vM[(4, 5)], 4*k - 2 + vM[(1, 5)], 5*k + vM[(1, 4)]]   # v2(I_d(Q)) = d k - v2(d)
    print('k=%d term valuations' % k, terms, 'unique min' if sorted(terms)[0] < sorted(terms)[1] else 'TIE')
