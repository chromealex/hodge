"""Exhaustive conductor-exponent classification at p for E_{A,Z,tau}: y^2=x^3-3dAZx+tau d(dZ^3+A^3), d=D^s.
Reduction: (A,Z)->(uA,uZ) with u in Z_p^x a square (u≡1 mod p, p odd; u≡1 mod 8, p=2) gives an isomorphic curve
over Q_p (twist by u). Hence WLOG Z=z0 (exact, z0 a residue mod p resp. mod 8) if p∤Z, or A=a0 (exact) if p|Z.
The other variable runs over residue classes mod p^M, refined until Tate's algorithm with precision control decides
for at least one tau. Local constraints: primitivity, p∤A if p|D, v_p(dZ^3-A^3) ≡ 0 mod 11."""
import sys, collections
from tate_prec import Zp, tate, Insufficient
EX=10**4
def curve_f(A,Z,d,p,tau):
    a4=-3*d*A*Z; a6=tau*d*(d*Z*Z*Z+A*A*A)
    return tate([Zp(0,EX,p),Zp(0,EX,p),Zp(0,EX,p),a4,a6],p)
def run(D,s,p,Mmax=60,q=11):
    d=D**s; m0=8 if p==2 else p
    out=collections.Counter(); undecided=0
    stack=[]
    for z0 in range(m0):
        if z0%p==0: continue
        for A in range(p): stack.append(('Zfix',z0,A,1))
    for a0 in range(m0):
        if a0%p==0 or D%p==0: continue      # p|Z case needs p∤A; if p|D then p|Z impossible? (handled by constraint below)
        stack.append(('Afix',a0,0,1))
    while stack:
        kind,e,x,M=stack.pop()
        if kind=='Zfix': Aval,Zval=Zp(x,M,p),Zp(e,EX,p); Ares,Zres=x,e
        else: Aval,Zval=Zp(e,EX,p),Zp(x,M,p); Ares,Zres=e,x
        if Ares%p==0 and Zres%p==0: continue
        if D%p==0 and Ares%p==0: continue
        w=(d*Zres**3-Ares**3)%p**M
        if w!=0:
            v=0; y=w
            while y%p==0: y//=p; v+=1
            if v%q: continue
        dec={}
        for tau in (1,-1):
            try: dec[tau]=curve_f(Aval,Zval,d,p,tau)
            except Insufficient: pass
        if dec:
            key=tuple((tau,dec[tau][1],dec[tau][0],dec[tau][2]) for tau in sorted(dec))
            out[key]+=1
        else:
            if M>=Mmax: undecided+=1; print("UNDECIDED",kind,e,x,M); continue
            for i in range(p): stack.append((kind,e,x+i*p**M,M+1))
    return out,undecided
if __name__=="__main__":
    D,s,p=map(int,sys.argv[1:4])
    out,u=run(D,s,p)
    print("D=%d s=%d p=%d undecided=%d"%(D,s,p,u))
    for k,v in sorted(out.items(),key=str): print("  (tau,f,type,nrescale):",k," #classes",v)
