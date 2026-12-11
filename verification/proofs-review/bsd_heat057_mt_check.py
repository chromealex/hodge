"""Reviewer check of HEAT-057 numerics (research/birch-swinnerton-dyer 71444aa, bsd/tan-angles/THEOREM-M.md):
classical rank-2 Mazur-Tate test M2(theta_r) = kappa * #E(F_r) * det A_r (mod p) for E34: y^2=x^3-1156x.
Own code: theta_r from PARI msfromell(E,1) plus symbols (not the branch's C Manin table);
tame heights from own F_r point arithmetic and own division-polynomial recursion (not elldivpol),
h_r(X) = dlog_g( psi_p(Y)/d_X mod r ), Y = p^-1 X in E(F_r), X in 2E(Q) (2P in E0 at 2 and 17 checked).
Needs ~8 GB PARI stack for msfromell (about 1 min)."""
import cypari2, sys
pari = cypari2.Pari(); pari.allocatemem(10**9, 8*10**9)
A = -1156
P1 = (-16, 120); P2 = (-2, 48)
from fractions import Fraction as Fr
def addQ(P, Q):
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2:
        if y1 == -y2: return None
        l = (3*x1*x1 + A)/(2*y1)
    else: l = (y2 - y1)/(x2 - x1)
    x3 = l*l - x1 - x2; return (x3, l*(x1 - x3) - y1)
P1 = (Fr(P1[0]), Fr(P1[1])); P2 = (Fr(P2[0]), Fr(P2[1]))
X1 = addQ(P1, P1); X2 = addQ(P2, P2); X3 = addQ(X1, X2)
def addr(P, Q, r):
    if P is None: return Q
    if Q is None: return P
    (x1, y1), (x2, y2) = P, Q
    if x1 == x2:
        if (y1 + y2) % r == 0: return None
        l = (3*x1*x1 + A)*pow(2*y1, -1, r) % r
    else: l = (y2 - y1)*pow(x2 - x1, -1, r) % r
    x3 = (l*l - x1 - x2) % r; return (x3, (l*(x1 - x3) - y1) % r)
def mulr(n, P, r):
    R_ = None
    while n:
        if n & 1: R_ = addr(R_, P, r)
        P = addr(P, P, r); n >>= 1
    return R_
def psi(n, x, y, r):
    # division polynomial psi_n at (x,y) over F_r, y^2 = x^3 + A x (B = 0); memoised recursion
    memo = {0: 0, 1: 1, 2: 2*y % r, 3: (3*x**4 + 6*A*x*x - A*A) % r,
            4: 4*y*(x**6 + 5*A*x**4 - 5*A*A*x*x - A**3) % r}
    i2y = pow(2*y, -1, r)
    def f(m):
        if m in memo: return memo[m]
        k = m//2
        if m % 2: v = (f(k+2)*f(k)**3 - f(k-1)*f(k+1)**3) % r
        else: v = f(k)*(f(k+2)*f(k-1)**2 - f(k-2)*f(k+1)**2) % r * i2y % r
        memo[m] = v; return v
    return f(n)
def primroot(r):
    fac = [q for q in range(2, r) if (r-1) % q == 0 and all(q % s for s in range(2, int(q**.5)+1))]
    g = 2
    while any(pow(g, (r-1)//q, r) == 1 for q in fac): g += 1
    return g
def card(r):
    return sum(1 + (pow((x**3 + A*x) % r, (r-1)//2, r) == 1 if (x**3 + A*x) % r else 1) for x in range(r)) + 1 - (0)
def card2(r):  # exact #E(F_r) by Legendre sums
    s = 0
    for x in range(r):
        v = (x**3 + A*x) % r
        s += 1 if v == 0 else (2 if pow(v, (r-1)//2, r) == 1 else 0)
    return s + 1
pari('E=ellinit([0,0,0,-1156,0]); MM=msfromell(E,1); Ms=MM[1]; xpm=MM[2];')
pari('thetac(r,g,p)={my(c=[0,0,0],x=1,b,kk);for(k=0,r-2,b=mseval(Ms,xpm,[x/r,oo]);kk=k%p;c[1]+=b;c[2]+=b*kk;c[3]+=b*(kk*(kk-1)/2);x=x*g%r);c%p}')
def h(X, p, r, g, n):
    x, y = X
    if x.denominator % r == 0: return None
    dX = int(round(x.denominator**0.5)); assert dX*dX == x.denominator
    Xr = (x.numerator*pow(x.denominator, -1, r) % r, y.numerator*pow(y.denominator, -1, r) % r)
    Y = mulr(pow(p, -1, n), Xr, r)
    if Y is None or Y[1] == 0: return None
    v = psi(p, Y[0], Y[1], r)*pow(dX, -1, r) % r
    assert v
    return int(pari.znlog(pari.Mod(v, r), pari.Mod(g, r))) % p
PS = [int(a) for a in sys.argv[1:]] or [5, 7, 11, 13, 19, 23]
RMAX = 3000
tot = dict(nz=0, z=0, bad=0, skip=0)
for p in PS:
    kappas = set(); rows = []
    for r in range(2*p+1, RMAX, 2*p):
        if not pari.isprime(r) or r == 17: continue
        n = card2(r)
        if n % p == 0: continue
        g = primroot(r)
        hs = [h(X, p, r, g, n) for X in (X1, X2, X3)]
        if None in hs: tot['skip'] += 1; continue
        h1, h2, h3 = hs
        a11, a22, a12 = 2*h1, 2*h2, h3 - h1 - h2
        D = (a11*a22 - a12*a12) % p
        c = [int(t) for t in pari('thetac(%d,%d,%d)' % (r, g, p))]
        if c[0] or c[1]: print('  p', p, 'r', r, 'M0/M1 nonzero!', c); tot['bad'] += 1
        if D == 0:
            if c[2]: print('  p', p, 'r', r, 'det=0 but M2 =', c[2]); tot['bad'] += 1
            else: tot['z'] += 1
        else:
            if c[2] == 0: print('  p', p, 'r', r, 'det!=0 but M2=0'); tot['bad'] += 1
            kappas.add(c[2]*pow(n*D, -1, p) % p); tot['nz'] += 1
    print('p=%d: kappa values over r with det!=0: %s' % (p, sorted(kappas)), flush=True)
print(tot)
