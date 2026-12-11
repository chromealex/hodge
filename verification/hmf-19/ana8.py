import numpy as np
for s in (1, 2):
    D = np.load(f'hecke8_s{s}.npz')
    n = 6; T = [D[f'T{k}'] for k in range(n)]; ps = [int(D[f'p{k}']) for k in range(n)]; gs = [str(D[f'g{k}']) for k in range(n)]
    # commutation check
    print(f's={s}: commutator norms', [round(float(np.linalg.norm(T[a]@T[b]-T[b]@T[a])), 8) for a in range(n) for b in range(a+1, n)][:5])
    i5 = [k for k in range(n) if ps[k] == 5]
    M = np.vstack([T[i5[0]], T[i5[1]]])
    U, S, Vh = np.linalg.svd(M)
    ker = Vh[S.size - np.sum(S < 1e-8):].conj().T if np.sum(S < 1e-8) else None
    print(f'  singular values (smallest 12):', np.round(np.sort(S)[:12], 6))
    if ker is None: continue
    print('  dim common kernel', ker.shape[1])
    for k in range(n):
        if ps[k] == 5: continue
        R = ker.conj().T @ T[k] @ ker
        ev = np.linalg.eigvals(R)
        print(f'  N(P)={ps[k]} gen {gs[k]}:', np.round(np.sort_complex(ev), 4))
