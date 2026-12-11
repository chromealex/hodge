# Possible lowered levels for the Frey curve of A^3+B^q=d*Z^3 (A,B,Z coprime, nonzero).
# E: y^2=x^3-3dAZ x + tau*d(dZ^3+A^3), Delta=-432 d^2 B^(2q). tau=+-1 chosen per solution (A,B,Z)->(-A,-B,-Z).
import sys, random, itertools, cypari2
pari=cypari2.Pari(); pari.allocatemem(10**9)
DISC=pari("(e)->e.disc")
def frey(A,Z,d,tau): return pari.ellinit([0,0,0,-3*d*A*Z, tau*d*(d*Z**3+A**3)])
def local_exps(d,p,q=11,trials=400,maxk=2):
    """set of possible (exponent at p after level lowering) over p-adic classes, for best tau.
    returns set of frozensets: for each sampled class, the set of exponents achievable by tau choice"""
    res=set(); rnd=random.Random(p*1000+d)
    for k in range(0,maxk+1):   # v_p(B)=k
        for _ in range(trials):
            if k==0:
                A=rnd.randrange(1,10**12); Z=rnd.randrange(1,10**12)
                # random valuations of A, Z at p
                A*=p**rnd.choice([0,0,0,1,2,3]); 
                if A%p==0: Z+= (Z%p==0)
                else: Z*=p**rnd.choice([0,0,0,1,2,3])
                if pari.gcd(A,Z)!=1: continue
                w=d*Z**3-A**3
                if w==0 or pari.valuation(w,p)%q!=0: continue
                if pari.valuation(w,p)!=0: continue
            else:
                # need d Z^3 = A^3 mod p^(qk) exactly valuation qk: p must not divide AZd... A,Z units
                Z=rnd.randrange(1,10**6)
                if Z%p==0: continue
                M=p**(q*k+3)
                # solve A^3 = d Z^3 mod M
                try:
                    sols=pari.polrootsmod(pari('x^3')-d*Z**3, M) if False else None
                except Exception: sols=None
                # all cube roots of d*Z^3 mod M by digit lifting
                roots=[a for a in range(p) if (a**3-d*Z**3)%p==0]
                m=p
                while m<M:
                    roots=[a+m*t for a in roots for t in range(p) if ((a+m*t)**3-d*Z**3)%(m*p)==0]
                    m*=p
                    roots=list(set(roots))[:50]
                if not roots: continue
                A=rnd.choice(roots)
                w=d*Z**3-A**3
                if w==0: continue
                v=pari.valuation(w,p)
                if v< q*k: continue
                ok=False
                for j in [q*k-1,q*k,q*k-2]:
                    for t in range(1,p*p):
                        A2=A+p**j*t
                        w=d*Z**3-A2**3
                        if w!=0 and pari.valuation(w,p)==q*k and pari.gcd(A2,Z)==1:
                            A=A2; ok=True; break
                    if ok: break
                if not ok: continue
            opts=set()
            for tau in (1,-1):
                E=frey(A,Z,d,tau)
                lr=pari.elllocalred(E,p)
                f=int(lr[0])
                # level lowering: multiplicative with q | v_p(Delta_min) removed
                if f==1:
                    Em=pari.ellminimalmodel(E)
                    if pari.valuation(DISC(Em),p)%q==0: f=0
                opts.add(f)
            res.add((k,frozenset(opts)))
    return res
if __name__=="__main__":
    d=int(sys.argv[1]); q=int(sys.argv[2]) if len(sys.argv)>2 else 11
    ps=sorted(set([2,3]+[int(p) for p in pari.factor(d)[0]]))
    for p in ps:
        print(d,p,sorted([(k,tuple(sorted(s))) for k,s in local_exps(d,p,q)]))
