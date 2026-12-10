"""Монодромия AESZ 258 с базой в неподвижной точке z*=1/512 (u=1024z=2) и сплетающий оператор T:
T rho(g) = chi(g) rho(iota g) T, iota(u)=4/u, chi(g) = (-1)^{оборот вокруг 0}. Решение над Q -> T^2 точно."""
import sys; sys.argv = ['x', '0', '0', '0', '50']
import mpmath as mp
from periods import *
from sympy import Matrix, Rational, nsimplify, symbols, zeros, eye
mp.mp.dps = 50
P = load(258); q = zform(P); sc = mp.mpf(1024)
sing = [mp.mpc(0), mp.mpc(1)/sc, mp.mpc(4)/sc, mp.mpc(-2)/sc]
def subdiv(pts):
    out = [mp.mpc(pts[0])]
    for b in pts[1:]:
        b = mp.mpc(b)
        while True:
            a = out[-1]; d = min(abs(a-s) for s in sing); h = b-a
            if abs(h) <= 0.4*d: out.append(b); break
            out.append(a + h*0.4*d/abs(h))
    return out
U = lambda pts: [mp.mpc(p)/sc for p in pts]
z0 = mp.mpf(0.5)/sc
W0 = theta_to_D(frob(P, z0, 260), z0)
tpi = 2j*mp.pi
B = mp.zeros(4, 4)
for k in range(4): B[k, k] = 1/tpi**k
B[0, 3] = 6*mp.zeta(3)/tpi**3
# перенос базиса в z* по верхнему пути
path0 = U([0.5, 1.0+0.6j, 1.5+0.6j, 2])
Wst = walk(q, subdiv(path0), W0)
def circ(c, r, a0, n=16): return [c + r*mp.expj(a0 + 2*mp.pi*k/n) for k in range(n+1)]
loops = {
 'c1': [2, 1.5] + circ(1, 0.5, 0) + [2],
 'c2': [2, 3] + circ(4, 1, mp.pi) + [2],
 'a':  [2, 2+1.5j, -2+1.5j, -2+1j] + circ(-2, 1, mp.pi/2) + [-2+1.5j, 2+1.5j, 2],
 'o':  [2, 2+0.7j, 0.7j, 0.5j] + circ(0, 0.5, mp.pi/2) + [0.7j, 2+0.7j, 2],
}
def mono(upts):
    Wl = walk(q, subdiv(U(upts)), Wst)
    M = mp.inverse(mp.matrix(Wst))*mp.matrix(Wl)
    return mp.inverse(B)*M*B
def ident(Mn):
    R = Matrix(4, 4, lambda i, j: nsimplify(mp.nstr(mp.re(Mn[i, j]), 40), rational=True, tolerance=1e-30))
    err = max(abs(Mn[i, j] - mp.mpf(R[i, j].p)/R[i, j].q) for i in range(4) for j in range(4))
    return R, err
Ms, Mi = {}, {}
for k, L in loops.items():
    Ms[k], e1 = ident(mono(L))
    Mi[k], e2 = ident(mono([4/mp.mpc(u) for u in L]))
    print(k, 'err', mp.nstr(e1, 3), mp.nstr(e2, 3)); print('  M =', Ms[k].tolist()); print('  M(iota) =', Mi[k].tolist())
chi = {'c1': 1, 'c2': 1, 'a': 1, 'o': -1}
xs = symbols('t0:16'); T = Matrix(4, 4, xs)
for conv in ('T M = chi Mi T', 'M T = chi T Mi'):
    eqs = []
    for k in loops:
        E = T*Ms[k] - chi[k]*Mi[k]*T if conv.startswith('T M') else Ms[k]*T - chi[k]*T*Mi[k]
        eqs += list(E)
    A = Matrix([[e.coeff(x) for x in xs] for e in eqs])
    ns = A.nullspace()
    print(conv, ': dim of solutions', len(ns))
    if len(ns) == 1:
        v = ns[0]; from sympy import ilcm, gcd
        den = ilcm(*[x.q for x in v]); v = v*den
        Tm = Matrix(4, 4, list(v)); print('  T =', Tm.tolist()); print('  T^2 =', (Tm*Tm).tolist())
