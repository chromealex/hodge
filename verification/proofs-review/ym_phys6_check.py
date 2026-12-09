"""Numerical check of PHYS-6(a) (research/yang-mills PHYSICS-PROOFS.md): best constant of the block
decomposition for linear functionals, scalar component with twisted (anti)periodicity in x3/x4, on a small
4D lattice T x S x N x N (a=1, L=N). C_best = 1/lambda_min(Q^{1/2} M Q^{1/2}), M = sum_B P_B Q_BB^{-1} P_B.
Compare with C_0 = 2 + 32 (L/ell)^2. Also untwisted with tiny mass (zero-mode proxy) to see growth with S."""
import numpy as np, itertools, sys
def lap(T, S, N, sgn3, sgn4, mass=0.0):
    idx = {}; sites = list(itertools.product(range(T), range(S), range(N), range(N)))
    for i, s in enumerate(sites): idx[s] = i
    n = len(sites); Q = np.zeros((n, n))
    dims = (T, S, N, N); sg = (1, 1, sgn3, sgn4)
    for s in sites:
        i = idx[s]
        for mu in range(4):
            t = list(s); t[mu] += 1; w = 1.0
            if t[mu] == dims[mu]: t[mu] = 0; w = sg[mu]
            j = idx[tuple(t)]
            # |u(t)*w - u(s)|^2 form : contributes to Q
            Q[i, i] += 1; Q[j, j] += 1; Q[i, j] -= w; Q[j, i] -= w
    return Q + mass*np.eye(n), sites
def blocks(T, S, ell, sites):
    out = []
    for k in range(0, 2*T//ell):
        for kk in range(0, 2*S//ell):
            c1, c2 = k*ell/2, kk*ell/2
            def inI(x, c, P):  # periodic distance
                d = min((x - c) % P, (c - x) % P); return d <= ell/2 + 1 - 0.5  # midpoint-free (sites): side ell+2a
            out.append([i for i, s in enumerate(sites) if inI(s[0], c1, T) and inI(s[1], c2, S)])
    return out
def cbest(Q, B):
    n = len(Q); M = np.zeros((n, n))
    for b in B:
        M[np.ix_(b, b)] += np.linalg.inv(Q[np.ix_(b, b)])
    w, V = np.linalg.eigh(Q); Qh = V @ np.diag(np.sqrt(w)) @ V.T
    return 1/np.linalg.eigvalsh(Qh @ M @ Qh).min()
for (T, S, N, ell) in [(8, 8, 2, 4), (12, 12, 2, 4), (8, 8, 3, 4), (12, 12, 3, 4), (16, 8, 2, 4)]:
    Q, sites = lap(T, S, N, -1, 1); B = blocks(T, S, ell, sites)
    print('twisted T,S,N,ell', T, S, N, ell, 'C_best %.3f' % cbest(Q, B), 'C_0 bound %.1f' % (2 + 32*(N/ell)**2), flush=True)
for S in ():  # tiny-mass variant dominated by the constant mode (C~1/mass), not used
    Q, sites = lap(S, S, 2, 1, 1, mass=1e-6); B = blocks(S, S, 4, sites)
    print('untwisted (mass 1e-6) S', S, 'C_best %.1f' % cbest(Q, B), flush=True)
# PHYS-6(b): explicit test functional F=<Qu,a>, u = cos(2 pi x2/S) mode (untwisted, no mass needed: Qu orthogonal to constants)
for S in (8, 12, 16, 24):
    Q, sites = lap(8, S, 2, 1, 1); B = blocks(8, S, 4, sites)
    u = np.array([np.cos(2*np.pi*s[1]/S) for s in sites]); v = Q @ u
    num = u @ Q @ u; den = sum(v[b] @ np.linalg.solve(Q[np.ix_(b, b)], v[b]) for b in B)
    print('untwisted S', S, 'ratio Var/sum Var_B %.2f' % (num/den), 'lower bound (S/(2 pi (ell+4)))^2 %.2f' % ((S/(2*np.pi*8))**2), flush=True)
