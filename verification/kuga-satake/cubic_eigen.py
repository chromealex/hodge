"""Eigenspace decomposition of H^4_prim for cubic fourfolds with an order-3 automorphism.

sigma acts diagonally on P^5 by zeta^w_i.  For a generic sigma-invariant cubic F,
Griffiths: H^{4-q,q}_prim = R_{3q-3}(F) (Jacobian ring), and the class of
P*Omega/F^{q+1} transforms by chi(P)*det(sigma).  We compute dim R_d per character
with random coefficients over GF(p) (exact linear algebra).
Usage: python3 cubic_eigen.py
"""
import itertools, random
p = 1000003

def monos(n, d):
    return [m for m in itertools.product(range(d+1), repeat=n) if sum(m) == d]

def rank_mod_p(rows, ncols):
    rows = [r[:] for r in rows]; r = 0
    for c in range(ncols):
        piv = next((i for i in range(r, len(rows)) if rows[i][c] % p), None)
        if piv is None: continue
        rows[r], rows[piv] = rows[piv], rows[r]
        inv = pow(rows[r][c], p-2, p)
        rows[r] = [x*inv % p for x in rows[r]]
        for i in range(len(rows)):
            if i != r and rows[i][c]:
                f = rows[i][c]; rows[i] = [(a - f*b) % p for a, b in zip(rows[i], rows[r])]
        r += 1
    return r

def analyse(w, seed=1, verbose=True):
    random.seed(seed); n = len(w)
    ch = lambda m: sum(a*b for a, b in zip(m, w)) % 3
    F = {m: random.randrange(1, p) for m in monos(n, 3) if ch(m) == 0}
    partials = []
    for i in range(n):
        D = {}
        for m, c in F.items():
            if m[i]:
                mm = list(m); mm[i] -= 1; D[tuple(mm)] = c*m[i] % p
        partials.append(D)
    det = sum(w) % 3
    res = {}
    for q, d in [(1, 0), (2, 3), (3, 6)]:
        M = monos(n, d)
        for c in range(3):
            Mc = [m for m in M if ch(m) == c]
            if d == 0:
                dimR = len(Mc)
            else:
                idx = {m: k for k, m in enumerate(Mc)}
                rows = []
                for i in range(n):
                    for g in monos(n, d-2):
                        row = [0]*len(Mc); ok = False
                        for m, cf in partials[i].items():
                            mm = tuple(a+b for a, b in zip(m, g))
                            if mm in idx: row[idx[mm]] = (row[idx[mm]] + cf) % p; ok = True
                        if ok: rows.append(row)
                dimR = len(Mc) - rank_mod_p(rows, len(Mc))
            res[(4-q, q, (c+det) % 3)] = dimR
    # smoothness check: R_{d} must vanish for d > 6 (socle degree 6) -> check R_7 = 0
    M = monos(n, 7); idx = {m: k for k, m in enumerate(M)}; rows = []
    for i in range(n):
        for g in monos(n, 5):
            row = [0]*len(M)
            for m, cf in partials[i].items():
                mm = tuple(a+b for a, b in zip(m, g)); row[idx[mm]] = (row[idx[mm]] + cf) % p
            rows.append(row)
    smooth = rank_mod_p(rows, len(M)) == len(M)
    nparam = len(F)
    if verbose:
        print("weights", w, "invariant monomials", nparam, "smooth(R_7=0):", smooth)
        for chi in range(3):
            print("  character zeta^%d: h31=%d h22=%d h13=%d" % (chi, res[(3,1,chi)], res[(2,2,chi)], res[(1,3,chi)]))
    return res, smooth, nparam

if __name__ == "__main__":
    # M_{3,0} nodal-cubic family: u=(x0,x1,x5) weight 0, x2 weight 2, (x3,x4) weight 1
    analyse((0, 0, 2, 1, 1, 0))
    # cyclic (van Geemen-Izadi) family for comparison
    analyse((0, 0, 0, 0, 0, 1))
