"""Периодный тест рационального класса Ходжа в 5-мерном HGM веса 4 (α = {1/2} ∪ S, β = 0) в точке z (|z|<1).
Обобщение verification/missing-lemma/cycle/hodge_point_test.py (там α секстики). Γ-нормированный ряд Фробениуса
y(z,x) = Σ_n Π_j Γ(α_j+n+x)/Γ(1+n+x)^5 · |z|^{n+x} (−1)^n [z<0]. Периоды рациональных циклов: Σ_k ℓ_k (iπ)^{-k} c_k(f),
f = y, θy. Класс Ходжа ⇔ рациональное ненулевое ℓ из ядра. Чётное ядро (ℓ0:ℓ2:ℓ4) проверяем PSLQ."""
import sys, mpmath as mp
mp.mp.dps = 70
def coeffs(al, z, d):
    sgn = -1 if z < 0 else 1; az = abs(z)
    def f(x):
        s = 0; n = 0
        while True:
            m = n + x
            t = mp.exp(sum(mp.loggamma(a+m) for a in al) - 5*mp.loggamma(m+1) + m*mp.log(az))*m**d*(sgn**n)
            s += t; n += 1
            if n > 20 and abs(t) < mp.mpf(10)**(-85): break
            if n > 20000: raise RuntimeError('slow convergence')
        return s
    return [t/mp.factorial(k) for k, t in enumerate(mp.diffs(f, 0, 4))]
def test(al, z, name):
    c0, c1 = coeffs(al, z, 0), coeffs(al, z, 1)
    pi = mp.pi
    r1, r2 = [[c[0], -c[2]/pi**2, c[4]/pi**4] for c in (c0, c1)]
    k = [r1[1]*r2[2]-r1[2]*r2[1], r1[2]*r2[0]-r1[0]*r2[2], r1[0]*r2[1]-r1[1]*r2[0]]
    k = [t/k[2] for t in k]
    rel = mp.pslq([k[0], k[1], 1], maxcoeff=10**9, maxsteps=10**6)
    O = mp.matrix([[c[1]/pi, -c[3]/pi**3] for c in (c0, c1)])
    res = None
    if rel:
        # проверка: невязка с найденным целым вектором
        res = abs(rel[0]*k[0]+rel[1]*k[1]+rel[2])
    print('%-34s kernel (l0:l2:l4)=(%s : %s : 1)  PSLQ %s  resid %s  odd det %s' % (
        name, mp.nstr(k[0], 25), mp.nstr(k[1], 25), rel, mp.nstr(res, 3) if res is not None else '-', mp.nstr(mp.det(O), 4)), flush=True)
    return rel
F = mp.mpf
G = {13: [F(1)/2, F(1)/3, F(2)/3, F(1)/6, F(5)/6], 12: [F(1)/2, F(1)/3, F(2)/3, F(1)/4, F(3)/4],
     9: [F(1)/2]*3+[F(1)/3, F(2)/3], 10: [F(1)/2]*3+[F(1)/4, F(3)/4], 3: [F(1)/2]*5, 7: [F(1)/2, F(1)/8, F(3)/8, F(5)/8, F(7)/8]}
if __name__ == '__main__':
    for k, z, nm in [(13, (F(3)/5)**6, 'G13 z=(3/5)^6 DPVZ12'), (13, F(4)/729, 'G13 z=4/729 NEW?'), (13, F(4)/729*F('1.001'), 'control'),
                     (12, -F(1)/48, 'G12 z=-1/48 DPVZ9'), (12, F(16)/27, 'G12 z=16/27 NEW?'), (12, F(16)/27*F('0.999'), 'control'),
                     (9, F(27)/64, 'G9 z=27/64 DPVZ5'), (10, F(1)/16, 'G10 z=1/16 DPVZ8'), (3, -F(1)/4, 'G3 z=-1/4 DPVZ1'), (7, F(1)/2401, 'G7 z=1/7^4 DPVZ15')]:
        test(G[k], z, nm)
