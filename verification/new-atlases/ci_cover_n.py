"""CI criterion (semiregularity/quartic6, SR-9..11: persistent Fermat-adapted complete intersections + Kloosterman
2104.14845 Thm 4.14) for quartic atlases in any even dimension n-2 (P^{n-1}, n = 8, 10).
Supports are products of block supports (ci_blocks.py; Jacobian block diagonal):
  L(i,j): {(1,3),(2,2),(3,1)};  Q(i,j): {(2,2)};
  AS1 on 4 vars, special pair {y0,y3}: y0 = y3 = 2, {y1,y2} = {1,3};  AS2 on split {y0,y3}|{y1,y2}: a0+a3 = a1+a2 = 4, odd.
A design covers its support if support <= P (persistent set of the component).  DFS over designs with projection pruning.
Usage: python3 ci_cover_n.py n [components.pkl]  -> per component covered/|P|"""
import sys, os, pickle, itertools
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting

def block_options(rest):
    """blocks containing rest[0]: list of (vars tuple, support set of tuples on those vars, label)"""
    i = rest[0]; out = []
    for j in rest[1:]:
        out.append(((i, j), {(1, 3), (2, 2), (3, 1)}, 'L'))
        out.append(((i, j), {(2, 2)}, 'Q'))
    for trio in itertools.combinations(rest[1:], 3):
        q = (i,) + trio
        for pair in itertools.combinations(q, 2):           # AS1: special pair = pair
            o = [v for v in q if v not in pair]
            vs = (pair[0], o[0], o[1], pair[1])
            out.append((vs, {(2, 1, 3, 2), (2, 3, 1, 2)}, 'AS1'))
        for t in trio:                                       # AS2: split {i,t} | others
            o = [v for v in trio if v != t]
            vs = (i, o[0], o[1], t)
            out.append((vs, {(a, b, 4 - b, 4 - a) for a in (1, 3) for b in (1, 3)}, 'AS2'))
    return out

def cover(P, n):
    P = set(P); proj = {}
    def projection(U):
        if U not in proj:
            proj[U] = {tuple(a[k] for k in U) for a in P}
        return proj[U]
    covered = set(); used = {}
    def rec(rest, U, T, labels):
        if not rest:
            S = set()
            for t in T:
                a = [0] * n
                for k, v in zip(U, t): a[k] = v
                S.add(tuple(a))
            if S <= P:
                new = S - covered
                if new:
                    key = ''.join(sorted(labels)); used[key] = used.get(key, 0) + 1
                covered.update(S)
            return
        for vs, sup, lab in block_options(rest):
            U2 = U + vs
            T2 = [t + s for t in T for s in sup]
            pr = projection(tuple(U2))
            # projection pruning: order of U2 matters for tuple; build with sorted index map
            if all(t in pr for t in T2):
                rec([v for v in rest if v not in vs], U2, T2, labels + [lab])
    rec(list(range(n)), (), [()], [])
    return covered, used

if __name__ == '__main__':
    n = int(sys.argv[1]); d = 4; st = Setting(d, n)
    fn = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, '..', 'atlas-general', f'components_d4_n{n}.pkl')
    D = pickle.load(open(fn, 'rb'))
    tot = cov = full = 0
    out = open(os.path.join(HERE, f'ci_cover_d4_n{n}.txt'), 'w')
    for k, (s, p, S) in D.items():
        Pidx, _ = st.P(S)
        P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
        c, used = cover(P, n)
        tot += len(P); cov += len(c); full += len(c) == len(P)
        out.write(f"{' '.join(''.join(map(str, m)) for m in S)} | P={len(P)} CI={len(c)} {used}\n"); out.flush()
    msg = f'quartic n={n}: components {len(D)}, classes {tot}, covered by persistent CI {cov}, full components {full}'
    print(msg); out.write(msg + '\n')
