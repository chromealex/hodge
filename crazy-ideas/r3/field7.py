import cypari2, sys
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
primes=[p for p in range(5,100) if pari.isprime(p)]
def roots(H,t,p,w=3):
    try: P=pari.hgmeulerfactor(H,t,p)
    except Exception: return None
    if pari.poldegree(P)<7: return None
    c=0
    for s in (1,-1):
        Q=P
        while pari.subst(Q,'x',pari(s)/pari(p)**w)==0:
            Q=pari.divrem(Q,pari(f"1-({s})*{p}^{w}*x"))[0]; c+=1
    return c
def run(fam,t):
    H=pari.hgminit(fam,[1]*7)
    data={p:roots(H,pari(t),p) for p in primes}
    data={p:r for p,r in data.items() if r is not None}
    ex={p for p,r in data.items() if r>=3}
    best=None
    for D in range(-400,401):
        if D in (0,1) or not pari.issquarefree(D): continue
        inert={p for p in data if pari.kronecker(D,p)==-1}
        mism=len(ex^inert)
        if best is None or mism<best[0]: best=(mism,D)
    print(fam,t,'extra',len(ex),'/',len(data),'best D',best[1],'mismatches',best[0])
for fam,t in [([2]*7,'64'),([2]*7,'-1'),([2]*7,'100'),([2,2,2,2,2,3],'4/27'),([2,2,2,2,2,3],'5/27')]:
    run(fam,t)
