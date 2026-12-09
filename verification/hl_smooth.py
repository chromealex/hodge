"""Rigorous deformation test for Fermat CI surfaces: the Hodge locus equals the CI locus.

Z = {A1 = A2 = A3 = 0} on the Fermat sextic X0, F0 = sum A_i B_i. Let lambda = [Z] (support = characters a
with nonzero coefficient in det Jac(A, B), Villaflor), HL = Hodge locus of lambda in the space of sextics,
N = sextics containing a CI of the same degrees (image of (A, B, g) -> g.(sum A_i B_i)). Then N is in HL near
F0, and
    V := (A1, A2, A3, B1, B2, B3)_6 + J_6  is contained in N's tangent cone directions, rank(d Phi) at F0 = dim V,
    T := T_{F0} HL = {G in S_6 : G * P_lambda = 0 in R_18},  R = C[x]/(x_i^5), P_lambda = det Jac(A, B).
Always V is in T. If dim V = dim T, then dim N >= dim V = dim T >= dim HL >= dim N, so HL is smooth at F0
and equals N there. Hence for ANY family F_s through F0 along which lambda stays Hodge (lambda persistent),
F_s contains a deformation of Z for small s, so lambda is algebraic on the very general member.
Computed modulo a prime p with all parameter relations split. rank_p(V) <= rank_0(V); the rank of G -> G P_lambda
mod p is at most its rank in char 0, so dim T_p >= dim T_0. Thus rank_p(V) = dim T_p forces equality in char 0:
the test is a rigorous certificate when it passes (a failure is inconclusive).
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import product, combinations_with_replacement
from sympy import Poly, Matrix, expand, symbols
import cycle_engine as ce
from multi_engine import X


def monos(deg):
    out = []
    for c in combinations_with_replacement(range(6), deg):
        e = [0]*6
        for i in c: e[i] += 1
        out.append(tuple(e))
    return out


M6 = monos(6); IDX = {m: i for i, m in enumerate(M6)}


def rank_mod(rows, p):
    rows = [dict(r) for r in rows]
    basis = {}
    for r in rows:
        r = {k: v % p for k, v in r.items() if v % p}
        while r:
            c = min(r)
            if c in basis:
                b = basis[c]; f = r[c]
                for k, v in b.items():
                    r[k] = (r.get(k, 0) - f*v) % p
                    if r[k] == 0: del r[k]
            else:
                inv = pow(r[c], p - 2, p)
                basis[c] = {k: v*inv % p for k, v in r.items()}
                break
    return len(basis)


def test(family, d=6):
    G, rels = family(0) if True else None
    params = list(rels)
    p = ce._split_prime(rels, d)
    J = Poly(expand(Matrix([[g.diff(v) for v in X] for g in G]).det(method='berkowitz')), *X)
    Gp = [Poly(expand(g), *X) for g in G]
    out = []
    for br in product(*[ce._roots(rels[v], v, p) for v in params]):
        sub = dict(zip(params, br))
        ev = lambda c: ce._modp(Poly(c, *params).eval(sub) if params else c, p)
        supp = [tuple(x + 1 for x in e) for e, c in J.terms() if max(e) <= d - 2 and ev(c)]
        rows = []
        for g in Gp:
            k = g.total_degree()
            coeffs = [(e, ev(c)) for e, c in g.terms()]
            for m in monos(6 - k):
                r = {}
                for e, c in coeffs:
                    if c:
                        key = IDX[tuple(x + y for x, y in zip(e, m))]
                        r[key] = (r.get(key, 0) + c) % p
                rows.append(r)
        for i in range(6):
            for j in range(6):
                e = [0]*6; e[i] += 5; e[j] += 1; rows.append({IDX[tuple(e)]: 1})
        V = rank_mod(rows, p)
        Pl = {e: ev(c) for e, c in J.terms() if max(e) <= d - 2 and ev(c)}
        img = []
        for b in M6:
            r = {}
            for e, c in Pl.items():
                f = tuple(x + y for x, y in zip(e, b))
                if max(f) <= d - 2:
                    r[f] = (r.get(f, 0) + c) % p
            img.append(r)
        T = len(M6) - rank_mod(img, p)
        out.append((br, len(supp), V, T))
    return p, out


def all_types():
    import cycle_span as cs, block_types as bt, isplit_family as isf, cubic_lines as cl
    fams = {n: (lambda n: (lambda tt: cs.families(tt)[n]))(n) for n in ('I', 'II', 'C')}
    fams['PTS'] = isf.fermat_limit
    for n in cl.LINES:
        fams['L' + n] = (lambda n: (lambda tt: (cl.fermat_family(n), cl.RELS)))(n)
    fams.update(bt.TYPES)
    return fams


if __name__ == '__main__' and len(sys.argv) == 1:
    for n, f in all_types().items():
        p, out = test(f)
        print(n, 'p', p, [(len_s, V, T, 'SMOOTH' if V == T else '-') for br, len_s, V, T in out], flush=True)


def ci_check(family, d=6):
    """dim V(A1, A2, A3) = 3 in A^6 over F_p for every branch (Singular). Upper semicontinuity of fibre
    dimension gives dim 3 in characteristic 0, so A1, A2, A3 is a regular sequence (Z is a CI surface)."""
    import subprocess
    G, rels = family(0)
    params = list(rels)
    p = ce._split_prime(rels, d)
    dims = []
    for br in product(*[ce._roots(rels[v], v, p) for v in params]):
        sub = dict(zip(params, br))
        polys = []
        for g in G[0::2]:
            P = Poly(expand(g), *X, *params) if params else Poly(expand(g), *X)
            terms = []
            for e, c in P.terms():
                for v, k in zip(params, e[6:]):
                    c = c * sub[v]**k
                c = ce._modp(c, p)
                terms.append(f"({c})*" + '*'.join(f"x{i}^{k}" for i, k in enumerate(e[:6]) if k) if any(e[:6]) else f"({c})")
            polys.append('+'.join(terms))
        script = f"ring R={p},(x0,x1,x2,x3,x4,x5),dp; ideal I={','.join(polys)}; print(dim(std(I))); quit;"
        out = subprocess.run(['Singular', '-q'], input=script, capture_output=True, text=True).stdout.strip()
        dims.append(int(out))
    return dims


def role_sets():
    """Supports of every permutation role of every type (all branches together)."""
    from itertools import permutations
    out = {}
    for n, f in all_types().items():
        ch = ce.fermat_characters(6, f)[0]
        out[n] = {frozenset(tuple(a[q.index(i)] for i in range(6)) for a in ch) for q in permutations(range(6))}
    return out


def census():
    """Pair-quotient criterion plus every role whose support is persistent (deforms by the test above,
    then torus images give every character of the support). Returns rows
    (generating monomials, persistent, criterion, roles, union)."""
    import symmetric_families as sf, pair_quotient as pq
    rs = role_sets(); rows = []
    for M, _ in sf.monomial_families(2).items():
        P, cov = pq.covered(list(M))
        if not P:
            continue
        cand = set()
        for sets in rs.values():
            for R in sets:
                if R <= P:
                    cand |= R
        rows.append((M, len(P), len(cov & P), len(cand & P), len((cov | cand) & P)))
    return rows


if __name__ == '__main__' and len(sys.argv) > 1 and sys.argv[1] == 'census':
    rows = census()
    print('persistent', sum(r[1] for r in rows), 'criterion', sum(r[2] for r in rows),
          'roles', sum(r[3] for r in rows), 'union', sum(r[4] for r in rows),
          'families fully covered', sum(r[1] == r[4] for r in rows), 'of', len(rows))
