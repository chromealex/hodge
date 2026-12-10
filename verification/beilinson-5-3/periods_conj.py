"""Transport the rational lattice from x0 to the Galois-conjugate point x0' = 1/x0 (path in upper half plane),
complex conjugation there and Deligne determinants."""
import sys, pickle
sys.path.insert(0, '../missing-lemma/cycle')
import mpmath as mp, sympy as sp
mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 45
from hadamard_op import operator
from ode_taylor import ODE, theta_to_D
P = operator(); q = theta_to_D(P, None)
ode = ODE(q, [mp.mpc(0), mp.mpc(1), mp.mpc(-1)])
s = 28*mp.sqrt(19)/125; x0 = (s-1)/(s+1); x1 = 1/x0
V = pickle.load(open('vecs_x0_%d.pkl' % mp.mp.dps + '', 'rb'))
cv = lambda t: mp.mpmathify(t.strip('()').replace(' ', ''))
names = ['e', '1', '11', '01']
path = [x0, x0+0.5j, mp.mpc(-2, 2), mp.mpc(x1, 2), x1]
W1 = {k: ode.run(path, [cv(t) for t in V[k]]) for k in names}
pickle.dump({k: [str(t) for t in v] for k, v in W1.items()}, open('vecs_x1_%d.pkl' % mp.mp.dps, 'wb'))
for X, VV in [(x0, {k: [cv(t) for t in V[k]] for k in names}), (x1, W1)]:
    W = mp.matrix([VV[k] for k in names])
    A = W.conjugate()*W**-1
    Ar = sp.Matrix(4, 4, lambda i, j: int(mp.nint(mp.re(A[i, j]))))
    res = max(abs(A[i, j]-int(Ar[i, j])) for i in range(4) for j in range(4))
    print('x =', mp.nstr(X, 20), 'conj =', Ar.tolist(), 'resid', mp.nstr(res, 3))
    for sg in (1, -1):
        ker = (Ar.T - sg*sp.eye(4)).nullspace()
        ker = [k*sp.ilcm(*[sp.fraction(t)[1] for t in k]) for k in ker]
        R = [[mp.fsum(int(k[i])*W[i, d] for i in range(4)) for d in range(2)] for k in ker]
        D = X*(R[0][0]*R[1][1] - R[1][0]*R[0][1])
        print('  sign', sg, [list(k) for k in ker], 'D =', mp.nstr(D, 40))
