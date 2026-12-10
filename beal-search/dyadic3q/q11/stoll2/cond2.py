import sys
exec(open('lat2.py').read().split("pickle.dump(dict(")[0])
def kelf(x): return 'Mod(%d + %d*zz, Lpol)' % (ZZ(x[0]) % M3, ZZ(x[1]) % M3)
lg11 = pickle.load(open('logs11_80_700.pkl','rb'))
def q3log(l3): return (ZZ(l3[0]) % M3, 0)
logP0 = twist([q3log(v) for v in lg11['logP0']]); logD = twist([q3log(v) for v in lg11['logD']])
cP0 = lamcoord([x % MPt for x in logP0]); cD = lamcoord([x % MPt for x in logD])
uP = coords12(Gam[0]); uD = coords12(Gam[1])
rS = Sc*rho; rG = Gc*rho
SS_r = rS.row_space()
print('pi(P0),pi(D) coords; rho images', rG.rank(), flush=True)
def gamma_for(u):   # find (e1,e2) with e1*uP + e2*uD = u ; return None if not in span
    for e1 in range(3):
        for e2 in range(3):
            if e1*uP + e2*uD == u: return (e1,e2)
    return None
def analyse(lg, dv, maxlev=14):
    c0 = coords12(dv)
    if c0 not in SS: return ('excl', 0)
    e = gamma_for(-c0)
    if e is None: return ('BAD0', 0)
    c = lamcoord([x % MPt for x in lg]) + e[0]*cP0 + e[1]*cD
    for m in range(1, maxlev+1):
        w = divphi(c)
        if w is None: return ('INCONS', m)
        cl = cls(w)
        if cl not in SS_r: return ('ok', m)
        u = Sc.solve_left(cl) if False else None
        # unique u in ImS with u*rho = cl (ker rho ∩ ImS = 0)
        coef = rS.solve_left(cl); u = coef*Sc
        if u not in GG: return ('BAD', m)
        e = gamma_for(-u)
        c = w + e[0]*cP0 + e[1]*cD
    return ('deep', maxlev)
if __name__ == '__main__':
    import collections
    st = collections.Counter(); out=[]
    zs = [z for z in range(-40, 41) if z % 3 != 1 and z != 0]
    zs += [-1 + 3**k * u for k in (1,2,3,4,6) for u in (1,2,4)]
    for z in zs:
        y, lg = point_from_z((z % M3, 0))
        dv = delta_y(kelf(y))
        res = analyse(twist(lg), dv)
        st[res[0]] += 1; out.append((z, res)); print('z', z, res, flush=True)
    for k in (1,2,3,4):
        for u in (1,2,4,5,7):
            r = (u*3**k) % M3
            (r_, s), lg = point_near_inf((r, 0))
            dv = [int(c) for c in g('lift(loc3(lift(%s - th*(%s)^3)))' % (kelf(s), kelf((r,0))))]
            res = analyse(twist(lg), dv); st[res[0]] += 1; print('r', u*3**k, res, flush=True)
    print(dict(st))
