"""Own check of BAKER3Q sec.12.2 (k = -1): Laurent 2008 Thm 2 (own implementation, as in beal_baker3q_real_check.py)."""
from mpmath import mp, mpf, sqrt, log, cbrt
mp.dps = 40
th = cbrt(2); eps = 1 + th + th**2; le = log(eps); cup = log(3*th)
def bound(t0, rho, mu, qup):
    rho = mpf(rho); mu = mpf(mu); sig = (1 + 2*mu - mu**2)/2; lam = sig*log(rho)
    ae = (rho + 1)*le; cb = (rho + 1)*(3*le + mpf(10)**-200)/1000; ab = 4*t0 + cb
    h = max(3*(log(3/ab + qup/ae) + log(lam) + mpf('1.75')) + mpf('0.06'), lam, 3*log(2)/2)
    assert ae*ab >= lam**2
    H = h/lam + 1/sig; om = 2*(1 + sqrt(1 + 1/(4*H**2))); thL = sqrt(1 + 1/(4*H**2)) + 1/(2*H)
    C = mu/(lam**3*sig)*(om/6 + sqrt(om**2/9 + 8*lam*om**(mpf(5)/4)*thL**(mpf(1)/4)/(3*sqrt(ae*ab)*sqrt(H)) + mpf(4)/3*(1/ae + 1/ab)*lam*om/H)/2)**2
    Cp = sqrt(C*sig*om*thL/(lam**3*mu)); G = h + lam/sig
    q = 3*C*G**2*ae*(4 + cb/t0) + 3*(cup + sqrt(om*thL)*G + log(Cp*G**2*ae*ab))/t0
    return q, ae, h, C
for t0, rho, mu, q0 in [(log(mpf(10)**5), '27.56', '0.555', 41338), (log(mpf(5)), '24.4', '0.487', 159486), (log(mpf(10)**12), '27.56', '0.555', 19921)]:
    qup = mpf(q0)
    for _ in range(40):
        qn = bound(t0, rho, mu, qup)[0]
        if qn >= qup - mpf('1e-9'): break
        qup = qn
    q, ae, h, C = bound(t0, rho, mu, qup)
    print('t0=%.3f rho=%s mu=%s: q < %.2f  a_e=%.4f h=%.4f C0=%.7f' % (t0, rho, mu, q, ae, h, C))
