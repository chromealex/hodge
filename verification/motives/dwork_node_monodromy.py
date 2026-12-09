"""Local monodromy of the sextic Dwork pencil at the nodal fibres t^6 = 1,
block by block, and what it says about the persistent (2,2) classes.

X_t : x0^6+...+x5^6 - 6 t x0...x5 = 0 in P^5,  G = {zeta in mu_6^6 : prod zeta = 1}/diag.
Standard library only; imports persistent_census.py (one directory up) for the census.

Claims checked here (proofs in ORIGINAL-PROOFS.md, item M1):
  (a) the singular points of X_1 are exactly the 1296 points x_0 = 1, x_i in mu_6, prod x_i = 1,
      all ordinary double points, and G acts on them simply transitively;
  (b) every G-character occurs in H^4(X_t, Q(zeta_6)) (every block is nonzero);
  (c) ranks of the pure (persistent) blocks: rank-1 blocks vs rank-2 blocks.
"""
import os
import sys
from collections import Counter
from fractions import Fraction
from itertools import product

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import persistent_census as pc  # noqa: E402

D = 6


def nodes():
    """Exponent vectors e (x_i = zeta^e_i, x_0 = 1) of the critical points of F_1.
    grad F_t = 0  <=>  x_i^6 = t * prod(x) for all i; with t = 1, x_0 = 1:
    x_i^6 = 1 and prod x = 1."""
    return [(0,) + e for e in product(range(D), repeat=5) if sum(e) % D == 0]


def hessian_det_at_node(e):
    """Hessian of F_1 restricted to the affine chart x_0 = 1, at a node.
    F = 1 + sum_{i>=1} x_i^6 - 6 prod_{i>=1} x_i.  At the node all x_i^6 = 1, prod = 1.
    d2F/dxi^2 = 30 x_i^4, d2F/dxi dxj = -6 prod/(x_i x_j).  Scale row i and column i by x_i:
    the matrix becomes 30*I - 6*(J - I) = 36 I - 6 J on 5 coordinates (exact, independent of e).
    det(36 I - 6 J) = 36^4 * (36 - 30) != 0, so every critical point is an ordinary double point."""
    n = 5
    # eigenvalues of 36I - 6J: 36 (mult n-1) and 36 - 6n
    return Fraction(36) ** (n - 1) * (36 - 6 * n)


def g_orbit_is_free_transitive(ns):
    """G acts on node exponents by e -> e + g (mod 6), modulo the diagonal (projective
    rescaling resets x_0 = 1, i.e. subtract g_0 from all coordinates)."""
    def act(g, e):
        f = tuple((a + b) % D for a, b in zip(e, g))
        return tuple((x - f[0]) % D for x in f)
    group = [(0,) + g for g in product(range(D), repeat=5) if sum(g) % D == 0]
    base = ns[0]
    orbit = {act(g, base) for g in group}
    return len(group) == len(ns) == len(orbit) and orbit == set(ns)


def all_blocks():
    """All 1296 G-characters as cosets [a] of {a: sum a = 0 mod 6} mod (1,...,1), with the
    Fermat basis vectors (all a_i != 0) lying in each; the trivial coset also contains h^2."""
    cos = {}
    for a in product(range(D), repeat=D):
        if sum(a) % D:
            continue
        key = min(tuple((x + k) % D for x in a) for k in range(D))
        cos.setdefault(key, set()).add(a)
    dims = {}
    for key, members in cos.items():
        prim = [a for a in members if 0 not in a]
        dims[key] = len(prim) + (1 if key == (0,) * D else 0)
    return dims


def main():
    ns = nodes()
    assert len(ns) == 1296
    assert hessian_det_at_node(ns[0]) != 0
    assert g_orbit_is_free_transitive(ns)
    dims = all_blocks()
    assert len(dims) == 1296
    assert min(dims.values()) >= 1, "some G-character is missing from H^4"
    assert sum(dims.values()) == 2605 + 1
    chars = pc.characters()
    bl = pc.blocks(chars)
    pure = [m for m in bl.values() if all(map(pc.is_22, m))]
    rank_hist = Counter(len(m) for m in pure)
    persistent_by_rank = {r: r * c for r, c in rank_hist.items()}
    print("nodes on X_1:", len(ns), "(ordinary double points, one free G-orbit)")
    print("G-characters:", len(dims), " min block dim:", min(dims.values()),
          " total:", sum(dims.values()))
    print("block-dimension histogram:", dict(sorted(Counter(dims.values()).items())))
    print("pure (persistent) blocks by rank:", dict(sorted(rank_hist.items())),
          " persistent dims by rank:", dict(sorted(persistent_by_rank.items())),
          " total:", sum(persistent_by_rank.values()))
    return rank_hist, persistent_by_rank


if __name__ == '__main__':
    main()
