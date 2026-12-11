# 2-adic profile of odd t = -r + 2^(11k) u for k=1..6, u odd mod 64 (closure of D3-2 gap (b)).
import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
for f in ("param.gp","profiles.gp","exhaust.gp"): pari('read("%s")'%f)
prof=pari('(t,p)->profw(wt(t),p)')
r=int(pari('truncate(polrootspadic(x^3-%s,2,200)[1])'%D))
for k in range(1,5):
    S=set()
    for u in range(1,64,2): S.add(str(prof(pari((-r+2**(11*k)*u)%(2**200)),2)).replace(' ',''))
    print(k,S)
