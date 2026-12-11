# n=2: x^3+y^q=4. Frey (N23, k=0): E_x: Y^2=X^3-12xX+4(4+x^3); obstruction form 216#3 = E_1: Y^2=X^3-12X+20.
# l=2kq+1: need u=4-x^3 in mu_2k u {0} and a_l(E_x) = a_l(E_1) mod q (or (l+1)^2=a^2 mod q if u=0).
import cypari2, sys
pari=cypari2.Pari(); pari.allocatemem(10**9)
E1=pari.ellinit([0,0,0,-12,20])
def run(q,kmax=400):
    for k in range(1,kmax+1):
        l=2*k*q+1
        if not pari.isprime(l): continue
        a1=int(pari.ellap(E1,l)); bad=False
        for x in range(l):
            u=(4-x**3)%l
            if u==0:
                if ((l+1)**2-a1*a1)%q==0: bad=True; break
                continue
            if pow(u,2*k,l)!=1: continue
            if (int(pari.ellap(pari.ellinit([0,0,0,(-12*x)%l,(4*(4+x**3))%l]),l))-a1)%q==0: bad=True; break
        if not bad: return True,l
    return False,None
lo,hi=int(sys.argv[1]),int(sys.argv[2])
for q in pari.primes([lo,hi]):
    q=int(q)
    if q<11: continue
    ok,l=run(q); print(q,'ELIMINATED' if ok else 'OPEN', l, flush=True)
