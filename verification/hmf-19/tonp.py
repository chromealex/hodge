import cypari2, numpy as np, sys
P = cypari2.Pari(); P.allocatemem(4*10**9); P('default(realprecision, 60)')
for s in (1, 2):
    D = P(f'read("hecke8_s{s}.txt")'); sp = D[0]; TT = D[1]
    out = {}
    for k in range(len(sp)):
        M = TT[k]; n = int(P.matsize(M)[0])
        A = np.array([[complex(float(P.real(M[i, j])), float(P.imag(M[i, j]))) for j in range(n)] for i in range(n)])
        out[f'T{k}'] = A
        out[f'p{k}'] = int(sp[k][0]); out[f'g{k}'] = str(sp[k][2])
    np.savez(f'hecke8_s{s}.npz', **out); print('saved', s, len(sp))
