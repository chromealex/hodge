# Own numerical check of paper5/guillera-hodge.tex: kernel (l0:l2:l4) of the two identities at the three Guillera
# points, v.v = 114 with the stated form, phi^2 = 19, and the Almkvist-Guillera sum.
from mpmath import mp, mpf, gamma, pi, taylor, matrix, nsum, inf, fac, log, exp, mpc, pslq, sqrt, loggamma
mp.dps = 70
def ysum(w, x, theta=False):
    a = abs(w); sg = -1 if w < 0 else 1
    tot = mpf(0); n = 0
    while True:
        t = exp(loggamma(6*(n+x)+1) - 6*loggamma(n+x+1) + (n+x)*log(a/mpf(6)**6)) * (sg**n)
        if theta: t *= (n+x)
        tot += t
        if n > 10 and abs(t) < mpf(10)**(-mp.dps-5): break
        n += 1
    return tot
for name, w in [('(3/5)^6', mpf(3)**6/5**6), ('-(3/4)^6', -mpf(3)**6/4**6), ('-1/80^3', -mpf(1)/80**3), ('control -(2/3)^6', -mpf(2)**6/3**6)]:
    rows = []
    for th in (False, True):
        c = taylor(lambda x: ysum(w, x, th), 0, 4)
        rows.append([c[0], -c[2]/pi**2, c[4]/pi**4])
    # kernel of 2x3
    r1, r2 = rows
    k = [r1[1]*r2[2]-r1[2]*r2[1], r1[2]*r2[0]-r1[0]*r2[2], r1[0]*r2[1]-r1[1]*r2[0]]
    k = [x/k[2] for x in k]
    rel = pslq(k + [], maxcoeff=10**8, maxsteps=10**6) if False else None
    print(name, 'kernel normalised l4=1:', [mp.nstr(x, 25) for x in k])
S = [0, -1, 4, -6, 4, -1]
v = [0, 1, -15, 6, 1, 0]
vv = sum(v[i]*v[j]*S[(j-i) % 6] for i in range(6) for j in range(6))
print('v.v =', vv)
import sympy as sp
phi = sp.Matrix([[5,1,0,-1],[54,7,6,-12],[12,10,5,-11],[60,12,6,-17]])
print('phi^2 =', phi**2)
ag = nsum(lambda n: fac(6*n)/fac(n)**6*(532*n**2+126*n+9)/mpf(10)**(6*n), [0, inf])
print('AG sum - 375/(4 pi^2) =', ag - 375/(4*pi**2))
