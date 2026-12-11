# Kraus-type elimination of the CM obstruction for x^3+y^q=2^n, n=3j+1, j>=1 (N13), q = 2 mod 3.
# Frey E_{x,w}: Y^2=X^3-6wxX+2(2w^3+x^3), w=2^j; rho_E,q ~ rho_CM,q, E_CM: Y^2=X^3-1080X-13662.
# For l=2kq+1 prime: y^q mod l in mu_2k u {0}. a_l(E_{x,w}) = (w/l) a_l(E_t), t=x/w, E_t: Y^2=X^3-6tX+2(2+t^3).
# u = w^3 (2-t^3); u in mu_2k  <=>  dlog(u) = 0 mod q  <=> j*3*L2 + dlog(2-t^3) = 0 mod q.
import cypari2, sys
pari=cypari2.Pari(); pari.allocatemem(10**9)
ECM=pari.ellinit([0,0,0,-1080,-13662])
def ells_for_q(q, kmax=400):
    for k in range(1,kmax+1):
        l=2*k*q+1
        if pari.isprime(l): yield k,l
def survivors(q,k,l,prev=None):
    aCM=int(pari.ellap(ECM,l))
    g=int(pari.znprimroot(l)); M=(l-1)//q
    # dlog mod q: z -> z^M is a hom onto mu_q; table of (g^M)^i
    h=pow(g,M,l); tab={}; c=1
    for i in range(q): tab[c]=i; c=c*h%l
    L2=tab[pow(2,M,l)]
    if L2==0: return None          # 2 is a q-th power: no info on j
    leg2=int(pari.kronecker(2,l))
    inv3L2=pow(3*L2,-1,q)
    S=set()   # surviving (j mod q, j mod 2)
    for t in range(l):
        v=(2-t*t*t)%l
        if v==0:
            if (aCM*aCM-4)%q==0: return 'ALL'
            continue
        dv=tab[pow(v,M,l)]
        jq=(-dv*inv3L2)%q
        if prev is not None and (jq,0) not in prev and (jq,1) not in prev: continue
        At=int(pari.ellap(pari.ellinit([0,0,0,(-6*t)%l,(2*(2+t**3))%l]),l))
        for par in (0,1):
            sgn = leg2**par
            if (sgn*At - aCM)%q==0: S.add((jq,par))
    return S
def run(q, need=4):
    inter=None; used=[]
    for k,l in ells_for_q(q):
        S=survivors(q,k,l,inter)
        if S is None or S=='ALL': continue
        inter=S if inter is None else inter & S
        used.append(l)
        if not inter: return True, used
        if len(used)>=40: break
    return False, (used, sorted(inter) if inter else inter)
if __name__=='__main__':
    lo,hi=int(sys.argv[1]),int(sys.argv[2])
    for q in pari.primes([lo,hi]):
        q=int(q)
        if q%3!=2: continue
        ok,info=run(q)
        print(q, 'ELIMINATED' if ok else 'OPEN', info, flush=True)
