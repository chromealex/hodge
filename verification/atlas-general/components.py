"""Monomial Hodge-locus components through the Fermat point, for arbitrary degree d and n variables.

Setting (as in atlas/ATLAS.md, PERSISTENCE.md): X = {x_1^d + ... + x_n^d = 0} in P^{n-1}, dimension n-2 even.
Characters a in {1..d-1}^n with sum a = 0 mod d; middle type: sum a = d*n/2.
For a subgroup L of G = {g in (Z/d)^n : sum g = 0}:
  Q(L) = characters a whose coset a + L contains only middle-type characters ("pure"),
  P(L) = {a : u*a in Q(L) for all u in (Z/d)^*}   (rational persistent classes; PERSISTENCE.md),
  T1(P) = {monomials m of degree d, max m <= d-2 : for all a in P exists i with a_i + m_i >= d},
  c(L) = <T1(P(L))>.
A monomial component (ATL-1/ATL-2) is a subgroup L with P(L) != {} and c(L) = L; then GL.Phi_{T1(P(L))} is a smooth
Hodge-locus component through Fermat, of dimension |T1| modulo GL.

New here: c is monotone and extensive (L <= c(L): if m in L and a in P(L) had a_i + m_i <= d-1 for all i, then a+m is a
character of the coset a+L of non-middle type). So components = fixed points of a closure operator with P != {}, and
every one is reached from the empty set by "add one monomial, close" steps inside it (closure.md). That gives an
exhaustive enumeration that scales without listing all subgroups of (Z/d)^n.

Subgroups are handled through the annihilator L^perp in (Z/d)^n: coset label of x = (y . x mod d)_{y in L^perp}.
"""
import itertools, sys, time, pickle, os
from math import gcd
import numpy as np


