"""Минимальная форма условия Ходжа для v = (0,1,-15,6,1): <v,Ω> = <v,θΩ> = 0.
Через Γ-ряд y(w,x) = Σ Γ(6(n+x)+1)/Γ(n+x+1)^6 (w/6^6)^{n+x}, коэффициенты c_k(f) при x^k:
   ℓ = vᵀR⁻¹ = (126, 0, 171/4, 0, 27/4)  ⇒  (H_d): 56 c_0 − (19/π²) c_2 + (3/π⁴) c_4 = 0  для f = θ^d y, d = 0, 1.
Проверка численно (и контроль: при соседнем w тождество ложно)."""
import mpmath as mp
mp.mp.dps = 50
def yth(w, x, d):
    s = 0
    for n in range(80):
        m = n + x
        s += mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) + m*mp.log(w/6**6))*m**d
    return s
for w in [(mp.mpf(3)/5)**6, (mp.mpf(3)/5)**6*mp.mpf('1.01')]:
    for d in (0, 1):
        c = [t/mp.factorial(k) for k, t in enumerate(mp.diffs(lambda x: yth(w, x, d), 0, 4))]
        H = 56*c[0] - 19*c[2]/mp.pi**2 + 3*c[4]/mp.pi**4
        print('w=%s d=%d  H=%s   (|c0|=%s)' % (mp.nstr(w, 8), d, mp.nstr(H, 5), mp.nstr(c[0], 5)))
