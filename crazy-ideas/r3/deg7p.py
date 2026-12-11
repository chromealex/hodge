# R3: Hodge points of degree-7 weight-6 HGMs (1/pi^3 type), alpha = {1/2} u S6, beta=0.
import cypari2, sys, math, itertools, collections
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
phi={m:int(pari.eulerphi(m)) for m in range(2,31)}
fams=[]
ms=[m for m in phi if m>=2 and phi[m]<=6]
def gen(rem,start,cur):
    if rem==0: fams.append(cur[:]); return
    for i in range(start,len(ms)):
        m=ms[i]
        if phi[m]<=rem: cur.append(m); gen(rem-phi[m],i,cur); cur.pop()
gen(7,0,[])
fams=[f for f in fams if 2 in f]
D=int(sys.argv[1]) if len(sys.argv)>1 else 7
primes=[p for p in range(7,62) if pari.isprime(p)]
def roots(H,t,p,w):
    try: P=pari.hgmeulerfactor(H,t,p)
    except Exception: return None
    if pari.poldegree(P)<7: return None
    c=0
    for s in (1,-1):
        Q=P
        while True:
            r=pari.subst(Q,'x',pari(s)/pari(p)**w)
            if r!=0: break
            Q=pari.divrem(Q,pari(f"1-({s})*{p}^{w}*x"))[0]; c+=1
    return c
out=[]
import os
K=int(os.environ.get('K','0')); M=int(os.environ.get('M','1'))
for fi,f in enumerate(fams):
    if fi%M!=K: continue
    H=pari.hgminit(f,[1]*7)
    w=int(pari.hgmparams(H)[1])//2
    tab={}
    for p in primes:
        tab[p]={}
        for a in range(2,p):  # t mod p, t != 0,1
            r=roots(H,pari(a),p,w)
            if r is not None: tab[p][a]=r
    # rational t: box + powers
    T=set()
    B=80
    for b in range(1,B+1):
        for a in range(-B,B+1):
            if a and math.gcd(a,b)==1 and a!=b: T.add((a,b))
    for k in range(2,13):
        for a in range(1,40):
            for b in range(1,40):
                if math.gcd(a,b)==1 and (a**k,b**k) not in T:
                    T.add((a**k,b**k)); T.add((-a**k,b**k))
    hits=[]
    for (a,b) in T:
        good=0; ex=0
        for p in primes:
            if b%p==0 or a%p==0: continue
            tm=a*pow(b,-1,p)%p
            if tm in tab[p]:
                good+=1; ex+= tab[p][tm]>=3
        if good>=10 and ex>=0.35*good: hits.append((ex/good,a,b))
    hits.sort(reverse=True)
    print(f, 'w=',w,'cands:',[(round(r,2),f"{a}/{b}") for r,a,b in hits[:12]], flush=True)
