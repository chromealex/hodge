"""Independent check of LK-1(d)/(e) and LK-2 (verification/link-5-3/PROOFS.md), own code.
Inputs taken as DATA from the text (not running branch code): the operator M4 (Q_j) and the certificate R (r_i).
Own computations:
 (1) a_n, b_n from the definitions phi6(t) = sum_k A_k (t/(t-1))^k, A_k = (1/6)_k(5/6)_k/k!^2,
     phi3(s) = sum_k B_k (s/(s-1))^k, B_k = (1/3)_k(2/3)_k/k!^2; y0 = sum a_n b_n x^n; check M4(theta^2 y0) = 0 to N terms.
 (2) Ext = exterior-square operator of M4 computed from scratch (6 minors), Pull = pull-back of the 5F4 along
     X = -4x/(1-x)^2 computed from scratch.
 (3) right division of Ext o R by Pull in the Weyl algebra over Q(x): remainder must be 0.
 (4) f(x0) = (5/3)^6 for x0 = (28 sqrt19 - 125)/(28 sqrt19 + 125); palindromy Q_j(theta) = Q_{6-j}(-theta).
"""
import sympy as sp
from sympy import Rational as Q
x, th = sp.symbols('x theta')
K = sp.QQ.frac_field(x)
Kx = K.gens[0] if hasattr(K, 'gens') else K.convert(x)

Qs = [th**2*(th - 1)**2,
      -(324*th**4 + 648*th**3 - 441*th**2 + 5)/162,
      -(144*th**4 - 2016*th**3 - 1008*th**2 + 208*th + 103)/144,
      (2592*th**4 - 13896*th**2 + 985)/648,
      -(144*th**4 + 2016*th**3 - 1008*th**2 - 208*th + 103)/144,
      -(324*th**4 - 648*th**3 - 441*th**2 + 5)/162,
      th**2*(th + 1)**2]
rs = [Q(162, 5)/(x - 1)**2,
      Q(729, 25)*(18*x**5 + 67*x**4 + 65*x**3 + 235*x**2 - 195*x + 18)/(x + 1)**5,
      Q(1458, 25)*x*(63*x**4 + 121*x**3 + 8*x**2 - 203*x + 63)/(x + 1)**4,
      Q(78732, 25)*x**2*(x - 1)*(x**2 + x - 1)/(x + 1)**3,
      Q(13122, 25)*x**3*(x - 1)**2/(x + 1)**2]

def part1(N=80):
    A = lambda k: sp.rf(Q(1, 6), k)*sp.rf(Q(5, 6), k)/sp.factorial(k)**2
    B = lambda k: sp.rf(Q(1, 3), k)*sp.rf(Q(2, 3), k)/sp.factorial(k)**2
    t = sp.symbols('t')
    # (t/(t-1))^k = (-t)^k (1-t)^{-k} = (-1)^k t^k sum_m C(k+m-1,m) t^m
    def coeffs(Cf):
        a = [Q(0)]*N
        for k in range(N):
            for m in range(N - k):
                a[k + m] += Cf(k)*(-1)**k*sp.binomial(k + m - 1, m) if k + m > 0 or k == 0 else 0
        a[0] = Q(1)
        return a
    a = coeffs(A); b = coeffs(B)
    # sanity: a_0 = 1
    c = [a[n]*b[n] for n in range(N)]
    # theta^2 y0 coefficients: n^2 c_n ; M4 applied: coefficient of x^n is sum_j Q_j(n - j) d_{n-j}
    d = [n**2*c[n] for n in range(N)]
    bad = 0
    for n in range(N):
        s = 0
        for j in range(7):
            if n - j >= 0:
                s += Qs[j].subs(th, n - j)*d[n - j]
        if s != 0: bad += 1
    print('(1) M4(theta^2 y0) coefficient check, n <', N, ': nonzero coefficients =', bad)
    pal = all(sp.expand(Qs[j] - Qs[6 - j].subs(th, -th)) == 0 for j in range(7))
    print('    palindromy Q_j(theta) = Q_{6-j}(-theta):', pal)

# ---------- Weyl algebra over Q(x): operator = list of coefficients [c0, c1, ...] for D^i ----------
def kc(e): return K.from_sympy(sp.together(e))
def der(a):
    num, den = a.numer, a.denom
    # a = num/den with num, den in Q[x] (as K's ring elements); derivative
    return K(num.diff(K.ring.gens[0])) / K(den) - K(num) * K(den.diff(K.ring.gens[0])) / K(den)**2 if False else K.from_sympy(sp.diff(K.to_sympy(a), x))
def compose(P, Rr):
    out = {}
    for i, a in enumerate(P):
        if a == 0: continue
        for j, b in enumerate(Rr):
            if b == 0: continue
            bk = b
            for k in range(i + 1):
                coef = a * bk * sp.binomial(i, k)
                deg = i - k + j
                out[deg] = out.get(deg, K.zero) + coef
                bk = der(bk)
    m = max(out)
    return [out.get(i, K.zero) for i in range(m + 1)]
