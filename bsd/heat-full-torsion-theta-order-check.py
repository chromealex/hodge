# HEAT-050: I-adic moments (binomial basis, mod p) of the quaternion-model theta element at primes q with full p-torsion vs p not dividing N_q. Needs bsd/heat-T-zeroth-moment-check.py copied to /tmp/thetaf.py. Usage: python3 bsd/heat-full-torsion-theta-order-check.py
import sys
sys.argv=[sys.argv[0],'1']
exec(open('/tmp/thetaf.py').read().split("res=[]")[0])
def isp(n):
    if n<2:return False
    i=2
    while i*i<=n:
        if n%i==0:return False
        i+=1
    return True
def count(q):
    sq=set((y*y)%q for y in range(1,q))
    N=1
    for x in range(q):
        v=(x*x*x-1156*x)%q
        N+= 1 if v==0 else (2 if v in sq else 0)
    return N
def tors(q,p):
    # dimension of E(F_q)[p]: count points P with pP=O via brute force on group? use: full iff p^2|N and q=1 mod p and Frobenius trivial: test #E(F_q)[p] by counting points of order dividing p
    return None
def prim(q):
    fs=[];n=q-1;d=2
    while d*d<=n:
        if n%d==0:
            fs.append(d)
            while n%d==0:n//=d
        d+=1
    if n>1:fs.append(n)
    g=2
    while any(pow(g,(q-1)//f,q)==1 for f in fs): g+=1
    return g
def moments(q,p,maxi=5):
    b=next(i for i in range(1,q) if i*i%q==q-1)
    g=prim(q); logs={};x=1
    for j in range(q-1): logs[x]=j; x=x*g%q
    c=[0]*(q-1)
    for (a0,a1,a2,a3) in normal_forms(q):
        A=(a0+a1*b)%q;B=(a2+a3*b)%q;C=(-a2+a3*b)%q;D=(a0-a1*b)%q
        if B:
            if A==0: continue
            k=(logs[(-A)%q]-logs[B])%(q-1)
        elif D:
            if C==0: continue
            k=(logs[(-C)%q]-logs[D])%(q-1)
        else: continue
        c[k]+=f(q,a0,a1,a2,a3)
    # group ring element over Z/p[Z/p] via k mod p (needs p | q-1)
    e=[0]*p
    for k in range(q-1): e[k%p]+=c[k]
    # I-adic order: coefficients in basis (sigma-1)^i: moments sum e[k]*binom(k,i)
    from math import comb
    return [sum(e[k]*comb(k,i) for k in range(p))%p for i in range(maxi)]
p=int(sys.argv_p) if False else None
import itertools
def frob_full(q,p,N):
    # full p-torsion iff p^2 | N and the group E(F_q)[p] has p^2 elements: check via counting x with [p]P=O is expensive; use CM: q=a^2+b^2, N=q+1-t, full iff p | (pi-1) for pi=Frobenius => p^2|N and p | t-2 and p^2 | (t^2-4q)
    t=q+1-N
    return N%(p*p)==0 and (t*t-4*q)%(p*p)==0 and (q-1)%p==0
for p in (5,13):
    rows=[]
    for q in range(5,40000,4):
        if not isp(q) or q==17 or (q-1)%(2*p): continue
        N=count(q) if q<40000 else None
        full=frob_full(q,p,N); part=(N%p==0)
        if not part and len([r for r in rows if r[1]=='none'])>=4: continue
        if part and not full and len([r for r in rows if r[1]=='partial'])>=4: continue
        if full and len([r for r in rows if r[1]=='full'])>=6: continue
        rows.append((q,'full' if full else ('partial' if part else 'none'),N,moments(q,p)))
        if len([r for r in rows if r[1]=='full'])>=6 and len(rows)>=14: break
    for r in rows: print(p,r)
