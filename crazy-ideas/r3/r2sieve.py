import cypari2, math
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
L=300
primes=[p for p in range(5,L) if pari.isprime(p)]
def Sset(l):
    S=set(); mult=False
    A=set(pow(2,e,l) for e in range(l))
    for w in A:
        for x in range(l):
            if (4*w**3-x**3)%l==0: mult=True; continue
            S.add(int(pari.ellap(pari.ellinit([0,0,0,-12*w*x,-4*x**3-16*w**3]),l)))
    return S,mult
SS={l:Sset(l) for l in primes}
for N in [108,432]:
    mf=pari.mfinit([N,2],0)
    for i,f in enumerate(pari.mfeigenbasis(mf)):
        co=pari.mfcoefs(f,L); g=0; used=0
        for l in primes:
            S,mult=SS[l]; al=co[l]
            P=pari(1)
            for s in S: P*=(al-s)
            if mult: P*=(al-(l+1))*(al+(l+1))
            nP=int(pari.norm(P))
            if nP: g=math.gcd(g,l*nP); used+=1
        print('N=%d f%d deg=%s a5,a7,a11,a13='%(N,i,pari.poldegree(pari.mfparams(f)[4]) if 0 else '?'),[str(co[j]) for j in (5,7,11,13)],'gcd=',pari.factor(g) if g else 0,'useful',used)
