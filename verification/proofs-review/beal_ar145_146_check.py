"""Own check of Beal AR145/AR146 (feature/beal-search d3e4216), D=5 curve C: U^11=(e/4)(1+3Y^2) over E=Q(5^(1/3)).
Recomputes from the stated closed formulas (own F_121 arithmetic): linear and quadratic trace rows, K_j, ranks,
hyperplane, the weight-nine compatibility relation 10x-9y-2z, the functional f and f(c); and AR145 sec.1 parameter
coverage mod 121 (own 11-adic arithmetic)."""
p = 11
class F:  # F_121 = F_11[w]/(w^2+w+1)
    def __init__(s, a, b=0): s.a, s.b = a % p, b % p
    def __add__(s, o): o = o if isinstance(o, F) else F(o); return F(s.a+o.a, s.b+o.b)
    __radd__ = __add__
    def __neg__(s): return F(-s.a, -s.b)
    def __sub__(s, o): return s + (-(o if isinstance(o, F) else F(o)))
    def __rsub__(s, o): return F(o) - s
    def __mul__(s, o):
        o = o if isinstance(o, F) else F(o)
        # (a+bw)(c+dw) = ac + (ad+bc)w + bd w^2, w^2 = -1-w
        return F(s.a*o.a - s.b*o.b, s.a*o.b + s.b*o.a - s.b*o.b)
    __rmul__ = __mul__
    def __pow__(s, n):
        if n < 0: return s.inv()**(-n)
        r = F(1); b = s
        while n:
            if n & 1: r = r*b
            b = b*b; n >>= 1
        return r
    def inv(s): return s**(121-2)
    def __eq__(s, o): o = o if isinstance(o, F) else F(o); return s.a == o.a and s.b == o.b
    def __repr__(s): return '(%d,%d)' % (s.a, s.b)
    def frob(s): return s**11
w = F(0, 1)
def rank(rows):
    M = [r[:] for r in rows]; rk = 0; ncol = len(M[0])
    for c in range(ncol):
        piv = next((i for i in range(rk, len(M)) if M[i][c] % p), None)
        if piv is None: continue
        M[rk], M[piv] = M[piv], M[rk]; iv = pow(M[rk][c], -1, p)
        M[rk] = [x*iv % p for x in M[rk]]
        for i in range(len(M)):
            if i != rk and M[i][c]: M[i] = [(x - M[i][c]*y) % p for x, y in zip(M[i], M[rk])]
        rk += 1
    return rk
# ---- linear place: a=-1, b=-1
lin = []
for k in (10, 9, 8, 7, 6):
    i = 10 - k; row = []
    for j in range(5):
        R = (-6*(-1)*pow(-1, j - 10 + 20, p))   # -6 b a^(j-10), a=b=-1
        if k == 6: R = R*(1 - pow(j+1, 5, p))
        row.append(10*R*pow(-(j+1), i, p) % p)
    lin.append(row)
lin_branch = [[5,6,5,6,5],[6,10,7,9,8],[5,2,1,8,4],[6,7,8,1,2],[0,5,0,0,0]]
print('linear rows reproduced:', lin == lin_branch, ' rank', rank(lin), ' deeper rank', rank(lin[1:]))
# ---- quadratic place
a = F(6, 2); b = F(4, 9); D = F(8, 6)
assert not any(F(x, y)**2 == D for x in range(11) for y in range(11)), 'D should be nonsquare'
# K_j = [x^10] (1+x)^j (1 - sum_{l=1..10} binom(11,l)/11 x^l/(3D))^(-1/2), exponent -1/2 = 5 mod 11 for terms <= deg 10
from math import comb
def polmul(A, B, n=11):
    C = [F(0)]*n
    for i, x in enumerate(A):
        for j, y in enumerate(B):
            if i + j < n: C[i+j] = C[i+j] + x*y
    return C
