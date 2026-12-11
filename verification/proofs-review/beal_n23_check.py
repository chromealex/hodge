# Reviewer (independent): Beal N23 x^3+y^q=2^n, n=3k+2. Frey E: Y^2=X^3-12wxX+4(4w^3+x^3), w=2^k.
import cypari2, random
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
def E(x,w): return pari.ellinit([0,0,0,-12*w*x,4*(4*w**3+x**3)])
# 1) conductor exponents at 2,3 on random coprime samples
random.seed(7); bad=0; stats={}
for _ in range(300):
    k=random.randrange(0,13); w=2**k; x=random.randrange(-10**6,10**6)|1
    if x%3==0 and False: pass
    y3=4*w**3-x**3
    if y3==0: continue
    e=E(x,w); N=int(pari.ellglobalred(e)[0])
    a2=int(pari.valuation(N,2)); a3=int(pari.valuation(N,3))
    key=('k0' if k==0 else 'k>=1', x%4, x%3==0)
    stats.setdefault(key,set()).add((a2,a3))
print('conductor exponents (v2,v3) by (k-class, x mod 4, 3|x):',stats)
# 2) sieve over newforms of level N
def sieve(levels,ws_mode):
    for N in levels:
        mf=pari.mfinit([N,2],0); B=pari.mfeigenbasis(mf)
        for fi in range(len(B)):
            f=B[fi]; co=pari.mfcoefs(f,260)
            g=0
            for l in pari.primes([1,200]):
                l=int(l)
                if l<5: continue
                al=co[l]
                if ws_mode=='n2': ws=[1]
                else: ws=sorted(set(pow(2,j,l) for j in range(l)))
                prod=pari(1)
                for w in ws:
                    for x in range(l):
                        if (4*w**3-x**3)%l==0: t=(l+1)**2-al**2
                        else:
                            t=int(pari.ellap(E(x,w),l))-al
                        prod=prod*t
                Bl=l*pari.norm(pari.liftall(prod)) if pari.type(prod)!='t_INT' else l*prod
                try: Bl=pari.norm(prod)*l
                except Exception: pass
                g=pari.gcd(g,Bl)
                if g!=0 and all(int(pp)<=7 for pp in pari.factor(abs(g))[0]): break
            print('level',N,'form',fi,'gcd primes',[int(pp) for pp in pari.factor(abs(g))[0]] if g!=0 else 'ZERO')
print('n>=5:'); sieve([108,432],'all')
print('n=2:'); sieve([216,432],'n2')
