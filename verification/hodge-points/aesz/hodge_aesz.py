import mpmath as mp, sys
from periods import *
num = int(sys.argv[1]); AUTO = sys.argv[2] == 'auto'; scale = mp.mpf(1) if AUTO else mp.mpf(sys.argv[2]); from fractions import Fraction as _Fr; _t = _Fr(sys.argv[3]); target = mp.mpf(_t.numerator)/_t.denominator/scale  # z = u/scale

P = load(num); q = zform(P)
import numpy as np
cf = [float(c) for c in q[4]]
while cf and cf[-1] == 0: cf.pop()
while cf and cf[0] == 0: cf.pop(0)
sing = [mp.mpc(0)] + [mp.mpc(complex(r)) for r in np.roots(cf[::-1])]
def subdiv(pts):
    out = [mp.mpc(pts[0])]
    for b in pts[1:]:
        b = mp.mpc(b)
        while True:
            a = out[-1]; d = min(abs(a-s) for s in sing); h = b-a
            if abs(h) <= 0.4*d: out.append(b); break
            out.append(a + h*0.4*d/abs(h))
            if len(out) > 5000: raise SystemExit('path hits singularity')
    return out
if AUTO: z0 = min(abs(x) for x in sing if abs(x) > 0)/2; z0 = mp.mpf(mp.nstr(z0, 6))
else: z0 = mp.mpf(sys.argv[7])/scale if len(sys.argv) > 7 else mp.mpf(0.5)/scale
W0 = theta_to_D(frob(P, z0, int(mp.mp.dps*4)+60), z0)
tpi = 2j*mp.pi
def Bmat(lam):
    B = mp.zeros(4, 4)
    for k in range(4): B[k, k] = 1/tpi**k
    B[0, 3] = lam*mp.zeta(3)/tpi**3
    return B
def M_of(W): return mp.matrix(W)
print('sing:', [mp.nstr(s, 6) for s in sing])
# conifold monodromy: nearest nonzero singularity
import os
_cs = sorted([s for s in sing if abs(s) > 0], key=abs); con = _cs[int(os.environ.get("CONIDX", "0"))]
if os.environ.get("CONARG"): con = min([s for s in sing if abs(s) > 0], key=lambda s: abs(mp.arg(s)-mp.mpf(os.environ["CONARG"])))
print("conifold used:", mp.nstr(con, 8))
r = abs(con)*0.5
loop = [z0] + [con + (z0-con)*mp.expj(2*mp.pi*k/12) for k in range(1, 13)]
Wl = walk(q, subdiv(loop), W0)
M = mp.inverse(M_of(W0))*M_of(Wl)
N0 = None
def MPof(lam):
    B = Bmat(lam); return mp.inverse(B)*M*B
