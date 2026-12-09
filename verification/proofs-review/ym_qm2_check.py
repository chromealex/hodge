"""Check of YM QM-2/QM-3 (HAMILTONIAN-QM-PROOFS.md): theta_n for N_2 (D=4) and the operator inequality
H^2 >= (gamma_n - theta_n) H on random local projections (D=1 chains of qubits, ring, 3-site projectors -> r=2)."""
import numpy as np, itertools
def theta(n, r, D):
    return sum(1 - np.prod([1 - abs(x)/n for x in v]) for v in itertools.product(range(-r, r+1), repeat=D) if any(v))
for n in (10, 100, 1000): print('theta_n N_2 D=4 n=%d: %.1f/n' % (n, n*theta(n, 2, 4)))
print('theta_n N_1 D=4 n=1000: %.1f/n' % (1000*theta(1000, 1, 4)))
rng = np.random.default_rng(1)
def local(op, i, k, L):
    # op on sites i..i+k-1 (mod L) of L qubits
    full = np.kron(op, np.eye(2**(L-k)))
    perm = [(i + j) % L for j in range(L)]       # site perm[j] gets tensor factor j
    T = full.reshape([2]*(2*L)); inv = np.argsort(perm)
    T = T.transpose(list(inv) + [L + q for q in inv]); return T.reshape(2**L, 2**L)
worst = []
for trial in range(12):
    L = 9; k = 3; rank = rng.integers(1, 4)
    Ps = []
    for i in range(L):
        A = rng.normal(size=(8, rank)) + 1j*rng.normal(size=(8, rank)); Qm, _ = np.linalg.qr(A); P = Qm @ Qm.conj().T
        Ps.append(local(P, i, k, L))
    H = sum(Ps)
    for n in (3, 4, 5, 6):
        if L < n + 2: continue
        g = min(min([e for e in np.linalg.eigvalsh(sum(Ps[(w+x) % L] for x in range(n))) if e > 1e-9] or [np.inf]) for w in range(L))
        th = theta(n, 2, 1)
        M = H @ H - (g - th)*H
        worst.append(np.linalg.eigvalsh((M + M.conj().T)/2).min())
print('min eigenvalue of H^2-(gamma-theta)H over %d random cases: %.2e' % (len(worst), min(worst)))
