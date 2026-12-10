"""K=1 test (Sym^4 / squared-1/pi type) for the 5th-order operator of b_n=C(2n,n)a_n:
compute Frobenius b(eps) to O(eps^2) from the order-4 recurrence of a_n (Hadamard with C(2n,n) is exact in eps:
C(2n,n) -> (1/2)_{n+eps}/(1)_{n+eps} * 4^{n} ratio) -- we do it via a(eps) and c(eps)=4^n (1/2+eps)_n/(1+eps)_n normalised."""
import sys
from fractions import Fraction as F
from seqs import load_ops, parse_op
O={o['new_number']:o for o in load_ops()}
class D2:  # truncated power series in eps up to eps^2
    def __init__(s,a,b=0,c=0): s.v=[F(a),F(b),F(c)]
    def __add__(s,o): o=o if isinstance(o,D2) else D2(o); return D2(*[x+y for x,y in zip(s.v,o.v)])
    __radd__=__add__
    def __neg__(s): return D2(*[-x for x in s.v])
    def __sub__(s,o): return s+(-(o if isinstance(o,D2) else D2(o)))
    def __mul__(s,o):
        o=o if isinstance(o,D2) else D2(o); a,b,c=s.v; x,y,z=o.v
        return D2(a*x, a*y+b*x, a*z+b*y+c*x)
    __rmul__=__mul__
    def inv(s):
        a,b,c=s.v; return D2(1/a, -b/a**2, (b*b-a*c)/a**3)
    def __truediv__(s,o): o=o if isinstance(o,D2) else D2(o); return s*o.inv()
def ev(poly,x):
    r=D2(0)
    for k in reversed(poly): r=r*x+k
    return r
def frob(opstr,N):
    order,P=parse_op(opstr)
    e=D2(0,1)
    a=[D2(1)]
    for n in range(1,N):
        s=D2(0)
        for j in range(1,len(P)):
            if n-j>=0: s=s+ev(P[j],e+(n-j))*a[n-j]
        a.append(-s/ev(P[0],e+n))
    # Hadamard with (1/2+eps)_n/(1+eps)_n * 4^n
    c=[D2(1)]
    for n in range(1,N): c.append(c[-1]*((e+(n-1)+F(1,2))*4)/(e+n))
    return [x*y for x,y in zip(a,c)]
if __name__=='__main__':
    opid=sys.argv[1]; N=12
    b=frob(O[opid]['operator'],N)
    B0=[x.v[0] for x in b]; B1=[x.v[1] for x in b]; B2=[x.v[2] for x in b]
    phi=[sum(2*B0[i]*B2[n-i]-B1[i]*B1[n-i] for i in range(n+1)) for n in range(N)]
    print(opid, 'b:', [int(x) for x in B0[:6]], '2B0B2-B1^2:', [str(x) for x in phi[:6]])
