import cypari2, math, sys
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
def newforms(N):
    mf=pari.mfinit([N,2],0); L=pari.mfeigenbasis(mf)
    out=[]
    for F in L:
        P=pari.mffields(mf) # unused
        co=pari.mfcoefs(F,400)
        pol=pari('(F)->F[2][4]') if 0 else None
        out.append(co)
    return mf,L,out
def ap_curve(a4,a6,l):
    E=pari.ellinit([0,0,0,a4,a6]); return int(pari.ellap(E,l))
def run(N, xclass, kzero=False, lmax=200):
    mf=pari.mfinit([N,2],0); L=pari.mfeigenbasis(mf); flds=pari.mffields(mf)
    print("level",N,"newforms",len(L),[pari.poldegree(f) for f in flds])
    res=[]
    for i,F in enumerate(L):
        co=pari.mfcoefs(F,lmax); fld=flds[i]
        g=0
        for l in pari.primes([5,lmax]):
            l=int(l)
            if l<5: continue
            al=co[l]  # polmod or int
            prod=pari(1)
            ordl=int(pari.znorder(pari.Mod(2,l)))
            ws=[pow(2,j,l) for j in range(ordl)] if not kzero else [1]
            for x in range(l):
                # x class mod 4 is independent of x mod l (CRT)
                for w in ws:
                    c=(4*w**3 - x**3)%l
                    if c==0: t=(l+1)**2 - al**2
                    else:
                        a4=(-12*w*x)%l; a6=(4*(4*w**3+x**3))%l
                        D=(4*a4**3+27*a6**2)%l
                        if D==0: continue  # can't happen when c!=0? check
                        t=ap_curve(a4,a6,l)-al
                    prod=prod*t
            nm=prod if pari.type(prod)=='t_INT' else pari.norm(prod)
            if pari.type(nm)=='t_POLMOD': nm=pari.lift(nm)
            nm=int(abs(nm))*l
            g=math.gcd(g,nm)
        fac=pari.factor(g) if g else 'ZERO'
        res.append((i,fld,fac)); print(" form",i,fld,"gcd factor:",fac,flush=True)
    return res
K0=(sys.argv[1]=="k0"); [run(int(N),None,kzero=K0) for N in sys.argv[2:]]
