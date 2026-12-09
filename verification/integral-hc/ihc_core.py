"""Integral Hodge lattice of the Fermat sextic fourfold: core model.

H_4(X,Z)/Z h^2  ==  Hom(Lambda, Z),  Lambda = h^perp = Z[G] delta  (Pham cycle delta,
G = mu_6^5 acting on the affine chart x0=1).  A class y is encoded by its pairing
vector phi_y(e) = y . (t^e delta), e in {0..4}^5 (a Z-basis of Pham's module R).

For a complete-intersection surface Z = {f1=f2=f3=0}, F = f1 g1 + f2 g2 + f3 g3,
Villaflor Loyola (arXiv:1812.03964) gives periods proportional to J_Z = det Jac(f1,g1,f2,g2,f3,g3)
modulo (x_i^5).  The Pham periods are Prod_{i=0}^5 Gamma(a_i/6) * Prod_{i=0}^5 (zeta^{a_i}-1).
Hence  phi_Z(e) = C * sum_gamma J_Z[gamma] zeta^{e.(gamma+1)} P(gamma+1),
with one universal constant C fixed below by integrality + primitivity.
"""
from itertools import product
from math import gamma as G
import numpy as np
import sympy as sp

X = sp.symbols('x0:6')
Z6 = np.exp(2j*np.pi/6)
E = np.array(list(product(range(5), repeat=5)))          # 3125 x 5, Pham basis t^e


def jac_dict(forms):
    """{gamma: complex} coefficients of det Jac mod (x_i^5), degree 12."""
    jac = sp.Matrix([[sp.diff(f, x) for x in X] for f in forms])
    det = sp.expand(jac.det(method='berkowitz'))
    poly = sp.Poly(det, *X)
    out = {}
    for m, c in poly.terms():
        if max(m) < 5:
            out[tuple(m)] = complex(sp.N(c, 30))
    return out


def pham_period(a):
    """a = gamma+1 in {1..5}^6, sum 18."""
    p = 1.0
    for ai in a:
        p *= G(ai/6)
    for ai in a:
        p *= (Z6**ai - 1)
    return p


def phi_raw(jd, sign=1):
    """Pairing vector with C=1 (complex, length 3125)."""
    out = np.zeros(len(E), dtype=complex)
    for g, c in jd.items():
        a = np.array(g) + 1
        out += c * pham_period(a) * Z6**(sign * (E @ a[1:]))
    return out


def plane_forms(match=((0, 1), (2, 3), (4, 5)), eta=np.exp(1j*np.pi/6)):
    """Plane x_i = eta x_j for each pair; g_i = (x_i^6 + x_j^6)/(x_i - eta x_j)."""
    e = sp.exp(sp.I*sp.pi/6)
    forms = []
    for i, j in match:
        xi, xj = X[i], X[j]
        forms += [xi - e*xj, sum(xi**(5-k)*(e*xj)**k for k in range(6))]
    return forms


def aoki_forms():
    rho = sp.root(2, 3)
    a, b, c, d, e, f = X
    return [a*a - rho*b*c, a**4 + rho*a*a*b*c + rho**2*b*b*c*c,
            b**3 + c**3 + sp.I*d**3, b**3 + c**3 - sp.I*d**3,
            e - sp.I*f, sum(e**(5-j)*(sp.I*f)**j for j in range(6))]


def check_ci(forms):
    F = sum(x**6 for x in X)
    return sp.expand(sum(forms[2*k]*forms[2*k+1] for k in range(3)) - F) == 0


A5 = np.array(list(product(range(1, 6), repeat=5)))        # characters of R, 3125


def idem_coeffs():
    """M[a_idx, e_idx] = coefficient of t^e in epsilon_a (R basis)."""
    one = np.zeros((6, 5), dtype=complex)                   # one-variable: a in 1..5, k in 0..4
    for a in range(1, 6):
        for k in range(5):
            one[a, k] = (Z6**(-a*k) - Z6**(a)) / 6
    M = np.ones((len(A5), len(E)), dtype=complex)
    for i in range(5):
        M *= one[A5[:, i]][:, E[:, i]]
    return M


def beta(a):
    a = np.asarray(a)
    return (np.prod(1 - Z6**a, axis=-1) + np.prod(1 - Z6**(-a), axis=-1)) / 6**5


def neg_index():
    lut = {tuple(a): i for i, a in enumerate(A5)}
    return np.array([lut[tuple((6 - a) % 6)] for a in A5])


def pairing(phi1, phi2, M=None):
    """Intersection of the primitive parts from pairing vectors."""
    if M is None:
        M = idem_coeffs()
    f1, f2 = M @ phi1, M @ phi2        # phi(epsilon_a)
    b = beta(A5)
    neg = neg_index()
    a0 = (-A5.sum(1)) % 6
    ok = a0 != 0
    return np.sum((f1[neg] * f2 / b[neg])[ok])


def perm_sign(p):
    p = list(p); s = 1
    for i in range(len(p)):
        while p[i] != i:
            j = p[i]; p[i], p[j] = p[j], p[i]; s = -s
    return s


def permute_dict(jd, pi):
    """J dict of the cycle with equations f(x_{pi(0)},...,x_{pi(5)})."""
    s = perm_sign(pi)
    out = {}
    for g, c in jd.items():
        h = [0]*6
        for i in range(6):
            h[pi[i]] = g[i]
        out[tuple(h)] = s*c
    return out


def subst_perm(forms, pi):
    sub = {X[i]: X[pi[i]] for i in range(6)}
    return [f.xreplace(sub) for f in forms]


_C = None


def scale():
    global _C
    if _C is None:
        v = phi_raw(jac_dict(plane_forms()))
        _C = v[np.argmax(abs(v))]
    return _C


def phi_int(jd):
    v = phi_raw(jd)/scale()
    err = abs(v - np.round(v.real)).max()
    assert err < 1e-6, err
    return np.round(v.real).astype(np.int64)


RM = np.vstack([np.eye(5, dtype=np.int64), -np.ones((1, 5), dtype=np.int64)])   # t^k -> basis


def full(phi):
    """Values of the functional on all group elements t^k, k in (Z/6)^5 -> array 6^5."""
    T = phi.reshape((5,)*5)
    for ax in range(5):
        T = np.tensordot(RM, T, axes=([1], [ax]))       # new axis at front
        T = np.moveaxis(T, 0, ax)
    return T
