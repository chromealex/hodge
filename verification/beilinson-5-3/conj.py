import pickle, sys, mpmath as mp, sympy as sp
mp.mp.dps = 45
V = pickle.load(open('vecs_x0_45.pkl', 'rb'))
names = ['e', '1', '11', '01']
s = 28*mp.sqrt(19)/125; x0 = (s-1)/(s+1)
W = mp.matrix([[mp.mpc(complex(0)) + mp.mpmathify(t.strip("()").replace(" ","").replace("j","j")) for t in V[k]] for k in names])
A = W.conjugate() * W**-1
print('conj matrix:'); print(mp.nstr(A, 12))
Ar = sp.Matrix(4, 4, lambda i, j: sp.Rational(round(float(mp.re(A[i, j]))*1)) if False else sp.nsimplify(round(float(mp.re(A[i, j])), 8), rational=True))
print(Ar, 'resid', mp.nstr(max(abs(A[i, j]-float(Ar[i, j])) for i in range(4) for j in range(4)), 5))
I = sp.eye(4)
for sg in (1, -1):
    ker = (Ar.T - sg*I).nullspace()       # rows c with c A = sg c
    ker = [k*sp.ilcm(*[sp.fraction(t)[1] for t in k]) for k in ker]
    rows = [[mp.fsum(int(k[i])*W[i, d] for i in range(4)) for d in range(2)] for k in ker]
    D = rows[0][0]*x0*rows[1][1] - rows[1][0]*x0*rows[0][1]
    print('sign', sg, 'basis', [list(k) for k in ker], 'D =', mp.nstr(D, 40))
