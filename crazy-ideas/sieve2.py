import cypari2, math
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
L=400
def forms(N):
    mf=pari.mfinit([N,2],0); B=pari.mfeigenbasis(mf); out=[]
    for f in B:
        co=pari.mfcoefs(f,L); out.append(co)
    return out
def Sset(l):
    S=set(); mult=False
    two=[pow(2,e,l) for e in range(l)]; A=set(two)
    for a in A:
        for b in range(l):
            c=(a**3+b**3)%l
            if c==0: mult=True; continue
            E=pari.ellinit([0,0,0,3*a*b%l,(b**3-a**3)%l],l)  # over F_l
            S.add(int(pari.ellap(pari.ellinit([0,0,0,3*a*b,b**3-a**3]),l)))
    return S,mult
primes=[p for p in range(5,L) if pari.isprime(p)]
SS={l:Sset(l) for l in primes}
for N in [36,72,144]:
    for i,co in enumerate(forms(N)):
        g=0; used=[]
        for l in primes:
            al=co[l]
            S,mult=SS[l]
            vals=[al-s for s in S]+([al-(l+1),al+(l+1)] if mult else [])
            P=pari(1)
            for v in vals: P*=v
            nP=int(pari.norm(P)) if pari.type(P)!='t_INT' else int(P)
            if nP!=0: g=math.gcd(g,l*nP); used.append(l)
        print('N=%d form %d a2..a13='%(N,i), [str(co[j]) for j in (5,7,11,13)], 'gcd=', pari.factor(g) if g else 0, 'useful l:',used[:8], len(used))
