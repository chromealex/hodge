"""Аналитическое продолжение решений линейного ОДУ sum_i q_i(x) D^i y = 0 рядами Тейлора (mpmath)."""
import mpmath as mp
import sympy as sp
def theta_to_D(P, xs):
    """P: list of polys in theta (coeff of x^j). Returns q_i(x) as list of coefficient lists (in x)."""
    th = sp.Symbol('theta')
    order = max(sp.Poly(p, th).degree() for p in P)
    # theta^k = sum_i S(k,i) x^i D^i
    from sympy.functions.combinatorial.numbers import stirling
    q = [dict() for _ in range(order+1)]
    for j, p in enumerate(P):
        pp = sp.Poly(p, th)
        for (k,), c in pp.terms():
            for i in range(k+1):
                s = stirling(k, i, kind=2)
                if s:
                    q[i][j+i] = q[i].get(j+i, 0) + c*s
    deg = max(max(d.keys()) for d in q if d)
    return [[mp.mpf(sp.Rational(d.get(e, 0)).p)/sp.Rational(d.get(e, 0)).q for e in range(deg+1)] for d in q]
def shift(poly, c):
    """coefficients of p(c+t) in t."""
    n = len(poly); out = [mp.mpc(0)]*n
    # Horner-like: binomial expansion
    for e in range(n):
        if poly[e] == 0: continue
        pe = poly[e]
        for r in range(e+1):
            out[r] += pe*mp.binomial(e, r)*mp.mpf(c)**(e-r) if False else pe*mp.binomial(e, r)*c**(e-r)
    return out
class ODE:
    def __init__(self, q, sing):
        self.q = q; self.r = len(q)-1; self.sing = sing
    def step(self, c, Y, h, K):
        """Y = [y, y', ..., y^(r-1)] at c; returns same at c+h."""
        r = self.r
        qs = [shift(qi, c) for qi in self.q]
        a = [Y[k]/mp.factorial(k) for k in range(r)]
        for n in range(0, K):
            s = 0
            for k in range(r+1):
                for rr, coef in enumerate(qs[k]):
                    if coef == 0: continue
                    m = n - rr
                    if m < 0: continue
                    if k == r and rr == 0: continue
                    idx = m + k
                    if idx < len(a):
                        s += coef*a[idx]*mp.ff(idx, k)
            a.append(-s/(qs[r][0]*mp.ff(n+r, r)))
        out = []
        for d in range(r):
            out.append(mp.fsum(a[n]*mp.ff(n, d)*h**(n-d) for n in range(d, len(a))))
        return out
    def run(self, path, Y, ratio=mp.mpf('0.3')):
        """path: list of points; continue along straight segments."""
        K = int(mp.mp.dps*1.1/(-mp.log10(ratio))) + 10
        for z0, z1 in zip(path[:-1], path[1:]):
            z = mp.mpc(z0)
            while abs(z1 - z) > 0:
                d = min(abs(z - s) for s in self.sing)
                h = z1 - z
                if abs(h) > ratio*d: h = h/abs(h)*ratio*d
                Y = self.step(z, Y, h, K); z = z + h
                if abs(z1 - z) < mp.mpf(10)**(-mp.mp.dps+5): z = mp.mpc(z1)
        return Y
def circle(center, start, n=16, turns=1):
    rad = start - center
    return [center + rad*mp.expj(2*mp.pi*turns*k/n) for k in range(n+1)]
