"""Generalized join-piece criterion (JOIN-BLOCKS.md, fano-quotients/README.md 'J') for any degree d.

Blocks = connected components of the variables under the supports of the monomials of S (variables in no
monomial form the Fermat part). For a persistent character a and a non-Fermat block B, with s_B = sum a_B mod d,
the Shioda-Katsura piece is H^{|B|-2}(Y_B)_{a_B} if s_B = 0, else H^{|B|-1}(S_B)_{(a_B, d - s_B)}, of type
p = sum(char)/d - 1 and dimension len(char) - 2.  The class is covered if every non-Fermat piece is
  - of dimension <= 1 (points, curve pieces: constant by the fixed-part theorem), or
  - of dimension 2 and type (1,1) on the whole block coset (Lefschetz (1,1) for every member),
and the Hodge classes of the constant part are algebraic: at the Fermat point they come from the Fermat class a of X_0,
algebraic by Shioda (d < 21; da Silva for gcd(d,6)=1 fourfolds; d prime; Aoki d = p^2), and isotriviality carries them.
We also require the block coset to have constant type (checked, as in fano-quotients/census.py).
"""
import sys, os, pickle
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from components import Setting
import itertools


def blocks(S, n):
    parent = list(range(n))
    def f(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]; i = parent[i]
        return i
    used = set()
    for m in S:
        sup = [i for i in range(n) if m[i]]
        used.update(sup)
        for i in sup[1:]:
            parent[f(i)] = f(sup[0])
    comp = {}
    for i in sorted(used):
        comp.setdefault(f(i), []).append(i)
    return list(comp.values())


def subgroup(gens, d, k):
    span = {(0,) * k}; fr = [(0,) * k]
    while fr:
        s = fr.pop()
        for g in gens:
            t = tuple((x + y) % d for x, y in zip(s, g))
            if t not in span:
                span.add(t); fr.append(t)
    return span


def covered_J(st, S, Pidx):
    d, n = st.d, st.n
    bl = blocks(S, n)
    groups = {}
    for B in bl:
        gens = [tuple(m[i] % d for i in B) for m in S if any(m[i] for i in B)]
        groups[tuple(B)] = subgroup(gens, d, len(B))
    out = np.zeros(len(Pidx), bool)
    for t, ai in enumerate(Pidx):
        a = st.C[ai]
        ok = True
        for B in bl:
            ab = [int(a[i]) for i in B]; s = sum(ab) % d
            ch = ab if s == 0 else ab + [d - s]
            dim = len(ch) - 2; p = sum(ch) // d - 1
            if dim >= 3 or (dim == 2 and p != 1):
                ok = False; break
            # constant type on the block coset
            types = set()
            for g in groups[tuple(B)]:
                c = [(x + y) % d for x, y in zip(ab, g)]
                if 0 in c:
                    continue
                cs = sum(c) % d
                ce = c if cs == 0 else c + [d - cs]
                if len(ce) != len(ch):
                    ok = False; break   # piece changes between Y_B and S_B: not handled
                types.add(sum(ce) // d - 1)
            if not ok or len(types) > 1:
                ok = False; break
        out[t] = ok
    return out


if __name__ == '__main__':
    from coverage_f import covered_F
    d, n = int(sys.argv[1]), int(sys.argv[2])
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f'components_d{d}_n{n}.pkl'), 'rb'))
    T = {'P': 0, 'F': 0, 'J': 0, 'FJ': 0, 'fullF': 0, 'fullJ': 0, 'fullFJ': 0}
    rows = []
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        cf = covered_F(st, S, Pidx); cj = covered_J(st, S, Pidx); u = cf | cj
        T['P'] += p; T['F'] += int(cf.sum()); T['J'] += int(cj.sum()); T['FJ'] += int(u.sum())
        T['fullF'] += bool(cf.all()); T['fullJ'] += bool(cj.all()); T['fullFJ'] += bool(u.all())
        rows.append((s, p, int(cf.sum()), int(cj.sum()), int(u.sum()), ' '.join(''.join(map(str, m)) for m in S)))
    print(f'd={d} n={n}: components {len(D)}', T)
    for r in sorted(rows):
        print('  |S|=%d |P|=%d F=%d J=%d F|J=%d  %s' % r)
