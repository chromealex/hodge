import cypari2, sys, re, ast
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
primes=[p for p in range(67,260) if pari.isprime(p)]
def roots(H,t,p,w):
    try: P=pari.hgmeulerfactor(H,t,p)
    except Exception: return None
    if pari.poldegree(P)<7: return None
    c=0
    for s in (1,-1):
        Q=P
        while pari.subst(Q,'x',pari(s)/pari(p)**w)==0:
            Q=pari.divrem(Q,pari(f"1-({s})*{p}^{w}*x"))[0]; c+=1
    return c
for line in open(sys.argv[1]):
    if 'cands' not in line: continue
    fam=ast.literal_eval(line.split(' w=')[0]); H=pari.hgminit(fam,[1]*7)
    cands=re.findall(r"'(-?\d+/\d+)'",line)
    for t in cands:
        r=[roots(H,pari(t),p,3) for p in primes]; r=[x for x in r if x is not None]
        fr=sum(x>=3 for x in r)/max(1,len(r))
        print(fam,t,'frac',round(fr,2),'of',len(r), 'CONFIRMED' if fr>=0.3 else '')
