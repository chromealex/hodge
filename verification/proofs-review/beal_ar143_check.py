# Reviewer check of AR143: mod-11 raw log formula (derivation re-done by hand in review), P's vector,
# the five local rows at the linear place and their determinant.
p=11
from math import comb
def mul(a,b): return ((a[0]*b[0]-a[1]*b[1])%p,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%p)
def add(a,b): return ((a[0]+b[0])%p,(a[1]+b[1])%p)
def sc(c,a): return (c*a[0]%p,c*a[1]%p)
def pw(a,n):
    r=(1,0)
    for _ in range(n): r=mul(r,a)
    return r
def inv(a): return pw(a,119)
def lam(U,Y,X):
    e=add(add((1,0),sc(-4,X)),sc(2,mul(X,X)))
    al=pw(mul(e,inv((4,0))),11)     # alpha = (e/4)^(1/11) = (e/4)^11 on F121
    r=add(mul(U,inv(al)),(p-1,0))
    out=[]
    for j in range(5):
        s=(0,0)
        for i in range(j+1):
            t=add(sc(2*pow(2*i-9,p-2,p)%p,pw(r,i+1)), (comb(11,i+1)//11%p,0))
            s=add(s,sc(comb(j,i),t))
        out.append(mul(mul(pw(al,j+1),inv(Y)),s))
    return out
# P: U=1, Y=-(X+2)/(X-2)
for X in [(3,0),(0,3),(8,8)]:
    Y=mul(sc(-1,add(X,(2,0))),inv(add(X,(p-2,0))))
    print("P at root",X,":",lam((1,0),Y,X))
rows=[]
for y in range(1,6):
    U=(-1-3*y*y)%p
    row=[c[0] for c in lam((U,0),(y,0),(3,0))]
    rows.append(row); print("Y",y,"U",U,row)
import sympy
print("det mod 11:", sympy.Matrix(rows).det()%11)
