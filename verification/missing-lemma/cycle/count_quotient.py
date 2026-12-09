"""Frobenius trace on the invariant block V via point counts on Z = X/G:
   X_psi: sum x^6 = 6 psi prod x;  y_i = x_i^6  =>  Z_lambda: (sum y)^6 = lambda prod y,  lambda = (6 psi)^6.
   For p = 1 mod 6:  #Z(F_p) = 1 + p + p^2 + p^3 + p^4 + Tr(Frob | V)   (H^*(X/G,Q) = H^*(X,Q)^G, H^4(X)^G = V + Q h^2).
   psi = 5/3 -> lambda = 10^6."""
import sys
import numpy as np
p = int(sys.argv[1]) if len(sys.argv) > 1 else 13
lam = int(sys.argv[2]) if len(sys.argv) > 2 else 10**6
lam %= p
r = np.arange(p, dtype=np.int64)
# affine count of (y0..y5) in F_p^6 with (sum)^6 - lam*prod = 0, via loop over y0,y1 and vectorised rest
cnt = 0
Y = np.array(np.meshgrid(r, r, r, r, indexing='ij')).reshape(4, -1)   # y2..y5
s4 = Y.sum(0) % p
p4 = (Y[0]*Y[1] % p)*(Y[2]*Y[3] % p) % p
for a in range(p):
    for b in range(p):
        s = (s4 + a + b) % p
        pr = p4*(a*b % p) % p
        lhs = np.ones_like(s)
        for _ in range(6): lhs = lhs*s % p
        cnt += int(np.count_nonzero((lhs - lam*pr) % p == 0))
proj = (cnt - 1)//(p - 1)
tr = proj - (1 + p + p**2 + p**3 + p**4)
print('p=%d lambda=%d  #Z(F_p)=%d  Tr(Frob|V)=%d' % (p, lam, proj, tr))
