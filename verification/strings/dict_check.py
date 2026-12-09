"""Check K-theory dictionary: period of brane E on mirror sextic fourfold =
 sum_k l_k (i pi)^{-k} c_k(w),  P(u)=sum_k 2^k l_k u^{4-k} = 16 ch(E) Td(X), u=H, Td=1+5/4u^2+1/3u^4.
Test: O_X (ch=1) must vanish at conifold w=1 (period ~ (1-w)^{?} -> 0)."""
import mpmath as mp, sys
mp.mp.dps = 30
def coeffs(w, d, N=4000):
    def f(x):
        s = 0
        for n in range(N):
            m = n + x
            s += mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) + m*mp.log(w/6**6))*m**d
        return s
    return [t/mp.factorial(k) for k, t in enumerate(mp.diffs(f, 0, 4))]
def ell_from_ch(ch):  # ch = (r, a, b) meaning r + a H^2 + b H^4 (odd parts 0)
    r, a, b = ch
    P = [r, 0, a + r*mp.mpf(5)/4, 0, b + a*mp.mpf(5)/4 + r/mp.mpf(3)]  # coeff of u^0..u^4 of ch*Td
    P = [16*t for t in P]
    return [P[4-k]/2**k for k in range(5)]
def Z(ch, c):
    l = ell_from_ch(ch)
    return sum(l[k]*(1j*mp.pi)**(-k)*c[k] for k in range(5))
if __name__ == '__main__':
    for w in [mp.mpf('0.9'), mp.mpf('0.99'), mp.mpf('0.999')]:
        c = coeffs(w, 0, 20000 if w > 0.98 else 3000)
        print('w=', w, ' |Z(O_X)| =', mp.nstr(abs(Z((1,0,0), c)), 8),
              ' |Z(O_pt)| =', mp.nstr(abs(Z((0,0,mp.mpf(1)/6), c)), 8),
              ' |Z(O_S-ish H^2)| =', mp.nstr(abs(Z((0,1,0), c)), 8))
    w = (mp.mpf(3)/5)**6
    E = (3, 1, mp.mpf(5)/4)
    for d in (0, 1, 2):
        print('psi=5/3, theta^%d Z(E) =' % d, mp.nstr(Z(E, coeffs(w, d, 400)), 15))