class Setting:
    def __init__(self, d, n):
        assert n % 2 == 0
        self.d, self.n = d, n
        self.mid = d * n // 2
        C = np.array([a for a in itertools.product(range(1, d), repeat=n) if sum(a) % d == 0], dtype=np.int64)
        self.C = C
        self.middle = C.sum(1) == self.mid
        self.units = [u for u in range(1, d) if gcd(u, d) == 1]
        w = d ** np.arange(n, dtype=np.int64)
        index = {int(k): i for i, k in enumerate(C @ w)}
        self.gal = [np.array([index[int(k)] for k in ((u * C) % d) @ w]) for u in self.units]
        mons = []
        for c in itertools.combinations_with_replacement(range(n), d):
            e = [0] * n
            for i in c:
                e[i] += 1
            if max(e) <= d - 2:
                mons.append(tuple(e))
        self.MON = np.array(mons, dtype=np.int64)
        self.perms = np.array(list(itertools.permutations(range(n))), dtype=np.int64)
        self.w1 = (d - 1) ** np.arange(n, dtype=np.int64)  # monomial entries <= d-2 < d-1

    # ---- subgroups via annihilators ----
    def perp(self, gens):
        """generators (mod d) of L^perp = {y : y.g = 0 mod d for all g in gens}"""
        d, n = self.d, self.n
        Y = [list(r) for r in np.eye(n, dtype=np.int64)]
        for g in gens:
            g = [int(x) % d for x in g]
            vals = [sum(a * b for a, b in zip(y, g)) % d for y in Y]
            # unimodular ops: Euclid on vals, accumulate into Y[0]
            Y = [list(y) for y in Y]
            for i in range(1, len(Y)):
                a, b = vals[0], vals[i]
                # extended gcd step on (a, b) applied to vectors (integers, then reduce mod d at end)
                while b:
                    q = a // b
                    a, b = b, a - q * b
                    Y[0], Y[i] = Y[i], [x - q * z for x, z in zip(Y[0], Y[i])]
                vals[0], vals[i] = a, 0
            h = d // gcd(vals[0], d)
            Y[0] = [h * x for x in Y[0]]
            Y = [[x % d for x in y] for y in Y]
            Y = [y for y in Y if any(y)] or [[0] * n]
        return np.array(Y, dtype=np.int64)

    def labels(self, Yp, X):
        lab = (X @ Yp.T) % self.d
        return lab @ (self.d ** np.arange(lab.shape[1], dtype=np.int64))

    def P(self, gens):
        Yp = self.perp(gens)
        lab = self.labels(Yp, self.C)
        _, inv = np.unique(lab, return_inverse=True)
        bad = np.zeros(inv.max() + 1, bool)
        np.logical_or.at(bad, inv[~self.middle], True)
        Q = ~bad[inv]
        ok = Q.copy()
        for g in self.gal:
            ok &= Q[g]
        return np.nonzero(ok)[0], Yp

    def T1(self, Pidx):
        """m in T1 iff no a in P with a <= (d-1) - m componentwise (downset test on the grid {0..d-1}^n)"""
        d, n = self.d, self.n
        if len(Pidx) == 0:
            return np.zeros(len(self.MON), bool)
        if len(Pidx) * len(self.MON) < 4 * d ** n:   # small P: direct test is cheaper
            P = self.C[Pidx]
            ok = np.ones(len(self.MON), bool)
            step = max(1, 4_000_000 // (len(self.MON) * n))
            for s in range(0, len(P), step):
                ok &= ((P[s:s + step, None, :] + self.MON[None, :, :]).max(2) >= d).all(0)
                if not ok.any():
                    break
            return ok
        grid = np.zeros((d,) * n, bool)
        grid[tuple(self.C[Pidx].T)] = True
        for ax in range(n):                       # grid[x] = exists a in P with a <= x
            grid = np.logical_or.accumulate(grid, axis=ax)
        return ~grid[tuple((d - 1 - self.MON).T)]

    def closure(self, gens):
        """least closed L containing <gens>; returns (S mask, Pidx) or None if P becomes empty"""
        gens = [np.asarray(g) for g in gens]
        while True:
            Pidx, Yp = self.P(gens)
            if len(Pidx) == 0:
                return None
            S = self.T1(Pidx)
            new = self.MON[S]
            outside = ((new @ Yp.T) % self.d).any(1)
            if not outside.any():
                return S, Pidx
            gens = list(new)

    def canon(self, S):
        M = self.MON[S]                       # k x n
        A = M[:, self.perms]                  # k x n! x n
        codes = np.sort((A * self.w1).sum(2), axis=0)  # sorted along k, per perm
        best = np.lexsort(codes[::-1])[0]
        return tuple(int(x) for x in codes[:, best])

    def search(self, verbose=True, out=None):
        t = time.time()
        comps = {}
        frontier = []
        # seeds: S_n orbits of single monomials
        seen_m = set()
        for i, m in enumerate(self.MON):
            key = tuple(sorted(m))
            if key in seen_m:
                continue
            seen_m.add(key)
            r = self.closure([m])
            if r is None:
                continue
            k = self.canon(r[0])
            if k not in comps:
                comps[k] = (int(r[0].sum()), len(r[1]), r[0], r[1])
                frontier.append(k)
        # admissible monomials: P(<m>) != {} (P is antitone, so others can never be added); keep P(<m>) for prefiltering
        Pm = {}
        for j, m in enumerate(self.MON):
            Pidx, _ = self.P([m])
            if len(Pidx):
                v = np.zeros(len(self.C), bool); v[Pidx] = True; Pm[j] = v
        if verbose:
            print(f'admissible monomials {len(Pm)} of {len(self.MON)}', flush=True)
        rounds = 0
        while frontier:
            rounds += 1
            nf = []
            for k in frontier:
                S = comps[k][2]
                base = list(self.MON[S])
                Yp = self.perp(base)
                outside = np.nonzero(((self.MON @ Yp.T) % self.d).any(1))[0]
                PK = np.zeros(len(self.C), bool); PK[comps[k][3]] = True
                for j in outside:
                    if j not in Pm or not (PK & Pm[j]).any():
                        continue
                    r = self.closure(base + [self.MON[j]])
                    if r is None:
                        continue
                    k2 = self.canon(r[0])
                    if k2 not in comps:
                        comps[k2] = (int(r[0].sum()), len(r[1]), r[0], r[1])
                        nf.append(k2)
            frontier = nf
            if verbose:
                print(f'd={self.d} n={self.n} round {rounds}: components {len(comps)}, new {len(nf)}, {time.time()-t:.0f}s', flush=True)
        return comps


_ST = None


def _init(d, n):
    global _ST
    _ST = Setting(d, n)


def _task(args):
    Smask, js = args
    st = _ST
    base = list(st.MON[Smask])
    out = []
    for j in js:
        r = st.closure(base + [st.MON[j]])
        if r is not None:
            out.append((st.canon(r[0]), r[0], r[1]))
    return out


def search_parallel(st, procs, verbose=True):
    """same BFS as Setting.search, each round's (component, monomial) closures spread over processes"""
    from multiprocessing import get_context
    t = time.time()
    comps, frontier = {}, []
    with get_context('spawn').Pool(procs, initializer=_init, initargs=(st.d, st.n)) as pool:
        seeds = {}
        for j, m in enumerate(st.MON):
            seeds.setdefault(tuple(sorted(m)), j)
        empty = np.zeros(len(st.MON), bool)
        Pm = {}
        for j in range(len(st.MON)):
            Pidx, _ = st.P([st.MON[j]])
            if len(Pidx):
                v = np.zeros(len(st.C), bool); v[Pidx] = True; Pm[j] = v
        if verbose:
            print(f'admissible monomials {len(Pm)} of {len(st.MON)}', flush=True)
        tasks = [(empty, [j]) for j in seeds.values() if j in Pm]
        rounds = 0
        while tasks:
            rounds += 1
            nf = []
            for out in pool.imap_unordered(_task, tasks, chunksize=1):
                for k, Smask, Pidx in out:
                    if k not in comps:
                        comps[k] = (int(Smask.sum()), len(Pidx), Smask, Pidx); nf.append(k)
            tasks = []
            for k in nf:
                Smask, Pidx = comps[k][2], comps[k][3]
                Yp = st.perp(list(st.MON[Smask]))
                outside = np.nonzero(((st.MON @ Yp.T) % st.d).any(1))[0]
                PK = np.zeros(len(st.C), bool); PK[Pidx] = True
                js = [int(j) for j in outside if j in Pm and (PK & Pm[j]).any()]
                for c in range(0, len(js), 16):
                    tasks.append((Smask, js[c:c + 16]))
            if verbose:
                print(f'd={st.d} n={st.n} round {rounds}: components {len(comps)}, new {len(nf)}, next tasks {len(tasks)}, {time.time()-t:.0f}s', flush=True)
    return comps


def summary(st, comps):
    from collections import Counter
    rows = sorted(comps.values(), key=lambda r: (r[0], -r[1]))
    return rows, sorted(Counter(r[0] for r in rows).items())


if __name__ == '__main__':
    d, n = int(sys.argv[1]), int(sys.argv[2])
    st = Setting(d, n)
    print('characters', len(st.C), 'middle', int(st.middle.sum()), 'monomials', len(st.MON), flush=True)
    procs = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    comps = search_parallel(st, procs) if procs > 1 else st.search()
    rows, dist = summary(st, comps)
    print(f'RESULT d={d} n={n} (dim {n-2}): {len(comps)} monomial components up to S_{n}')
    print('by |S| (dim mod GL):', dist)
    outdir = os.path.dirname(os.path.abspath(__file__))
    pickle.dump({k: (v[0], v[1], [tuple(int(x) for x in m) for m in st.MON[v[2]]]) for k, v in comps.items()},
                open(os.path.join(outdir, f'components_d{d}_n{n}.pkl'), 'wb'))
