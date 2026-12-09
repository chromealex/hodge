# HEAT-028: local condition matrix for c=105 Gaussian (1+i)-descent, own computation
# Gaussian integers as (a,b)=a+bi. Residue fields: inert l -> F_{l^2}=F_l[i]; split (2+i),(2-i) -> F_5 with i=-2 resp i=2.
def mul(x,y,l): return ((x[0]*y[0]-x[1]*y[1])%l,(x[0]*y[1]+x[1]*y[0])%l)
def pw(x,e,l):
    r=(1,0)
    while e:
        if e&1: r=mul(r,x,l)
        x=mul(x,x,l); e>>=1
    return r
def chi_inert(z,l):  # quadratic character in F_{l^2}
    v=pw((z[0]%l,z[1]%l),(l*l-1)//2,l); assert v in [(1,0),(l-1,0)]; return 0 if v==(1,0) else 1
def chi_split(z,ival):  # z mod (2+-i) in F_5 with i=ival
    v=(z[0]+z[1]*ival)%5; assert v!=0; return 0 if pow(v,2,5)==1 else 1
def gdiv(x,y):  # exact Gaussian division
    n=y[0]**2+y[1]**2; a=x[0]*y[0]+x[1]*y[1]; b=x[1]*y[0]-x[0]*y[1]; assert a%n==0 and b%n==0; return (a//n,b//n)
basis=[('i',(0,1)),('3',(3,0)),('2+i',(2,1)),('2-i',(2,-1)),('7',(7,0))]
c=(105,0)
locs=[('3',(3,0),lambda z:chi_inert(z,3)),('2+i',(2,1),lambda z:chi_split(z,-2)),('2-i',(2,-1),lambda z:chi_split(z,2)),('7',(7,0),lambda z:chi_inert(z,7))]
M=[]
for qn,q,chi in locs:
    row=[]
    for gn,g in basis:
        row.append(chi(mul((0,1),gdiv(c,q),10**9)) if gn==qn else chi(g))
    M.append(row)
for r in M: print(r)
import itertools
sols=[v for v in itertools.product([0,1],repeat=5) if all(sum(a*b for a,b in zip(r,v))%2==0 for r in M)]
print('surviving classes',len(sols))
