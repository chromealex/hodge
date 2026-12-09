"""Что за структура в точках с Q(√-3)? Считаем полную матрицу: строки f = y, θy, θ²y (и θ³, θ⁴), столбцы — чётные/нечётные базисные периоды.
Ищем рациональные соотношения между столбцами в строках F^3 и F^2."""
import mpmath as mp, sys
from hodge_test import coeffs, G, F
mp.mp.dps = 70
def kern(al, z, name):
    pi = mp.pi
    C = [coeffs(al, z, d) for d in range(5)]
    # строки: f=θ^d y; столбцы: базис (iπ)^{-k} c_k -> вещ. представление: even k: (-1)^{k/2} c_k/π^k ; odd: (-1)^{(k-1)/2} c_k/π^k
    rows = [[(-1)**(k//2)*c[k]/pi**k for k in range(5)] for c in C]
    print(name)
    for d in range(5): print('  row', d, [mp.nstr(x, 12) for x in rows[d]])
    # чётная часть: ядро строк 0,1 (Hodge (2,2)), уже есть. Проверим, лежит ли подпространство F^3 (строки 0,1) в рациональном...
    ev = [[r[0], r[2], r[4]] for r in rows[:2]]
    k = [ev[0][1]*ev[1][2]-ev[0][2]*ev[1][1], ev[0][2]*ev[1][0]-ev[0][0]*ev[1][2], ev[0][0]*ev[1][1]-ev[0][1]*ev[1][0]]
    k = [t/k[2] for t in k]
    print('  even kernel', [mp.nstr(t, 30) for t in k], ' k0 rational?', mp.identify(k[0]), ' k1?', mp.identify(k[1]))
    print('  pslq k0,k1,1:', mp.pslq([k[0], k[1], 1], maxcoeff=10**9, maxsteps=10**6))
    # попытка: k0, k1 в Q(√3) или Q(√-3)-связанных
    for s in [3, 1]:
        r = mp.pslq([k[0], k[0]*mp.sqrt(s), k[1], k[1]*mp.sqrt(s), 1, mp.sqrt(s)], maxcoeff=10**6, maxsteps=10**6) if s != 1 else None
        print('  relations with sqrt', s, r)
    # отношение строк: есть ли рациональный вектор m (чётный), ортогональный ядру: m = rows? -> m ~ comb of rows 0,1
for k, z, nm in [(13, F(4)/729, 'G13 z=4/729'), (12, F(16)/27, 'G12 z=16/27')]:
    kern(G[k], z, nm)
