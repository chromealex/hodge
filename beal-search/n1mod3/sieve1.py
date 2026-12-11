import cypari2, math
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
N=1728; lmax=int(__import__('sys').argv[1]) if len(__import__('sys').argv)>1 else 200
mf=pari.mfinit([N,2],0); L=pari.mfeigenbasis(mf); flds=pari.mffields(mf)
print("level",N,"newforms",len(L),"field degrees",[int(pari.poldegree(f)) for f in flds],flush=True)
def ap(a4,a6,l): return int(pari.ellap(pari.ellinit([0,0,0,a4,a6]),l))
# precompute Frey traces per l
surv=[]
for i,F in enumerate(L):
    co=pari.mfcoefs(F,lmax); g=0
    for l in pari.primes([5,lmax]):
        l=int(l); al=co[l]; prod=pari(1)
        ordl=int(pari.znorder(pari.Mod(2,l)))
        for x in range(l):
            for w in [pow(2,j,l) for j in range(ordl)]:
                c=(2*w**3-x**3)%l
                if c==0: t=(l+1)**2-al**2
                else: t=ap((-6*w*x)%l,(2*(2*w**3+x**3))%l,l)-al
                prod=prod*t
        nm=prod if pari.type(prod)=='t_INT' else pari.norm(prod)
        if pari.type(nm)=='t_POLMOD': nm=pari.lift(nm)
        g=math.gcd(g,int(abs(nm))*l)
    fac=pari.factor(g) if g else 'ZERO'
    big=[int(p) for p in (fac[0] if g else [])]
    print(" form",i,"deg",int(pari.poldegree(flds[i])),"gcd:",fac,flush=True)
    if g==0 or max(big+[1])>=11: surv.append(i)
print("survivors (q>=11 not excluded):",surv)
