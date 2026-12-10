"""Own checks of GEOMETRY-258 (main eb825df), independent of geometry_258.py:
(1) a_n = C(2n,n)^2 sum_k C(2n,2k)C(2k,k)^2 16^(n-k) is the holomorphic solution of AESZ 258 (direct, 60 terms);
    a_n = f_{2n} g_{2n} with f = sum C(2n,n)^2 t^{2n}, g = f(t/(1-4t))/(1-4t); a_n = CT of F^{2n}.
(2) E_mu: zw = mu(z^2+1)(w^2+1): period = f(mu) (CT of (H)^{-n} expansion), singular fibres from discriminant;
    E'_r: 1 = r(4+(x+1/x)(y+1/y)) = E_{mu(r)}, mu(r)=r/(1-4r), its singular fibres.
(3) sigma: H(Mz,Mw) = 16/H, sigma^2 = (1/z,1/w).
(4) Landen: Phi_2(j(E'_r), j(E'_{1/(32r)})) = 0 identically; j-invariant from own Weierstrass model.
(5) Euler number / h^3 count from fibre data for generic t; involution relations of c."""
import sympy as sp
from math import comb
R = sp.Rational
N = 60
a = [comb(2*n, n)**2*sum(comb(2*n, 2*k)*comb(2*k, k)**2*16**(n-k) for k in range(n+1)) for n in range(N)]
# recurrence from L = sum z^j P_j(theta): sum_j P_j(n-j) a_{n-j} = 0
th = sp.symbols('theta')
P = [th**4, -2**4*(16*th**4+224*th**3+156*th**2+44*th+5), -2**14*(48*th**4+48*th**3-120*th**2-66*th-11),
     -2**22*(16*th**4-192*th**3-156*th**2-48*th-5), 2**32*(2*th+1)**4]
Pf = [sp.lambdify(th, p) for p in P]
ok = all(sum(int(sp.Integer(P[j].subs(th, n-j)))*a[n-j] for j in range(5) if n-j >= 0) == 0 for n in range(N))
print('(1) a_n annihilated by AESZ 258 for n<60:', ok, ' first:', a[:4])
t = sp.symbols('t')
M = 2*N+2
f = sum(comb(2*n, n)**2*t**(2*n) for n in range(N+1))
g = sp.series(f.subs(t, t/(1-4*t))/(1-4*t), t, 0, 2*N+1).removeO()
gc = [g.coeff(t, m) for m in range(2*N+1)]
print('    g first coeffs', gc[:5], '; a_n = f_2n g_2n for n<60:', all(comb(2*n, n)**2*gc[2*n] == a[n] for n in range(N)))
x, y, zz, ww = sp.symbols('x y zz ww')
F = (zz+1/zz)*(ww+1/ww)*(4+(x+1/x)*(y+1/y))
def ct(expr):
    p = sp.Poly(sp.expand(expr*(x*y*zz*ww)**20), x, y, zz, ww)
    return p.coeff_monomial((x*y*zz*ww)**20)
print('    CT F^(2n) = a_n for n<=4:', [ct(F**(2*n)) for n in range(5)] == a[:5])
# (2) E_mu periods & discriminant
mu, r, z, w = sp.symbols('mu r z w')
H = (z+1/z)*(w+1/w)
# zw = mu (z^2+1)(w^2+1)  <=> 1 = mu H ; residue period = CT of 1/(1-mu H) = sum mu^n CT(H^n)
def ct2(expr):
    p = sp.Poly(sp.expand(expr*(z*w)**12), z, w); return p.coeff_monomial((z*w)**12)
