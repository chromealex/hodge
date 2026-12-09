"""Задача 3: эндоморфизм Ходжа (RM) у U в точке w = (3/5)^6.
U ~ адамарово произведение F = f_{1/6} * f_{1/3} (АвСЗ) в точке x0 = (s-1)/(s+1), s = sqrt(1-w) = 28 sqrt19/125
(скалярный множитель и замена переменной w <-> x не меняют структуру Ходжа в точке).
Рациональная структура: e = голоморфный период F (инвариантный цикл MUM рационален), затем образы под монодромиями
вокруг x = 1, x = -1 (монодромия рациональна в Q-структуре). Класс Ходжа в Lambda^2: c(Om,Om') = c(Om,Om'') = 0.
"""
import sys, itertools
import mpmath as mp
import sympy as sp
mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 60
from hadamard_op import operator, coeffs
from ode_taylor import ODE, theta_to_D, circle
P = operator()
q = theta_to_D(P, None)
ode = ODE(q, [mp.mpc(0), mp.mpc(1), mp.mpc(-1)])
s = 28*mp.sqrt(19)/125
x0 = (s-1)/(s+1)
print('x0 =', mp.nstr(x0, 30))
# holomorphic solution F and derivatives at x0 from series (exact coefficients)
NC = int(mp.mp.dps/(-mp.log10(abs(x0)))) + 20
c = coeffs(NC)
cm = [mp.mpf(t.numerator)/t.denominator for t in c]
def ser(d):
    return mp.fsum(cm[n]*mp.ff(n, d)*x0**(n-d) for n in range(d, NC))
Y0 = [mp.mpc(ser(d)) for d in range(4)]
print('F(x0) =', mp.nstr(Y0[0], 20))
up = [x0, x0+0.4j, mp.mpf('0.5')+0.4j, mp.mpf('0.5')]
loop1 = up + circle(mp.mpf(1), mp.mpf('0.5'))[1:] + up[::-1][1:]
loopm1 = [x0, mp.mpf('-0.5')] + circle(mp.mpf(-1), mp.mpf('-0.5'))[1:] + [x0]
loop0 = circle(mp.mpf(0), x0, n=24)
def go(loop, Y): return ode.run(loop, Y)
# check: monodromy at 0 fixes F
Yt = go(loop0, Y0); print('|M0 F - F| =', mp.nstr(max(abs(a-b) for a, b in zip(Yt, Y0)), 5))

vecs = {'e': Y0}
vecs['1'] = go(loop1, Y0)
vecs['11'] = go(loop1, vecs['1'])
vecs['01'] = go(loop0, vecs['1'])
vecs['111'] = go(loop1, vecs['11'])
vecs['011'] = go(loop0, vecs['11'])
vecs['101'] = go(loop1, vecs['01'])
names = list(vecs)
import pickle
pickle.dump({k: [mp.nstr(t, mp.mp.dps) for t in v] for k, v in vecs.items()}, open('/Volumes/KINGSTON/Hodge/missing-lemma-results/rm_vecs_%d.pkl' % mp.mp.dps, 'wb'))
print('saved')