def imerr(MP): return max(abs(mp.im(MP[i, j])) for i in range(4) for j in range(4))
# Im of entries is quadratic in lam: fit on 3 samples, solve
best = None
for (i, j) in [(a, b) for a in range(4) for b in range(4)]:
    g = [mp.im(MPof(mp.mpf(t))[i, j]) for t in (0, 1, 2)]
    A2 = (g[2]-2*g[1]+g[0])/2; B2 = g[1]-g[0]-A2; C2 = g[0]
    if abs(A2) < mp.mpf(10)**(-mp.mp.dps//2) and abs(B2) < mp.mpf(10)**(-mp.mp.dps//2): continue
    roots = [-C2/B2] if abs(A2) < mp.mpf(10)**(-mp.mp.dps//2) else [r.real for r in mp.polyroots([A2, B2, C2]) if abs(mp.im(r)) < 1e-20]
    for r in roots:
        e = imerr(MPof(r))
        if best is None or e < best[1]: best = (r, e)
    if best and best[1] < mp.mpf(10)**(-mp.mp.dps//2): break
LAM = best[0]
print('lambda', mp.nstr(LAM, 20), mp.identify(LAM), 'imerr', mp.nstr(best[1], 3))
Mgood = MPof(LAM)
print('conifold monodromy', [[mp.identify(mp.re(Mgood[i, j]), tol=mp.mpf(10)**(-25)) for j in range(4)] for i in range(4)])
# periods at target
ang = mp.arg(mp.mpc(target)); dl = mp.mpf(0.25)
R0, R1 = abs(z0), abs(target)
pts = [z0*mp.expj((ang+dl)*k/8) for k in range(9)]
pts += [R0*(R1/R0)**(mp.mpf(k)/12)*mp.expj(ang+dl) for k in range(1, 13)]
pts += [R1*mp.expj(ang+dl*(1-mp.mpf(k)/4)) for k in range(1, 5)]
pts[-1] = mp.mpc(target)
path = subdiv(pts)
Wt = walk(q, path, W0)
B = Bmat(LAM)
zt = target
def row(d):  # D^d Π
    return [sum(Wt[d][k]*B[k, j] for k in range(4)) for j in range(4)]
Pi, D1, D2 = row(0), row(1), row(2)
th1 = [zt*x for x in D1]; th2 = [zt**2*D2[j] + zt*D1[j] for j in range(4)]
pairs = [(i, j) for i in range(4) for j in range(i+1, 4)]
def form(v, w): return [v[i]*w[j]-v[j]*w[i] for i, j in pairs]
rows = []
for w in (th1, th2):
    f = form(Pi, w); rows.append([x.real for x in f]); rows.append([x.imag for x in f])
A = mp.matrix(rows)
U, S, V = mp.svd_r(A, full_matrices=True)
print('sing values', [mp.nstr(s, 4) for s in S])
K = [V[4, :], V[5, :]]
# Plücker coordinates of 2-plane
pl = [K[0][a]*K[1][b]-K[0][b]*K[1][a] for a in range(6) for b in range(a+1, 6)]
mx = max(range(15), key=lambda i: abs(pl[i]))
print('pairs', pairs)
for i in range(15):
    x = pl[i]/pl[mx]
    print(i, mp.nstr(x, 25), mp.identify(x, tol=mp.mpf(10)**(-mp.mp.dps//2)) if abs(x) > mp.mpf(10)**(-30) else 0)
# ---- полный тест в H⊗H: билинейные B с B(F^p,F^{4-p})=0, поиск рациональных B через LLL (PARI)
import cypari2; pari = cypari2.Pari(); pari.set_real_precision(mp.mp.dps)
F = [Pi, th1, th2]
conds = [(0, 0), (0, 1), (1, 0), (0, 2), (2, 0), (1, 1)]
eqs = []
for a, b in conds:
    v = [F[a][i]*F[b][j] for i in range(4) for j in range(4)]
    eqs.append([x.real for x in v]); eqs.append([x.imag for x in v])
nrm = max(abs(x) for e in eqs for x in e)
C = mp.mpf(10)**(mp.mp.dps-15)
rowsL = []
for k in range(16):
    rowsL.append([1 if i == k else 0 for i in range(16)] + [int(mp.nint(C*e[k]/nrm)) for e in eqs])
M = pari.matrix(16, 28, [x for r in rowsL for x in r]).mattranspose()
L = pari.qflll(M)
R = M*L
for r in range(16):
    v = [int(R[r][i]) for i in range(16)]; res = max(abs(int(R[r][16+i])) for i in range(12))
    if res < 10**10:
        Bm = [[v[4*i+j] for j in range(4)] for i in range(4)]
        sym = all(Bm[i][j] == Bm[j][i] for i in range(4) for j in range(4))
        asym = all(Bm[i][j] == -Bm[j][i] for i in range(4) for j in range(4))
        print('rational class: B=', Bm, 'sym' if sym else ('antisym' if asym else 'mixed'), 'res', res)
for r in range(4):
    v = [int(R[r][i]) for i in range(16)]; res = max(abs(int(R[r][16+i])) for i in range(12))
    print('LLL row', r, v, 'res %.3g' % res)
print('Pi =', [mp.nstr(x, 20) for x in Pi])
rel = mp.pslq([x.real for x in Pi] + [], maxcoeff=10**8, maxsteps=10**6)
print('real-part relation', rel)
rel = mp.pslq([x.imag for x in Pi], maxcoeff=10**8, maxsteps=10**6)
print('imag-part relation', rel)
Cc = mp.mpf(10)**(mp.mp.dps-15)
Mv = pari.matrix(4, 6, sum([[1 if i == k else 0 for i in range(4)] + [int(mp.nint(Cc*Pi[k].real)), int(mp.nint(Cc*Pi[k].imag))] for k in range(4)], [])).mattranspose()
Rv = Mv*pari.qflll(Mv)
for r in range(4): print('cycle-rel', [int(Rv[r][i]) for i in range(6)])
print('check rel', mp.nstr(5*Pi[0]-12*Pi[1]+24*Pi[2], 5), mp.nstr(-8*Pi[0]+11*Pi[1]-120*Pi[3], 5))
if num == 258:
    Bm = mp.matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]]); Jm = mp.matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
    Tm = mp.inverse(Jm)*Bm
    v0 = mp.matrix(Pi); v1 = mp.matrix(th1)
    # T acting on column vectors (cohomology coords): test T^t or T
    for name, TT in (('T', Tm), ('T^t', Tm.T)):
        w0 = TT*v0; mu = w0[0]/v0[0]
        print(name, 'mu on Pi', mp.nstr(mu/18, 15), 'eig-err', mp.nstr(mp.norm(w0-mu*v0), 3))
        w1 = TT*v1
        # w1 = mu1*v1 + c*v0
        A2 = mp.matrix([[v1[0], v0[0]], [v1[1], v0[1]]]); sol = mp.lu_solve(A2, mp.matrix([w1[0], w1[1]]))
        print('   mu on thPi mod Pi', mp.nstr(sol[0]/18, 15), 'err', mp.nstr(mp.norm(w1-sol[0]*v1-sol[1]*v0), 3))
Jm2 = mp.matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
v0 = mp.matrix(Pi); vb = mp.matrix([mp.conj(x) for x in Pi])
print('i*omega(Pi,conj Pi) =', mp.nstr(1j*(v0.T*Jm2*vb)[0], 15))
th3 = None
