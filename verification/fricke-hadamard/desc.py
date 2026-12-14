# Traces of Frob_p on the descended motive V_{z*} (z = t^2), z* = kappa_L*kappa_X*sgn, all good p.
import sys
from blocks import BLOCKS, coeffs
from sympy import isprime, legendre_symbol as leg
from traces import hasse, cen, twist_sign
def run(X,P,sgn=1,verbose=True):
    a,b,c=BLOCKS[X]; res=[]
    uX=coeffs(BLOCKS[X],2*P); uL=coeffs(BLOCKS['L'],2*P)
    for p in range(7,P):
        if not isprime(p) or (16*c)%p==0: continue
        if X!='L' and (a*a-4*c)%p==0: continue
        z=pow(16*c,p-2,p)*sgn%p
        HX=hasse(BLOCKS[X],p)
        uLp=[int(x)%p for x in uL[:p]]
        def H0(u):  # H_L(s) with s^2=u
            acc=0
            for k in range((p-1)//2*2,-1,-2): acc=(acc*u+uLp[k])%p
            return cen(acc,p)
        S=sum(H0(z*pow(r*r,p-2,p)%p)*HX[r] for r in range(1,p))
        # truncated period of 4th order op: sum_{n<p} L_{2n} X_{2n} z^n
        tp=0
        for n in range(p-1,-1,-1): tp=(tp*z+int(uL[2*n]*uX[2*n])%p)%p
        cands={e:-(S+(1+p)*e) for e in (-2,0,2)}
        good=[e for e,v in cands.items() if (v-tp)%p==0]
        res.append((p,[cands[e] for e in good],good))
        if verbose: print(p, 'z sq' if leg(z,p)==1 else 'z nsq', [cands[e] for e in good], good)
    return res
if __name__=='__main__':
    run(sys.argv[1],int(sys.argv[2]),int(sys.argv[3]) if len(sys.argv)>3 else 1)
