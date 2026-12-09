"""Explicit 'pair + Fermat-cone + tail' surfaces on the pencil X_t: sum x_i^d - d t x^W = 0 (W may contain zeros).

For a pair (i, j), a triple T and a single k with {i,j} + T + {k} = {0..5}, k in supp W:
    A1 = x_i - eta x_j  (eta^d = -1),   A2 = sum_{l in T} x_l^d  (B2 = 1),
    A3 = x_k^(d-1) - d t m'/x_k,  B3 = x_k,   m' = x^W with x_i -> eta x_j,
so F_t = A1 B1 + A2 + A3 B3 and S = {A1 = A2 = A3 = 0} lies on every X_t (B1 = (F_t - A2 - A3 B3)/A1).
Villaflor's CI formula at t = 0 (cycle_engine.fermat_characters) gives the Fermat characters of [S];
we compare with the persistent characters left open by F, PQ, FS, J (atlas-general).
Usage: python3 d10_cycles.py d W0,...,W5
"""
import sys, os, itertools
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..')); sys.path.insert(0, os.path.join(H, '..', 'atlas-general'))
from sympy import symbols, expand, div, Poly, Integer
import cycle_engine as ce
from cycle_engine import X, fermat_characters, reduce_rel
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS

d = int(sys.argv[1]); W = tuple(int(x) for x in sys.argv[2].split(','))
eta = symbols('eta')
tsym = symbols('t')


def F(tt):
    m = 1
    for v, w in zip(X, W):
        m *= v**w
    return sum(v**d for v in X) - d*tt*m


def family(i, j, T, k):
    def fam(tt):
        m = 1
        for v, w in zip(X, W):
            m *= v**w
        mp = expand(m.subs(X[i], eta*X[j]))
        A1 = X[i] - eta*X[j]
        A2 = sum(X[l]**d for l in T)
        A3 = expand(X[k]**(d-1) - d*tt*mp/X[k])
        rest = expand(F(tt) - A2 - A3*X[k])
        B1, r = div(Poly(rest, *X, eta), Poly(A1, *X, eta))
        return [A1, B1.as_expr(), A2, Integer(1), A3, X[k]], {eta: eta**d + 1}
    return fam


st = Setting(d, 6); S = [W]; Pidx, _ = st.P(S)
u = covered_F(st, S, Pidx) | covered_PQ(st, S, Pidx) | covered_FS(st, S, Pidx) | covered_J(st, S, Pidx)
P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
P_set = set(P)
open_ = {a for a, c in zip(P, u) if not c}
print('persistent', len(P), 'open after F,PQ,FS,J', len(open_), flush=True)
hit = set()
for k in [k for k in range(6) if W[k] > 0]:
    others = [l for l in range(6) if l != k]
    for i, j in itertools.permutations(others, 2):
        T = [l for l in others if l not in (i, j)]
        fam = family(i, j, T, k)
        G, rels = fam(tsym)
        # identity check: F - (A1B1 + A2 + A3B3) must vanish identically (mod eta^d + 1)
        diff = reduce_rel(F(tsym) - (G[0]*G[1] + G[2]*G[3] + G[4]*G[5]), rels)
        if diff != 0:
            continue
        ch, p = fermat_characters(d, fam)
        chs = set(ch)
        inP = chs & P_set
        h = chs & open_
        hit |= h
        print(f'pair ({i},{j}) triple {T} tail x{k}: chars {len(chs)}, persistent {len(inP)}, open hit {len(h)}', flush=True)
units = [v for v in range(1, d) if __import__('math').gcd(v, d) == 1]
print('open characters hit by these surfaces:', len(hit), 'of', len(open_))
