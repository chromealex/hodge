# HEAT-049 Lemma B (numerical): sum over all alpha of norm n (n=1 mod 4, incl. composite) of sign*w is 0. Usage: python3 bsd/heat-T-zeroth-moment-check.py 1200
import sys
from math import isqrt
def leg(a,p):
    a%=p
    if a==0: return 0
    return 1 if pow(a,(p-1)//2,p)==1 else -1
# J on P^1(F17) from norm-17 kernels, port of JS
def ker(a0,a1,a2,a3,r,b):
    A=(a0+a1*b)%r;B=(a2+a3*b)%r;C=(-a2+a3*b)%r;D=(a0-a1*b)%r
    assert (A*D-B*C)%r==0
    if B: return (-A*pow(B,r-2,r))%r
    if D: return (-C*pow(D,r-2,r))%r
    return r
def sign(r,a2): return (1 if r%8 in (1,7) else -1)*(1 if (a2//2)%2==0 else -1)
def normal_forms(r):
    out=[]
    for a0 in range(1,isqrt(r)+1,2):
        m=r-a0*a0
        if m%4: continue
        m//=4
        R=isqrt(m)
        for u in range(-R,R+1):
            for v in range(-R,R+1):
                t=m-u*u-v*v
                if t<0: continue
                w=isqrt(t)
                for s in ([w,-w] if w else [0]):
                    if w*w==t: out.append((a0,2*u,2*v,2*s))
    return out
J=[0]*18
for (a,b,c,d) in normal_forms(17):
    h=ker(a,b,c,d,17,4); assert J[h]==0; J[h]=sign(17,c)
W={}
def weight(A,B,C,D):
    k=(A,B,C,D)
    if k in W: return W[k]
    s=0
    for z in range(1,17):
        x=(A+B*z)%17;y=(C+D*z)%17
        h=(y*pow(x,15,17))%17 if x else 17
        s+=leg(z,17)*J[h]
    assert s%2==0
    W[k]=s//2;return s//2
def f(n,a0,a1,a2,a3):
    return sign(n,a2)*weight((a0+4*a1)%17,(a2+4*a3)%17,(-a2+4*a3)%17,(a0-4*a1)%17)
res=[]
for n in range(1,int(sys.argv[1]),4):
    tot=sum(f(n,*al) for al in normal_forms(n))
    res.append((n,tot))
print([r for r in res if r[1]!=0][:40]); print(len(res))
