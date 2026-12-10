"""Gamma/HMS form of the Hodge class v at the three Guillera points of the sextic block V.
E = sum a_k O_X(k) + b O_pt  (O_X(k): spherical objects = restrictions of Beilinson's exceptional collection on P^5,
mirror to vanishing Lagrangian spheres L_k = M^k delta_con; O_pt: mirror to the SYZ torus T).
Checks: double zero of the Gamma central charge (reuses ../strings/branes_check.py), Mukai pairings
chi(O(k),E), chi(O_pt,E) (= predicted intersection numbers v.L_k, v.T), Bogomolov discriminant."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'strings'))
import mpmath as mp
import branes_check as bc
R = mp.mpf
def chO(k): return [R(k)**i/mp.factorial(i) for i in range(5)]
def chi_ch(a, b):
    av = [a[i]*(-1)**i for i in range(5)]
    return 6*bc.mul(bc.mul(av, b), bc.TD)[4]
def Zch(ch, c):
    P = [16*t for t in bc.mul(ch, bc.TD)]
    l = [P[4-k]/2**k for k in range(5)]
    return sum(l[k]*(1j*mp.pi)**(-k)*c[k] for k in range(5))
PT = [0,0,0,0,R(1)/6]
# (w, name, {k: a_k}, b, scale)  E*scale = sum a_k O(k) + b pt
data = [((R(3)/5)**6, 'psi=5/3', {-1:1, 0:1, 1:1}, 7, 1),
        (-(R(3)/4)**6, 'w=-(3/4)^6', {-2:1, -1:11, 0:11, 1:1}, 29, 2),
        (-R(1)/80**3, 'w=-1/80^3', {-2:7, -1:-3, 0:-3, 1:7}, 315, 2)]
for (w, name, a, b, s), (_, _, Eold) in zip(data, bc.pts):
    ch = [sum(a[k]*chO(k)[i] for k in a) + b*PT[i] for i in range(5)]
    old = [s*t for t in bc.ch_of(Eold)]
    assert all(abs(x-y) < 1e-40 for x, y in zip(ch, old)), (name, ch, old)
    c0, c1, c2 = bc.coeffs(w,0), bc.coeffs(w,1), bc.coeffs(w,2)
    z = [abs(Zch(ch, c)) for c in (c0, c1, c2)]
    print('%-11s %d*E = %s + %d*O_pt   |Z|=%s |thZ|=%s |th^2Z|=%s' % (name, s,
          ' + '.join('%d*O(%d)' % (a[k], k) for k in sorted(a)), b, mp.nstr(z[0],3), mp.nstr(z[1],3), mp.nstr(z[2],5)))
    print('   chi(E,E)*s^2 =', mp.nstr(chi_ch(ch, ch), 8), '  chi(O_pt,E)=rank =', mp.nstr(ch[0], 5),
          '  chi(O(k),E), k=-2..3:', [mp.nstr(chi_ch(chO(k), ch), 6) for k in range(-2, 4)])
    print('   Bogomolov Delta = ch1^2 - 2 ch0 ch2 =', mp.nstr(ch[1]**2 - 2*ch[0]*ch[2], 6), '* H^2')