def rem(P, M):  # right remainder of P modulo monic M
    P = list(P); n = len(M) - 1
    while len(P) - 1 >= n:
        dP = len(P) - 1; lc = P[dP]
        if lc != 0:
            S = compose([K.zero]*(dP - n) + [lc], M) if False else compose([K.zero]*0 + [lc], shift(M, dP - n))
            P = [p - s for p, s in zip(P, S + [K.zero]*(len(P) - len(S)))]
        P.pop()
        while P and P[-1] == 0 and len(P) - 1 >= n: P.pop()
    return P
def shift(M, k):  # D^k o M
    out = [K.one] if k == 0 else [K.zero]*k + [K.one]
    return compose(out, M)

def theta_op():  # theta = x D
    return [K.zero, kc(x)]

def M4_op():
    # M4 = sum_j x^j Q_j(theta), theta as operator
    T = theta_op()
    res = [K.zero]
    def poly_in_theta(p):
        p = sp.Poly(sp.expand(p), th)
        out = [K.zero]; power = [K.one]
        cs = p.all_coeffs()[::-1]
        for i, cf in enumerate(cs):
            if cf != 0:
                term = [kc(cf) * a for a in power]
                out = add(out, term)
            power = compose(T, power)
        return out
    for j, qj in enumerate(Qs):
        op = poly_in_theta(qj)
        op = [kc(x**j) * a for a in op]
        res = add(res, op)
    return res
def add(P, R):
    n = max(len(P), len(R))
    return [(P[i] if i < len(P) else K.zero) + (R[i] if i < len(R) else K.zero) for i in range(n)]
def monic(P):
    lc = P[-1]; return [a / lc for a in P]

def ext_square(M):
    """monic operator of order 5 for w = y1 y2' - y1' y2, y'''' = -sum_{i<4} m_i y^(i) (M monic order 4)."""
    m = [-a for a in M[:4]]
    pairs = [(i, j) for i in range(4) for j in range(i + 1, 4)]
    idx = {p: k for k, p in enumerate(pairs)}
    def dvec(v):  # derivative of sum v_{ij} [i,j], [i,j] = y1^(i) y2^(j) - y1^(j) y2^(i)
        out = [K.zero]*6
        for (i, j), k in idx.items():
            c = v[k]
            if c == 0: continue
            dc = der(c)
            out[k] += dc
            for (a, b) in ((i + 1, j), (i, j + 1)):
                terms = []
                if a == b: continue
                if a == 4 or b == 4:
                    other = b if a == 4 else a; sgn = 1 if a == 4 else -1
                    # [4,other] = sum_l m_l [l, other]
                    for l in range(4):
                        if l == other or m[l] == 0: continue
                        s = sgn * (1 if l < other else -1)
                        out[idx[(min(l, other), max(l, other))]] += c * m[l] * s
                else:
                    s = 1 if a < b else -1
                    out[idx[(min(a, b), max(a, b))]] += c * s
        return out
    vs = [[K.zero]*6]; vs[0][idx[(0, 1)]] = K.one
    for _ in range(6): vs.append(dvec(vs[-1]))
    # find relation w^(5) + sum_{i<5} e_i w^(i) = 0 : solve linear system over K
    Mx = sp.Matrix(6, 5, lambda r, cidx: K.to_sympy(vs[cidx][r]))
    rhs = sp.Matrix(6, 1, lambda r, _: -K.to_sympy(vs[5][r]))
    sol = Mx.gauss_jordan_solve(rhs)[0]
    print('    rank of [w..w^(4)] system:', Mx.rank(simplify=True))
    return [kc(sp.together(sol[i])) for i in range(5)] + [K.one]

def pull_op():
    X = -4*x/(1 - x)**2
    fac = sp.together(X/sp.diff(X, x))   # theta_X = fac * D
    T = [K.zero, kc(fac)]
    def pow_op(k):
        out = [K.one]
        for _ in range(k): out = compose(T, out)
        return out
    lhs = pow_op(5)
    rhs = [K.one]
    for j in range(1, 6):
        rhs = compose(add(T, [kc(Q(j, 6))]), rhs)
    rhs = [kc(X) * a for a in rhs]
    return monic(add(lhs, [-a for a in rhs]))

if __name__ == '__main__':
    part1()
    s19 = sp.sqrt(19); x0 = (28*s19 - 125)/(28*s19 + 125)
    z0 = sp.nsimplify(sp.simplify(-(1 - x0)**2/(4*x0)))
    print('(4) z(x0) = -(1-x0)^2/(4 x0) =', z0, ' (5/3)^6 =', Q(5, 3)**6)
    M4 = monic(M4_op())
    print('(2) M4 monic order', len(M4) - 1)
    Ext = ext_square(M4)
    Pull = pull_op()
    print('    own Ext / own Pull orders:', len(Ext) - 1, len(Pull) - 1)
    Rop = [kc(r) for r in rs]
    r = rem(compose(Ext, Rop), Pull)
    print('(3) right remainder of Ext o R mod Pull: all zero =', all(a == 0 for a in r), ' (length', len(r), ')')
    # control: perturbed R must fail
    Rbad = list(Rop); Rbad[0] = Rbad[0] + K.one
    r2 = rem(compose(Ext, Rbad), Pull)
    print('    control (r0 + 1): remainder zero =', all(a == 0 for a in r2))
