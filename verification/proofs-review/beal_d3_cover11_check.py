# Reviewer check of D3-2 step 1: 11-adic coverage of the trace parameter t for T_(3,1):
# U^11 = kappa (t^3+3)/(t+X)^3, kappa=(X^2-2)^3, at the linear (X=R) and quadratic (X=R*w) places, R^3=3 mod 121.
M=121
def qm(a,b): return ((a[0]*b[0]-a[1]*b[1])%M,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%M)
def qp(a,n):
    r=(1,0)
    while n:
        if n&1: r=qm(r,a)
        a=qm(a,a); n>>=1
    return r
def unit(a): return (a[0]*a[0]-a[0]*a[1]+a[1]*a[1])%11!=0
def qinv(a): return qp(a,11*120-1)
R=next(r for r in range(M) if (r**3-3)%M==0)
XL=(R,0); XQ=(0,R)
def kap(X):
    e=((qm(X,X)[0]-2)%M,qm(X,X)[1]); return qp(e,3)
def is11(v): return qp(v,120)==(1,0)
ok=[]
for t in range(M):
    good=True; sing=False
    for X in (XL,XQ):
        den=qp(((t+X[0])%M,X[1]),3); num=qm(kap(X),((t**3+3)%M,0))
        if not unit(den) or not unit(num): sing=True; break
        if not is11(qm(num,qinv(den))): good=False; break
    if sing: continue
    if good: ok.append(t)
print("R =",R," integral nonsingular t mod 121 allowed:",ok, "  t0=-3/2 mod 121 =", (-3*pow(2,-1,M))%M)
# nonintegral t: s=1/t in 11Z_11: kappa (1+3 s^3)/(1+sX)^3
okS=[]
for s in range(0,M,11):
    if all(is11(qm(qm(kap(X),((1+3*s**3)%M,0)),qinv(qp(((1+s*X[0])%M,(s*X[1])%M),3)))) for X in (XL,XQ)): okS.append(s)
print("nonintegral t (s=1/t mod 121):",okS)
# singular t = -R mod 11: at the linear place v(t+R)=m>=1, v(t^3+3)=m (other factors units) -> U^11 has valuation -2m at linear place?
# quadratic place: t+X, t^3+3 units -> test unit condition for t = -R mod 11 with t^3+3 = 11^m H0: the quadratic-place
# radicand kappa*(t^3+3)/(t+X)^3 has valuation m there, so 11 | m and t = -R mod 121 ... test like AR145 sec.1:
for t in range(M):
    if (t+R)%11: continue
    X=XQ; den=qp(((t+X[0])%M,X[1]),3)
    v=qm(kap(X),qinv(den))      # H0 rational unit multiplies only the rational coordinate of L0
    w=qp(v,120); L0=(((w[0]-1)//11)%11, (w[1]//11)%11)
    print(f"  singular t={t}: quadratic-place kappa/(t+X)^3 ^120 = {w}, L0 = {L0} (omega coordinate must vanish)")
