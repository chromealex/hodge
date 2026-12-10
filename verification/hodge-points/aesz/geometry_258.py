"""AESZ 258: geometric realisation and algebraicity of the CM involution (exact checks, sympy).

Run: python3 geometry_258.py   (about 1 minute)
Checks (all exact):
 (1) a_n = C(2n,n)^2 * sum_k C(2n,2k) C(2k,k)^2 16^(n-k)  = f_{2n} g_{2n}, for ALL n:
     f(t)=sum C(2n,n)^2 t^(2n), g(t)=(1-4t)^(-1) f(t/(1-4t)); the AESZ-258 recurrence is
     verified on the sequence f_{2n}g_{2n} symbolically in n (2x2 transfer matrices).
 (2) g satisfies t^2(4t-1)(8t-1)g''+t(96t^2-24t+1)g'+4t(8t-1)g=0 (derived from Legendre).
 (3) symmetries: y(t) -> t^-1 y(1/(16t)) preserves the f-ODE, y(t) -> t^-1 y(1/(32t)) preserves the g-ODE.
 (4) sigma(z,w)=(Mz,Mw), M(z)=i(z-i)/(z+i): H(Mz,Mw)=16/H(z,w), H=(z+1/z)(w+1/w).
 (5) j(E_mu), E_mu: zw=mu(z^2+1)(w^2+1); with nu=4mu, nu'=(nu+1)/(nu-1): Phi_2(j(nu),j(nu'))=0.
"""
import sympy as sp
from math import comb

X, n, t, z, w, m = sp.symbols('X n t z w m')
P = [X**4, -80-704*X-2496*X**2-3584*X**3-256*X**4,
     180224+1081344*X+1966080*X**2-786432*X**3-786432*X**4,
     20971520+201326592*X+654311424*X**2+805306368*X**3-67108864*X**4,
     4294967296*(2*X+1)**4]

# (1) numeric agreement for small n, then symbolic proof for all n
def aesz(N):
    Pc = [sp.Poly(p, X).all_coeffs()[::-1] for p in P]
    ev = lambda j, k: sum(int(c)*k**e for e, c in enumerate(Pc[j]))
    A = [1]
    for k in range(1, N):
        s = sum(ev(j, k-j)*A[k-j] for j in range(1, 5) if k-j >= 0)
        q, r = divmod(-s, ev(0, k)); assert r == 0; A.append(q)
    return A
