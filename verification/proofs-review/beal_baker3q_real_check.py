"""Own check of BAKER3Q sec.11 (real two-log form): Laurent 2008 Thm 2 (formula as quoted in the literature,
written from the standard statement, not from branch code), heights, k=0 Liouville bound."""
from mpmath import mp, mpf, sqrt, log, cbrt
mp.dps = 40
th = cbrt(2); eps = 1 + th + th**2
le = log(eps)
cup = log(3*th)
def laurent(rho, mu, a1, a2, h):
    sig = (1 + 2*mu - mu**2)/2; lam = sig*log(rho)
    H = h/lam + 1/sig; om = 2*(1 + sqrt(1 + 1/(4*H**2))); thL = sqrt(1 + 1/(4*H**2)) + 1/(2*H)
    C = mu/(lam**3*sig)*(om/6 + sqrt(om**2/9 + 8*lam*om**(mpf(5)/4)*thL**(mpf(1)/4)/(3*sqrt(a1*a2)*sqrt(H))
                                      + mpf(4)/3*(1/a1 + 1/a2)*lam*om/H)/2)**2
    Cp = sqrt(C*sig*om*thL/(lam**3*mu))
    G = h + lam/sig
    return C, Cp, G, om, thL, lam
def qbound(t0, rho, mu, qup):
    rho = mpf(rho); mu = mpf(mu)
    sig = (1 + 2*mu - mu**2)/2; lam = sig*log(rho)
    ae = (rho + 1)*le; cb = mpf(3)/2*(rho + 1)*le; ab = 4*t0 + cb
    D = 3
    h = max(D*(log(qup*(1/ae + mpf(3)/(2*ab))) + log(lam) + mpf('1.75')) + mpf('0.06'), lam, D*log(2)/2)
    assert ae*ab >= lam**2
    C, Cp, G, om, thL, lam = laurent(rho, mu, ae, ab, h)
    q = 3*C*G**2*ae*(4 + cb/t0) + 3*(cup + sqrt(om*thL)*G + log(Cp*G**2*ae*ab))/t0
    return q, ae, h, C, Cp
for t0, rho, mu, q0 in [(log(mpf(10)**5), '11.3', '0.572', mpf('1.788175e9')), (log(mpf(5)), '7.15', '0.568', mpf('1.788175e9'))]:
    qup = q0
    for it in range(30):
        qn = qbound(t0, rho, mu, qup)[0]
        if qn >= qup - 1e-9: break
        qup = qn
    q, ae, h, C, Cp = qbound(t0, rho, mu, qup)
    print('t0=%.4f rho=%s mu=%s: q < %.2f  a_e=%.4f h=%.4f C0=%.6f C0p=%.6f' % (t0, rho, mu, q, ae, h, C, Cp))
    # monotonicity in t for fixed h (sample)
    print('  c_up=%.7f log eps=%.6f' % (cup, le))
# k=0 Liouville
for t0 in (log(5), log(mpf(10)**5)):
    print('k=0: q <= %.2f' % (6 + 3*(cup + 4*log(2) + log(1.5))/t0))
