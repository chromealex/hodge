"""Second-order period system of the class P = prod_j sum_k x_{2j}^{d-2-k} (c_j x_{2j+1})^k on the Fermat
hypersurface of degree d in P^{n+1} (n = 4 here, any d), after the rescaling of paper9 Prop 4.5.
Exact over Q; entries are (rational) * prod gamma_j^{q_j}, gamma_j = c_j^d.
Deformation F_t = F_0 - sum_{m in M} t_m x^m, M = degree-d monomials with entries <= d-2.
Equations f_beta, beta in B_k (deg beta = d k - n - 2, entries <= d-2), k = 1..n/2 (F^{n/2+1}).
Periods (Griffiths reduction): int x^g Omega/F^K over delta_a = (K0-1)!/(K-1)! prod (a_i/d)_{u_i} * int x^{a-1}Omega/F^{K0},
a = (g+1) mod d, u = (g-a+1)/d, K0 = n/2+1; and int x^{a-1}Omega/F^{K0} ~ coefficient of x^{(d-1)-a} in P."""
import sys, pickle
from fractions import Fraction
from itertools import combinations_with_replacement
from math import factorial

def monos(N, deg, cap):
    out = []
    for c in combinations_with_replacement(range(N), deg):
        e = [0]*N
        for i in c: e[i] += 1
        if max(e, default=0) <= cap: out.append(tuple(e))
    return out

def setup(n, d):
    N = n + 2; cap = d - 2; K0 = n//2 + 1
    M = monos(N, d, cap)
    B = []
    for k in range(1, n//2 + 1):
        deg = d*k - N
        if deg >= 0:
            B += [(k, b) for b in monos(N, deg, cap)]
    return N, cap, K0, M, B

def poch(x, u):
    r = Fraction(1)
    for t in range(u): r *= x + t
    return r

def coef(g, n, d, K0):
    """(rational, q) for int x^g Omega/F^K over the class, after rescaling; None if zero."""
    a = tuple((x + 1) % d for x in g)
    if any(x == 0 for x in a): return None
    e = tuple(d - 1 - x for x in a)       # monomial of P paired with x^{a-1}
    if any(e[2*j] + e[2*j+1] != d - 2 for j in range(len(g)//2)): return None
    u = [(x - y + 1)//d for x, y in zip(g, a)]
    K = (sum(g) + len(g)) // d
    r = Fraction(factorial(K0 - 1), factorial(K - 1))
    for ai, ui in zip(a, u): r *= poch(Fraction(ai, d), ui)
    q = tuple((g[2*j+1] + 1 - a[2*j+1]) // d for j in range(len(g)//2))
    return r, q

def system(n, d):
    N, cap, K0, M, B = setup(n, d)
    L, Q = {}, {}
    for bi, (k, b) in enumerate(B):
        for j, m in enumerate(M):
            c = coef(tuple(x + y for x, y in zip(b, m)), n, d, K0)
            if c:
                L.setdefault((bi, j), {}); L[(bi, j)][c[1]] = L[(bi, j)].get(c[1], 0) + k*c[0]
        C = (k + 1)*k
        for i in range(len(M)):
            gi = tuple(x + y for x, y in zip(b, M[i]))
            for j in range(i, len(M)):
                c = coef(tuple(x + y for x, y in zip(gi, M[j])), n, d, K0)
                if c:
                    val = C*c[0]/(2 if i == j else 1)
                    Q.setdefault((bi, i, j), {}); Q[(bi, i, j)][c[1]] = Q[(bi, i, j)].get(c[1], 0) + val
    return M, B, L, Q

if __name__ == '__main__':
    n, d = int(sys.argv[1]), int(sys.argv[2])
    M, B, L, Q = system(n, d)
    print('n,d', n, d, '|M|', len(M), '|B|', len(B))
    print('q-types in L:', sorted({q for v in L.values() for q in v}))
    print('q-types in Q:', sorted({q for v in Q.values() for q in v}))
    pickle.dump((M, B, L, Q), open(f'/tmp/fake_{n}_{d}.pkl', 'wb'))
