# 2-adic Chabauty data for C: x^3+y^7=2 in the disc of infinity (T=y^2/x).
from fractions import Fraction as Fr
from math import comb
import cypari2
pari=cypari2.Pari()
J=70
b=[comb(7*j,j)//(6*j+1) if j>0 else 1 for j in range(J+1)]
assert all(comb(7*j,j)%(6*j+1)==0 for j in range(1,J+1))
def mul(a,c):
    r=[0]*(J+1)
    for i,x in enumerate(a):
        if x==0: continue
        for k,y in enumerate(c[:J+1-i]): r[i+k]+=x*y
    return r
# check h = 1 + Z h^7
h=b[:]; h7=[1]+[0]*J
for _ in range(7): h7=mul(h7,h)
assert h==[1]+h7[:J], "h recursion"
Dh=[21*j*b[j] for j in range(J+1)]
def hp(m):
    r=[1]+[0]*J
    for _ in range(m): r=mul(r,h)
    return r
rows={}  # d -> (i,j)
for (i,j) in [(0,0),(0,1),(0,2),(0,3),(1,0),(1,1)]:
    d=11-7*i-3*j; m=4-2*i-j
    A=hp(m); B=mul(hp(m-1),Dh)
    F=[(-1)**j*(-7*A[k]-2*B[k]) for k in range(J+1)]
    rows[d]=F
ds=sorted(rows)
print('rows d =',ds,' c_{d,0} =',[rows[d][0] for d in ds])
def v2(q):
    q=Fr(q)
    if q==0: return 10**9
    n,dd=q.numerator,q.denominator; v=0
    while n%2==0: n//=2; v+=1
    while dd%2==0: dd//=2; v-=1
    return v
def logs(powersum):  # powersum(n) = sum_i T_i^n
    return {d: sum(Fr(rows[d][j]*2**j*powersum(21*j+d), 21*j+d) for j in range(J+1)) for d in ds}
LP=logs(lambda n: 1)
# cubic points: y root of Y^3+2Y^2+2Y+2, x=y^2+y+2, T=y^2/x
mp=pari('charpoly(Mod(Y^2/(Y^2+Y+2), Y^4-Y^3+3*Y^2+3*Y+3), t)')
print('min poly of T_i:', mp)
co=[Fr(int(pari.numerator(c)),int(pari.denominator(c))) for c in pari.Vec(mp)]  # t^3 + a t^2 + b t + c
e=co[1:]; deg=len(e)
N=21*J+12; ps=[Fr(deg)]+[None]*N
for n in range(1,N+1):
    s_=-n*e[n-1] if n<=deg else 0
    for i in range(1,min(n-1,deg)+1): s_-=e[i-1]*ps[n-i]
    ps[n]=s_
LD=logs(lambda n: ps[n])
print('v2 log P:', [v2(LP[d]) for d in ds]); print('v2 log D:', [v2(LD[d]) for d in ds])
M={}
for x_ in ds:
    for y_ in ds:
        if x_<y_: M[(x_,y_)]=LP[x_]*LD[y_]-LP[y_]*LD[x_]
print('v2 minors:', {k:v2(v) for k,v in M.items()})
# tail bound: P terms j>J: valuation >= j - log2(21j+11); D terms: + (21j+d)/3 - ... ; report
import math
print('tail valuation bound (P) >=', min(j - math.log2(21*j+11) for j in range(J+1, J+200)))
# disc argument: for row triple a<b<c, terms v(M_bc)+a k - v(a), v(M_ac)+b k - v(b), v(M_ab)+c k - v(c) for k>=1
good=[]
import itertools
for a,bb,c in itertools.combinations(ds,3):
    ok=True
    for k in range(1,60):
        t=[v2(M[(bb,c)])+a*k-v2(a), v2(M[(a,c)])+bb*k-v2(bb), v2(M[(a,bb)])+c*k-v2(c)]
        if sorted(t)[0]==sorted(t)[1]: ok=False;break
    if ok: good.append((a,bb,c))
print('row triples with a unique minimal term for all k in 1..59:', good)
