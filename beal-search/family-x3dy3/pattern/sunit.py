# S-unit pseudo-solutions: D^s Z^3 - A^3 = ±prod_{p|3D} p^e (all solutions via PARI thue, exponents <= EMAX),
# and the unit class: j = 4*m  where (Z X^s - A)^3 / (D^s Z^3 - A^3) = ±eps^m  (if a unit), plus the
# general test alpha in ±eps^j Q^* E^{*11}.
import sys, cypari2, itertools
from math import gcd
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
D=int(sys.argv[1]); EMAX=int(sys.argv[2]) if len(sys.argv)>2 else 12
pari('BNF=bnfinit(y^3-%d,1); EPS=BNF.fu[1];'%D)
S=sorted(set(int(p) for p in pari.factor(6*D)[0]))
out={}
for s in (1,2):
    d=D**s
    pari('TH=thueinit(x^3-%d,1);'%d)   # x^3 - d y^3 ; we want d Z^3 - A^3 = n  <=>  A^3 - d Z^3 = -n
    for es in itertools.product(range(EMAX+1),repeat=len(S)):
        n=1
        for p,e in zip(S,es): n*=p**e
        for sg in (1,-1):
            sols=pari('thue(TH,%d)'%(-sg*n))
            for v in sols:
                A,Z=int(v[0]),int(v[1])
                if A==0 or Z==0 or gcd(A,Z)!=1: continue
                if Z<0: A,Z=-A,-Z
                al='Mod(%d*y^%d-(%d),y^3-%d)'%(Z,s,A,D)
                # j via 11th power test
                js=[]
                for j in range(11):
                    x=pari('%s/(%d)*Mod(EPS,y^3-%d)^(-%d)'%(al,1,D,j))
                    # need x in ±Q^* E^{*11}: test x^? ... use ideal factorization+nfroots after removing rational part
                    F=pari('idealfactor(BNF,%s)'%x)
                    byl={}
                    for i in range(len(F[0])):
                        pr=F[0][i]; e=int(F[1][i]); l=int(pari('(p)->p.p')(pr)); ee=int(pari('(p)->p.e')(pr))
                        byl.setdefault(l,[]).append((e,ee))
                    ok=True; q=pari('1')
                    for l,lst in byl.items():
                        npr=len(pari('idealprimedec(BNF,%d)'%l))
                        cs={(e*pow(ee,-1,11))%11 for e,ee in lst}
                        if len(lst)<npr: cs.add(0)
                        if len(cs)>1: ok=False;break
                        c=cs.pop()
                        q*=l**c
                    if not ok: break  # ideal condition independent of j
                    y=pari('%s/(%s)'%(x,q))
                    for sgn in (1,-1):
                        if int(pari('#nfroots(BNF,x^11-(%d)*lift(%s))'%(sgn,y)))>0: js.append(j)
                key=(s,A,Z)
                if key not in out: out[key]=(d*Z**3-A**3,sorted(set(js)))
print("D=%d S=%s"%(D,S))
agg={}
for k,(w,js) in sorted(out.items()):
    print("  s=%d A=%d Z=%d  w=%d  j=%s"%(k[0],k[1],k[2],w,js))
    for j in js: agg.setdefault(j,[]).append(k)
print("JSET D=%d"%D, sorted(agg))
