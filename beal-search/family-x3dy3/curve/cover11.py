# AR145 §1 analogue: which rational t (mod 121, incl. t=1/s with 11|s, and t ≡ -R residue) are 11-adically allowed:
# U^11 = kappa (t^3+D)/(t+X)^3 must be an 11th power at both places over 11 (linear X=R, quadratic X=R*omega).
import sys
D=int(sys.argv[1]); kap=[int(c) for c in sys.argv[2].split(',')]  # kappa coeffs in 1,X,X^2
Q=121
# arithmetic in Z/121[omega], omega^2=-1-omega
def mul(a,b): return ((a[0]*b[0]-a[1]*b[1])%Q,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%Q)
def add(a,b): return ((a[0]+b[0])%Q,(a[1]+b[1])%Q)
def sc(a,n): return (a[0]*n%Q,a[1]*n%Q)
def pw(a,n):
    r=(1,0)
    while n:
        if n&1:r=mul(r,a)
        a=mul(a,a);n>>=1
    return r
R=[r for r in range(Q) if (r**3-D)%Q==0 and r%11]; assert len(R)==1; R=R[0]
Xs=[(R,0),(0,R)]   # quadratic place: X = R*omega
assert all(pw(X,3)==(D%Q,0) for X in Xs)
def ev(c,X): return add(add((c[0]%Q,0),sc(X,c[1])),sc(mul(X,X),c[2]))
K=[ev(kap,X) for X in Xs]
def unit(a): return (a[0]%11,a[1]%11)!=(0,0) and pw(a,120)[0]%11==1 and pw(a,120)[1]%11==0
def is11(a): return pw(a,120)==(1,0)
reg=[];sing=[]
for t in range(Q):
    vals=[]
    ok=True
    for X,k in zip(Xs,K):
        V=add((t,0),X); H=(t**3+D)%Q
        if (V[0]%11,V[1]%11)==(0,0) or H%11==0: ok=None;break
        Vi=pw(V,1319); vals.append(mul(sc(k,H),pw(Vi,3)))
    if ok is None: sing.append(t); continue
    if all(is11(v) for v in vals): reg.append(t)
nonint=[]
for s in range(0,Q,11):   # t=1/s, 11|s: U^11 = kappa (1+D s^3)/(1+X s)^3
    vals=[mul(sc(k,(1+D*s**3)%Q),pw(pw(add((1,0),sc(X,s)),1319),3)) for X,k in zip(Xs,K)]
    if all(is11(v) for v in vals): nonint.append(s)
print("D=%d R=%d regular t mod 121: %s ; t with t^3+D or t+X non-unit (need separate treatment): %d residues ; nonintegral allowed s: %s"%(D,R,reg,len(sing),nonint))
# singular residues t ≡ -R mod 11: H=t^3+D divisible by 11 (rational), so at the quadratic place need kappa/V^3 in Q_11^* K^*11,
# i.e. the omega-coordinate of L(kappa/V^3) must vanish.
bad=[]
for t in sing:
    X,k=Xs[1],K[1]; V=add((t,0),X); v=mul(k,pw(pw(V,1319),3)); L=pw(v,120)
    if L[1]%Q==0: bad.append((t,L))
print("singular residues not excluded at quadratic place:",bad)
