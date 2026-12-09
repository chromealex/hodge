"""Independent check of ML-6 (Hodge class in Dwork block V at psi=5/3) using the Gamma-integral (Q-)structure at the
MUM point instead of the project's Mellin-Barnes basis gamma_j.
Pi_j(z) = (2 pi i)^j [eps^(4-j)] G(eps) * varpi(z;eps),  varpi = sum_n A_n(eps) z^(n+eps),  z = (6 psi)^(-6),
G(eps) = Gamma(1 + s 2 pi i eps)^6 / Gamma(1 + s 12 pi i eps)  (Gamma-hat of the sextic fourfold, H = 2 pi i eps; s = +-1).
Test 1: sign s fixed by requiring Pi(O_X) (j=0) -> 0 at the conifold z = 6^-6.
Test 2: real kernel of {Pi, theta Pi} at z = 10^-6 and whether it is a rational line (PSLQ)."""
import mpmath as mp, sys
mp.mp.dps = 60
K = 5  # series order in eps
def smul(a, b): return [mp.fsum(a[i]*b[n-i] for i in range(n+1)) for n in range(K)]
def sexp(a):  # a[0] arbitrary
    r = [mp.mpf(0)]*K; r[0] = mp.mpf(1)
    # exp of nilpotent part
    b = [mp.mpf(0)] + a[1:]
    term = [mp.mpf(1)] + [mp.mpf(0)]*(K-1)
    for k in range(1, K):
        term = [x/k for x in smul(term, b)]
        r = [x+y for x, y in zip(r, term)]
    return [x*mp.exp(a[0]) for x in r]
def varpi(z, Nt, theta=False):
    lz = mp.log(z)
    tot = [mp.mpc(0)]*K
    H1 = [mp.mpf(0)]*K  # running sums sum_k (6/k)^m and sum_k (1/k)^m
    S6 = [mp.mpf(0)]*K; S1 = [mp.mpf(0)]*K
    logA0 = mp.mpf(0)
    for n in range(Nt):
        if n > 0:
            for k in range(6*n-5, 6*n+1):
                logA0 += mp.log(k)
                for m in range(1, K): S6[m] += (mp.mpf(6)/k)**m
            logA0 -= 6*mp.log(n)
            for m in range(1, K): S1[m] += (mp.mpf(1)/n)**m
        la = [logA0 + n*lz] + [(-1)**(m+1)*(S6[m]-6*S1[m])/m + (lz if m == 1 else 0) for m in range(1, K)]
        t = sexp(la)
        if theta: t = smul(t, [mp.mpf(n), mp.mpf(1)] + [mp.mpf(0)]*(K-2))
        tot = [x+y for x, y in zip(tot, t)]
    return tot
def G(s):
    f = lambda e: mp.gamma(1 + s*2j*mp.pi*e)**6/mp.gamma(1 + s*12j*mp.pi*e)
    return mp.taylor(f, 0, K-1)
def periods(z, s, Nt, theta=False):
    gw = smul(G(s), varpi(z, Nt, theta))
    return [(2j*mp.pi)**j*gw[4-j] for j in range(5)]
zc = mp.mpf(6)**-6
for s in (1, -1):
    # approach conifold: evaluate at z = zc*(1-delta) for small delta, Pi_0 should behave like delta^(3/2)
    vals = []
    for delta in (mp.mpf('1e-2'), mp.mpf('1e-3')):
        P = periods(zc*(1-delta), s, 4000)
        vals.append(P[0])
    print('s=%+d  Pi_0 near conifold (delta=1e-2,1e-3):' % s, mp.nstr(vals[0], 6), mp.nstr(vals[1], 6))
s = int(sys.argv[1]) if len(sys.argv) > 1 else 1
z = mp.mpf(10)**-6
P = periods(z, s, 60); TP = periods(z, s, 60, theta=True)
M = mp.matrix([[mp.re(x) for x in P], [mp.im(x) for x in P], [mp.re(x) for x in TP], [mp.im(x) for x in TP]])
U, Sv, V = mp.svd_r(M)
print('singular values:', [mp.nstr(x, 5) for x in Sv])
ker = [V[4, j] for j in range(5)]
piv = max(range(5), key=lambda j: abs(ker[j])); ker = [x/ker[piv] for x in ker]
print('kernel (normalized):', [mp.nstr(x, 25) for x in ker])
rel = mp.pslq(ker, maxcoeff=10**6, maxsteps=10**6)
print('pslq integer relation among kernel coords? ->', rel)
# rational line test: identify each ratio
for j in range(5): print(j, mp.identify(ker[j], tol=mp.mpf(10)**-40))
