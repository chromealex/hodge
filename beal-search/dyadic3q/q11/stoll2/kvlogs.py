# Logs (tiny integrals on the infinity disc) and phi-Kummer images at v|3 for K_v-points of C: z^3 = y^11 - 2, K_v = Q3(zeta3)
from sage.all import *
import pickle, sys, time, random
import cypari2
pari = cypari2.Pari(); pari.allocatemem(4*10**9); g = pari
N, L = 80, 700
d = pickle.load(open('tser_%d_%d.pkl'%(N,L),'rb'))
Rz = Zmod(3**N); A = PolynomialRing(Rz,'aa'); aa=A.gen(); Q = A.quotient(aa**3+2,'a'); a=Q.gen()
BZ = PolynomialRing(Q,'zz'); zzv = BZ.gen(); RZ = BZ.quotient(zzv**2+zzv+1,'zeta'); zeta = RZ.gen()
E = 7
forms = sorted(d['forms'].keys(), key=lambda k:(k[1],k[0]))
def toQ(l): return Q(l[0]+l[1]*aa+l[2]*aa**2)
Gco = {k:[toQ(c)*Rz(3**(E-valuation(n+1,3)))*Rz(ZZ((n+1)//3**valuation(n+1,3)).inverse_mod(3**N)) for n,c in enumerate(d['forms'][k])] for k in forms}
def horner(co, Tv):
    s = RZ(0)
    for c in reversed(co): s = s*Tv + c
    return s*Tv
# K_v elements as pairs (c0,c1) = c0 + c1*zeta, ints mod 3^N
M3 = 3**N
def kmul(x,y): # zeta^2 = -1 - zeta
    a0,a1=x; b0,b1=y
    return ((a0*b0 - a1*b1) % M3, (a0*b1 + a1*b0 - a1*b1) % M3)
def kinv(x):
    c0,c1=x; nm=(c0*c0 - c0*c1 + c1*c1) % M3
    ni = ZZ(nm).inverse_mod(M3)
    return (((c0-c1)*ni) % M3, (-c1*ni) % M3)
def kpow(x,e):
    r=(1,0); b=x
    if e<0: b=kinv(b); e=-e
    while e:
        if e&1: r=kmul(r,b)
        b=kmul(b,b); e>>=1
    return r
def kroot11(u):   # unit u in K_v, return y with y^11 = u (Newton)
    y = (1,0) if (u[0]+u[1]) % 3 == 1 else (M3-1,0)
    for _ in range(12):
        f = kpow(y,11); df = kmul((11,0), kpow(y,10))
        y = ((y[0] - kmul((f[0]-u[0], f[1]-u[1]), kinv(df))[0]) % M3, (y[1] - kmul((f[0]-u[0], f[1]-u[1]), kinv(df))[1]) % M3)
    assert all((kpow(y,11)[i]-u[i]) % M3 == 0 for i in range(2))
    return y
def toRZ(x): return RZ(Q(x[0]) + Q(x[1])*zzv)
def logs_from_T(Tv):
    out=[]
    for k in forms:
        v = horner(Gco[k], Tv)       # element of RZ: (p0(a) + p1(a) zeta)
        co = v.lift().list(); co += [Q(0)]*(2-len(co))
        pr = []
        for c in co:
            l = c.lift().list(); l += [0]*(3-len(l)); l=[ZZ(t) for t in l]
            # a-components must vanish (value in K_v)
            assert l[1] % 3**(N-42) == 0 and l[2] % 3**(N-42) == 0, (k, [valuation(t,3) for t in l])
            pr.append(l[0] % M3)
        out.append(tuple(pr))   # log * 3^E as (c0,c1) in K_v
    return out
def point_from_z(zk):  # zk in O_K, z != 1 mod lambda : returns y, logs
    u = ((kpow(zk,3)[0]+2) % M3, kpow(zk,3)[1])
    y = kroot11(u)
    Tv = (toRZ(zk) - a) * toRZ(kpow(y,-4))
    return y, logs_from_T(Tv)
def point_near_inf(r):  # r in lambda*O_K ; z = r^-11, y = r^-3 (1+2 r^33)^(1/11); T = (r - a r^12) (1+2r^33)^(-4/11)
    w = kpow(r,33); u = ((1 + 2*w[0]) % M3, (2*w[1]) % M3); s = kroot11(u)
    Tv = (toRZ(r) - a*toRZ(kpow(r,12))) * toRZ(kpow(s,-4))

    return (r,s), logs_from_T(Tv)
if __name__ == '__main__':
    # test: P0 via z=-1 must reproduce logs11 values; zeta-action check
    y, lg = point_from_z((M3-1,0))
    print('P0 y=', y[0]%3**10, y[1]%3**10)
    print('P0 logs v:', [ (valuation(c0,3) if c0 else 99, valuation(c1,3) if c1 else 99) for c0,c1 in lg])
    y2, lg2 = point_from_z((0, M3-1))   # z = -zeta : zeta * P0
    zi = {1: (M3-1, M3-1), 2: (0,1)}   # zeta^-1 = zeta^2 = -1-zeta ; zeta^-2 = zeta
    ok = all( (kmul(zi[k[1]], lg[i])[0]-lg2[i][0]) % 3**(N-42)==0 and (kmul(zi[k[1]], lg[i])[1]-lg2[i][1]) % 3**(N-42)==0 for i,k in enumerate(forms))
    print('zeta-action check log(zeta P) = zeta^-j log P :', ok)
