"""Задача 1: эквивариантная кривая вдоль одного направления m (F + eps*m + sum_k eps^k s_k), порядок за порядком.
По G-эквивариантности s_k лежит в мономах характера k*chi_m; уравнения порядка n — для A с A + n*m инвариантным.
Неизвестные порядка n: s_n (весь блок) и ядерная часть s_{n-1} (входит линейно через 2 H2(s_1, .)).
Печатает невязку на каждом порядке: ненулевая => формальное препятствие (при сделанных выборах ядра ниже n-1)."""
import sys, itertools
import numpy as np
from deform_v import MON, IDX, K, add, val, is_inv
m = tuple(int(c) for c in sys.argv[1].split(',')) if len(sys.argv) > 1 else (0, 0, 0, 1, 2, 3)
N = int(sys.argv[2]) if len(sys.argv) > 2 else 10
def same_char(a, b): return len({(x - y) % 6 for x, y in zip(a, b)}) == 1
def block(k):  # deformation monomials with character k*chi_m
    km = tuple(k*x for x in m); return [n for n in MON if same_char(n, km)]
def ablock(k):  # A with A + k m invariant
    km = tuple(k*x for x in m); return [A for A in MON if is_inv(add(A, km))]
def J1blk(k):
    B, AB = block(k), ablock(k)
    return np.array([[-2*val(add(A, n)) for n in B] for A in AB], dtype=complex).reshape(len(AB), len(B)), B, AB
def polymul(P, Q, nmax):
    R = {}
    for (e1, k1), c1 in P.items():
        for (e2, k2), c2 in Q.items():
            if k1 + k2 <= nmax:
                key = (add(e1, e2), k1+k2); R[key] = R.get(key, 0) + c1*c2
    return R
def h_order(S, n, AB):
    """coefficient of eps^n in h_A, A in AB, for S = {(exp, k): coef}."""
    out = np.zeros(len(AB), complex)
    P = {((0,)*6, 0): 1.0}
    for k in range(1, n+1):
        P = polymul(P, S, n)
        for (e, kk), c in P.items():
            if kk != n or c == 0: continue
            for i, A in enumerate(AB):
                out[i] += (k+1)*(-1)**k*c*val(add(A, e))
    return out
S = {(m, 1): 1.0}
kerfree = {}   # order -> (basis matrix in block monomials, block)
print('direction m =', m)
for n in range(2, N+1):
    Jn, Bn, ABn = J1blk(n)
    if not ABn: print('order %d: no equations' % n); continue
    rhs = h_order(S, n, ABn)                    # known part (s_n = 0, ker part of s_{n-1} = 0)
    cols = [Jn] if len(Bn) else []
    # kernel part of s_{n-1}: enters as 2*(n-1 choose ...) -> coefficient of eps^n from k=2 term: 2 * s_1 * s_{n-1}
    Kprev = None
    if n-1 >= 2 and kerfree.get(n-1) is not None and kerfree[n-1][0].shape[1] > 0:
        Kb, Bp = kerfree[n-1]
        Mk = np.array([[3*2*val(add(add(A, m), b)) for b in Bp] for A in ABn], dtype=complex) @ Kb
        cols.append(Mk); Kprev = Kb
    if cols:
        Mall = np.hstack(cols)
        sol = np.linalg.lstsq(Mall, -rhs, rcond=1e-10)[0]
        res = np.linalg.norm(Mall @ sol + rhs)
    else:
        sol = np.zeros(0); res = np.linalg.norm(rhs)
    print('order %2d: |block| = %d, #eq = %d, |rhs| = %.3e, residual = %.3e' % (n, len(Bn), len(ABn), np.linalg.norm(rhs), res), flush=True)
    if res > 1e-8*max(1, np.linalg.norm(rhs)) and res > 1e-12:
        print('  -> OBSTRUCTION at order', n); break
    # update S with s_n and kernel correction of s_{n-1}
    if len(Bn):
        sn = sol[:len(Bn)]
        for b, c in zip(Bn, sn):
            if abs(c) > 1e-300: S[(b, n)] = S.get((b, n), 0) + c
        _, sv, vh = np.linalg.svd(Jn) if Jn.size else (None, np.array([]), np.eye(len(Bn)))
        r = int((sv > 1e-9*(sv[0] if len(sv) else 1)).sum())
        kerfree[n] = (vh[r:].conj().T, Bn)
    if Kprev is not None:
        kc = Kprev @ sol[len(Bn):]
        for b, c in zip(kerfree[n-1][1], kc): S[(b, n-1)] = S.get((b, n-1), 0) + c
