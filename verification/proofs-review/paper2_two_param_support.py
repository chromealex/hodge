# Independent check for paper2 Thm A lower bound, via Kloosterman Thm 4.14 + CIHL-002:
# every CI surface Z on the Fermat sextic with support of [Z]_prim inside Pi deforms along the family.
# For the Fermat limits of the surface types used in the paper, compute supports numerically (50 digits),
# list all S6 placements whose support lies in Pi, and check the union is Pi (672).
import mpmath as mp
from sympy import symbols, Matrix, Poly, expand, Rational, I, sqrt, Float, nsimplify, cancel, div
from itertools import permutations, product
mp.mp.dps=50
x=symbols('x0:6')
d=6
A=[a for a in product(range(1,6),repeat=6) if sum(a)%6==0]
Mgens=[(0,0,0,0,3,3),(1,)*6]
Mset=set()
for i in range(2):
    for j in range(6):
        Mset.add(tuple((i*Mgens[0][k]+j)%6 for k in range(6)))
def coset_pure(a):
    for m in Mset:
        b=tuple((a[k]+m[k])%6 for k in range(6))
        if 0 in b: continue
        if sum(b)!=18: return False
    return True
Pi=set(a for a in A if coset_pure(a) and coset_pure(tuple((-v)%6 for v in a)))
print('|Pi| two-param',len(Pi))
def Q(u,v,w): return u**2+v**2+w**2-u*v-v*w-w*u
def support(L,label):
    F0=sum(v**6 for v in x)
    chk=expand(F0-(L[0]*L[1]+L[2]*L[3]+L[4]*L[5]))
    mx=max([abs(complex(c)) for c in Poly(chk,*x).coeffs()]+[0])
    J=Matrix([[f.diff(v) for v in x] for f in L])
    D=expand(J.det(method='berkowitz'))
    S=set()
    for m,c in Poly(D,*x).terms():
        if max(m)<=4 and abs(complex(c))>1e-20:
            S.add(tuple(e+1 for e in m))
    print(label,'identity residual',mx,'support size',len(S))
    return S
N=lambda z: Float(z,50)
def cx(z): return Float(mp.re(z),50)+I*Float(mp.im(z),50)
surf={}
# Dwork I limit (lambda=i)
lam=I; U=x[0]*x[1]*x[2]; V=x[3]*x[4]*x[5]
surf['I']=[x[0]**2+x[1]**2+x[2]**2,Q(x[0]**2,x[1]**2,x[2]**2),x[3]**2+x[4]**2+x[5]**2,Q(x[3]**2,x[4]**2,x[5]**2),U-lam*V,3*(U+lam*V)]
# Dwork II / II2 limit
al=cx(mp.exp(1j*mp.pi/6)); om=cx(mp.cbrt(2)*mp.exp(1j*mp.pi/3)); u=om  # om^3=-2
p=x[2]**3+x[3]**3; q=x[4]**3+x[5]**3; a_=x[2]*x[3]; b_=x[4]*x[5]
surf['II']=[x[0]-al*x[1],sum(x[0]**(5-j)*(al*x[1])**j for j in range(6)),p+I*q,p-I*q,om*a_+u*b_,Q(om*a_,u*b_,0)]
# Dwork C limit (t=0, r^3=2)
r=Float(mp.cbrt(2),50); eps=I*sqrt(3)
X,Y,Z,a,b,c=x
surf['C']=[X**2-r*Y*Z,X**4+r*X**2*Y*Z+r**2*Y**2*Z**2,a**2+b**2+c**2,a**4+b**4+c**4-a**2*b**2-a**2*c**2-b**2*c**2,Y**3+Z**3+eps*a*b*c,Y**3+Z**3-eps*a*b*c]
# I-split limit: A1=x0^2+x1^2, A2=x2^2+x3^2+x5^2, A3=x4^3+eps x2x3x5
A1=x[0]**2+x[1]**2; A2=x[2]**2+x[3]**2+x[5]**2; A3=x[4]**3+eps*x[2]*x[3]*x[5]
B1=x[0]**4-x[0]**2*x[1]**2+x[1]**4
B2=Q(x[2]**2,x[3]**2,x[5]**2)
rest=expand(sum(v**6 for v in x)-A1*B1-A2*B2)
B3,rem_=div(rest,A3,x[4]); assert expand(rem_)==0
surf['Isplit']=[A1,B1,A2,B2,A3,expand(B3)]
# cubic-lines limit
cc=Float(mp.cbrt(4),50); w3=cx(mp.exp(2j*mp.pi/3))
pp=x[0]**3+x[2]**3; qq=x[1]**3+x[3]**3; w=x[0]*x[2]; v=x[1]*x[3]; P=x[4]**2+x[5]**2; m=x[4]*x[5]
W,Vv=symbols('W Vv')
R=2*W**3+2*Vv**3-(P**3-3*P*m**2)
l1=w3*cc**2*(P+I*m)/4; l2=cc**2*(P-I*m)/4
M1=2*(W**2+W*l1+l1**2)  # R = 2(W^3-l1^3)+2(V^3-l2^3) + [2l1^3+2l2^3-C], bracket = 0 on the line
M2=2*(Vv**2+Vv*l2+l2**2)
sub={W:w,Vv:v}
surf['lines']=[w-l1,-M1.subs(sub),v-l2,-M2.subs(sub),pp+I*qq,pp-I*qq]
supp={k:support(L,k) for k,L in surf.items()}
allu=set(); byk={}
for k,S in supp.items():
    cov=set(); npl=0
    for s in permutations(range(6)):
        T=set(tuple(a_[s[i]] for i in range(6)) for a_ in S)
        if T<=Pi: cov|=T; npl+=1
    byk[k]=cov; allu|=cov
    print(k,'persistent placements',npl,'chars covered',len(cov))
print('union',len(allu),'== Pi:',allu==Pi)
u2=set().union(*[byk[k] for k in byk if k!='Isplit'])
print('union without I-split limit',len(u2))
# I-split limit: pair {0,1} (A1), triple {2,3,5} (A2), singleton 4 (cubic). Classify persistent placements by role of x4,x5.
from collections import Counter
S=supp['Isplit']; types=Counter(); covered_explicit=set(); cov_by_type={}
def role(sig,var):  # sig maps old index i -> new index sig[i]; which role does new variable 'var' play
    old=sig.index(var)
    return 'pair' if old in (0,1) else ('single' if old==4 else 'triple')
for s in permutations(range(6)):
    T=set(tuple(a_[s[i]] for i in range(6)) for a_ in S)   # chars of the relabeled surface
    if not T<=Pi: continue
    # new char b has b[i]=a[s[i]] -> new variable i corresponds to old variable s[i]
    r4=('pair' if s[4] in (0,1) else 'single' if s[4]==4 else 'triple'); r5=('pair' if s[5] in (0,1) else 'single' if s[5]==4 else 'triple')
    ty=tuple(sorted([r4,r5])); types[ty]+=1; cov_by_type.setdefault(ty,set()).update(T)
print('persistent I-split placements by roles of (x4,x5):',dict(types))
expl={('single','triple'),('pair','single'),('pair','pair')}   # I-split family, role b, role c
ex=set().union(*[v for k_,v in cov_by_type.items() if k_ in expl])
print('chars from explicit I-split/b/c placements',len(ex),' from all I-split placements',len(byk['Isplit']))
print('union with explicit I-split roles only',len(u2|ex))
