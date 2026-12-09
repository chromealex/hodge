"""Проверка структуры ε-деформации ROW12: G(ε) =? 3375 * Y_ε(u)^T M_* Y_ε(u) + O(ε^3),
Y_ε = (F_ε, θF_ε, θ²F_ε)(u), F_ε(q) = Σ a_{n+ε} q^{n+ε}, M_* — матрица вычета (ROW12, ур. residue-matrix)."""
import mpmath as mp
mp.mp.dps = 50
u = mp.mpf(27)/125
Ms = [[mp.mpf(-1)/750, mp.mpf(1)/150, mp.mpf(98)/1125], [mp.mpf(1)/150, mp.mpf(98)/1125, 0], [mp.mpf(98)/1125, 0, 0]]
def a(m): return mp.exp(mp.loggamma(6*m+1) - mp.loggamma(3*m+1) - 3*mp.loggamma(m+1) - m*mp.log(1728))
def Yeps(e):
    Y = [mp.mpf(0)]*3
    for n in range(250):
        m = n + e; t = a(m)*u**m
        for d in range(3): Y[d] += t*m**d
    return Y
def bres(e):
    Y = Yeps(e)
    return 3375*sum(Ms[i][j]*Y[i]*Y[j] for i in range(3) for j in range(3))
def G(e):
    s = 0
    for n in range(60):
        m = n + e
        s += mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) - 6*m*mp.log(10))*(532*m*m+126*m+9)
    return s
base = 375/(4*mp.pi**2)
cb = mp.diffs(bres, 0, 5); cg = mp.diffs(G, 0, 5)
for k, (p, q) in enumerate(zip(cb, cg)):
    print(k, 'residue-form:', mp.nstr(p/mp.factorial(k)/base, 22), '  G:', mp.nstr(q/mp.factorial(k)/base, 22),
          '  diff/pi^k:', mp.nstr((p-q)/mp.factorial(k)/base/mp.pi**k, 15))
