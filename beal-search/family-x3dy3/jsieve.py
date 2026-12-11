# Joint Frey-trace + cubic-unit-character sieve for A^3+B^q=D^s Z^3 (primitive, nonzero),
# alpha = Z X^s - A = +-eps^j beta^q in E=Q(X), X^3=D (needs h_E prime to q, 3 not | B).
# usage: jsieve.py D s N [q] [lmax]
import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,s,N=map(int,sys.argv[1:4]); q=int(sys.argv[4]) if len(sys.argv)>4 else 11
lmax=int(sys.argv[5]) if len(sys.argv)>5 else 200
d=D**s
bnf=pari.bnfinit(pari('x^3-%d'%D),1)
h=int(pari('(b)->b.no')(bnf)); fu=pari('(b)->b.fu')(bnf)
eps=pari.lift(fu[0]) if len(fu)>0 else None
print("FIELD D=%d h=%d eps=%s"%(D,h,eps))
assert h%q!=0
ls=[int(l) for l in pari.primes([2,lmax]) if int(l)>3 and (6*D*q*N)%int(l)!=0]

pari(r"""
allowedgp(D,s,d,q,l,eps)={
  my(fa=factormod(x^3-D,l)[,1],cs=List(),S=vector(q,j,[]),g=znprimroot(l),uq=((l-1)%q==0));
  for(i=1,#fa,my(G=lift(fa[i]),n=l^poldegree(G)-1);
    if(n%q==0,
      my(e=n/q,gen,T=Map(),c);
      for(t=2,10^4,gen=Mod(Mod(1,l)*(x+t),G)^e; if(gen!=Mod(Mod(1,l),G),break));
      c=Mod(Mod(1,l),G); for(k=0,q-1,mapput(T,Vecrev(lift(lift(c)),poldegree(G)),k);c*=gen);
      listput(cs,[G,e,T])));
  my(dl=(v,C)->my(m=Mod(Mod(1,l)*v,C[1]));if(m==0,-1,mapget(C[3],Vecrev(lift(lift(m^C[2])),poldegree(C[1])))));
  my(ek=vector(#cs,i,dl(eps,cs[i])), gk=vector(#cs,i,dl(lift(g),cs[i])));
  my(ind=(w)->if(uq,znlog(w,g)%q,0));
  my(P=concat([[1,0]],vector(l,t,[t-1,1])));
  for(pi=1,#P,my(a0=P[pi][1],z0=P[pi][2],w0=Mod(d*z0^3-a0^3,l),tr0,ks,iw);
    if(w0==0,tr0=[(l+1)%q,(-(l+1))%q],tr0=lift(Mod(ellap(ellinit([0,0,0,-3*d*a0*z0,d*(d*z0^3+a0^3)],l)),q)));
    ks=vector(#cs,i,dl(z0*x^s-a0,cs[i]));
    iw=if(w0==0,0,ind(w0));
    for(m=0,if(uq,2*q,2)-1,
      if(w0!=0 && uq && (iw+3*m)%q!=0,next);
      my(tr=if(w0==0,tr0,[lift(Mod((-1)^m*tr0,q))]));
      for(j=0,q-1,
        my(ok=1);for(i=1,#cs,if(ks[i]>=0&&(ks[i]+m*gk[i])%q!=(j*ek[i])%q,ok=0;break));
        if(ok,S[j+1]=setunion(S[j+1],Set(tr))))));
  [S,#cs]
}
""")

def allowed(l):
    r=pari('allowedgp')(D,s,d,q,l,eps)
    S={j:set(int(t) for t in r[0][j]) for j in range(q)}
    return S,int(r[1])
sets={}; 
for l in ls:
    S,nc=allowed(l)
    sets[l]=S
    if nc: print('L',l,'nc',nc,{j:len(S[j]) for j in range(q)},flush=True)
print("LS",ls)

alivej=[j for j in range(q) if all(len(sets[l][j])>0 for l in ls)]
print("J_ALIVE_LOCAL",alivej)
mf=pari.mfinit([N,2],0); n=int(pari.mfdim(mf))
fs=pari.mfeigenbasis(mf); fl=pari.mffields(mf); M=pari.mfcoefs(mf,max(ls))
tot=0; res={j:[] for j in alivej}
for i,f in enumerate(fs):
    pol=fl[i]; deg=int(pari.poldegree(pol)); tot+=deg
    co=pari('(M,mf,f)->M*mftobasis(mf,f)')(M,mf,f)
    nf=None
    for j in alivej:
        vals=[]; alive=True
        for l in ls:
            a=co[l]; v=1
            for b in sets[l][j]: v=v*(a-b)
            nm=pari.norm(v) if deg>1 else v
            vals.append(v)
            if int(nm)%q!=0: alive=False; break
        if not alive: continue
        if deg==1: res[j].append((i,1,[int(co[l]) for l in ls[:5]])); continue
        if nf is None: nf=pari.nfinit(pol)
        ok=sum(1 for P in pari.idealprimedec(nf,q) if all(v==0 or int(pari.idealval(nf,pari.lift(v),P))>0 for v in vals))
        if ok: res[j].append((i,deg,str(pol)))
assert tot==n
print("RESULT D=%d s=%d N=%d dim=%d"%(D,s,N,n))
for j in alivej: print("  j=%d survivors=%d %s"%(j,len(res[j]),res[j]))
