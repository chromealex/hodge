# Frey-newform sieve mod q for A^3+B^q=d Z^3 (primitive, nonzero).  usage: sieve.py d N [q]
import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
d=int(sys.argv[1]); N=int(sys.argv[2]); q=int(sys.argv[3]) if len(sys.argv)>3 else 11
ls=[l for l in pari.primes(60) if int(l)>3 and (6*d*q*N)%int(l)!=0]
ls=[int(l) for l in ls][:12]
def allowed(l):
    S=set(); pw=set(pow(x,q,l) for x in range(l))
    for a in range(l):
        for z in range(l):
            if a==0 and z==0: continue
            w=(d*z**3-a**3)%l
            if w not in pw: continue
            if w==0: S.add((l+1)%q); S.add((-(l+1))%q); continue
            E=pari.ellinit([0,0,0,(-3*d*a*z)%l,(d*(d*z**3+a**3))%l],l)
            S.add(int(pari.ellap(E))%q)
    return sorted(S)
sets={l:allowed(l) for l in ls}
print("SETS",d,N,{l:len(s) for l,s in sets.items()})
mf=pari.mfinit([N,2],0); n=int(pari.mfdim(mf))
fs=pari.mfeigenbasis(mf); M=pari.mfcoefs(mf,max(ls))
tot=0; surv=[]
for i,f in enumerate(fs):
    pol=pari.mffields(mf)[i]; deg=int(pari.poldegree(pol)); tot+=deg
    co=pari('(M,mf,f)->M*mftobasis(mf,f)')(M,mf,f)
    vals=[]
    alive=True
    for l in ls:
        a=co[l]; v=1
        for b in sets[l]: v=v*(a-b)
        nm=pari.norm(v) if deg>1 else v
        vals.append(v)
        if int(nm)%q!=0: alive=False; break
    if not alive: continue
    if deg==1:
        surv.append((i,1,[int(co[l]) for l in ls[:6]])); continue
    nf=pari.nfinit(pol); prs=pari.idealprimedec(nf,q); ok=0
    for P in prs:
        if all(v==0 or int(pari.idealval(nf,pari.lift(v),P))>0 for v in vals): ok+=1
    if ok: surv.append((i,deg,str(pol)))
assert tot==n, (tot,n)
print("RESULT d=%d N=%d dim=%d survivors=%d"%(d,N,n,len(surv)))
for s in surv: print("  SURV",s)