inv3D = (F(3)*D).inv()
S = [F(0)] + [F(-(comb(11, l)//11))*inv3D for l in range(1, 11)]
base = [F(1)] + S[1:]
# (1+S)^(-1/2) via binomial series sum_n binom(-1/2,n) S^n ; binom(-1/2,n) mod 11 for n<=10: exact rational
from fractions import Fraction
def binom_half(n):
    r = Fraction(1)
    for t in range(n): r *= (Fraction(-1, 2) - t)/(t + 1)
    return r
def fr(x): return F(x.numerator*pow(x.denominator, -1, p))
Sn = [F(1)] + [F(0)]*10; ser = [F(0)]*11
for n in range(11):
    c = fr(binom_half(n))
    ser = [s_ + c*t for s_, t in zip(ser, Sn)]
    Sn = polmul(Sn, S)
Kj = []
for j in range(5):
    pj = [F(comb(j, t)) for t in range(j+1)] + [F(0)]*(10 - j)
    Kj.append(polmul(pj, ser)[10])
print('K_j:', Kj, ' branch: (0,8),(4,5),(3,6),(10,2),(7,7)')
y0sq = D
quad = []
for k in (10, 9, 8, 7, 6):
    i = 10 - k
    for c in (F(1), w):
        row = []
        for j in range(5):
            if k >= 7:
                R = F(-12)*b*a**(j-10)*c
            else:
                Tc = F(-6)*a*(c + D**5*c.frob())
                Tpc = a**10*Tc + F(12)*b*c
                R = a**j*Tc - a**(j-10)*Kj[j]*Tpc
            v = F(10)*R*F(pow(-(j+1), i, p))
            row += [v.a, v.b]
        quad.append(row)
quad_branch = [[6,2,10,9,9,1,8,0,4,5],[9,4,2,1,10,8,0,8,6,10],[5,9,2,4,6,8,1,0,2,8],[2,7,7,9,3,9,0,1,3,5],[6,2,7,3,4,9,7,0,1,4],[9,4,8,4,2,6,0,7,7,8],[5,9,8,5,10,6,5,0,6,2],[2,7,6,3,5,4,0,5,9,4],[0,4,9,4,0,2,6,9,10,6],[9,6,5,1,8,5,10,3,10,7]]
print('quadratic rows reproduced:', quad == quad_branch, ' rank', rank(quad), ' deeper rank', rank(quad[2:]))
if quad != quad_branch:
    for r1, r2 in zip(quad, quad_branch): print(' mine', r1, ' branch', r2)
nrm = [1,8,8,7,1,2,0,7,7,1]
print('hyperplane normal kills all quadratic rows:', all(sum(x*y for x, y in zip(r, nrm)) % p == 0 for r in quad_branch))
# weight-nine compatibility: s*std + t*ab ; std quad (2,5), lin (6,1); ab quad (9,7), lin (9,7)
theta = F(1, 2)*F(3).inv(); ith = theta.inv(); print('1/theta =', ith)
rel = set()
for y in range(11):
    for z in range(11):
        target = F(2)*ith*F(y, z)   # (2/theta)(y + z w)
        sol = [(s_, t) for s_ in range(11) for t in range(11) if F(2,5)*F(s_) + F(9,7)*F(t) == target]
        assert len(sol) == 1
        s_, t = sol[0]; pred = F(6,1)*F(s_) + F(9,7)*F(t)
        rel.add((pred.a - (9*y + 2*z)) % p)
print('forced linear rational coordinate = 9y+2z:', rel == {0})
f = [6,0,7,8,5, 5,3,4,6,10,10,9,7,0,0]
def fv(lrow=None, qrow=None):
    v = 0
    if lrow: v += sum(x*y for x, y in zip(f[:5], lrow))
    if qrow: v += sum(x*y for x, y in zip(f[5:], qrow))
    return v % p
al = fv(lrow=lin_branch[1]); be = fv(qrow=quad_branch[2]); ga = fv(qrow=quad_branch[3])
print('f on k=9 rows (lin, q c=1, q c=w):', al, be, ga, ' proportional to (10,-9,-2):',
      any((al - kk*10) % p == 0 and (be + kk*9) % p == 0 and (ga + kk*2) % p == 0 for kk in range(11)))
print('f kills deeper rows: lin', [fv(lrow=r) for r in lin_branch[2:]], ' quad', [fv(qrow=r) for r in quad_branch[4:]])
cres = [8,8,8,8,8, 9,4,9,4,9,4,9,4,9,4]
print('f(c) =', sum(x*y for x, y in zip(f, cres)) % p)
# ---- AR145 sec.1: parameter coverage mod 121
M = 121
class R:  # (Z/121)[w], w^2+w+1=0
    def __init__(s, a, b=0): s.a, s.b = a % M, b % M
    def __mul__(s, o): return R(s.a*o.a - s.b*o.b, s.a*o.b + s.b*o.a - s.b*o.b)
    def __add__(s, o): return R(s.a+o.a, s.b+o.b)
    def __pow__(s, n):
        r = R(1); bb = s
        while n:
            if n & 1: r = r*bb
            bb = bb*bb; n >>= 1
        return r
    def unit(s): return (s.a*s.a - s.a*s.b + s.b*s.b) % 11 != 0
    def inv(s):
        # norm N = a^2 - ab + b^2 ; inverse = conj/N, conj(a+bw) = a + b w^2 = (a-b) - b w
        Nn = (s.a*s.a - s.a*s.b + s.b*s.b) % M; return R((s.a - s.b)*pow(Nn, -1, M), -s.b*pow(Nn, -1, M))
    def __eq__(s, o): return s.a == o.a and s.b == o.b
def is11(v): return v**120 == R(1)
Xl, Xq = R(47), R(0, 47)
assert Xl**3 == R(5) and Xq**3 == R(5)
def e_(X): return R(1) + R(-4)*X + R(2)*X*X
passing = []
for t in range(M):
    if t % 11 == 8: continue
    ok = True
    for X in (Xl, Xq):
        num = e_(X)*R(t**3 + 5); den = (R(t) + X)**3
        if not (num.unit() and den.unit()): ok = None; break
        if not is11(num*den.inv()): ok = False
    if ok is None: print('nonunit at t', t)
    elif ok: passing.append(t)
print('integral t mod 121 (t != 8 mod 11) passing both places:', passing)
pass_s = []
for s_ in range(0, M, 11):
    ok = True
    for X in (Xl, Xq):
        v = e_(X)*R(1 + 5*s_**3)*((R(1) + R(s_)*X)**3).inv()
        if not is11(v): ok = False
    if ok: pass_s.append(s_)
print('nonintegral t (s=1/t in 11Z mod 121) passing:', pass_s)
# t = 8 mod 11 singular case: quadratic completion value of e/(t+X)^3 at t=74, 120th power
t = 74; v = e_(Xq)*((R(t) + Xq)**3).inv(); v120 = v**120
print('t=74: (e/(t+X_q)^3)^120 mod 121 =', (v120.a, v120.b), ' branch (12,44)')
# ---- P raw log (AR143) and AR145 sec.7 / AR146 sec.4 consistency
Plin = [2,1,8,6,7]; Pq = [0,3, 0,7, 0,1, 0,9, 0,5]
print('f(log P) =', (sum(x*y for x, y in zip(f[:5], Plin)) + sum(x*y for x, y in zip(f[5:], Pq))) % p)
def solve(rows, v):
    # coefficients x with sum x_i rows_i = v (rows independent) by brute linear algebra over F11
    n = len(rows); m = len(v)
    A = [[rows[i][j] for i in range(n)] + [v[j]] for j in range(m)]
    rk = 0; piv = []
    for c in range(n):
        r_ = next((i for i in range(rk, m) if A[i][c] % p), None)
        if r_ is None: continue
        A[rk], A[r_] = A[r_], A[rk]; iv = pow(A[rk][c], -1, p); A[rk] = [x*iv % p for x in A[rk]]
        for i in range(m):
            if i != rk and A[i][c]: A[i] = [(x - A[i][c]*y) % p for x, y in zip(A[i], A[rk])]
        piv.append(c); rk += 1
    assert all(all(x == 0 for x in A[i]) for i in range(rk, m)), 'not in span'
    sol = [0]*n
    for i, c in enumerate(piv): sol[c] = A[i][n]
    return sol
print('P linear trace-basis coeffs', solve(lin_branch, Plin), ' c linear', solve(lin_branch, [8]*5), ' branch (8,7,0,5,7),(1,7,8,7,2)')
Dl = [(8 - 7*x) % p for x in Plin]
cq = F(9, 4); Dq = []
for j in range(5):
    v = cq - F(7)*F(Pq[2*j], Pq[2*j+1]); Dq += [v.a, v.b]
print("D'/u raw: lin", Dl, ' quad', Dq)
print("coeffs lin k=9..6", solve(lin_branch[1:], Dl), " quad", solve(quad_branch[2:], Dq))
# ---- Artin-Schreier residue traces (AR145 sec.4) by brute force in k' = k(y0), y0^2 = D
class G:  # x + y*y0 over F121
    def __init__(s, x, y=F(0)): s.x, s.y = x, y
    def __add__(s, o): return G(s.x + o.x, s.y + o.y)
    def __sub__(s, o): return G(s.x - o.x, s.y - o.y)
    def __mul__(s, o): return G(s.x*o.x + s.y*o.y*D, s.x*o.y + s.y*o.x)
    def __pow__(s, n):
        r = G(F(1)); bb = s
        while n:
            if n & 1: r = r*bb
            bb = bb*bb; n >>= 1
        return r
    def __eq__(s, o): return s.x == o.x and s.y == o.y
    def inv(s): return s**(11**4 - 2)
els = [G(F(a1, b1), F(a2, b2)) for a1 in range(11) for b1 in range(11) for a2 in range(11) for b2 in range(11)]
y0 = G(F(0), F(1)); iy0 = y0.inv()
def trk(g): return g + g**121   # Tr_{k'/k}
for c in (F(1), w):
    rhs = G(F(6)*c)*y0
    zs = [z for z in els if (z**11 - z) == rhs]
    Tc = F(-6)*a*(c + D**5*c.frob()); Tpc = a**10*Tc + F(12)*b*c
    ok = all(trk(G(a)*z*iy0) == G(Tc) and trk((G(a)*z)**11*iy0) == G(Tpc) for z in zs)
    print('c=%s: %d AS roots; T_c, T\'_c formulas hold for all roots: %s' % (c, len(zs), ok))
