from fractions import Fraction
from seqs import parse_op, ev
def evd(poly, n):  # value and derivative wrt n
    v=0; d=0
    for k in reversed(poly):
        d=d*n+v; v=v*n+k
    return v,d
def frob2(opstr, N):
    """a_n, b_n with y0=sum a z^n, y1=y0 log z + sum b z^n"""
    order,P=parse_op(opstr)
    a=[Fraction(1)]; b=[Fraction(0)]
    for n in range(1,N):
        s=Fraction(0); sd=Fraction(0)
        for j in range(1,len(P)):
            if n-j>=0:
                v,d=evd(P[j],n-j)
                s+=v*a[n-j]; sd+=d*a[n-j]+v*b[n-j]
        v0,d0=evd(P[0],n)
        an=-s/v0
        bn=-(sd+d0*an)/v0
        a.append(an); b.append(bn)
    return a,b
def lam2(opstr,N):
    a,b=frob2(opstr,N)
    # w = y0^2 + y0*thetaB - B*theta y0
    w=[]
    for n in range(N):
        s=Fraction(0)
        for k in range(n+1):
            s+=a[k]*a[n-k] + a[k]*(n-k)*b[n-k] - b[k]*(n-k)*a[n-k]
        w.append(s)
    return w
if __name__=='__main__':
    from seqs import load_ops
    ops={o['new_number']:o for o in load_ops()}
    print(lam2(ops['1.3']['operator'],8))
