"""Independent check of Beal AR43: C: x^3+y^5=2, divisors P=[(1,1)-O], D=[Q1+Q2+Q3-3O] (cubic field y^3-y^2-1).
Own derivation of holomorphic differentials x^i y^j dx/y^4 (5i+3j<=6) in t=x/y^2, z=1/y, z=-t^3 h, h=1-Z h^6, Z=2t^15.
Computes abelian logs as formal primitives, 2-adic valuations of 2x2 minors, stability in truncation J."""
from fractions import Fraction as F
import sympy as sp, sys
Y = sp.symbols('Y')
print('identity:', sp.expand(Y**5 + (-Y**2+Y-1)**3 - 2 + (Y**3-Y**2-1)*(Y**3-3*Y**2+3*Y-3)) == 0)
J = int(sys.argv[1]) if len(sys.argv) > 1 else 80
def mul(a, b): return [sum(a[i]*b[n-i] for i in range(n+1)) for n in range(J)]
def inv(a):
    r = [0]*J; r[0] = F(1, 1)/a[0]
    for n in range(1, J): r[n] = -sum(a[i]*r[n-i] for i in range(1, n+1))/a[0]
    return r
h = [1] + [0]*(J-1)
for _ in range(J):
    h6 = [1] + [0]*(J-1)
    for _ in range(6): h6 = mul(h6, h)
    h = [(-h6[n-1] if n else 1) for n in range(J)]
Dh = [15*n*h[n] for n in range(J)]      # D_t h = 15 Z h_Z
ih = inv(h)
base = [-5*(n == 0) - 2*v for n, v in enumerate(mul(Dh, ih))]   # -5 - 2 Dh/h
# x = t^-5 h^-2 ; dx = t^-6 h^-2 * base dt ; omega = x^i y^j z^4 dx, y=1/z, z=-t^3 h
# omega(i,j) = x^i z^(4-j) dx = t^(-5i) h^(-2i) (-1)^(4-j) t^(3(4-j)) h^(4-j) t^-6 h^-2 base dt
forms = {}
for (i, j) in [(0, 0), (0, 1), (0, 2), (1, 0)]:
    e_t = -5*i + 3*(4-j) - 6; e_h = -2*i + (4-j) - 2; sgn = (-1)**(4-j)
    hp = [1] + [0]*(J-1)
    for _ in range(abs(e_h)): hp = mul(hp, h if e_h > 0 else ih)
    forms[(i, j)] = (e_t, [sgn*v for v in mul(hp, base)])   # omega = t^e_t * sum c_n Z^n dt
print({k: (v[0], [int(c) for c in v[1][:3]]) for k, v in forms.items()})
# traces T_n of t_i = y_i^2 - 2 y_i, roots of y^3-y^2-1
tt = sp.symbols('tt')
mp = sp.Poly(sp.resultant(Y**3-Y**2-1, tt - (Y**2-2*Y), Y), tt)
print('min poly of t_i:', mp.as_expr())
cf = mp.all_coeffs()  # monic cubic t^3 + a t^2 + b t + c
a_, b_, c_ = [int(x) for x in cf[1:]]
Nmax = 7 + 15*J
T = [3, -a_, a_*a_ - 2*b_]
for n in range(3, Nmax+1): T.append(-a_*T[n-1] - b_*T[n-2] - c_*T[n-3])
def logs(evalpow):
    out = {}
    for k, (e, c) in forms.items():
        d = e + 1
        out[k] = sum(F(int(c[n]) * 2**n, d + 15*n) * evalpow(d + 15*n) for n in range(J))
    return out
LP = logs(lambda m: 1); LD = logs(lambda m: T[m])
def v2(x):
    if x == 0: return None
    x = F(x); v = 0; nu, de = x.numerator, x.denominator
    while nu % 2 == 0: nu //= 2; v += 1
    while de % 2 == 0: de //= 2; v -= 1
    return v
keys = sorted(forms, key=lambda k: forms[k][0])
print('rows (degree d):', [(k, forms[k][0]+1) for k in keys])
print('v2 L(P):', [v2(LP[k]) for k in keys], ' v2 L(D):', [v2(LD[k]) for k in keys])
import itertools
for a, b in itertools.combinations(keys, 2):
    M = LP[a]*LD[b] - LP[b]*LD[a]
    print('minor', forms[a][0]+1, forms[b][0]+1, 'v2 =', v2(M))
# residue check vs their scaled numbers: 16 L(P) mod 2^32 for d=1
def modp(x, K=32):
    x = F(x); return (x.numerator * pow(x.denominator, -1, 2**K)) % 2**K
print('16L(P) mod 2^32:', [modp(16*LP[k]) for k in keys])
print('16L(D) mod 2^32:', [modp(16*LD[k]) for k in keys])
