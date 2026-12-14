"""Is the rational quadratic form B(x,x)=x^T Bm x (= 18 h(x,x), h the K-hermitian form) isotropic over Q?
Equivalently: is the quaternion algebra B' with SU_K(h) = SL_1(B') split, i.e. is the unitary Shimura curve a modular curve?"""
from sympy import Matrix, Rational, factorint, sqrt
import cypari2; pari = cypari2.Pari()
Bm = Matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]])
# Gram-Schmidt diagonalisation over Q
A = Bm.copy(); n = 4; d = []
M = A.copy()
P = Matrix.eye(4)
for i in range(n):
    if M[i,i] == 0: raise SystemExit('zero pivot')
    for j in range(i+1, n):
        c = M[j,i]/M[i,i]
        M[j,:] = M[j,:] - c*M[i,:]; M[:,j] = M[:,j] - c*M[:,i]
    d.append(M[i,i])
print('diagonal form', d)
def sqf(r):
    r = Rational(r); num = r.p*r.q  # same square class
    s = 1 if num > 0 else -1
    for p, e in factorint(abs(num)).items():
        if e % 2: s *= p
    return s
dd = [sqf(x) for x in d]; print('square classes', dd)
for p in [-1, 2, 3]:
    pp = 0 if p == -1 else p
    hs = 1
    for i in range(4):
        for j in range(i+1, 4):
            hs *= int(pari.hilbert(dd[i], dd[j], pp))
    print('p', p, 'Hasse invariant prod_{i<j}(a_i,a_j)_p =', hs)
print('qfsolve:', pari.qfsolve(pari.matrix(4,4,[int(x) for x in Bm])))
