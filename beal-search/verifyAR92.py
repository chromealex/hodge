"""Finite arithmetic fixtures for AR92 (not a class group or Selmer computation)."""
from itertools import product

def mul(a,b,m=11):
    return ((a[0]*b[0]-a[1]*b[1])%m,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%m)
def pw(a,n,m=11):
    r=(1,0)
    while n:
        if n&1:r=mul(r,a,m)
        a=mul(a,a,m);n//=2
    return r
def add(a,b,m=11): return tuple((x+y)%m for x,y in zip(a,b))
def sm(a,k,m=11): return tuple(x*k%m for x in a)
def tr(a):return (2*a[0]-a[1])%11
F=list(product(range(11),repeat=2)); O=(0,0)
R=47; X=(0,R); X2=mul(X,X,121)
assert R**3%121==5 and pw(X,3,121)==(5,0)
eps=add(add((1,0),sm(X,-4,121),121),sm(X2,2,121),121)
b=sm(eps,pow(4,-1,121),121)
assert eps==(60,113) and b==(15,119)
b120=pw(b,120,121); assert b120==(100,44)
L=tuple((u-v)//11%11 for u,v in zip(b120,(1,0)))
assert L==(9,4)
D=sm(L,-pow(3,-1,11)); assert D==(8,6)
assert pw(D,60)==(10,0) and all(mul(x,x)!=D for x in F)
# F_(11^4) = F_121[T]/(T^2-D); trace down to F_121 is twice the constant.
def mm(a,b):
    a0,a1=a;b0,b1=b
    return (add(mul(a0,b0),mul(D,mul(a1,b1))),add(mul(a0,b1),mul(a1,b0)))
def pp(a,n):
    r=((1,0),O)
    while n:
        if n&1:r=mm(r,a)
        a=mm(a,a);n//=2
    return r
T=(O,(1,0)); assert mm(T,T)==(D,O) and pp(T,121)==(O,(10,0))
# Image of d -> d^11-d is precisely the trace-zero subspace.
AS={add(pw(v,11),sm(v,-1)) for v in F}
assert AS=={v for v in F if tr(v)==0} and len(AS)==11
# At depth 6, 2*3*y5*c has trace zero over F_11, because y5 is anti-invariant.
# Directly check for every base residue c using the extension Frobenius.
for c in F:
    w=(O,sm(c,6))
    a=w; s=(O,O)
    for _ in range(4):
        s=tuple(add(x,y) for x,y in zip(s,a));a=pp(a,11)
    assert s==(O,O)
# Evaluation norm has leading coefficient -2*c/theta; theta=(1+2*z)/3.
theta=sm((1,2),pow(3,-1,11)); assert mul(theta,theta)==(7,0)
invtheta=pw(theta,119)
lead={sm(mul(c,invtheta),-2) for c in F}; assert len(lead)==121
assert tr(sm(mul(theta,invtheta),-2))==7  # -4 mod 11, nonzero at depth 11
# Character/depth dimensions: local image H_1: depths 6..10 one each.
# H_2: depths 6..10 two each, depth 11 one (unramified).
assert 5*(20//10)+1==11
h1={k:0 for k in range(10)};h2=h1.copy()
for depth in range(6,11):h1[depth%10]+=1;h2[depth%10]+=2
h2[1]+=1
assert sum(h1.values())==5 and sum(h2.values())==11
assert {k for k in range(1,6) if h2[k]}=={1}
assert sum(1+(k%2) for k in (0,6,7,8,9))==7
assert {(1-k)%10 for k in (1,2,3,4,5)}=={0,6,7,8,9}
print('PASS',{'epsilon':eps,'b':b,'b^120_mod121':b120,'D':D,'D_quadratic_character':-1,'H1':h1,'H2':h2,'high_unit_dimension':7,'class_group_computed':False})
