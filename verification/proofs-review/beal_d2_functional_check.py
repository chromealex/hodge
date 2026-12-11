"""Reviewer check of D2-CLOSE sec.3 for j=1,7 (linear R3 / quadratic R2): own quad rows, P logs (AR143), tangent,
own linear rows k=10..7 (closed formula), own weight-9 global quad localization (unit #? from own projection code
output, passed in Q9 below), branch-supplied R3 D5 row (engine, not recomputed). Assemble the AR146 constraints
exactly as stated (kill deep linear rows incl. D5, linear k=9 row, quad weight-9 combination q9*theta, deep quad rows,
log P) and compute the f-space and f(c)."""
import json, subprocess
from fractions import Fraction
from math import comb
src = open('beal_d3_ar145_146_check.py').read().split("run(5, (1, -4, 2)")[0]
g = {}; exec(src, g)
F, Rr, w, rank, nullspace = g['F'], g['R'], g['w'], g['rank'], g['nullspace']
p = 11; M = 121
def br(name):
    return json.loads(subprocess.run(['git','-C','/home/user/hodge','show','FETCH_HEAD:beal-search/family-x3dy3/D2/'+name],
                                     capture_output=True, text=True).stdout)
def quad_data(kap, t0):
    kp = lambda X: Rr(kap[0]) + X*Rr(kap[1]) + X*X*Rr(kap[2])
    bQ = kp(Rr(0,73))*Rr(pow(4,-1,M)); L = bQ**120
    D = F(-((L.a-1)//p), -(L.b//p))*F(3).inv(); b = bQ.res(); a = b**11
    inv3D = (F(3)*D).inv()
    S = [F(0)] + [F(-(comb(11,l)//11))*inv3D for l in range(1,11)]
    Sn = [F(1)] + [F(0)]*10; ser = [F(0)]*11
    for n in range(11):
        c = g['fr'](g['binom_half'](n)); ser = [s_ + c*t for s_, t in zip(ser, Sn)]; Sn = g['polmul'](Sn, S)
    Kj = [g['polmul']([F(comb(j,t)) for t in range(j+1)] + [F(0)]*(10-j), ser)[10] for j in range(5)]
    quad = []
    for k in (10,9,8,7,6):
        i = 10-k
        for c in (F(1), w):
            row = []
            for j in range(5):
                if k >= 7: R_ = F(-12)*b*a**(j-10)*c
                else:
                    Tc = F(-6)*a*(c + D**5*c.frob()); Tpc = a**10*Tc + F(12)*b*c
                    R_ = a**j*Tc - a**(j-10)*Kj[j]*Tpc
                v = F(10)*R_*F(pow(-(j+1), i, p)); row += [v.a, v.b]
            quad.append(row)
    return quad
def Plog(kap, t0, X):
    kr = lambda X: F(kap[0]) + F(kap[1])*X + F(kap[2])*X*X
    al = (kr(X)*F(4).inv())**11
    t0f = g['fr'](t0); Y = (t0f - X)*(t0f + X).inv(); r = al.inv() - F(1); out = []
    for j in range(5):
        s = F(0)
        for i in range(j+1): s = s + F(comb(j,i))*(F(2*pow(2*i-9,p-2,p))*r**(i+1) + F(comb(11,i+1)//11))
        out.append(al**(j+1)*Y.inv()*s)
    c = F(3)*kr(X)*X*(t0f + X)**(-2)
    return out, c
Q9 = (7, 3)    # weight-9 quadratic localization of global unit #6 (own projection code, d2_units_w)
theta = F(1,2)*F(3).inv()
for j_, kap, t0 in ((1,(1,3,-3),Fraction(-1)), (7,(1,1,1),Fraction(1))):
    quad = quad_data(kap, t0)
    bl = ((kap[0] + kap[1]*73 + kap[2]*73*73)*pow(4,-1,M)) % p; al = bl
    lin = {}
    for k in (10,9,8,7):
        i = 10-k; lin[str(k)] = [10*(-6*bl*pow(al,(j-10) % 10, p))*pow(-(j+1), i, p) % p for j in range(5)]
    Lj = br('j%d-lin.json' % j_)
    blin = {k: [x[0] for x in v] for k, v in Lj['lin'].items()}
    print(f"j={j_}: own linear rows k=10..7 match engine: {all(lin[k]==blin[k] for k in lin)}; D5 row (engine) {blin['5']}")
    lin['5'] = blin['5']
    P1, cl = Plog(kap, t0, F(7)); P2, cq = Plog(kap, t0, F(0,7))
    P1v = [x.a for x in P1]; P2v = sum(([x.a, x.b] for x in P2), [])
    print(f"   P lin (AR143) {P1v} engine {[x[0] for x in Lj['Plin']]}  match {P1v == [x[0] for x in Lj['Plin']]}; c=({cl};{cq})")
    print(f"   lin rank {rank([lin[k] for k in ('10','9','8','7','5')])}, deep {rank([lin[k] for k in ('9','8','7','5')])}; quad rank {rank(quad)}, deep {rank(quad[2:])}")
    cv = [cl.a]*5 + [cq.a, cq.b]*5; Pv = P1v + P2v
    for variant in (0, 1):
        q9 = F(*Q9); q9 = q9.frob() if variant else q9
        m = q9*theta
        combo = [(m.a*x + m.b*y) % p for x, y in zip(quad[2], quad[3])]
        kill = [lin[k] + [0]*10 for k in ('9','8','7','5')] + [[0]*5 + combo] + [[0]*5 + r for r in quad[4:]] + [Pv]
        ns = nullspace(kill, 15)
        print(f"   variant {variant}: constraint rank {rank(kill)}, f-space dim {len(ns)}, f(c) on basis {[sum(x*y for x,y in zip(f,cv)) % p for f in ns]}")

# ---------------- j = 8 (linear R2, quadratic R3) and j = 10 (linear R1, quadratic R3) ----------------
def fl(r): return [c for pr in r for c in pr]
def brute_lin_k6(bl, D, Kj):
    # linear R2: k = F11, k' = F121 = k(y0), y0^2 = D (D nonsquare in F11). T_c = Tr(a z / y0), T'_c = Tr((a z)^11 / y0),
    # z^11 - z = 6 y0 (c = 1); then R = a^j T - a^(j-10) K_j T'  (same derivation as the quadratic-place formula)
    y0 = next(F(x, y) for x in range(11) for y in range(11) if F(x, y)**2 == F(D))
    a = F(bl)
    zs = [F(x, y) for x in range(11) for y in range(11) if (F(x, y)**11 - F(x, y)) == F(6)*y0]
    tr = lambda v: v + v.frob()
    Ts = {(tr(a*z*y0.inv()).a, tr((a*z)**11*y0.inv()).a) for z in zs}
    assert len(Ts) == 1 and all(tr(a*z*y0.inv()).b == 0 for z in zs)
    T, Tp = Ts.pop()
    return [10*((pow(bl, j, p)*T - pow(bl, (j-10) % 10, p)*Kj[j].a*Tp) % p)*pow(-(j+1), 4, p) % p for j in range(5)]
def Kj_of(D):
    inv3D = (F(3)*D).inv()
    S = [F(0)] + [F(-(comb(11,l)//11))*inv3D for l in range(1,11)]
    Sn = [F(1)] + [F(0)]*10; ser = [F(0)]*11
    for n in range(11):
        c = g['fr'](g['binom_half'](n)); ser = [s_ + c*t for s_, t in zip(ser, Sn)]; Sn = g['polmul'](Sn, S)
    return [g['polmul']([F(comb(j,t)) for t in range(j+1)] + [F(0)]*(10-j), ser)[10] for j in range(5)]
for j_, kap, t0 in ((8,(1,-2,1),Fraction(-2)), (10,(1,100,-80),Fraction(-5,4))):
    bL = (kap[0] + kap[1]*73 + kap[2]*73*73)*pow(4,-1,M) % M; bl = bL % p
    lin = {}
    for k in (10,9,8,7):
        lin[str(k)] = [10*(-6*bl*pow(bl,(j-10) % 10, p))*pow(-(j+1), 10-k, p) % p for j in range(5)]
    if j_ == 8:
        L = pow(bL, 10, M); delta = (-((L-1)//p)) % p; Dl = delta*pow(3,-1,p) % p
        assert pow(Dl, 5, p) == p-1, 'linear D should be a nonsquare in F11'
        lin['6'] = brute_lin_k6(bl, Dl, Kj_of(F(Dl)))
        blin = br('j8-lin-rows.json'); blin = {k: [x[0] for x in v] for k, v in blin.items()}
    else:
        assert bL == 1
        lin['6'] = [10*(-6*bl*pow(bl,(j-10) % 10, p))*(1 - pow(j+1,5,p))*pow(-(j+1), 4, p) % p for j in range(5)]
        blin = dict(zip(('10','9','8','7','6'), br('j10-lin.json')['lin']))
    print({k:(lin[k],blin[k]) for k in lin if lin[k]!=blin[k]}); print(f"j={j_}: own linear rows match branch: {all(lin[k]==blin[k] for k in lin)}; lin rank {rank(list(lin.values()))}, deep {rank([lin[k] for k in ('9','8','7','6')])}")
    Q = {k: fl(v) for k, v in br('j%d-quad-rows.json' % j_).items()}
    # R3 quad rows k=10..7 vs R2-type closed formula (up to a scalar per row)
    bQ = Rr(kap[0]) + Rr(0,73)*Rr(kap[1]) + Rr(0,73)*Rr(0,73)*Rr(kap[2]); bQ = (bQ*Rr(pow(4,-1,M))).res(); aQ = bQ**11
    ok = True
    for k in (10,9,8,7):
        for cn, c in (('1', F(1)), ('w', w)):
            fr_ = sum(([v.a, v.b] for v in (F(10)*F(-12)*bQ*aQ**(j-10)*c*F(pow(-(j+1), 10-k, p)) for j in range(5))), [])
            if rank([fr_, Q[str(k)+cn]]) != 1: ok = False
    print(f"   quad R3 rows k=10..7 proportional to closed formula: {ok}; quad rank {rank(list(Q.values()))}, k<=9 rank {rank([Q[k] for k in ('91','9w','81','8w','71','7w','6','5')])}")
    P1, cl = Plog(kap, t0, F(7)); P2, cq = Plog(kap, t0, F(0,7))
    P2v = sum(([x.a, x.b] for x in P2), [])
    if j_ == 8:
        P1v = [x.a for x in P1]; bP = br('j8-P.json')
        print(f"   P lin (AR143) {P1v} vs branch {[x[0] for x in bP['P0']]}; P quad (AR143) {P2v} vs engine {fl(bP['P1'])}")
    else:
        # P reduces to the Weierstrass point W=(alpha,0) at the linear place; Lambda(W-inf)=0 and the Y-series from W gives
        # P_lin = (Y_P/11 mod 11) * row10 (same series as the linear trace rows, k=10)
        YP = (Fraction(-5,4) - 73)/(Fraction(-5,4) + 73)   # only mod 121 matters
        num = (YP.numerator*pow(YP.denominator, -1, M)) % M; assert num % 11 == 0
        u = (num//11) % p
        P1v = [u*x % p for x in lin['10']]
        bP = br('j10-P.json')
        print(f"   P lin = {u}*row10 = {P1v} vs branch {br('j10-lin.json')['P1']}; P quad (AR143) {P2v} vs engine {fl(bP['P2'])}")
    cv = [cl.a]*5 + [cq.a, cq.b]*5
    for sgn in (1, -1):
        Pv = [sgn*x % p for x in P1v] + P2v
        for variant in (0, 1):
            q9 = F(*Q9); q9 = q9.frob() if variant else q9
            m = q9*theta
            combo = [(m.a*x + m.b*y) % p for x, y in zip(Q['91'], Q['9w'])]
            kill = [lin[k] + [0]*10 for k in ('9','8','7','6')] + [[0]*5 + combo] + [[0]*5 + Q[k] for k in ('81','8w','71','7w','6','5')] + [Pv]
            ns = nullspace(kill, 15)
            print(f"   P_lin sign {sgn:+d}, variant {variant}: constraint rank {rank(kill)}, f-space {len(ns)}, f(c) {[sum(x*y for x,y in zip(f,cv)) % p for f in ns]}")
