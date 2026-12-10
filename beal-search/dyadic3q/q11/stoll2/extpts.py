# points over F = K_v[t]/m(t): z = t, y = (z^3+2)^(1/11); delta = loc3(charpoly_y(theta)), log = Tr_{F/K_v} log
import sys; sys.argv=[sys.argv[0]]
exec(open('lat11.py').read().split("gens = []")[0])
RZ0b = PolynomialRing(Rz,'zz0'); z0 = RZ0b.gen(); RZ0 = RZ0b.quotient(z0**2+z0+1,'ze'); ze = RZ0.gen()
def kv_to_pair(c):   # element of RZ0 -> (c0,c1)
    l = c.lift().list(); l += [0]*(2-len(l)); return (ZZ(l[0]), ZZ(l[1]))
def make_alg(mco):   # mco: list of K_v pairs, monic m = t^d + sum mco[i] t^i
    dd = len(mco)
    Pt = PolynomialRing(RZ0,'t'); t = Pt.gen()
    m = t**dd + sum(RZ0(c[0]+c[1]*z0)*t**i for i,c in enumerate(mco))
    return Pt.quotient(m,'tb'), m, dd
def alg_inv(x, one):
    w = x**103          # x^104 = 1 mod radical (residue fields F_3, F_9, F_27)
    for _ in range(9): w = w*(2*one - x*w)
    assert x*w == one
    return w
def ext_point(mco):
    Fa, m, dd = make_alg(mco); tb = Fa.gen(); one = Fa(1)
    u = tb**3 + 2
    ui = alg_inv(u, one)       # raises if not unit
    y = u**19
    for _ in range(9): y = y - (y**11 - u)*alg_inv(11*y**10, one)
    assert y**11 == u
    # charpoly of y over K_v via multiplication matrix (d<=3)
    def coords(el):
        l = el.lift().list(); l += [RZ0(0)]*(dd-len(l)); return l
    Mm = [coords(y*tb**i) for i in range(dd)]   # rows
    tr = sum(Mm[i][i] for i in range(dd))
    if dd == 2:
        det = Mm[0][0]*Mm[1][1] - Mm[0][1]*Mm[1][0]; cp = [det, -tr]
    else:
        det = (Mm[0][0]*(Mm[1][1]*Mm[2][2]-Mm[1][2]*Mm[2][1]) - Mm[0][1]*(Mm[1][0]*Mm[2][2]-Mm[1][2]*Mm[2][0]) + Mm[0][2]*(Mm[1][0]*Mm[2][1]-Mm[1][1]*Mm[2][0]))
        p2 = sum(Mm[i][j]*Mm[j][i] for i in range(3) for j in range(3))
        e2 = (tr*tr - p2) * RZ0(Rz(2).inverse_of_unit())
        cp = [-det, e2, -tr]
    expr = 'th^%d' % dd + ''.join(' + (%s)*th^%d' % (kel(kv_to_pair(c)), i) for i,c in enumerate(cp))
    dl = [int(c) for c in g('lift(loc3(lift(%s)))' % expr)]
    return dl, (Fa, tb, y, dd, m)
def ext_logs(data):
    Fa, tb, y, dd, m = data; one = Fa(1)
    yi4 = alg_inv(y, one)**4
    # move to algebra over RZ (with a): coefficients via pairs
    Pt2 = PolynomialRing(RZ,'t2'); t2 = Pt2.gen()
    def liftRZ(c): p = kv_to_pair(c); return toRZ(p)
    m2 = sum(liftRZ(c)*t2**i for i,c in enumerate(m.list()))
    F2 = Pt2.quotient(m2,'tb2'); tb2 = F2.gen()
    def toF2(el):
        l = el.lift().list(); return sum(liftRZ(c)*tb2**i for i,c in enumerate(l))
    Tv = (tb2 - a) * toF2(yi4)
    # power sums of roots of m over K_v (Newton identities on monic m, exact in RZ)
    co = [liftRZ(c) for c in m.list()]   # m = sum co[i] t^i, co[dd]=1
    ps = [RZ(dd)]
    for k in range(1, dd):
        s = -k*co[dd-k] - sum(co[dd-i]*ps[k-i] for i in range(1,k))
        ps.append(s)
    out=[]
    for k in forms:
        s = RZ(0)*tb2
        for c in reversed(Gco[k]): s = s*Tv + c
        s = s*Tv
        l = s.lift().list(); l += [RZ(0)]*(dd-len(l))
        trv = sum(l[i]*ps[i] for i in range(dd))
        cc = trv.lift().list(); cc += [Q(0)]*(2-len(cc))
        pr=[]
        for c in cc:
            ll = c.lift().list(); ll += [0]*(3-len(ll)); ll=[ZZ(x) for x in ll]
            assert ll[1] % 3**(N-42) == 0 and ll[2] % 3**(N-42) == 0, (k, [valuation(x,3) for x in ll])
            pr.append(ll[0] % M3)
        out.append(tuple(pr))
    return out
if __name__ == '__main__':
    gens = [gg for gg in pickle.load(open('gens2.pkl','rb')) if not (gg[2][0]=='z' and gg[2][1]==(0,0)) and not (gg[2][0]=='m' and gg[2][1][0]==(0,0))]
    Dm = matrix(GF(3), [gd for gd,_,_ in gens]); r0 = Dm.rank()
    print('start rank', r0, flush=True)
    random.seed(12); newg=[]; tries=0
    while Dm.rank() < 12 and tries < 3000:
        tries += 1
        dd = random.choice([2,2,3])
        mco = [(random.randrange(-6,7) % M3, random.randrange(-6,7) % M3) for _ in range(dd)]
        if mco[0]==(0,0): continue
        try:
            dl, data = ext_point(mco)
        except (AssertionError, ZeroDivisionError, ArithmeticError) as e:
            continue
        D2 = Dm.stack(matrix(GF(3),[dl]))
        if D2.rank() > Dm.rank():
            t1=time.time(); lg = ext_logs(data)
            gens.append((dl, twist(lg), ('m', mco))); Dm = D2
            print('tries', tries, 'deg', dd, 'm', [(c0 if c0<M3//2 else c0-M3, c1 if c1<M3//2 else c1-M3) for c0,c1 in mco], 'rank ->', Dm.rank(), 'logtime %.1f'%(time.time()-t1), flush=True)
    pickle.dump(gens, open('gens3.pkl','wb'))
    print('final delta rank', Dm.rank())
