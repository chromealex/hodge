import json, math
import sympy as s
x=s.symbols('x')
f=x**5+x**4-4*x**3-3*x**2+3*x+1
A=[2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1]
B=[11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0]
assert (21**3-5)%89==0 and int(f.subs(x,55))%89==0 and s.isprime(89)
for row in [A,B]:
    a,b,c=[sum(row[5*i+j]*x**j for j in range(5)) for i in range(3)]
    rel=s.rem(a**3+5*b**3+25*c**3-15*a*b*c,f,x)
    assert s.resultant(f,rel,x)==-89
    assert int((a+21*b+21**2*c).subs(x,55))%89==0
P=11; N=9; Z=(0,0); ONE=(1,0)
def add(a,b):return ((a[0]+b[0])%P,(a[1]+b[1])%P)
def mul(a,b):return ((a[0]*b[0]-a[1]*b[1])%P,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%P)
def power(a,n):
    r=ONE
    while n:
        if n&1:r=mul(r,a)
        a=mul(a,a);n//=2
    return r
def pm(a,b):
    r=[Z]*N
    for i in range(N):
        for j in range(N-i):r[i+j]=add(r[i+j],mul(a[i],b[j]))
    return r
def flog(v):
    assert v[0]!=Z
    v=[mul(a,power(v[0],119)) for a in v];v[0]=Z
    q=[ONE]+[Z]*(N-1);out=[Z]*N
    for i in range(1,N):
        q=pm(q,v);a=((-1)**(i-1)*pow(i,-1,P)%P,0);out=[add(b,mul(a,c)) for b,c in zip(out,q)]
    return out
T=[Z]*N
for k in range(0,N,2):T[k]=(2*pow(math.factorial(k),-1,P)%P,0)
TP=[[ONE]+[Z]*(N-1)]
for j in range(4):TP.append(pm(TP[-1],T))
def local(row):
    X=(0,3);v=[Z]*N
    for i in range(3):
        for j in range(5):
            a=mul(power(X,i),(row[5*i+j]%P,0));v=[add(b,mul(a,c)) for b,c in zip(v,TP[j])]
    return flog(v)
la,lb=local(A),local(B)
weights=[2,4,6,8]
diff=[(la[j][1]-lb[j][1])%P for j in weights]
assert diff==[9,2,8,10]
# project by unnormalized character idempotent and compare cyclotomic direction
out=[]
for j,d in zip(weights,diff):
    c=Z
    for a in range(1,11):
        factor=[(2,0)]+[(pow(a,k,P)*pow(math.factorial(k),-1,P)%P,0) for k in range(1,N)]
        l=flog(factor)[j]
        c=add(c,mul((pow(a,-j,P),0),l))
    v=10*d%P
    det=c[0]*v%P
    assert c[1]==0 and det
    out.append(dict(weight=j,cyclotomic=c[0],mixed_nonrational=v,det=det))
print(json.dumps(dict(status='PASS',norms=[-89,-89],prime=[89,21,55],coefficients=diff,local=out)))
