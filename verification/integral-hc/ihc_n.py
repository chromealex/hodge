"""Dimension-generic version of the model (Fermat sextic, n even, N=n+2 coordinates).

Lambda^vee = Hom(R,Z), R = Z[G]/(Pham), G = mu_6^{n+1} on the affine chart, basis t^e, e in {0..4}^{n+1}.
phi_Z(e) = C * sum_gamma J_Z[gamma] zeta^{e.(gamma+1)_{1..}} Prod_{i=0}^{n+1} Gamma(a_i/6)(zeta^{a_i}-1), a=gamma+1.
"""
from itertools import product, permutations
from math import gamma as G
import numpy as np
import sympy as sp

Z6 = np.exp(2j*np.pi/6)


class Fermat:
    def __init__(self, n):
        self.n, self.N, self.m = n, n + 2, n + 1
        self.X = sp.symbols(f'x0:{self.N}')
        self.E = np.array(list(product(range(5), repeat=self.m)))
        self._C = None

    def jac_dict(self, forms):
        jac = sp.Matrix([[sp.diff(f, x) for x in self.X] for f in forms])
        det = sp.expand(jac.det(method='berkowitz'))
        out = {}
        for mon, c in sp.Poly(det, *self.X).terms():
            if max(mon) < 5:
                out[tuple(mon)] = complex(sp.N(c, 30))
        return out

    def check_ci(self, forms):
        F = sum(x**6 for x in self.X)
        k = len(forms)//2
        return sp.expand(sum(forms[2*j]*forms[2*j+1] for j in range(k)) - F) == 0

    @staticmethod
    def period(a):
        p = 1.0
        for ai in a:
            p *= G(ai/6) * (Z6**ai - 1)
        return p

    def phi_raw(self, jd):
        out = np.zeros(len(self.E), dtype=complex)
        for g, c in jd.items():
            a = np.array(g) + 1
            out += c * self.period(a) * Z6**(self.E @ a[1:])
        return out

    def plane(self, match, eta=None):
        e = sp.exp(sp.I*sp.pi/6)
        forms = []
        for i, j in match:
            xi, xj = self.X[i], self.X[j]
            forms += [xi - e*xj, sum(xi**(5-k)*(e*xj)**k for k in range(6))]
        return forms

    def scale(self):
        if self._C is None:
            m = tuple((2*k, 2*k+1) for k in range(self.N//2))
            v = self.phi_raw(self.jac_dict(self.plane(m)))
            self._C = v[np.argmax(abs(v))]
        return self._C

    def phi_int(self, jd):
        v = self.phi_raw(jd) / self.scale()
        err = abs(v - np.round(v.real)).max()
        assert err < 1e-6, err
        return np.round(v.real).astype(np.int64)

    def full(self, phi):
        RM = np.vstack([np.eye(5, dtype=np.int64), -np.ones((1, 5), dtype=np.int64)])
        T = phi.reshape((5,)*self.m)
        for ax in range(self.m):
            T = np.moveaxis(np.tensordot(RM, T, axes=([1], [ax])), 0, ax)
        return T

    def hodge_count(self):
        return sum(1 for a in product(range(1, 6), repeat=self.N) if sum(a) == 3*self.N)


def perm_sign(p):
    p = list(p); s = 1
    for i in range(len(p)):
        while p[i] != i:
            j = p[i]; p[i], p[j] = p[j], p[i]; s = -s
    return s


def permute_dict(jd, pi):
    s = perm_sign(pi); out = {}
    for g, c in jd.items():
        h = [0]*len(pi)
        for i in range(len(pi)):
            h[pi[i]] = g[i]
        out[tuple(h)] = s*c
    return out


def matchings(s):
    if not s:
        yield (); return
    a = s[0]
    for i in range(1, len(s)):
        for m in matchings(s[1:i] + s[i+1:]):
            yield ((a, s[i]),) + m


def crt(T, m):
    idx = np.array([[(3*a + 4*b) % 6 for b in range(3)] for a in range(2)])
    out = T
    for ax in range(m):
        out = np.take(out, idx, axis=2*ax)
    return out.transpose([2*i for i in range(m)] + [2*i+1 for i in range(m)])
