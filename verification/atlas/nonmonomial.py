"""Direction C (iii): Hodge-locus components through the Fermat point that the monomial ansatz cannot see.

Jacobian ring of Fermat: R = C[x0..x5]/(x_i^5).  Carlson-Griffiths: for a Hodge class lambda with (2,2)-part
represented by P_lambda in R_12, the Zariski tangent space of its Hodge locus at Fermat (modulo GL) is
    T(Z_lambda) = ker( R_6 -> R_18,  G -> G * P_lambda ).
For a character-spanned subspace V = span{e_a : a in P} this kernel is spanned by monomials (= T1(P)).

(1) Linear cycle Pi = {x0 = z x1, x2 = z x3, x4 = z x5}, z^6 = -1.  Villaflor Loyola (Periods of complete
    intersection algebraic cycles, 2018): P_Pi = c * det Jac(f1, g1, f2, g2, f3, g3) for F = sum f_k g_k,
    here = prod_k (d g_k/d y + z d g_k/d x), g(x, y) = (x^6 + y^6)/(x - z y).
    Expected: the Hodge locus of [Pi] is {X containing a plane} of codimension 28 - 9 = 19 in the 426-dim
    moduli, NOT torus-invariant, so not a monomial family.
(2) Single Galois pair {a, 6-a}: compare |T1({a,6-a})| with dim ker for a generic class c e_a + c' e_{6-a}
    (non-monomial cancellations between x^m x^(a-1) and x^m' x^(5-a)).
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
import numpy as np
from itertools import product
from saturate import MON, first_order
from persistence import persistent_characters

R6 = MON                                    # exps <= 4, degree 6 (426): = S_6 / J_6
R18 = [m for m in product(range(5), repeat=6) if sum(m) == 18]
I18 = {m: i for i, m in enumerate(R18)}


def mult_matrix(Pl):
    """Matrix of G -> G*Pl : R_6 -> R_18; Pl = {exponent tuple (deg 12): coeff}."""
    A = np.zeros((len(R18), len(R6)), dtype=complex)
    for j, m in enumerate(R6):
        for e, c in Pl.items():
            t = tuple(x + y for x, y in zip(m, e))
            if t in I18:
                A[I18[t], j] += c
    return A


def rank(A, tol=1e-9):
    s = np.linalg.svd(A, compute_uv=False)
    return int((s > tol * s.max()).sum())


def plane_poly(z=(np.exp(1j * np.pi / 6),) * 3):
    """P_Pi as {exponent: coeff}, pairs (0,1), (2,3), (4,5)."""
    def q(zk):
        # g = sum_j x^(5-j) (zk y)^j ;  dg/dy + zk dg/dx
        out = {}
        for j in range(6):
            c = zk ** j
            if j >= 1:   # d/dy: j zk^j x^(5-j) y^(j-1)
                out[(5 - j, j - 1)] = out.get((5 - j, j - 1), 0) + j * c
            if 5 - j >= 1:  # zk * d/dx: zk (5-j) zk^j x^(4-j) y^j
                out[(4 - j, j)] = out.get((4 - j, j), 0) + zk * (5 - j) * c
        return out
    qs = [q(zk) for zk in z]
    P = {}
    for (e0, c0), (e1, c1), (e2, c2) in product(*(list(x.items()) for x in qs)):
        e = e0 + e1 + e2
        if max(e) <= 4:
            P[e] = P.get(e, 0) + c0 * c1 * c2
    return {e: c for e, c in P.items() if abs(c) > 1e-12}


def plane_report():
    Pl = plane_poly()
    A = mult_matrix(Pl)
    r = rank(A)
    supp = {tuple(x + 1 for x in e) for e in Pl}            # characters a with x^(a-1) in supp
    supp |= {tuple(6 - x for x in a) for a in supp}
    T1 = first_order(supp)
    # is the kernel spanned by monomials?  monomial part of the kernel = columns that are zero
    mono_ker = sum(1 for j in range(A.shape[1]) if np.abs(A[:, j]).max() < 1e-12)
    print('plane: |supp P_Pi| =', len(Pl), 'characters (with conjugates)', len(supp))
    print('  rank of G -> G P_Pi =', r, ' dim T(Z_[Pi]) mod GL =', 426 - r, ' (expected codim 19 -> 407)')
    print('  monomials in the kernel =', mono_ker, ' |T1(supp)| (all supp characters Hodge) =', len(T1))
    print('  persistent characters of Phi_{T1(supp)}:', len(persistent_characters(6, 6, T1)) if T1 else '-')
    return r, mono_ker, len(T1)


MID = [a for a in product(range(1, 6), repeat=6) if sum(a) == 18]


def canon(a):
    b = tuple(sorted(a)); c = tuple(sorted(6 - x for x in a))
    return min(b, c)


def pair_report(seed=0):
    rng = np.random.default_rng(seed)
    reps = sorted({canon(a) for a in MID})
    rows = []
    for a in reps:
        b = tuple(6 - x for x in a)
        e1 = tuple(x - 1 for x in a); e2 = tuple(x - 1 for x in b)
        c1, c2 = rng.normal() + 1j * rng.normal(), rng.normal() + 1j * rng.normal()
        A = mult_matrix({e1: c1, e2: c2})
        kgen = 426 - rank(A)
        T1 = first_order({a, b})
        P = set(persistent_characters(6, 6, T1)) if T1 else set()
        rows.append((a, len(T1), kgen, {a, b} <= P, len(P)))
    return rows


if __name__ == '__main__':
    plane_report()
    rows = pair_report()
    print('single Galois pair {a, 6-a} (S6-orbit reps):  a | |T1| | dim T(Z_lambda) generic lambda | a persists on Phi_T1 | |P(T1)|')
    for r in rows:
        print('  ', r)
    print('pairs where generic lambda has bigger tangent than T1:', sum(1 for r in rows if r[2] > r[1]), 'of', len(rows))
