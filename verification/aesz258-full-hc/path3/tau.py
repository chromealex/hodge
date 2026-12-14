"""The period point of V_{z*} in the Mumford-Tate domain D_K = P(V_sigma) = P^1(C) and tests of its algebraicity.
Usage: tau.py FILE DPS   (FILE from periods_zstar.py)"""
import sys, mpmath as mp
import cypari2; pari = cypari2.Pari()
FN, DPS = sys.argv[1], int(sys.argv[2]); mp.mp.dps = DPS + 20; pari.set_real_precision(DPS)
rows = []
for l in open(FN):
    rows.append([mp.mpc(*[mp.mpf(s) for s in tok.split(',')]) for tok in l.split()])
Pi = mp.matrix(rows[0])
J = mp.matrix([[0,0,0,-1],[0,0,1,0],[0,-1,0,0],[1,0,0,0]])
Bm = mp.matrix([[-5,4,-6,24],[4,-14,12,-12],[-6,12,-72,72],[24,-12,72,-288]])
T = mp.inverse(J)*Bm; lam = 18j*mp.sqrt(2)
print('|T Pi - lam Pi| =', mp.nstr(mp.norm(T*Pi - lam*Pi), 3))
# real structure: conj(D^d Pi) = R D^d Pi, R rational
W = mp.matrix(4, 4)
for d in range(4):
    for j in range(4): W[j, d] = rows[d][j]
R = mp.matrix([[mp.conj(W[i, j]) for j in range(4)] for i in range(4)])*mp.inverse(W)
print('R =', [[mp.nstr(R[i, j], 12) for j in range(4)] for i in range(4)])
# K-coordinates: x=e1,y=e2 ; w_x=(T-conj(lam))x etc.
e = lambda k: mp.matrix([1 if i == k else 0 for i in range(4)])
wx = (T - mp.conj(lam)*mp.eye(4))*e(0); wy = (T - mp.conj(lam)*mp.eye(4))*e(1)
A = mp.matrix([[wx[0], wy[0]], [wx[1], wy[1]]]); ab = mp.lu_solve(A, mp.matrix([Pi[0], Pi[1]]))
res = mp.norm(ab[0]*wx + ab[1]*wy - Pi)
tau = ab[1]/ab[0]
print('residual of K-decomposition', mp.nstr(res, 3))
print('tau* =', mp.nstr(tau, 40))
print('|tau*| =', mp.nstr(abs(tau), 40), ' arg/pi =', mp.nstr(mp.arg(tau)/mp.pi, 40))
s2 = mp.sqrt(2)
# 1) quadratic relation over K = Q(sqrt-2):  sum_k (a_k + b_k sqrt(-2)) tau^k = 0, k=0..2  (CM => such a relation)
def lll_rel(vals, label, C=None):
    """integer relation sum n_i vals_i = 0 (vals complex) via LLL; prints the best row and its size."""
    n = len(vals); C = C or mp.mpf(10)**(DPS-10)
    cols = []
    for i, v in enumerate(vals):
        cols.append([1 if j == i else 0 for j in range(n)] + [int(mp.nint(C*mp.re(v))), int(mp.nint(C*mp.im(v)))])
    M = pari.matrix(n, n+2, [x for c in cols for x in c]).mattranspose()
    L = M*pari.qflll(M)
    best = [int(L[0][i]) for i in range(n)]
    nrm = max(abs(x) for x in best); r = abs(sum(b*v for b, v in zip(best, vals)))
    print('%s: shortest LLL vector has max coeff %.3g, |relation| = %s' % (label, nrm, mp.nstr(r, 3)))
    return nrm
basisK = lambda z: [z, 1j*s2*z]
vals = sum([basisK(tau**k) for k in range(3)], [])
lll_rel(vals, 'deg<=2 over K (6 integer unknowns)')
for D in (4, 8, 12, 16):
    lll_rel([tau**k for k in range(D+1)], 'deg<=%d over Q' % D)
# real one-parameter form: fixed circle of the antiholomorphic involution
