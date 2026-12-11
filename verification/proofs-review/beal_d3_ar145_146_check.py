"""Reviewer check of Beal family D3-3 sec.2-3 (feature/beal-search d45ac15): D-general recomputation of the
AR144 sec.3 / AR145 / AR146 local data for C_D: U^11=(kappa/4)(1+3Y^2), E=Q(X), X^3=D.
Own code (port of beal_ar145_146_check.py + beal_ar143_check.py); D=5 run is the control against the
previously reviewed D=5 numbers.  Usage: python3 beal_d3_ar145_146_check.py"""
from fractions import Fraction
from math import comb
p = 11
class F:  # F_121 = F_11[w]/(w^2+w+1)
    def __init__(s, a, b=0): s.a, s.b = a % p, b % p
    def __add__(s, o): o = o if isinstance(o, F) else F(o); return F(s.a+o.a, s.b+o.b)
    __radd__ = __add__
    def __neg__(s): return F(-s.a, -s.b)
    def __sub__(s, o): return s + (-(o if isinstance(o, F) else F(o)))
    def __mul__(s, o):
        o = o if isinstance(o, F) else F(o)
        return F(s.a*o.a - s.b*o.b, s.a*o.b + s.b*o.a - s.b*o.b)
    __rmul__ = __mul__
    def __pow__(s, n):
        if n < 0: return s.inv()**(-n)
        r = F(1); b = s
        while n:
            if n & 1: r = r*b
            b = b*b; n >>= 1
        return r
    def inv(s): return s**119
    def __eq__(s, o): o = o if isinstance(o, F) else F(o); return s.a == o.a and s.b == o.b
    def __repr__(s): return '(%d,%d)' % (s.a, s.b)
    def frob(s): return s**11
w = F(0, 1)
M = 121
class R:  # (Z/121)[w]
    def __init__(s, a, b=0): s.a, s.b = a % M, b % M
    def __mul__(s, o): o = o if isinstance(o, R) else R(o); return R(s.a*o.a - s.b*o.b, s.a*o.b + s.b*o.a - s.b*o.b)
    def __add__(s, o): o = o if isinstance(o, R) else R(o); return R(s.a+o.a, s.b+o.b)
    def __sub__(s, o): o = o if isinstance(o, R) else R(o); return R(s.a-o.a, s.b-o.b)
    def __pow__(s, n):
        r = R(1); bb = s
        while n:
            if n & 1: r = r*bb
            bb = bb*bb; n >>= 1
        return r
    def inv(s):
        Nn = (s.a*s.a - s.a*s.b + s.b*s.b) % M; i = pow(Nn, -1, M); return R((s.a - s.b)*i, -s.b*i)
    def res(s): return F(s.a, s.b)
def rank(rows):
    Mx = [r[:] for r in rows]; rk = 0
    for c in range(len(Mx[0])):
        piv = next((i for i in range(rk, len(Mx)) if Mx[i][c] % p), None)
        if piv is None: continue
        Mx[rk], Mx[piv] = Mx[piv], Mx[rk]; iv = pow(Mx[rk][c], -1, p)
        Mx[rk] = [x*iv % p for x in Mx[rk]]
        for i in range(len(Mx)):
            if i != rk and Mx[i][c]: Mx[i] = [(x - Mx[i][c]*y) % p for x, y in zip(Mx[i], Mx[rk])]
        rk += 1
    return rk
def nullspace(rows, n):
    Mx = [[x % p for x in r] for r in rows]; piv = []; rk = 0
    for c in range(n):
        r_ = next((i for i in range(rk, len(Mx)) if Mx[i][c]), None)
        if r_ is None: continue
        Mx[rk], Mx[r_] = Mx[r_], Mx[rk]; iv = pow(Mx[rk][c], -1, p); Mx[rk] = [x*iv % p for x in Mx[rk]]
        for i in range(len(Mx)):
            if i != rk and Mx[i][c]: Mx[i] = [(x - Mx[i][c]*y) % p for x, y in zip(Mx[i], Mx[rk])]
        piv.append(c); rk += 1
    free = [c for c in range(n) if c not in piv]; basis = []
    for fc in free:
        v = [0]*n; v[fc] = 1
        for i, c in enumerate(piv): v[c] = -Mx[i][fc] % p
        basis.append(v)
    return basis
def binom_half(n):
    r = Fraction(1)
    for t in range(n): r *= (Fraction(-1, 2) - t)/(t + 1)
    return r
def fr(x): return F(x.numerator*pow(x.denominator, -1, p))
def polmul(A, B, n=11):
    C = [F(0)]*n
    for i, x in enumerate(A):
        for j, y in enumerate(B):
            if i + j < n: C[i+j] = C[i+j] + x*y
    return C

