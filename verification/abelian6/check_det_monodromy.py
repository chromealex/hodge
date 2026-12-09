"""Base change for AB6-004: det of the rank-2 hypergeometric system H^1_j(C_t), C_t: y^5 = x(x-1)(x-t).
Claim: Wronskian W(t) of two period integrals of x^{-j/5}(x-1)^{-j/5}(x-t)^{-j/5} dx equals c*(t(t-1))^{-2j/5},
so M_j = wedge^2 H^1_j is the Kummer local system (t(t-1))^{-2j/5} (x) const, killed by base change z^5 = t(t-1).
Numerical check for real t > 1, j = 1, 2 (real branches)."""
import mpmath as mp
mp.mp.dps = 30
def periods(t, j):
    a = mp.mpf(j) / 5
    # cycles [0,1] and [1,t], rescaled to [0,1] so that t enters smoothly; derivative by mp.diff
    F = lambda T: mp.quad(lambda x: (x * (1 - x) * (T - x)) ** (-a), [0, 1])
    G = lambda T: (T - 1) ** (1 - 2 * a) * mp.quad(lambda v: ((1 + (T - 1) * v) * v * (1 - v)) ** (-a), [0, 1])
    return F(t) * mp.diff(G, t) - mp.diff(F, t) * G(t)
for j in (1, 2):
    vals = [periods(mp.mpf(t), j) * (t * (t - 1)) ** (mp.mpf(2 * j) / 5) for t in (1.5, 2, 3, 7, 20)]
    print(j, [mp.nstr(v, 12) for v in vals])
    assert max(abs(v / vals[0] - 1) for v in vals) < 1e-10
print('OK: det H^1_j ~ (t(t-1))^(-2j/5); base change z^5 = t(t-1) trivializes M')
