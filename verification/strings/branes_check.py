"""Double zero of the Gamma-class central charge of explicit K-classes E on the sextic fourfold
(mirror side) at the three Guillera points.  Z_E(w) = sum_k l_k (i pi)^{-k} c_k(w),
P(u) = 16 ch(E) Td(X) = sum_k 2^k l_k u^{4-k},  Td = 1 + 5/4 u^2 + 1/3 u^4,  c_k = Taylor coeffs in x of
F(w,x) = sum_n Gamma(6(n+x)+1)/Gamma(n+x+1)^6 (w/6^6)^{n+x}   (w^{x} = |w|^x e^{i pi x} for w<0).
K-basis: O_X, O_D (D=X∩P^4), O_S (S=X∩P^3), O_l (line), O_pt ; H^4 = 6 pt, H^3 = 6 l."""
import mpmath as mp
mp.mp.dps = 50
R = mp.mpf
def ch_basis():
    # coefficients of 1,H,H^2,H^3,H^4
    return {'O': [1,0,0,0,0], 'D': [0,1,R(-1)/2,R(1)/6,R(-1)/24], 'S': [0,0,1,-1,R(7)/12],
            'l': [0,0,0,R(1)/6,R(1)/6], 'pt': [0,0,0,0,R(1)/6]}
def ch_of(E):
    B = ch_basis(); return [sum(E.get(k,0)*B[k][i] for k in B) for i in range(5)]
def mul(a, b): return [sum(a[i]*b[k-i] for i in range(k+1)) for k in range(5)]
TD = [1,0,R(5)/4,0,R(1)/3]
def chi(E, F):  # Mukai pairing int ch(E^v) ch(F) Td,  int H^4 = 6
    a = ch_of(E); av = [a[i]*(-1)**i for i in range(5)]
    return 6*mul(mul(av, ch_of(F)), TD)[4]
def coeffs(w, d, N=600):
    aw = abs(w); ph = 1j*mp.pi if w < 0 else 0
    def f(x):
        s = 0
        for n in range(N):
            m = n + x
            t = mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) + m*mp.log(aw/6**6) + x*ph)*m**d*((-1)**n if w < 0 else 1)
            s += t
            if n > 20 and abs(t) < mp.mpf(10)**(-60): break
        return s
    return [t/mp.factorial(k) for k, t in enumerate(mp.diffs(f, 0, 4))]
def Z(E, c):
    P = [16*t for t in mul(ch_of(E), TD)]
    l = [P[4-k]/2**k for k in range(5)]
    return sum(l[k]*(1j*mp.pi)**(-k)*c[k] for k in range(5))
pts = [((R(3)/5)**6, 'w=(3/5)^6  psi=5/3', {'O':3,'S':1,'l':6,'pt':-2}),
       (-(R(3)/4)**6, 'w=-(3/4)^6', {'O':12,'D':-6,'S':1,'l':3,'pt':10}),
       (-R(1)/80**3, 'w=-1/80^3', {'O':4,'D':-2,'S':7,'l':21,'pt':126})]
if __name__ == '__main__':
    print('chi(O,O)=', chi({'O':1},{'O':1}), ' chi(pt,O)=', chi({'pt':1},{'O':1}))
    for w, name, E in pts:
        c0, c1, c2 = coeffs(w,0), coeffs(w,1), coeffs(w,2)
        z0, z1, z2 = Z(E,c0), Z(E,c1), Z(E,c2)
        q = chi(E,E)
        print('%-20s E=%s  chi(E,E)=%s  chi/6=%s  |Z|=%s |thZ|=%s |th^2Z|=%s' % (name, E, q, q/6,
              mp.nstr(abs(z0),3), mp.nstr(abs(z1),3), mp.nstr(abs(z2),5)))
