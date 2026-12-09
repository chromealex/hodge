"""Periods of the invariant Dwork block V near the Fermat point, in a basis of rational cycles.

X_psi: sum x_i^6 - 6 psi prod x_i = 0 (w = psi^-6 = 6^6 z, conifold psi^6 = 1, Fermat psi = 0).
Candelas-de la Ossa-Green-Parkes type expansion: P_j(psi) = sum_{m>=1, 6∤m} a_m (alpha^j psi)^m,
a_m = Gamma(m/6)^6 sin(pi m/6)^5 6^m / (pi^5 Gamma(m)),  alpha = exp(2 pi i/6).
P_j = period of (normalised) Omega over A^j(gamma_0), A: x_0 -> alpha x_0 symmetry; sum_j P_j = 0.
Check 1 (validation of the rational structure): at the conifold psi = 1 an integer relation sum d_j P_j(1) = 0
(vanishing cycle). Check 2: Fermat class v_j = (-1)^j gives a double zero at psi = 0.
"""
import mpmath as mp
mp.mp.dps = 40
def coeffs(M):
    a = [mp.mpf(0)]*(M+1)
    for m in range(1, M+1):
        if m % 6:
            a[m] = mp.gamma(mp.mpf(m)/6)**6 * mp.sin(mp.pi*m/6)**5 * mp.mpf(6)**m / (mp.pi**5*mp.gamma(m))
    return a
alpha = mp.exp(2j*mp.pi/6)
def P(a, psi, j, deriv=0):
    s = mp.mpc(0)
    for m in range(1, len(a)):
        if a[m]:
            t = a[m]*(alpha**j)**m
            s += t*(m*psi**(m-1) if deriv else psi**m)
    return s
if __name__ == '__main__':
    import numpy as np
    # asymptotics of a_m: expect ~ C m^(-5/2) * sign pattern
    a = coeffs(600)
    print('a_m * m^(5/2) for m=595..599:', [mp.nstr(a[m]*mp.mpf(m)**2.5, 8) for m in range(595, 600)])
    # conifold: evaluate P_j(psi) at psi = r -> 1 (r = 1 - 1e-3 ... ) with many terms in float, then PSLQ
    M = 400000
    import math
    lg = [0.0]*(M+1); sg = [0.0]*(M+1)
    for m in range(1, M+1):
        if m % 6:
            s5 = math.sin(math.pi*m/6)**5
            lg[m] = 6*math.lgamma(m/6) + m*math.log(6) - 5*math.log(math.pi) - math.lgamma(m) + math.log(abs(s5))
            sg[m] = math.copysign(1.0, s5)
    mm = np.arange(M+1)
    am = np.where(mm % 6 != 0, np.array(sg)*np.exp(np.array(lg)), 0.0)
    am[0] = 0
    vals = []
    for j in range(6):
        ph = np.exp(2j*np.pi*j*mm/6)
        vals.append(np.sum(am*ph))   # psi = 1, tail error ~ M^(-3/2)
    print('P_j(1):', [complex(v) for v in vals])
    print('sum P_j(1):', sum(vals))
    # integer relation among P_0..P_4 at psi=1 (real and imaginary parts)
    import itertools
    best = []
    V = np.array(vals[:5]) - 0  # use P_5 = -sum
    for d in itertools.product(range(-2, 3), repeat=5):
        if any(d):
            r = abs(np.dot(d, V))
            best.append((r, d))
    best.sort()
    print('smallest |sum d_j P_j(1)|:', best[:6])
