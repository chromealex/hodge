import mpmath as mp, sys
mp.mp.dps=50
def gfun(w, x, sgn):
    # sum_n Gamma(6m+1)/Gamma(m+1)^6 * sgn^n * (sgn*w/6^6)^m , m=n+x ; sgn*w ~ positive
    s=0; aw=sgn*w/mp.mpf(6)**6
    for n in range(400):
        m=n+x
        t=mp.exp(mp.loggamma(6*m+1)-6*mp.loggamma(m+1)+m*mp.log(aw))*(sgn**n)
        s+=t
        if n>10 and abs(t)<mp.mpf(10)**(-70): break
    return s
def kernel(w0, sgn):
    def coeffs(d):
        f=lambda x: gfun(w0,x,sgn)  # theta-derivs via m^d: use numeric x-diffs of m^d-weighted? use theta numerically instead
        return None
    # c_k(f) for f=y and f=theta y : theta y = sum m * terms
    def cf(d):
        def f(x):
            s=0; aw=sgn*w0/mp.mpf(6)**6
            for n in range(400):
                m=n+x; t=mp.exp(mp.loggamma(6*m+1)-6*mp.loggamma(m+1)+m*mp.log(aw))*(sgn**n)*m**d
                s+=t
                if n>10 and abs(t)<mp.mpf(10)**(-70): break
            return s
        return [t/mp.factorial(k) for k,t in enumerate(mp.diffs(f,0,4))]
    c0,c1=cf(0),cf(1); pi=mp.pi
    r1=[c0[0],-c0[2]/pi**2,c0[4]/pi**4]; r2=[c1[0],-c1[2]/pi**2,c1[4]/pi**4]
    k=[r1[1]*r2[2]-r1[2]*r2[1], r1[2]*r2[0]-r1[0]*r2[2], r1[0]*r2[1]-r1[1]*r2[0]]
    return [t/k[2] for t in k]
def eta(lam0, w0sign, l):
    # varpi(lam) ∝ sum_k l_k (i pi)^-k c_k(w(lam)) / lam, w=(6/lam)^6, c_k=x-Taylor coeffs of gfun
    pi=mp.pi
    def vp(lam):
        w=(6/lam)**6
        cs=[t/mp.factorial(k) for k,t in enumerate(mp.diffs(lambda x: gfun(w,x,w0sign),0,4))]
        return (l[0]*cs[0] + l[1]*cs[2]/(1j*pi)**2 + l[2]*cs[4]/(1j*pi)**4)/lam
    tay=mp.taylor(vp, lam0, 5, method='quad', radius=abs(lam0)/50)
    return tay
