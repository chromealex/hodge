"""Period vector Pi of AESZ 258 at z*=1/512 in the Gamma-class rational basis, same path/basis as
verification/hodge-points/aesz/hodge_aesz.py (so that T Pi = 18*sqrt(-2) Pi). Usage: periods_zstar.py DPS OUT"""
import sys, os
DPS = int(sys.argv[1]); OUT = os.path.abspath(sys.argv[2])
AES = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../hodge-points/aesz')
os.chdir(AES); sys.path.insert(0, AES)
sys.argv = ['x', '258', '1024', '2', str(DPS)]
import mpmath as mp
from periods import *
mp.mp.dps = DPS
P = load(258); q = zform(P)
scale = mp.mpf(1024); target = mp.mpf(2)/scale
sing = [mp.mpc(0), mp.mpc(1)/scale, mp.mpc(4)/scale, mp.mpc(-2)/scale]
def subdiv(pts):
    out = [mp.mpc(pts[0])]
    for b in pts[1:]:
        b = mp.mpc(b)
        while True:
            a = out[-1]; d = min(abs(a-s) for s in sing); h = b-a
            if abs(h) <= 0.4*d: out.append(b); break
            out.append(a + h*0.4*d/abs(h))
    return out
z0 = mp.mpf(0.5)/scale
W0 = theta_to_D(frob(P, z0, int(DPS*4)+60), z0)
tpi = 2j*mp.pi
B = mp.zeros(4, 4)
for k in range(4): B[k, k] = 1/tpi**k
B[0, 3] = 6*mp.zeta(3)/tpi**3
ang = mp.arg(mp.mpc(target)); dl = mp.mpf(0.25)
R0, R1 = abs(z0), abs(target)
pts = [z0*mp.expj((ang+dl)*k/8) for k in range(9)]
pts += [R0*(R1/R0)**(mp.mpf(k)/12)*mp.expj(ang+dl) for k in range(1, 13)]
pts += [R1*mp.expj(ang+dl*(1-mp.mpf(k)/4)) for k in range(1, 5)]
pts[-1] = mp.mpc(target)
Wt = walk(q, subdiv(pts), W0)
rows = [[sum(Wt[d][k]*B[k, j] for k in range(4)) for j in range(4)] for d in range(4)]
with open(OUT, 'w') as f:
    for d in range(4):
        f.write(' '.join(mp.nstr(x.real, DPS) + ',' + mp.nstr(x.imag, DPS) for x in rows[d]) + '\n')
print('done')
