# Reviewer check of D3-1 step 3: 11-adic j-filter for Z X^s - A = +-eps^j beta^11, X^3=3, eps=X^2-2.
M=121
def qm(a,b): return ((a[0]*b[0]-a[1]*b[1])%M,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%M)
def qp(a,n):
    r=(1,0)
    while n:
        if n&1: r=qm(r,a)
        a=qm(a,a); n>>=1
    return r
def qinv(a): return qp(a,11*120-1)
R=next(r for r in range(M) if (r**3-3)%M==0); print("R =",R)
XL=(R,0); XQ=(0,R)   # X = R*omega at the quadratic place
def eps(X): return ((qm(X,X)[0]-2)%M, qm(X,X)[1])
eL,eQ=eps(XL),eps(XQ)
print("eps^120 lin",qp(eL,120)," quad",qp(eQ,120))
for s in (1,2):
    reg=set(); spec=set()
    for A in range(M):
        for Z in range(M):
            if A%11==0 and Z%11==0: continue
            vL=(Z*qp(XL,s)[0]-A)%M; XsQ=qp(XQ,s); vQ=((Z*XsQ[0]-A)%M,(Z*XsQ[1])%M)
            if vL%11==0: continue
            for j in range(11):
                if qp(qm((vL,0),qinv(qp(eL,j))),120)==(1,0) and qp(qm(vQ,qinv(qp(eQ,j))),120)==(1,0):
                    (reg if (A%11 and Z%11) else spec).add(j)
    jB=set()
    for Z in range(1,M):
        if Z%11==0: continue
        A=(Z*pow(R,s,M))%M; XsQ=qp(XQ,s); vQ=((Z*XsQ[0]-A)%M,(Z*XsQ[1])%M)
        for j in range(11):
            if qp(qm(vQ,qinv(qp(eQ,j))),120)==(1,0): jB.add(j)
    print(f"s={s}: 11 not | ABZ -> j in {sorted(reg)};  11|A or 11|Z -> {sorted(spec)};  11|B -> {sorted(jB)}")
