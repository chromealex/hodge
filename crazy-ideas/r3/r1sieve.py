import cypari2, math, sys
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
exec(open('r1mod3.py').read().split('cl=collections')[0])
L=200
primes=[p for p in range(5,L) if pari.isprime(p)]
def Sset(l):
    S=set(); mult=False
    for w in set(pow(2,e,l) for e in range(l)):
        for x in range(l):
            if (2*w**3-x**3)%l==0: mult=True; continue
            a,b=curve(w,x); S.add(int(pari.ellap(pari.ellinit([0,0,0,a,b]),l)))
    return S,mult
SS={l:Sset(l) for l in primes}
mf=pari.mfinit([1728,2],0); B=pari.mfeigenbasis(mf); print('newforms',len(B),flush=True)
surv=[]
for i,f in enumerate(B):
    co=pari.mfcoefs(f,L); g=0
    for l in primes:
        S,mult=SS[l]; al=co[l]; P=pari(1)
        for s in S: P*=(al-s)
        if mult: P*=(al-(l+1))*(al+(l+1))
        nP=int(pari.norm(P))
        if nP: g=math.gcd(g,l*nP)
    big=[int(p) for p in pari.factor(g)[0]] if g else ['ALL']
    rat = all(pari.type(co[p])=='t_INT' for p in primes[:10])
    print(i,'rational' if rat else 'irrational','a5..a13',[str(co[p]) for p in (5,7,11,13)],'q-bound primes:',big,flush=True)
