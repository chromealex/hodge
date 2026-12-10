"""Simple (Eliahou-type, min-element only) lower bound on the number K of odd
terms of a nontrivial Collatz cycle, given that all n < X are verified.

For a cycle with K odd steps and N total steps (T(n)=n/2 or 3n+1):
    2^N / 3^K = prod (1 + 1/(3 x_i)),  all odd x_i > X
so 0 < N - K*log2(3) < K*log2(1 + 1/(3X)).
We search the semiconvergents of log2(3) from above for the smallest such K.
Hercher (JIS 2023) refines this with the maximal element and gets
K >= 1.375e11 once X >= 3*2^69, which Barina's 2^71 (2025) covers.
"""
import sys
from mpmath import mp, log, floor, mpf
mp.dps = 100
a = log(3) / log(2)

def convergents(n=60):
    x = a; p0, q0, p1, q1 = 0, 1, 1, 0; out = []
    for _ in range(n):
        t = int(floor(x)); p0, p1 = p1, t*p1 + p0; q0, q1 = q1, t*q1 + q0
        out.append((p1, q1, t)); x = 1/(x - t)
    return out

def min_K(X):
    eps = log(1 + 1/(3*mpf(X))) / log(2)
    cs = convergents(); best = None
    for i in range(2, len(cs)):
        pm, qm = cs[i-2][:2]; p, q = cs[i-1][:2]; t = cs[i][2]
        for j in range(1, t+1):
            P, Q = pm + j*p, qm + j*q
            d = P - Q*a
            if 0 < d < Q*eps and (best is None or Q < best[1]):
                best = (P, Q)
    return best

if __name__ == "__main__":
    for e in (40, 60, 68, 71):
        N, K = min_K(mpf(2)**e)
        print(f"X=2^{e}: K >= {K}, total length N >= {N}")