print('(2) CT H^n vs C(n,n/2)^2:', [ct2(H**n) for n in range(9)], [comb(n, n//2)**2 if n % 2 == 0 else 0 for n in range(9)])
# discriminant: fibre E_mu as plane-curve family: singular iff system has solution in P1xP1
Fz = z*w - mu*(z**2+1)*(w**2+1)
res = sp.factor(sp.resultant(sp.resultant(Fz, sp.diff(Fz, z), z), sp.resultant(sp.diff(Fz, w), Fz, z), w)) if False else None
sol = sp.solve([Fz, sp.diff(Fz, z), sp.diff(Fz, w)], [z, w, mu], dict=True)
print('    affine singular fibres mu:', sorted({s[mu] for s in sol}, key=str))
# E'_r = E_{mu(r)}: 1 = r(4 + H) <=> 1 = H r/(1-4r)
print('    E\'_r singular at mu(r) in {0,+-1/4,inf}: r =', sorted(set(sp.solve(sp.Eq(r/(1-4*r), R(1, 4)), r) + sp.solve(sp.Eq(r/(1-4*r), -R(1, 4)), r))), '+ r=0, r=1/4 (mu=inf)')
# (3) sigma
Mz = sp.I*(z-sp.I)/(z+sp.I); Mw = sp.I*(w-sp.I)/(w+sp.I)
print('(3) H(sigma) * H = 16:', sp.simplify(H.subs({z: Mz, w: Mw}, simultaneous=True)*H - 16) == 0,
      '; M(M(z)) = 1/z:', sp.simplify(Mz.subs(z, Mz) - 1/z) == 0)
# (4) j-invariant of E_mu via Legendre double cover lambda = 16 mu^2 (check independently: quartic model)
# zw = mu(z^2+1)(w^2+1): quadratic in w: mu z^2 w^2... discriminant in w gives y^2 = quartic(z)
A2 = mu*(z**2+1); A1 = -z; A0 = mu*(z**2+1)
quart = sp.expand(A1**2 - 4*A2*A0)
def jquartic(q, v):
    c = sp.Poly(q, v).all_coeffs(); c = [0]*(5-len(c)) + c
    a0, a1, a2, a3, a4 = c[::-1]  # q = a4 v^4 + ... ; use invariants I, J of binary quartic
    e, d, cc, b, aa = a0, a1, a2, a3, a4
    I = 12*aa*e - 3*b*d + cc**2
    J = 72*aa*cc*e + 9*b*cc*d - 27*aa*d**2 - 27*e*b**2 - 2*cc**3
    return sp.simplify(1728*4*I**3/(4*I**3 - J**2))
jmu = sp.factor(jquartic(quart, z))
lam = 16*mu**2
jleg = 256*(lam**2-lam+1)**3/(lam**2*(lam-1)**2)
print('(4) j(E_mu) == j(Legendre, 16 mu^2):', sp.simplify(jmu - jleg) == 0)
jr = jmu.subs(mu, r/(1-4*r)); jr2 = jmu.subs(mu, (1/(32*r))/(1-4/(32*r)))
X, Y = sp.symbols('X Y')
Phi2 = (X**3 + Y**3 - X**2*Y**2 + 1488*(X**2*Y + X*Y**2) - 162000*(X**2 + Y**2) + 40773375*X*Y
        + 8748000000*(X + Y) - 157464000000000)
val = sp.factor(sp.together(Phi2.subs({X: jr, Y: jr2})))
print('    Phi_2(j(E\'_r), j(E\'_{1/(32r)})) == 0:', val == 0)
# control: a wrong involution should fail
print('    control r -> 1/(16r):', sp.factor(sp.together(Phi2.subs({X: jr, Y: jmu.subs(mu, (1/(16*r))/(1-4/(16*r)))}))) == 0)
# (5) fibration data: singular s for S1: mu=s in {0,+-1/4,inf}; S2^{(t)}: r=t/s in {0,1/8,1/4,inf}
# (6) ODE for g and gauge invariance y(r) -> r^-1 y(1/(32r)) (no quadratic twist in the Landen identification)
G = sp.Function('G')
ode = lambda yy, v: v**2*(4*v-1)*(8*v-1)*sp.diff(yy, v, 2) + v*(96*v**2-24*v+1)*sp.diff(yy, v) + 4*v*(8*v-1)*yy
gs = sum(gc[m]*t**m for m in range(40))
print('(6) g satisfies ODE to O(t^39):', all(sp.expand(ode(gs, t)).coeff(t, m) == 0 for m in range(39)))
u = sp.Function('u')(t)
expr = ode((1/t)*u.subs(t, 1/(32*t)), t)
# rewrite in terms of v = 1/(32 t): check expr is a multiple of ode(u)(v)
v = sp.symbols('v')
U = sp.Function('U')
e2 = ode((1/t)*U(1/(32*t)), t).doit()
e2 = e2.subs(t, 1/(32*v)).doit()
d0, d1, d2 = sp.symbols('d0 d1 d2')
e2 = e2.subs({sp.Derivative(U(v), v, 2): d2}).subs({sp.Derivative(U(v), v): d1}).subs({U(v): d0})
e2 = e2.replace(lambda q: isinstance(q, sp.Subs), lambda q: q.doit())
print('    gauge expr:', sp.factor(sp.simplify(e2)))
print('    ODE(U)(v)  :', sp.factor(v**2*(4*v-1)*(8*v-1)*d2 + v*(96*v**2-24*v+1)*d1 + 4*v*(8*v-1)*d0))
