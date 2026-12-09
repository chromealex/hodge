"""x-деформация ряда AG (по Гильере): G(x) = sum_n (6(n+x))!/(n+x)!^6 * P(n+x) * 10^{-6(n+x)}, P(m)=532m^2+126m+9.
Ожидание (если класс v существует): коэффициенты разложения G(x)*4pi^2/375 по x — в Q[pi^2, zeta(3)] с явной структурой.
Это скалярная переформулировка всех пяти тождеств для eta (MUM-фробениусов базис <-> разложение по x)."""
import mpmath as mp
mp.mp.dps = 50
def G(x):
    s = mp.mpf(0)
    for n in range(0, 60):
        m = n + x
        s += mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) - 6*m*mp.log(10))*(532*m*m+126*m+9)
    return s
c = mp.taylor(G, 0, 6, method='step', h=mp.mpf('1e-8')) if False else mp.diffs(G, 0, 6)
c = list(c)
base = 375/(4*mp.pi**2)
for k, d in enumerate(c):
    a = d/mp.factorial(k)/base
    print(k, mp.nstr(a, 30), ' /pi^%d:' % k, mp.nstr(a/mp.pi**k, 25),
          ' identify:', mp.identify(a, ['pi**2', 'zeta(3)', 'pi**4', 'pi*zeta(3)'], tol=mp.mpf(10)**-25))

# x-деформация 1/pi-ряда в CM-точке u = 27/125 (j = 8000) и сравнение (3/4)(L F)^2 с G
u = mp.mpf(27)/125
def LF(x):
    s = mp.mpf(0)
    for n in range(0, 200):
        m = n + x
        a = mp.exp(mp.loggamma(6*m+1) - mp.loggamma(3*m+1) - 3*mp.loggamma(m+1) - m*mp.log(1728) + m*mp.log(u))
        s += a*(3 + 28*m)
    return s
cL = list(mp.diffs(LF, 0, 6))
b1 = 5*mp.sqrt(5)/mp.pi
print('L F(u,x) / (5 sqrt5/pi):')
for k, d in enumerate(cL):
    a = d/mp.factorial(k)/b1
    print(' ', k, mp.nstr(a, 25), ' /pi^k:', mp.nstr(a/mp.pi**k, 20))
H = lambda x: mp.mpf(3)/4*LF(x)**2
cH = list(mp.diffs(H, 0, 6))
print('(3/4)(LF)^2 vs G, coefficients / (375/4pi^2):')
for k in range(7):
    print(' ', k, mp.nstr(cH[k]/mp.factorial(k)/base, 20), mp.nstr(c[k]/mp.factorial(k)/base, 20))
