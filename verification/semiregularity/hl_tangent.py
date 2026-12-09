"""Zariski tangent space at the Fermat point of the Hodge locus of a class alpha = sum_{a in A} c_a w_a
(w_a = residue of x^{a-1} Omega / F^3, F = Fermat of degree d in P^5), inside the space S_d of all degree-d forms:
T = { G in S_d : G * x^{a-1} summed with weights c_a is 0 in the Jacobian ring R_{3d-6} }.
Fermat Jacobian ring has basis x^e, 0 <= e_i <= d-2. Rank computed mod a prime with random c_a
(generic), and with c_a = 1.  Reports codim T in S_d (= number of independent first-order conditions).
Usage: python3 hl_tangent.py  (uses /tmp/open10.pkl from obstructions/ scan)."""
import pickle, itertools, random, sys
import numpy as np
d, N = 10, 6
p = 32003
mons = [g for g in itertools.product(range(d + 1), repeat=N) if sum(g) == d]
col = {g: i for i, g in enumerate(mons)}
def codim(A, cs):
    rows = {}
    entries = []
    for a, c in zip(A, cs):
        for g in mons:
            mu = tuple(x + y - 1 for x, y in zip(g, a))
            if all(e <= d - 2 for e in mu):
                r = rows.setdefault(mu, len(rows))
                entries.append((r, col[g], c))
    M = np.zeros((len(rows), len(mons)), dtype=np.int64)
    for r, cc, c in entries: M[r, cc] = (M[r, cc] + c) % p
    return rank_mod(M)
def rank_mod(M):
    M = M.copy() % p; r = 0; rows, cols = M.shape
    for c in range(cols):
        piv = None
        for i in range(r, rows):
            if M[i, c]: piv = i; break
        if piv is None: continue
        M[[r, piv]] = M[[piv, r]]
        inv = pow(int(M[r, c]), p - 2, p)
        M[r] = (M[r] * inv) % p
        nz = np.nonzero(M[:, c])[0]
        for i in nz:
            if i != r: M[i] = (M[i] - M[i, c] * M[r]) % p
        r += 1
        if r == rows: break
    return r
if __name__ == "__main__":
    res = pickle.load(open('/tmp/open10.pkl', 'rb'))
    U = [1, 3, 7, 9]
    for m, (P, op) in res.items():
        seen = set()
        for a in sorted(op):
            orb = sorted({tuple((u * x) % d for x in a) for u in U})
            if orb[0] in seen: continue
            seen.add(orb[0])
            c1 = codim([a], [1])
            cg = codim(orb, [random.randrange(1, p) for _ in orb])
            c0 = codim(orb, [1] * len(orb))
            print(m, a, 'codim single char', c1, '| Galois orbit (4 chars): generic c', cg, ', c=1', c0, flush=True)