def run(DD, kap, t0, std, claims):
    print('=== D =', DD)
    R1 = [x for x in range(M) if (x**3 - DD) % M == 0]; assert len(R1) == 1; R1 = R1[0]
    kp = lambda X: R(kap[0]) + X*R(kap[1]) + X*X*R(kap[2])
    XL, XQ = R(R1), R(0, R1)
    bL = kp(XL)*R(pow(4, -1, M)); bQ = kp(XQ)*R(pow(4, -1, M))
    assert bL.b == 0 and pow(bL.a, 10, M) == 1, 'linear b not 11th power'
    bl = bL.a % p; al = bl
    L = bQ**120; assert L.a % p == 1 and L.b % p == 0
    delta = F(-((L.a - 1)//p), -(L.b//p))       # b^120 = 1 - 11 delta
    assert not delta == F(0), 'quadratic b is an 11th power'
    D = delta*F(3).inv()
    assert D**60 == F(10), 'D not a nonsquare'
    b = bQ.res(); a = b**11
    print('R=%d  b_lin=%d mod121 (res %d)  b_quad=(%d,%d) res %s  a_quad=%s  D=%s' % (R1, bL.a, bl, bQ.a, bQ.b, b, a, D))
    # ---- AR144 sec.3 local torsion at quadratic place (mod 121)
    def L0(v):
        z = v**120; assert z.a % p == 1 and z.b % p == 0; return F((z.a - 1)//p, z.b//p)
    th = R(1, 2)*R(3).inv(); aa = kp(XQ)*R(3*pow(4, -1, M))
    t0m = t0.numerator*pow(t0.denominator, -1, M)
    YP = (R(t0m) - XQ)*(R(t0m) + XQ).inv()
    fP = L0((YP - th)*(aa**5).inv()); fT = L0(th*R(-2)*(aa**5).inv())
    det = (fP.a*fT.b - fP.b*fT.a) % p
    print('L0(f(P))=%s L0(f(T0))=%s det=%d' % (fP, fT, det))
    # ---- linear rows (closed formula incl. n=5 correction at k=6)
    lin = []
    for k in (10, 9, 8, 7, 6):
        i = 10 - k; row = []
        for j in range(5):
            Rr = -6*bl*pow(al, (j - 10) % 10, p)
            if k == 6: Rr = Rr*(1 - pow(j+1, 5, p))
            row.append(10*Rr*pow(-(j+1), i, p) % p)
        lin.append(row)
    # ---- quadratic rows
    inv3D = (F(3)*D).inv()
    S = [F(0)] + [F(-(comb(11, l)//11))*inv3D for l in range(1, 11)]
    Sn = [F(1)] + [F(0)]*10; ser = [F(0)]*11
    for n in range(11):
        c = fr(binom_half(n)); ser = [s_ + c*t for s_, t in zip(ser, Sn)]; Sn = polmul(Sn, S)
    Kj = [polmul([F(comb(j, t)) for t in range(j+1)] + [F(0)]*(10 - j), ser)[10] for j in range(5)]
    quad = []
    for k in (10, 9, 8, 7, 6):
        i = 10 - k
        for c in (F(1), w):
            row = []
            for j in range(5):
                if k >= 7: Rr = F(-12)*b*a**(j-10)*c
                else:
                    Tc = F(-6)*a*(c + D**5*c.frob()); Tpc = a**10*Tc + F(12)*b*c
                    Rr = a**j*Tc - a**(j-10)*Kj[j]*Tpc
                v = F(10)*Rr*F(pow(-(j+1), i, p)); row += [v.a, v.b]
            quad.append(row)
    print('ranks lin/quad', rank(lin), rank(quad), ' deep', rank(lin[1:]) if False else rank(lin[2:]), rank(quad[4:]),
          '(rows k<=9 lin', rank(lin[1:]), ', quad', rank(quad[2:]), ')')
    # AS brute-force check of T_c, T'_c at k=6 (in k'=k(y0), y0^2=D)
    class G:
        def __init__(s, x, y=F(0)): s.x, s.y = x, y
        def __add__(s, o): return G(s.x + o.x, s.y + o.y)
        def __sub__(s, o): return G(s.x - o.x, s.y - o.y)
        def __mul__(s, o): return G(s.x*o.x + s.y*o.y*D, s.x*o.y + s.y*o.x)
        def __pow__(s, n):
            r = G(F(1)); bb = s
            while n:
                if n & 1: r = r*bb
                bb = bb*bb; n >>= 1
            return r
        def __eq__(s, o): return s.x == o.x and s.y == o.y
    y0 = G(F(0), F(1)); iy0 = y0**(11**4 - 2)
    for c in (F(1), w):
        zs = [G(F(a1, b1), F(a2, b2)) for a1 in range(11) for b1 in range(11) for a2 in range(11) for b2 in range(11)
              if (lambda z: (z**11 - z) == G(F(6)*c)*y0)(G(F(a1, b1), F(a2, b2)))]
        Tc = F(-6)*a*(c + D**5*c.frob()); Tpc = a**10*Tc + F(12)*b*c
        tr = lambda g: g + g**121
        print('  AS c=%s: %d roots, T_c/T\'_c formulas hold: %s' % (c, len(zs),
              all(tr(G(a)*z*iy0) == G(Tc) and tr((G(a)*z)**11*iy0) == G(Tpc) for z in zs)))
    # ---- P raw logs (AR143 formula with kappa)
    def lam(U, Y, X):
        al_ = (kp_res(X)*F(4).inv())**11
        r = U*al_.inv() - F(1); out = []
        for j in range(5):
            s = F(0)
            for i in range(j+1):
                t = F(2*pow(2*i - 9, p-2, p))*r**(i+1) + F(comb(11, i+1)//11)
                s = s + F(comb(j, i))*t
            out.append(al_**(j+1)*Y.inv()*s)
        return out
    kp_res = lambda X: F(kap[0]) + F(kap[1])*X + F(kap[2])*X*X
    t0f = fr(t0)
    def Pat(X): return lam(F(1), (t0f - X)*(t0f + X).inv(), X)
    Rr = R1 % p
    P1 = [x.a for x in Pat(F(Rr))]; assert all(x.b == 0 for x in Pat(F(Rr)))
    P2 = sum(([x.a, x.b] for x in Pat(F(0, Rr))), [])
    print('P1 =', P1, ' P2 =', P2)
    cX = lambda X: F(3)*kp_res(X)*X*(t0f + X)**(-2)
    cl, cq = cX(F(Rr)), cX(F(0, Rr))
    print('tangent c = (%s ; %s)' % (cl, cq))
    # ---- weight-9 compatibility: std quad/lin from units, ab=(9,7)
    stdq, stdl = std; ab = F(9, 7)
    th1 = F(1, 2)*F(3).inv()
    assert stdl*th1 == F((stdl*th1).a) and ab*th1 == F((ab*th1).a), 'theta*std_lin or theta*ab not rational'
    rel = {}
    for y in range(11):
        for z in range(11):
            target = F(2)*th1.inv()*F(y, z)
            sol = [(s_, t) for s_ in range(11) for t in range(11) if stdq*F(s_) + ab*F(t) == target]
            assert len(sol) == 1
            s_, t = sol[0]; pred = stdl*F(s_) + ab*F(t)
            rel[(y, z)] = pred.a
    # find linear form alpha*y+beta*z
    ab_ = [(A, B) for A in range(11) for B in range(11) if all((A*y + B*z - v) % p == 0 for (y, z), v in rel.items())]
    print('forced linear coordinate = %d*y + %d*z' % ab_[0])
    A_, B_ = ab_[0]
    # ---- functional f: the claimed one, and the full solution space
    f = claims['f']
    def fv(fv_, l=None, q=None):
        v = 0
        if l: v += sum(x*y for x, y in zip(fv_[:5], l))
        if q: v += sum(x*y for x, y in zip(fv_[5:], q))
        return v % p
    logP = P1 + P2; cres = [cl.a]*5 + [cq.a, cq.b]*5
    al9, be9, ga9 = fv(f, l=lin[1]), fv(f, q=quad[2]), fv(f, q=quad[3])
    prop = any((al9 - kk*10) % p == 0 and (be9 + kk*A_) % p == 0 and (ga9 + kk*B_) % p == 0 for kk in range(1, 11))
    print('claimed f: kills deeper lin', [fv(f, l=r) for r in lin[2:]], 'deeper quad', [fv(f, q=r) for r in quad[4:]],
          ' f on k=9 rows', (al9, be9, ga9), 'prop. to (10,-%d,-%d):' % (A_, B_), prop,
          ' f(P)=', sum(x*y for x, y in zip(f, logP)) % p, ' f(c)=', sum(x*y for x, y in zip(f, cres)) % p)
    # space of all f: kill deeper rows, log P, and k=9 rows in direction (10,-A,-B)
    cons = [[0]*5 + r for r in quad[4:]] + [r + [0]*10 for r in lin[2:]] + [logP]
    l9 = lin[1] + [0]*10; q9a = [0]*5 + quad[2]; q9b = [0]*5 + quad[3]
    # f(q9a)*10 + A*f(l9) = 0, f(q9b)*10 + B*f(l9) = 0
    cons += [[(10*x + A_*y) % p for x, y in zip(q9a, l9)], [(10*x + B_*y) % p for x, y in zip(q9b, l9)]]
    ns = nullspace(cons, 15)
    print('solution space of f: dim', len(ns), '; f(c) on basis', [sum(x*y for x, y in zip(v, cres)) % p for v in ns],
          '; f(l9) on basis', [sum(x*y for x, y in zip(v, l9)) % p for v in ns])
    for key in ('P1', 'P2'):
        print('  claim', key, 'matches:', locals()[key] == claims[key])
    return dict(lin=lin, quad=quad)

run(5, (1, -4, 2), Fraction(-2), (F(2, 5), F(6, 1)),
    dict(f=[6,0,7,8,5, 5,3,4,6,10,10,9,7,0,0], P1=[2,1,8,6,7], P2=[0,3,0,7,0,1,0,9,0,5]))
run(3, (1, -18, 12), Fraction(-3, 2), (F(9, 3), F(8, 5)),
    dict(f=[0,0,10,4,2, 0,3,7,5,0,9,5,5,0,0], P1=[4,2,5,1,3], P2=[4,6,2,3,5,2,1,7,3,10]))
