# Reviewer check of AR147 j-filter: Z X^s - A = eps^j beta^11 in E=Q(X), X^3=5.
# 11-adic: unit u is an 11th power in an unramified field iff u^120 = 1 mod 121. 67: residue fields.
import itertools
def cubic_roots(p, mod):
    return [x for x in range(mod) if (x**3-5)%mod==0]
# ---------- at 11: linear completion X=47 (mod 121); quadratic completion X=47*w, w^2+w+1=0 ----------
M=121
def qm(a,b): return ((a[0]*b[0]-a[1]*b[1])%M,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%M)
def qp(a,n):
    r=(1,0)
    while n:
        if n&1: r=qm(r,a)
        a=qm(a,a); n>>=1
    return r
def qinv(a): return qp(a, 11*120-1)  # unit group of (Z/121)[w] has order 120*121 -> a^(order-1)
assert (47**3-5)%121==0
XL=(47,0); XQ=(0,47)
def epsv(X): return ((1+qm((M-4,0),X)[0]+qm((2,0),qm(X,X))[0])%M, (qm((M-4,0),X)[1]+qm((2,0),qm(X,X))[1])%M)
eL=epsv(XL); eQ=epsv(XQ)
print("eps lin", eL, "eps^120", qp(eL,120), " eps quad", eQ, "eps^120", qp(eQ,120))
def ok11(A,Z,s,j):
    for X,e in ((XL,eL),(XQ,eQ)):
        Xs=qp(X,s); v=((Z*Xs[0]-A)%M,(Z*Xs[1])%M)
        if v[0]%11==0 and v[1]%11==0: return None
        if X==XL and v[0]%11==0: return None    # non-unit at linear place (11 | B case)
        u=qm(v,qinv(qp(e,j)))
        if qp(u,120)!=(1,0): return False
    return True
for s in (1,2):
    allowed=set()
    for A in range(M):
        if A%11==0: continue
        for Z in range(M):
            if Z%11==0: continue
            for j in range(11):
                r=ok11(A,Z,s,j)
                if r: allowed.add(j)
    print(f"s={s}: j allowed by 11-adic filter (11 not dividing ABZ, factor a unit at both places):", sorted(allowed))
# ---------- at 67 ----------
p=67
roots=cubic_roots(p,p); print("roots of X^3=5 mod 67:", roots)
g=2
while len({pow(g,k,p) for k in range(66)})<66: g+=1
dlog={pow(g,k,p):k for k in range(66)}
def eps_at(r): return (1-4*r+2*r*r)%p
print("eps(r) dlog mod 11 at roots:", [dlog[eps_at(r)]%11 for r in roots])
for s in (1,2):
    allowed_unit=set(); allowed_any=set()
    for A in range(p):
        for Z in range(p):
            if A==0 and Z==0: continue
            vals=[(Z*pow(r,s,p)-A)%p for r in roots]
            nz=sum(1 for v in vals if v==0)
            if nz>1: continue
            for j in range(11):
                good=all(v==0 or (dlog[v]-j*dlog[eps_at(r)])%11==0 for v,r in zip(vals,roots))
                if good:
                    allowed_any.add(j)
                    if nz==0: allowed_unit.add(j)
    print(f"s={s}: 67-filter allowed j (67 not | B): {sorted(allowed_unit)};  allowing 67 | B: {sorted(allowed_any)}")
# special cases at 11
for s in (1,2):
    jA=set(); jZ=set(); jB=set()
    for A in range(M):
        for Z in range(M):
            if A%11==0 and Z%11==0: continue
            Xs=qp(XL,s); vlin=(Z*Xs[0]-A)%M
            XsQ=qp(XQ,s); vq=((Z*XsQ[0]-A)%M,(Z*XsQ[1])%M)
            for j in range(11):
                uq=qm(vq,qinv(qp(eQ,j))); okq = qp(uq,120)==(1,0)
                if vlin%11==0:
                    if okq: jB.add(j)
                    continue
                ul=(vlin*qinv(qp(eL,j))[0])%M; okl = pow(ul,120,M)==1
                if okq and okl:
                    if A%11==0: jA.add(j)
                    if Z%11==0: jZ.add(j)
    print(f"s={s}: 11|A -> j in {sorted(jA)}; 11|Z -> j in {sorted(jZ)}; 11|B (quadratic place only) -> j in {sorted(jB)}")
# 11 | B: then A = Z R^s mod 11^11 (R = 11-adic cube root of 5, R = 47 mod 121); test at the quadratic place
for s in (1,2):
    js=set()
    for Z in range(1,M):
        if Z%11==0: continue
        A=(Z*pow(47,s,M))%M
        XsQ=qp(XQ,s); vq=((Z*XsQ[0]-A)%M,(Z*XsQ[1])%M)
        for j in range(11):
            if qp(qm(vq,qinv(qp(eQ,j))),120)==(1,0): js.add(j)
    print(f"s={s}: 11|B with A = Z*R^s mod 121 -> j in {sorted(js)}")
