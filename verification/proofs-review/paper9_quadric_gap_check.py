# Reviewer (independent): paper9 attainment (codim of (A,B)_d + J_d for CI (1,..,1,2) through Fermat) and tangent-gap minima.
import itertools, sys
import numpy as np
from math import comb
def codim_quadric(n, d, p=10009):
    NV = n+2; h = n//2
    assert (p-1) % (2*d) == 0
    g = next(x for x in range(2, p) if all(pow(x, (p-1)//q, p) != 1 for q in (2, 3, 5, 7) if (p-1) % q == 0))
    zeta = pow(g, (p-1)//(2*d), p)          # primitive 2d-th root, zeta^d = -1
    eta, eta2 = zeta, pow(zeta, 3, p)
    mons = [m for m in itertools.product(range(d+1), repeat=NV) if sum(m) == d]; idx = {m: i for i, m in enumerate(mons)}
    def poly_mul(P, Qp):
        R = {}
        for a, ca in P.items():
            for b, cb in Qp.items():
                k = tuple(x+y for x, y in zip(a, b)); R[k] = (R.get(k, 0)+ca*cb) % p
        return R
    def var(i): return {tuple(1 if j == i else 0 for j in range(NV)): 1}
    def lin(i, c): P = var(2*i); P[tuple(1 if j == 2*i+1 else 0 for j in range(NV))] = (-c) % p; return P
    def binom_quot(x, y, roots):   # (x^d+y^d)/prod(x - r y)
        # polynomial division in two variables via one variable t=x/y
        coeffs = [0]*(d+1); coeffs[0] = 1; coeffs[d] = 1  # t^d + 1 as list by degree (index=deg)
        for r in roots:    # divide by (t - r)
            q = [0]*(len(coeffs)-1); rem = 0
            for k in range(len(coeffs)-1, 0, -1):
                q[k-1] = (coeffs[k] + (q[k] * r if k < len(q) else 0)) % p
            # synthetic division properly:
            deg = len(coeffs)-1; q = [0]*deg; acc = 0
            for k in range(deg, -1, -1):
                acc = (acc*r + coeffs[k]) % p
                if k > 0: q[k-1] = acc
            assert acc == 0
            coeffs = q
        P = {}
        degq = len(coeffs)-1
        for k, c in enumerate(coeffs):
            if c: P[tuple((k if j == x else degq-k if j == y else 0) for j in range(NV))] = c
        return P
    gens = []   # (poly, degree)
    for j in range(h):
        gens.append((lin(j, eta), 1)); gens.append((binom_quot(2*j, 2*j+1, [eta]), d-1))
    Qd = poly_mul(lin(h, eta), lin(h, eta2)); gens.append((Qd, 2)); gens.append((binom_quot(2*h, 2*h+1, [eta, eta2]), d-2))
    for i in range(NV): gens.append(({tuple((d-1 if j == i else 0) for j in range(NV)): 1}, d-1))
    rows = []
    for P, dg in gens:
        for m in itertools.product(range(d+1), repeat=NV):
            if sum(m) != d-dg: continue
            R = poly_mul(P, {m: 1}); v = np.zeros(len(mons), dtype=np.int64)
            for k, c in R.items(): v[idx[k]] = c
            rows.append(v)
    A = np.array(rows) % p
    # rank mod p
    r = 0; A = A.copy()
    for c in range(A.shape[1]):
        pr = next((i for i in range(r, A.shape[0]) if A[i, c]), None)
        if pr is None: continue
        A[[r, pr]] = A[[pr, r]]; A[r] = A[r]*pow(int(A[r, c]), -1, p) % p
        nz = np.nonzero(A[:, c])[0]
        for i in nz:
            if i != r: A[i] = (A[i]-A[i, c]*A[r]) % p
        r += 1
    return len(mons)-r
def gap_min(n, d):
    NV = n+2; h = n//2; sigma = (h+1)*d-n-2
    Sd = lambda al: sum(1 for m in itertools.product(*[range(min(a, d-2)+1) for a in al]) if sum(m) == d)
    alphas = [a for a in itertools.product(range(d-1), repeat=NV) if sum(a) == sigma]
    lin_type = lambda a: sorted(a) == [0]*(NV-h-1)+[d-2]*(h+1)
    m1 = min(Sd(a) for a in alphas if not lin_type(a))
    m2 = None
    for a in alphas:
        if not lin_type(a): continue
        div = lambda b: all(x <= y for x, y in zip(b, a))
        for b in itertools.product(range(d-1), repeat=NV):
            if sum(b) != sigma-1 or div(b): continue
            S = set(m for m in itertools.product(*[range(min(max(x, y), d-2)+1) for x, y in zip(a, b)]) if sum(m) == d
                    and (all(u <= v for u, v in zip(m, a)) or all(u <= v for u, v in zip(m, b))))
            m2 = len(S) if m2 is None else min(m2, len(S))
        break   # by symmetry one linear-type alpha suffices
    return m1, m2
for n, d in [(4, 4), (6, 4), (4, 6)]:
    print((n, d), 'quadric locus codim mod 10009:', codim_quadric(n, d), ' gap minima (case1, case2):', gap_min(n, d), flush=True)
