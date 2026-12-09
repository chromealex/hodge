"""Criterion J3: Shioda-Katsura join pieces of Hodge level <= 1 coming from Fano threefolds.

Extends verification/atlas-general/coverage_j.py (criterion J).  J accepts a persistent class a if every non-Fermat
block piece is a point, a curve piece H^1, or a 2-dimensional piece of type (1,1).  J3 additionally accepts
3-dimensional pieces when the block variety carrying them is a FANO threefold, i.e. degree d <= 4 in 5 variables:
  * |B| = 4, sum a_B != 0 mod d : piece of H^3(S_B), S_B = {f_B + u^d = 0} in P^4,
  * |B| = 5, sum a_B == 0 mod d : piece of H^3(Y_B), Y_B = {f_B = 0} in P^4.
For d <= 4 these threefolds are smooth Fano (rationally connected), so h^{3,0} = 0: every such piece has Hodge level 1
and is a direct summand, via algebraic correspondences, of H^1(Gamma)(-1) for a curve Gamma (Bloch-Srinivas cylinder
map + Lieberman's trick).  The proof that J3 classes are algebraic is in PROOFS.md (DC-2); it is the proof of J with
"curve piece" replaced by "level-1 Fano-threefold piece".
Categorical meaning: Kuznetsov-Perry categorical join / Orlov LG-CY + Sebastiani-Thom (DERIVED.md, section 3).
"""
import sys, os, pickle
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
AG = os.path.join(HERE, '..', 'atlas-general')
sys.path.insert(0, AG)
from components import Setting
from coverage_j import blocks, subgroup, covered_J


def covered_J3(st, S, Pidx):
    d, n = st.d, st.n
    bl = blocks(S, n)
    groups = {tuple(B): subgroup([tuple(m[i] % d for i in B) for m in S if any(m[i] for i in B)], d, len(B))
              for B in bl}
    out = np.zeros(len(Pidx), bool)
    for t, ai in enumerate(Pidx):
        a = st.C[ai]
        ok = True
        for B in bl:
            ab = [int(a[i]) for i in B]; s = sum(ab) % d
            ch = ab if s == 0 else ab + [d - s]
            dim = len(ch) - 2; p = sum(ch) // d - 1
            if dim >= 4 or (dim == 2 and p != 1):
                ok = False; break
            if dim == 3:
                if d > 4:                      # not a Fano threefold: level may be > 1
                    ok = False; break
                assert p in (1, 2), (a, B)     # sanity: Fano threefold pieces have level 1
            types = set()
            for g in groups[tuple(B)]:
                c = [(x + y) % d for x, y in zip(ab, g)]
                if 0 in c:
                    continue
                cs = sum(c) % d
                ce = c if cs == 0 else c + [d - cs]
                if len(ce) != len(ch):
                    ok = False; break
                types.add(sum(ce) // d - 1)
            if not ok or len(types) > 1:
                ok = False; break
        out[t] = ok
    return out


if __name__ == '__main__':
    d, n = int(sys.argv[1]), int(sys.argv[2])
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(AG, f'components_d{d}_n{n}.pkl'), 'rb'))
    extra = []
    for name in sys.argv[3:]:                  # optional: other coverage arrays, e.g. QB from fano6
        pass
    T = dict(P=0, J=0, J3=0, new=0, fullJ=0, fullJ3=0)
    rows = []
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        cj = covered_J(st, S, Pidx); c3 = covered_J3(st, S, Pidx)
        assert not (cj & ~c3).any()            # J3 extends J
        T['P'] += p; T['J'] += int(cj.sum()); T['J3'] += int(c3.sum()); T['new'] += int((c3 & ~cj).sum())
        T['fullJ'] += bool(cj.all()); T['fullJ3'] += bool(c3.all())
        rows.append((s, p, int(cj.sum()), int(c3.sum()), ' '.join(''.join(map(str, m)) for m in S)))
    print(f'd={d} n={n}: components {len(D)}', T)
    for r in sorted(rows):
        print('  |S|=%d |P|=%d J=%d J3=%d  %s' % r)


def union_with_qb(d=4, n=8):
    """J3 together with criterion QB of verification/fano6 (quadric-bundle quotients)."""
    sys.path.insert(0, os.path.join(HERE, '..', 'fano6'))
    from quadric_bundle import qb_mask
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(AG, f'components_d{d}_n{n}.pkl'), 'rb'))
    tot = dict(P=0, J=0, J3=0, QB=0, J_QB=0, J3_QB=0, full_J_QB=0, full_J3_QB=0)
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        cj = covered_J(st, S, Pidx); c3 = covered_J3(st, S, Pidx); q = qb_mask(st, S, Pidx)
        tot['P'] += p; tot['J'] += int(cj.sum()); tot['J3'] += int(c3.sum()); tot['QB'] += int(q.sum())
        tot['J_QB'] += int((cj | q).sum()); tot['J3_QB'] += int((c3 | q).sum())
        tot['full_J_QB'] += bool((cj | q).all()); tot['full_J3_QB'] += bool((c3 | q).all())
    return tot