A = aesz(60)
binsum = [comb(2*k, k)**2*sum(comb(2*k, 2*j)*comb(2*j, j)**2*16**(k-j) for j in range(k+1)) for k in range(60)]
assert A == binsum
fm = lambda k: comb(k, k//2)**2 if k % 2 == 0 else 0
gm = lambda k: sum(comb(k, j)*4**(k-j)*fm(j) for j in range(k+1))
assert all(A[k] == fm(2*k)*gm(2*k) for k in range(60))
# g recurrence: k^2 g_k = (12k^2-12k+4) g_{k-1} - 32(k-1)^2 g_{k-2}
assert all(k*k*gm(k) == (12*k*k-12*k+4)*gm(k-1)-32*(k-1)**2*gm(k-2) for k in range(2, 80))
Am = lambda k: sp.Matrix([[(12*k**2-12*k+4)/k**2, -32*(k-1)**2/k**2], [1, 0]])
R = lambda k: 16*(2*k-1)**2/(2*k)**2           # f_{2k}/f_{2k-2}
C = lambda k: R(k)*Am(2*k)*Am(2*k-1)           # U_k = C(k) U_{k-1}, U_k = f_{2k}(g_{2k}, g_{2k-1})
e1 = sp.Matrix([[1, 0]])
tot = sp.zeros(1, 2)
for j in range(5):
    prod = sp.eye(2)
    for i in range(j, 4):
        prod = prod*C(n-i)
    tot += P[j].subs(X, n-j)*e1*prod
tot = tot.applyfunc(lambda e: sp.simplify(sp.together(e)))
assert tot == sp.zeros(1, 2)
print('(1) AESZ-258 recurrence holds for f_{2n} g_{2n} identically in n; initial terms agree => a_n = f_{2n} g_{2n}')

# (2) g-ODE from Legendre: f-ODE t^2(1-16t^2)f''+t(1-48t^2)f'-16t^2 f=0
y0, y1 = sp.symbols('y0 y1')
def gauge_check(c2, c1, c0, U):
    dU = sp.diff(U, t)
    ypp = -(c1(U)*y1+c0(U)*y0)/c2(U)
    g = 1/t
    Y = g*y0
    Yp = sp.diff(g, t)*y0 + g*y1*dU
    Ypp = sp.diff(g, t, 2)*y0 + 2*sp.diff(g, t)*y1*dU + g*(ypp*dU**2 + y1*sp.diff(U, t, 2))
    return sp.simplify(c2(t)*Ypp + c1(t)*Yp + c0(t)*Y)
f2 = lambda s: s**2*(1-16*s**2); f1 = lambda s: s*(1-48*s**2); f0 = lambda s: -16*s**2
g2 = lambda s: s**2*(4*s-1)*(8*s-1); g1 = lambda s: s*(96*s**2-24*s+1); g0 = lambda s: 4*s*(8*s-1)
gs = sum(gm(k)*t**k for k in range(30))
res = sp.expand(g2(t)*sp.diff(gs, t, 2)+g1(t)*sp.diff(gs, t)+g0(t)*gs)
assert min(sp.Poly(res, t).monoms())[0] >= 30
print('(2) g-ODE annihilates g to order 30 (equivalent to the g recurrence above)')
assert gauge_check(f2, f1, f0, 1/(16*t)) == 0
assert gauge_check(g2, g1, g0, 1/(32*t)) == 0
print('(3) f: y -> t^-1 y(1/(16t)),  g: y -> t^-1 y(1/(32t))  are symmetries; product 1/(16*32)=2^-9')

# (4) sigma
M = lambda s: sp.I*(s-sp.I)/(s+sp.I)
H = lambda a, b: (a+1/a)*(b+1/b)
assert sp.simplify(H(M(z), M(w))*H(z, w) - 16) == 0
assert sp.simplify(M(M(z)) - 1/z) == 0
print('(4) H(Mz,Mw) = 16/H(z,w); sigma^2 = (1/z,1/w) (elliptic involution on fibres: 4 fixed points)')

# (5) Landen 2-isogeny
def jquartic(q, x):
    p = sp.Poly(q, x); a, b, c, d, e = [p.coeff_monomial(x**k) for k in (4, 3, 2, 1, 0)]
    I = 12*a*e-3*b*d+c**2; J = 72*a*c*e+9*b*c*d-27*a*d**2-27*e*b**2-2*c**3
    return sp.factor(1728*4*I**3/(4*I**3-J**2))
jE = jquartic(z**2-4*m**2*(z**2+1)**2, z)      # discriminant in w of zw = m(z^2+1)(w^2+1)
nu = sp.symbols('nu')
j1 = jE.subs(m, nu/4); j2 = jE.subs(m, (nu+1)/(nu-1)/4)
XX, YY = sp.symbols('XX YY')
Phi2 = XX**3+YY**3-XX**2*YY**2+1488*(XX**2*YY+XX*YY**2)-162000*(XX**2+YY**2)+40773375*XX*YY+8748000000*(XX+YY)-157464000000000
assert sp.simplify(Phi2.subs({XX: j1, YY: j2})) == 0
assert sp.simplify(jE - jE.subs(m, 1/(16*m))) == 0
# second factor E'_r = E_{mu(r)}, mu(r)=r/(1-4r); r -> 1/(32r) gives nu -> (nu+1)/(nu-1)
r = sp.symbols('r'); mu = lambda s: s/(1-4*s)
assert sp.simplify(4*mu(1/(32*r)) - (4*mu(r)+1)/(4*mu(r)-1)) == 0
print('(5) j(E_mu)=', jE, '; E_{nu/4} and E_{nu\'/4} are 2-isogenous (Phi_2=0); r->1/(32r) is nu->(nu+1)/(nu-1)')
print('ALL CHECKS PASSED')
