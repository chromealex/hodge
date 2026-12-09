"""Ищем формулы рамануджановского типа Σ (α)_n/n!^5 (a+bn) z^n = Γ-значение (аналог Σ(−1)^n(4n+1)(1/2)_n^5/n!^5 = 2/Γ(3/4)^4)
в CM-точках расщепления: G13 z=4/729, G12 z=16/27 (поле Q(√−3)), контроль G3 z=−1 (Рамануджан, Q(i))."""
import mpmath as mp
mp.mp.dps = 60
def F(al, z, d):
    s = 0; t = mp.mpf(1); n = 0
    while True:
        s += t*mp.mpf(n)**d if n else (t if d == 0 else 0)
        n += 1
        t *= mp.fprod([(a+n-1) for a in al])/mp.mpf(n)**5*z
        if n > 30 and abs(t) < mp.mpf(10)**(-65): break
        if n > 200000: break
    return s
G3 = mp.gamma(mp.mpf(1)/3); G4 = mp.gamma(mp.mpf(1)/4); pi = mp.pi
def run(name, al, z, consts):
    f0, f1 = F(al, z, 0), F(al, z, 1)
    for cn, c in consts:
        r = mp.pslq([f0, f1, c], maxcoeff=10**7, maxsteps=10**6)
        print(name, cn, r)
h = mp.mpf(1)/2
run('G3 z=-1/4 (DPVZ, 1/pi^2 test)', [h]*5, -mp.mpf(1)/4, [('1/pi^2', 1/pi**2)])
cands = [('G(1/3)^%d/pi^%d' % (a, b), G3**a/pi**b) for a in (3, 6, 9, 12, 18) for b in range(0, 9)]
run('G13 z=4/729', [h, mp.mpf(1)/3, mp.mpf(2)/3, mp.mpf(1)/6, mp.mpf(5)/6], mp.mpf(4)/729, cands + [('sqrt3*'+n, c*mp.sqrt(3)) for n, c in cands])
run('G12 z=16/27', [h, mp.mpf(1)/3, mp.mpf(2)/3, mp.mpf(1)/4, mp.mpf(3)/4], mp.mpf(16)/27, cands + [('sqrt3*'+n, c*mp.sqrt(3)) for n, c in cands])
