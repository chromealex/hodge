import numpy as np, sys
from math import isqrt
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
def leg(a,p):
    a%=p
    if a==0: return 0
    return 1 if pow(a,(p-1)//2,p)==1 else -1
def isprime(n):
    if n<2: return False
    i=2
    while i*i<=n:
        if n%i==0: return False
        i+=1
    return True
def sqrtm1_mod_p2(p,r0):
    # Hensel lift r0^2=-1 mod p to mod p^2
    r=r0; m=p*p
    f=(r*r+1)%m; d=(2*r)%m
    r=(r - f*pow(d,-1,m))%m
    assert (r*r+1)%m==0
    return r
def sqrtm1(q):
    for x in range(2,q):
        if (x*x+1)%q==0: return x
# --- quaternion weights (port of HEAT code, Jaswal 8.1)
def sign(r,a2): return (1 if r%8 in (1,7) else -1)*(1 if (a2//2)%2==0 else -1)
def normal_forms(r):
    out=[]
    for a0 in range(1,isqrt(r)+1,2):
        m=r-a0*a0
        if m%4: continue
        m//=4; R=isqrt(m)
        for u in range(-R,R+1):
            for v in range(-R,R+1):
                t=m-u*u-v*v
                if t<0: continue
                w=isqrt(t)
                if w*w!=t: continue
                for s in ([w,-w] if w else [0]): out.append((a0,2*u,2*v,2*s))
    return out
def ker(a0,a1,a2,a3,r,b):
    A=(a0+a1*b)%r;B=(a2+a3*b)%r;C=(-a2+a3*b)%r;D=(a0-a1*b)%r
    assert (A*D-B*C)%r==0
    if B: return (-A*pow(B,r-2,r))%r   # kills (1,h): A+B h=0
    if D: return (-C*pow(D,r-2,r))%r
    return r
J17=[0]*18
for (a,b_,c,d) in normal_forms(17):
    h=ker(a,b_,c,d,17,4); assert J17[h]==0; J17[h]=sign(17,c)
Wc={}
def w17(A,B,C,D):
    k=(A,B,C,D)
    if k in Wc: return Wc[k]
    s=0
    for z in range(1,17):
        x=(A+B*z)%17;y=(C+D*z)%17
        h=(y*pow(x,15,17))%17 if x else 17
        s+=leg(z,17)*J17[h]
    assert s%2==0
    Wc[k]=s//2; return s//2
def cq(q,b):
    """c(h) for h in F_q (index q = infinity)"""
    c=[0]*(q+1)
    for (a0,a1,a2,a3) in normal_forms(q):
        h=ker(a0,a1,a2,a3,q,b)
        c[h]+=sign(q,a2)*w17((a0+4*a1)%17,(a2+4*a3)%17,(-a2+4*a3)%17,(a0-4*a1)%17)
    return c
def setup(q,b0):
    M=17*q
    r17=sqrtm1_mod_p2(17,4); rq=sqrtm1_mod_p2(q,b0)
    # CRT mod M^2
    m1,m2=17*17,q*q
    b=(r17*m2*pow(m2,-1,m1)+rq*m1*pow(m1,-1,m2))%(m1*m2)
    if b%2: b+=m1*m2
    assert b%2==0 and (b*b+1)%(M*M)==0 and b%17==4 and b%q==b0
    B=b+M*M
    return B
def thetas(q,b0,digits=14):
    """theta_a = sum_{k = +-a mod q} (17/k) exp(2 pi i k^2 tau_q), returned as array over a=1..q-1 (theta_a=theta_{-a})"""
    M=17*q; B=setup(q,b0); M2=M*M
    K=int(M*np.sqrt(digits*np.log(10)/np.pi))+2
    k=np.arange(1,K+1,dtype=np.int64)
    chi=np.array([leg(int(x),17) for x in range(17)])[k%17]
    ph=(k*k%(2*M2))*(B%(2*M2))%(2*M2)       # k^2 B mod 2M^2 (int64 ok for M<~2e4?)
    val=chi*np.exp(1j*np.pi*ph/M2 - np.pi*(k.astype(float)**2)/M2)
    th=np.zeros(q,dtype=complex)
    np.add.at(th,k%q,val)   # sum over k>0 ; k<0 gives same (k^2,(17/-k)=(17/k))
    th=2*th
    # theta_a for class {a,-a}: sum over k = +-a
    out=np.zeros(q,dtype=complex)
    for a in range(1,q):
        out[a]=th[a]+th[q-a]
    return out,B
