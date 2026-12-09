# 2-adic logs on C_n: x^3+y^n=2 in the disc at infinity, generic n (gcd(n,3)=1).
import sys, itertools
from fractions import Fraction as Fr
import cypari2
pari=cypari2.Pari()
n=int(sys.argv[1]); J=int(sys.argv[2]) if len(sys.argv)>2 else 40
divpoly=sys.argv[3]   # minimal polynomial (in Y) of y-coords of extra divisor, e.g. "Y^4-Y^3+3*Y^2+3*Y+3"
xexpr=sys.argv[4]     # x as polynomial in Y on that divisor, e.g. "Y^2+Y+2"
b=next(b for b in range(1,10) if (n*b-1)%3==0); a=(n*b-1)//3
c2=-1 if b%2==0 else 1
h0=-c2**3   # h^{3a}(c2^3+h)=2T^{3n}=Z -> h = h0 + Z h^{-3a}
N=3*n
# series in Z: compute h by fixed point h = h0 + Z*h^{-3a}
def mul(A,B):
    R=[Fr(0)]*(J+1)
    for i,x in enumerate(A):
        if x:
            for k,y in enumerate(B[:J+1-i]): R[i+k]+=x*y
    return R
def inv(A):
    R=[Fr(0)]*(J+1); R[0]=1/A[0]
    for k in range(1,J+1): R[k]=-sum(A[i]*R[k-i] for i in range(1,k+1))/A[0]
    return R
def pw(A,e):
    if e<0: A=inv(A); e=-e
    R=[Fr(1)]+[Fr(0)]*J
    for _ in range(e): R=mul(R,A)
    return R
h=[Fr(h0)]+[Fr(0)]*J
for it in range(J+2):
    t=pw(h,-3*a); h=[Fr(h0)]+t[:J]
chk=mul(pw(h,3*a),[Fr(c2**3)+h[0]]+h[1:]); assert chk[0]==0 and chk[1]==1 and all(c==0 for c in chk[2:]), "h eq"
assert all(c.denominator==1 for c in h), "h integral"
def D(A,e):  # T d/dT of T^e A(Z) = T^e (e A + 3n Z A')
    return [e*A[k]+N*k*A[k] for k in range(J+1)]
# x = c2 T^{-n} h^a, y = T^{-3} h^b
rows={}
for i in range(0,3):
    for j in range(0,n):
        # omega_ij = x^i y^j dx / y^{n-1};  dx = T^{-n-1} D(h^a,-n) c2 dT
        e = -n*i -3*j + (-n-1) + 3*(n-1)
        if e < 0: continue
        S = mul(mul(pw(h,a*i), pw(h,b*j)), mul([c*c2 for c in D(pw(h,a),-n)], pw(h,-b*(n-1))))
        S=[c*(c2**i) for c in S]
        rows[e+1]=S
assert len(rows)==n-1, ("genus", len(rows))
ds=sorted(rows); print('n',n,'(a,b)',(a,b),'c2',c2,'rows d =',ds,' leading coeffs', [str(rows[d][0]) for d in ds])
def v2(q):
    q=Fr(q)
    if q==0: return 10**9
    v=0; nu,de=q.numerator,q.denominator
    while nu%2==0: nu//=2; v+=1
    while de%2==0: de//=2; v-=1
    return v
def logs(ps): return {d: sum(Fr(rows[d][k])*2**k*ps(d+N*k)/(d+N*k) for k in range(J+1)) for d in ds}
LP=logs(lambda m: 1 if True else 0)
# T at P=(1,1): T = y^a/x^b / c2^b... T = y^a / x^b * c2^b ? check: y^a/x^b = T^{-3a+nb} h^{ab-ab}/c2^b = T / c2^b
TP=Fr(1)*(c2**b)
LP=logs(lambda m: TP**m)
mp=pari('charpoly(Mod((Y^%d/(%s)^%d)*(%d), %s), t)'%(a,xexpr,b,c2**b,divpoly))
print('min poly of T on divisor:', mp)
co=[Fr(int(pari.numerator(c)),int(pari.denominator(c))) for c in pari.Vec(mp)]
e=co[1:]; deg=len(e); M=max(ds)+N*J+1; ps=[Fr(deg)]+[None]*M
for m in range(1,M+1):
    s_=-m*e[m-1] if m<=deg else 0
    for i in range(1,min(m-1,deg)+1): s_-=e[i-1]*ps[m-i]
    ps[m]=s_
LD=logs(lambda m: ps[m])
print('v2 log P:', [v2(LP[d]) for d in ds]); print('v2 log D:', [v2(LD[d]) for d in ds])
M2={}
for x_,y_ in itertools.combinations(ds,2): M2[(x_,y_)]=LP[x_]*LD[y_]-LP[y_]*LD[x_]
print('v2 minors:', {k:v2(v) for k,v in M2.items() if k[0]<=5})
import pickle; pickle.dump((ds,{d:LP[d] for d in ds},{d:LD[d] for d in ds}), open('logs_n%d.pkl'%n,'wb'))
