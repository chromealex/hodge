"""Run atlas-general/components.py search for larger n with a cheaper canonical form under S_n:
columns are sorted by an S_n-invariant signature (sorted column entries), identical columns are interchangeable, and
only permutations inside groups of equal signature (distinct columns) are tried; the minimum of the sorted row codes
over these permutations is the same canonical form class (min over a set that is a union of cosets ... see note).
Note: for every sigma in S_n, M.sigma has the same column signatures, and the candidate set for M.sigma equals the
candidate set for M (as sets of column-reordered matrices), so the minimum is an S_n invariant; and it is a complete
invariant since it is a code of some column permutation of M.
Usage: python3 atlas_run.py d n"""
import sys, os, itertools, pickle, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
import components
from components import Setting

def _refine(M, colc):
    """colour refinement of columns of the 0/..-matrix M (rows = monomials) starting from column colours colc"""
    k, n = M.shape
    while True:
        rowc = [tuple(sorted((colc[j], int(M[r, j])) for j in range(n) if M[r, j])) for r in range(k)]
        new = [(colc[j], tuple(sorted((rowc[r], int(M[r, j])) for r in range(k)))) for j in range(n)]
        keys = sorted(set(new)); rank = {x: t for t, x in enumerate(keys)}
        nc = [rank[x] for x in new]
        if len(set(nc)) == len(set(colc)): return nc
        colc = nc

def canon(self, S):
    """S_n-INVARIANT key (colour refinement), not complete: collisions are resolved in register() by an explicit
    isomorphism test, so the component list is exact."""
    M = self.MON[S]; n = self.n
    colc = _refine(M, [0] * n)
    rowc = sorted(tuple(sorted((colc[j], int(M[r, j])) for j in range(n) if M[r, j])) for r in range(len(M)))
    return (len(M), tuple(sorted(colc)), tuple(rowc))

def isomorphic(st, S1, S2):
    """is there a column permutation p with {m o p : m in S1} = {m : m in S2}?"""
    A = st.MON[S1]; B = st.MON[S2]; n = st.n
    if len(A) != len(B): return False
    cA = _refine(A, [0] * n); cB = _refine(B, [0] * n)
    if sorted(cA) != sorted(cB): return False
    Bset = {tuple(int(x) for x in r) for r in B}
    order = sorted(range(n), key=lambda j: sum(1 for x in cA if x == cA[j]))
    img = [None] * n; used = [False] * n
    def ok_partial(t):
        done = set(order[:t])
        for r in A:
            sup = [j for j in range(n) if r[j]]
            if all(j in done for j in sup):
                v = [0] * n
                for j in sup: v[img[j]] = int(r[j])
                if tuple(v) not in Bset: return False
        return True
    def rec(t):
        if t == n: return True
        j = order[t]
        for k in range(n):
            if not used[k] and cB[k] == cA[j]:
                img[j] = k; used[k] = True
                if ok_partial(t + 1) and rec(t + 1): return True
                used[k] = False
        return False
    return rec(0)

REPS = {}
def register(st, comps, k, Smask, Pidx):
    """returns the new key if (k, Smask) is a new component, else None"""
    reps = REPS.setdefault(k, [])
    for key2 in reps:
        if np.array_equal(comps[key2][2], Smask) or isomorphic(st, comps[key2][2], Smask): return None
    key = (k, len(reps)); reps.append(key)
    comps[key] = (int(Smask.sum()), len(Pidx), Smask, Pidx)
    return key

Setting.canon = canon

def T1(self, Pidx):
    """same as components.Setting.T1 (m in T1 iff no a in P with a_i + m_i <= d-1 for all i), but the downset grid
    lives on {1..d-1}^n (characters have no zero entry) instead of {0..d-1}^n: (d-1)^n cells, cumulative OR per axis."""
    d, n = self.d, self.n
    if len(Pidx) == 0:
        return np.zeros(len(self.MON), bool)
    grid = np.zeros((d - 1,) * n, bool)
    grid[tuple((self.C[Pidx] - 1).T)] = True
    for ax in range(n):
        grid = np.logical_or.accumulate(grid, axis=ax)
    c = d - 1 - self.MON                      # bound for a: a_i <= c_i, c_i in 1..d-1 since m_i <= d-2
    return ~grid[tuple((c - 1).T)]
Setting.T1 = T1
Setting.__init__orig = Setting.__init__
def init(self, d, n):
    # avoid materialising all n! permutations
    import itertools as it
    real = it.permutations
    it.permutations = lambda r: iter([tuple(r)])
    try: Setting.__init__orig(self, d, n)
    finally: it.permutations = real
Setting.__init__ = init

if __name__ == '__main__':
    d, n = int(sys.argv[1]), int(sys.argv[2])
    st = Setting(d, n)
    print('characters', len(st.C), 'monomials', len(st.MON), flush=True)
    procs = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    if procs > 1:
        # components.search_parallel with a fork pool (workers inherit the patched Setting)
        import inspect
        src = inspect.getsource(components.search_parallel).replace("get_context('spawn')", "get_context('fork')")
        src = src.replace("""                    if k not in comps:
                        comps[k] = (int(Smask.sum()), len(Pidx), Smask, Pidx); nf.append(k)""",
                          """                    kk = register(st, comps, k, Smask, Pidx)
                    if kk is not None: nf.append(kk)""")
        assert 'register(' in src
        ns = dict(components.__dict__); ns['register'] = register; exec(src, ns)
        comps = ns['search_parallel'](st, procs)
    else:
        comps = st.search()
    rows, dist = components.summary(st, comps)
    print(f'RESULT d={d} n={n} (dim {n-2}): {len(comps)} monomial components up to S_{n}')
    print('by |S|:', dist)
    pickle.dump({k: (v[0], v[1], [tuple(int(x) for x in m) for m in st.MON[v[2]]]) for k, v in comps.items()},
                open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'wb'))
