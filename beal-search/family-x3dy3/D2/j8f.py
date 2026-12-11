"""D=2, j=8: d_5 check and AR146-type functional, both conventions (global quad value q or conj(q))."""
import json
p=11
def mul(a,b):return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%p)  # w^2=-1-w
def conj(a):return ((a[0]-a[1])%p,(-a[1])%p)   # w -> w^2=-1-w
def inv(a):
    for x in range(p):
        for y in range(p):
            if mul(a,(x,y))==(1,0):return (x,y)
def rref(A):
    A=[[x%p for x in r] for r in A];piv=[];r=0
    for c in range(len(A[0]) if A else 0):
        k=next((i for i in range(r,len(A)) if A[i][c]),None)
        if k is None:continue
        A[r],A[k]=A[k],A[r];iv=pow(A[r][c],-1,p);A[r]=[x*iv%p for x in A[r]]
        for i in range(len(A)):
            if i!=r and A[i][c]:A[i]=[(x-A[i][c]*y)%p for x,y in zip(A[i],A[r])]
        piv.append(c);r+=1
    return A[:r],piv
def rank(A):return len(rref(A)[1])
def nullspace(A,n):
    R,piv=rref(A);free=[c for c in range(n) if c not in piv];B=[]
    for f in free:
        v=[0]*n;v[f]=1
        for i,c in enumerate(piv):v[c]=(-R[i][f])%p
        B.append(v)
    return B
dot=lambda a,b:sum(x*y for x,y in zip(a,b))%p
L=json.load(open('j8-lin-rows.json'));Q=json.load(open('j8-quad-rows.json'));Pd=json.load(open('j8-P.json'))
G=json.load(open('glob-D2.json'))
lin={k:[x[0] for x in L[str(k)]] for k in (10,9,8,7,6)}
assert all(x[1]==0 for k in L for x in L[k])
fl=lambda r:[c for pr in r for c in pr]
quad={k:fl(Q[k]) for k in Q}
print("linear rank",rank([lin[k] for k in (10,9,8,7,6)]),"deep(k<=9)",rank([lin[k] for k in (9,8,7,6)]))
print("quad rank all",rank(list(quad.values())),"k<=9",rank([quad[k] for k in ('91','9w','81','8w','71','7w','6','5')]))
P1=[x[0] for x in Pd['P0']];P2=fl(Pd['P1']);Pv=P1+P2
# P linear first-layer coefficient: solve P1 = sum a_k lin[k]
M=[[lin[k][j] for k in (10,9,8,7,6)]+[P1[j]] for j in range(5)]
R_,piv=rref(M);print("P linear coeffs (k10..k6):",[R_[i][5] for i in range(5)])
# tangent
R=7;t0=-2
def kap121(X):  # kappa=1-2X+X^2 in F121 (pairs), X pair
    return ((1-2*X[0]+mul(X,X)[0])%p,(-2*X[1]+mul(X,X)[1])%p)
def cX(X):
    e=kap121(X);s=((t0+X[0])%p,X[1]%p);return mul(mul((3*e[0]%p,3*e[1]%p),X),inv(mul(s,s)))
cl=cX((R%p,0));cq=cX((0,R%p));assert cl[1]==0
cv=[cl[0]]*5+list(cq)*5
print("c_lin",cl,"c_quad",cq)
theta=mul((1,2),(pow(3,-1,p),0));it=inv(theta)
y0=(3,2)
for variant in (0,1):
    g=lambda v:conj(v) if variant else v
    # weight 5 d_5
    line=mul(y0,it)
    rows=[]
    for n,q,l in G['5']:
        qq=g(tuple(q));tl=mul(theta,tuple(l));assert tl[1]==0
        rows.append([tl[0],(qq[0]*line[1]-qq[1]*line[0])%p])
    # d5 = dim of {coeffs a over ambient generators : sum a_i rows_i = 0} modulo relations -> ambient dim - rank of conditions on ambient
    amb=[list(g(tuple(q)))+list(mul(theta,tuple(l))) for n,q,l in G['5']]
    # restrict to a basis of the ambient (rank 2)
    _,piv=rref([list(r) for r in zip(*amb)])
    basis=[rows[i] for i in piv]
    print("variant",variant,"weight5 ambient basis",piv,"condition matrix",basis,"rank",rank(basis),"=> d5 =",len(piv)-rank(basis))
    # weight 9 line at quad
    q9=[g(tuple(q)) for n,q,l in G['9'] if tuple(q)!=(0,0)][0]
    m=mul(q9,theta)     # (y+z w)*(1/theta) in F11*q9  <=> y+zw in F11*(q9*theta)
    combo=[(m[0]*a+m[1]*b)%p for a,b in zip(quad['91'],quad['9w'])]
    kill=[lin[k]+[0]*10 for k in (9,8,7,6)]+[[0]*5+combo]+[[0]*5+quad[k] for k in ('81','8w','71','7w','6','5')]+[Pv]
    print("  constraints rank",rank(kill),"of",len(kill),"; rank with c:",rank(kill+[cv]))
    ns=nullspace(kill,15)
    print("  f-space dim",len(ns),"values f(c):",[dot(f,cv) for f in ns])
