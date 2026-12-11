import numpy as np
for s in (1, 2):
    D = np.load(f'hecke8_s{s}.npz'); n = 6
    T = [D[f'T{k}'] for k in range(n)]; ps = [int(D[f'p{k}']) for k in range(n)]
    i5 = [k for k in range(n) if ps[k] == 5]
    U, S, Vh = np.linalg.svd(np.vstack([T[i5[0]], T[i5[1]]]))
    ker = Vh[-2:].conj().T
    R = ker.conj().T @ T[0] @ ker          # T for first P3
    ev, W = np.linalg.eig(R)
    vecs = ker @ W
    with open(f'kervec_s{s}.gp', 'w') as f:
        for j in range(2):
            v = vecs[:, j]; v = v / v[np.argmax(abs(v))]
            f.write(f'KV{j+1} = [' + ','.join(f'{z.real:.17g}+({z.imag:.17g})*I' for z in v) + ']~;\n')
            print(s, j, 'T(P3) eigen', ev[j])
