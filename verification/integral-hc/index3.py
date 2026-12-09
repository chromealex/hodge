"""Exact 3-adic index [Hdg_Z : A] block by block (characters of the 2-part G2=(Z/2)^5).

For each s in (Z/2)^5, the block e_s(Lambda^vee (x) Z_3) is identified with functions on G3=(Z/3)^5
(243-dim); Hdg_s is saturated there, so [Hdg_s : A_s]_3 = 3-part of prod of Smith invariants of A_s.
A_s is spanned by G3-translates of the projected generators; we use random integer combinations
(they generate A_s (x) Z_3 with probability >= 1 - 3^-extra).
"""
import numpy as np, pickle, sys, itertools, flint
from ihc_core import full
from modp import crt, shifts_matrix

def v3(n):
    n = abs(int(n)); k = 0
    while n and n % 3 == 0: n //= 3; k += 1
    return k

def block_index(F, s, rng, extra=40):
    pts2 = np.array(list(itertools.product((0,1), repeat=5)))
    sign = (-1)**(pts2 @ np.array(s))
    N = len(F)
    f = np.tensordot(F.reshape(N, 32, 243), sign, axes=([1],[0]))     # 32*e_s, integer (N,243)
    S = shifts_matrix(3)
    rows = f[:, S].reshape(-1, 243)
    # rank over Q via mod large prime
    k = 243 + extra
    acc = np.zeros((k, 243), dtype=object)
    R = rng.integers(-2, 3, size=(k, rows.shape[0]))
    acc = R.astype(np.float64) @ rows.astype(np.float64)    # exact: |entries| < 2^53
    assert np.abs(acc).max() < 2**52
    M = flint.fmpz_mat([[int(x) for x in r] for r in acc.astype(np.int64)])
    D = M.snf()
    diag = [int(D[i, i]) for i in range(min(D.nrows(), D.ncols()))]
    rank = sum(1 for d in diag if d != 0)
    return rank, sum(v3(d) for d in diag if d != 0), [d for d in diag if d != 0 and v3(d)>0]

if __name__ == '__main__':
    gens = pickle.load(open('/tmp/gens3.pkl', 'rb'))
    sel = sys.argv[1] if len(sys.argv) > 1 else 'all'
    keys = [k for k in gens if sel == 'all' or k[0] in sel.split(',')]
    F = np.stack([crt(full(gens[k])) for k in keys])
    rng = np.random.default_rng(int(sys.argv[2]) if len(sys.argv) > 2 else 5)
    tot_r = tot_e = 0
    for s in itertools.product((0,1), repeat=5):
        r, e, ds = block_index(F, s, rng)
        tot_r += r; tot_e += e
        if e: print(s, 'rank', r, 'v3(index)', e, 'divisors', sorted(set(ds)))
    print(sel, 'total rank', tot_r, ' v3([Hdg:A]) =', tot_e)
