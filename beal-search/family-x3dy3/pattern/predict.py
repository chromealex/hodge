# For cube-free D: list (A,Z) small coprime with alpha = Z X^s - A in ±eps^j Q^* E^{*11} (j != 0 possible),
# i.e. rational points of T_(D,j) of small height.  Output j -> examples.
import sys, cypari2
from math import gcd
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
D=int(sys.argv[1]); H=int(sys.argv[2]) if len(sys.argv)>2 else 40
bnf=pari.bnfinit(pari('y^3-%d'%D),1)
h=int(pari('(b)->b.no')(bnf)); eps=pari.lift(pari('(b)->b.fu')(bnf)[0])
pari('BNF=bnfinit(y^3-%d,1);'%D)
print("D",D,"h",h,"eps",eps,flush=True)
res={}
for s in (1,2):
  for A in range(-H,H+1):
    for Z in range(1,H+1):
      if A==0 or gcd(A,Z)!=1: continue
      al=pari('Mod(%d*y^%d-(%d),y^3-%d)'%(Z,s,A,D))
      # ideal factorization: exponents at primes over each l must be ≡ c_l * e mod 11
      F=pari('idealfactor(BNF,%s)'%al)
      ok=True; byl={}
      for i in range(int(pari('#%s[,1]'%F)) if False else len(F[0])):
        pr=F[0][i]; e=int(F[1][i]); l=int(pari('(p)->p.p')(pr)); ee=int(pari('(p)->p.e')(pr))
        byl.setdefault(l,[]).append((e,ee))
      for l,lst in byl.items():
        # need e ≡ c*ee mod 11 for a common c ; total norm valuation consistent with rational l^c
        cs=set()
        for (e,ee) in lst:
            cs.add((e*pow(ee,-1,11))%11)
        # all primes over l must appear (exps 0 for absent): check count of primes over l
        npr=len(pari('idealprimedec(BNF,%d)'%l))
        if len(lst)<npr: cs.add(0)
        if len(cs)>1: ok=False;break
      if not ok: continue
      # remove rational part: alpha / prod l^{c_l}, then test eps^-j * that in E^{*11} up to sign
      q=1
      for l,lst in byl.items():
        e,ee=lst[0]; c=(e*pow(ee,-1,11))%11; q*=l**c
      for j in range(11):
        for sg in (1,-1):
          x=pari('Mod(%d,y^3-%d)'%(sg,D))*al/q*pari('Mod(%s,y^3-%d)'%(eps,D))**(-j)
          if pari('ispower(%s,11)'%pari.lift(x)) if False else int(pari('#nfroots(BNF,x^11-(%s))'%pari.lift(x)))>0:
            res.setdefault(j,[]).append((s,A,Z,int(Z**3*D**s-A**3)))
print("RESULT D=%d h=%d"%(D,h))
for j in sorted(res): print("  j=%d  n=%d  first:%s"%(j,len(res[j]),res[j][:4]))
