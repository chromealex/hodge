import sys; sys.argv=[sys.argv[0]]
exec(open('extpts.py').read().split("if __name__ == '__main__':")[0])
def ext_inf_point(mco):
    Fa, m, dd = make_alg(mco); tb = Fa.gen(); one = Fa(1)
    r = tb
    u = 1 + 2*r**33
    s = one
    for _ in range(9): s = s - (s**11 - u)*alg_inv(11*s**10, one)
    assert s**11 == u
    r3 = r**3
    def coords(el):
        l = el.lift().list(); l += [RZ0(0)]*(dd-len(l)); return l
    Sm = [coords(s*tb**i) for i in range(dd)]; Rm = [coords(r3*tb**i) for i in range(dd)]
    Pth = PolynomialRing(RZ0,'TH'); TH = Pth.gen()
    Mx = matrix(Pth, dd, dd, lambda i,j: Sm[i][j] - TH*Rm[i][j])
    if dd == 2: det = Mx[0,0]*Mx[1,1]-Mx[0,1]*Mx[1,0]
    else: det = Mx[0,0]*(Mx[1,1]*Mx[2,2]-Mx[1,2]*Mx[2,1]) - Mx[0,1]*(Mx[1,0]*Mx[2,2]-Mx[1,2]*Mx[2,0]) + Mx[0,2]*(Mx[1,0]*Mx[2,1]-Mx[1,1]*Mx[2,0])
    expr = '0' + ''.join(' + (%s)*th^%d' % (kel(kv_to_pair(c)), i) for i,c in enumerate(det.list()))
    dl = [int(c) for c in g('lift(loc3(lift(%s)))' % expr)]
    return dl, (Fa, tb, r, s, dd, m)
def ext_inf_logs(data):
    Fa, tb, r, s, dd, m = data; one = Fa(1)
    si4 = alg_inv(s, one)**4
    Pt2 = PolynomialRing(RZ,'t2'); t2 = Pt2.gen()
    def liftRZ(c): return toRZ(kv_to_pair(c))
    m2 = sum(liftRZ(c)*t2**i for i,c in enumerate(m.list()))
    F2 = Pt2.quotient(m2,'tb2'); tb2 = F2.gen()
    def toF2(el): l = el.lift().list(); return sum(liftRZ(c)*tb2**i for i,c in enumerate(l))
    Tv = (tb2 - a*tb2**12) * toF2(si4)
    co = [liftRZ(c) for c in m.list()]
    ps = [RZ(dd)]
    for k in range(1, dd):
        ps.append(-k*co[dd-k] - sum(co[dd-i]*ps[k-i] for i in range(1,k)))
    out=[]
    for k in forms:
        sm = RZ(0)*tb2
        for c in reversed(Gco[k]): sm = sm*Tv + c
        sm = sm*Tv
        l = sm.lift().list(); l += [RZ(0)]*(dd-len(l))
        trv = sum(l[i]*ps[i] for i in range(dd))
        cc = trv.lift().list(); cc += [Q(0)]*(2-len(cc)); pr=[]
        for c in cc:
            ll = c.lift().list(); ll += [0]*(3-len(ll)); ll=[ZZ(x) for x in ll]
            assert ll[1] % 3**(N-42) == 0 and ll[2] % 3**(N-42) == 0
            pr.append(ll[0] % M3)
        out.append(tuple(pr))
    return out
gens = pickle.load(open('gens3.pkl','rb'))
W12 = matrix(F3:=GF(3), [[int(c) for c in r_.strip(' []').split(',')] for r_ in open('ImS_Gam.txt').read().split('\n')[2].strip()[1:-1].split(';')]).row_space()
Dm = matrix(GF(3), [gd for gd,_,_ in gens]); print('start', Dm.rank(), flush=True)
random.seed(3); tries=0
lam = (1, M3-1)
while Dm.rank() < 12 and tries < 400:
    tries += 1
    dd = random.choice([2,2,3])
    # Eisenstein-type: all coefficients divisible by lambda, constant exactly lambda*unit
    mco = []
    for i in range(dd):
        c = (random.randrange(-4,5), random.randrange(-4,5))
        if i == 0:
            while (c[0]+c[1]) % 3 == 0: c = (random.randrange(-4,5), random.randrange(-4,5))
        mco.append(kmul(lam, (c[0] % M3, c[1] % M3)))
    try: dl, data = ext_inf_point(mco)
    except (AssertionError, ZeroDivisionError, ArithmeticError) as e: continue
    v = vector(GF(3), dl)
    if v not in W12: print('WARNING not in Wm', tries); continue
    D2 = Dm.stack(matrix(GF(3),[dl]))
    if D2.rank() > Dm.rank():
        lg = ext_inf_logs(data); gens.append((dl, twist(lg), ('minf', mco))); Dm = D2
        print('tries', tries, 'deg', dd, 'rank ->', Dm.rank(), flush=True)
print('final', Dm.rank(), 'tries', tries)
pickle.dump(gens, open('gens4.pkl','wb'))
