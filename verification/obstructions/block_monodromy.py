"""Monodromy of the open (uncovered) persistent blocks of a pencil sum x_i^d - d t x^W = 0, W may contain zeros.

Open characters: persistent (atlas-general P) and not covered by F, PQ, FS, J.
Block of a: {a + rW mod d} with nonzero entries. Katz (Thm 5.3): hypergeometric on the lambda = t^d line with lists
up/dn (dwork_census.katz_lists). Pure (2,2) block => polarisation definite => finite monodromy.
For each block: Levelt matrices A (up), B (dn), R = A^-1 B (pseudo-reflection at lambda = 1);
t-line monodromy = <A^j R A^-j, j = 0..d-1>. We report its order (numerical closure, capped) and
the dimension of its commutant (number of irreducible summands if multiplicity free).
Usage: python3 block_monodromy.py d W0,...,W5 [cap]
"""
import sys, os
import numpy as np
from collections import Counter
from fractions import Fraction as Fr
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..')); sys.path.insert(0, os.path.join(H, '..', 'atlas-general'))
from dwork_census import katz_lists
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS


def comp(roots):
    c = np.poly([np.exp(2j*np.pi*float(r)) for r in roots])
    n = len(roots); M = np.zeros((n, n), complex)
    M[1:, :-1] = np.eye(n-1); M[:, -1] = -c[::-1][:-1]
    return M


def key(M):
    return tuple((np.round(M.real, 4)+0.0).flatten()) + tuple((np.round(M.imag, 4)+0.0).flatten())


def gen_order(gens, cap):
    n = gens[0].shape[0]
    seen = {key(np.eye(n))}; frontier = [np.eye(n, dtype=complex)]
    while frontier:
        nf = []
        for M in frontier:
            for g in gens:
                N = M @ g; k = key(N)
                if k not in seen:
                    seen.add(k); nf.append(N)
                    if len(seen) > cap:
                        return None
        frontier = nf
    return len(seen)


def commutant(gens):
    n = gens[0].shape[0]
    M = np.vstack([np.kron(np.eye(n), g) - np.kron(g.T, np.eye(n)) for g in gens])
    s = np.linalg.svd(M, compute_uv=False)
    return int(sum(s < 1e-8))


def analyse(d, W, cap=400000):
    st = Setting(d, 6); S = [W]; Pidx, _ = st.P(S)
    u = covered_F(st, S, Pidx) | covered_PQ(st, S, Pidx) | covered_FS(st, S, Pidx) | covered_J(st, S, Pidx)
    P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
    op = [a for a, c in zip(P, u) if not c]
    seen, rows = set(), Counter()
    for a in op:
        orb = []
        for r in range(d):
            b = tuple((x + r*w) % d for x, w in zip(a, W))
            if 0 not in b and b not in orb:
                orb.append(b)
        B = frozenset(orb)
        if B in seen:
            continue
        seen.add(B)
        up, dn = katz_lists(d, W, a)
        A = comp(list(up.elements())); Bm = comp(list(dn.elements()))
        R = np.linalg.inv(A) @ Bm
        gens = [np.linalg.matrix_power(A, j) @ R @ np.linalg.matrix_power(np.linalg.inv(A), j) for j in range(d)]
        refl = np.round(np.linalg.det(R), 3)
        ordr = gen_order(gens, cap)
        rows[(len(orb), commutant([A, Bm]), commutant(gens), ordr if ordr else f'>{cap}', complex(refl))] += 1
    return len(P), len(op), rows


if __name__ == '__main__':
    d = int(sys.argv[1]); W = tuple(int(x) for x in sys.argv[2].split(','))
    cap = int(sys.argv[3]) if len(sys.argv) > 3 else 400000
    nP, nop, rows = analyse(d, W, cap)
    print(f'd={d} W={W}: persistent {nP}, open {nop}')
    for k, v in sorted(rows.items(), key=lambda kv: str(kv[0])):
        print(f'  {v} blocks: rank {k[0]}, commutant lambda-line {k[1]}, t-line {k[2]}, t-line group order {k[3]}, reflection det {k[4]:.3f}')
