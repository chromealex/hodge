# 11-adic unit-class filter for A^3+B^11=D^s Z^3 with 11 not | B (so alpha=Z X^s - A is an 11-unit).
# alpha = +-eps^j beta^11 => L(alpha)=j L(eps) in F11^3, L(u)=(u^120-1)/11 mod 11 in basis 1,X,X^2 of (Z/121)[X]/(X^3-D).
import sys
D,s=int(sys.argv[1]),int(sys.argv[2]); eps=[int(c) for c in sys.argv[3].split(',')]  # coeffs of 1,X,X^2
M=121
def mul(a,b):
    c=[0,0,0]
    for i in range(3):
        for j in range(3):
            if i+j<3: c[i+j]+=a[i]*b[j]
            else: c[i+j-3]+=a[i]*b[j]*D
    return [x%M for x in c]
def pw(a,n):
    r=[1,0,0]
    while n:
        if n&1: r=mul(r,a)
        a=mul(a,a); n>>=1
    return r
def L(u):
    v=pw([x%M for x in u],120); v[0]-=1
    assert all(x%11==0 for x in v), "not 11-unit or index issue"
    return tuple((x//11)%11 for x in v)
Le=L(eps)
d=D**s
J=set(); cnt={}
for A in range(M):
    for Z in range(M):
        if A%11==0 and Z%11==0: continue
        w=(d*Z**3-A**3)%M
        if w%11==0: continue          # 11 | B handled separately
        if pow(w,10,M)!=1: continue   # B^11 must be an 11-adic 11th power: unit u is 11th power iff u^10=1 mod 121
        al=[0,0,0]; al[0]=(-A)%M; al[s]=(al[s]+Z)%M
        La=L(al)
        for j in range(11):
            if all((La[i]-j*Le[i])%11==0 for i in range(3)): J.add(j); cnt[j]=cnt.get(j,0)+1
print("D=%d s=%d L(eps)=%s j-set(11 not|B)=%s counts=%s"%(D,s,Le,sorted(J),cnt))
