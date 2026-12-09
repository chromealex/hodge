"""Есть ли рациональный класс Ходжа в V(X_w) при данном рациональном w (в т.ч. w < 0)?
Через Γ-ряд y(w,x) = Σ_n Γ(6(n+x)+1)/Γ(n+x+1)^6 (-1)^n... |w/6^6|^{n+x} (знак: w^{n+x} = (−1)^n |w|^{n+x} e^{iπx},
множитель e^{iπx} поглощается рациональной заменой ℓ). Периоды по рациональным циклам: Σ_k ℓ_k (iπ)^{-k} c_k(f), ℓ ∈ Q^5.
Класс Ходжа v ⇔ ∃ рациональный ℓ ≠ 0: обнуляет f = y и f = θy. Чётная часть: (c0, −c2/π², c4/π⁴)·(ℓ0,ℓ2,ℓ4) = 0,
нечётная: (c1/π, −c3/π³)·(ℓ1,ℓ3) = 0. Ищем ядро и проверяем рациональность (PSLQ)."""
import sys, mpmath as mp
mp.mp.dps = 60
def coeffs(w, d):
    sgn = -1 if w < 0 else 1; aw = abs(w)
    def f(x):
        s = 0
        for n in range(200):
            m = n + x
            t = mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) + m*mp.log(aw/6**6))*m**d*(sgn**n)
            s += t
            if n > 10 and abs(t) < mp.mpf(10)**(-75): break
        return s
    return [t/mp.factorial(k) for k, t in enumerate(mp.diffs(f, 0, 4))]
def test(w, name):
    c0, c1 = coeffs(w, 0), coeffs(w, 1)
    pi = mp.pi
    E = mp.matrix([[c[0], -c[2]/pi**2, c[4]/pi**4] for c in (c0, c1)])
    # ядро 2x3: векторное произведение строк
    r1, r2 = [E[0, j] for j in range(3)], [E[1, j] for j in range(3)]
    k = [r1[1]*r2[2]-r1[2]*r2[1], r1[2]*r2[0]-r1[0]*r2[2], r1[0]*r2[1]-r1[1]*r2[0]]
    k = [t/k[2] for t in k]
    rel = [mp.pslq([k[i], 1], maxcoeff=10**8, maxsteps=10**6) for i in range(2)]
    O = mp.matrix([[c[1]/pi, -c[3]/pi**3] for c in (c0, c1)])
    print('%-22s even kernel (l0:l2:l4) = (%s : %s : 1)   rational? %s   odd det = %s' % (
        name, mp.nstr(k[0], 30), mp.nstr(k[1], 30), rel, mp.nstr(mp.det(O), 5)))
if __name__ == '__main__':
    F = mp.mpf
    test((F(3)/5)**6, 'w=(3/5)^6')
    test(-(F(3)/4)**6, 'w=-(3/4)^6')
    test(-(F(3)/4)**6*F('1.01'), 'control -(3/4)^6*1.01')
    test(-(F(2)/3)**6, 'control -(2/3)^6')
    test(-F(1)/80**3, 'w=-1/80^3 (DPVZ #13)')
    test(-F(1)/80**3*F('1.01'), 'control -1/80^3*1.01')
