# Frobenius traces on V_t = H^1(P^1, j_*(F_L (x) phi_t^* G_X)) via Hasse polynomials (truncated periods mod p).
import sys
from blocks import BLOCKS, coeffs
from sympy import isprime, sqrt_mod, legendre_symbol as leg
def cen(x,p):
    x%=p; return x-p if x>p//2 else x
def hasse(abc,p):
    u=[int(x)%p for x in coeffs(abc,p)]
    vals=[0]*p
    for r in range(p):
        acc=0
        for k in range(p-1,-1,-1): acc=(acc*r+u[k])%p
        vals[r]=cen(acc,p)
    return vals
def twist_sign(H,kappa,p):
    # a(kappa/r) = eps * a(r)?
    eps=set()
    for r in range(1,p):
        a1=H[r]; a2=H[kappa*pow(r,p-2,p)%p]
        if a1!=0: eps.add(a2//a1 if abs(a2)==abs(a1) else None)
    return eps
def trace(HL,HX,t,p,eL,eX):
    s_=0
    for s in range(1,p):
        s_+=HL[s]*HX[t*pow(s,p-2,p)%p]
    return -(s_+(1+p)*(eL+eX))
if __name__=='__main__':
    X=sys.argv[1]; P=int(sys.argv[2]); sgn=int(sys.argv[3]) if len(sys.argv)>3 else 1
    a,b,c=BLOCKS[X]
    for p in range(7,P):
        if not isprime(p) or c%p==0: continue
        z=pow(16*c,p-2,p)*sgn%p   # t^2 = kappa_L*kappa_X  (sgn=-1: L's other involution)
        r=sqrt_mod(z,p)
        if r is None: continue
        HL=hasse(BLOCKS['L'],p); HX=hasse(BLOCKS[X],p)
        kL=pow(16,p-2,p) if sgn==1 else (-pow(16,p-2,p))%p
        kX=pow(c,p-2,p)
        eL=twist_sign(HL,kL,p); eX=twist_sign(HX,kX,p)
        if len(eL)!=1 or len(eX)!=1 or None in eL|eX: print(p,'twist?',eL,eX); continue
        eL=eL.pop(); eX=eX.pop()
        trs=[trace(HL,HX,tt,p,eL,eX) for tt in (r,p-r)]
        print(p, trs, 'eps',eL,eX, 'bound',round(4*p**1.5))
