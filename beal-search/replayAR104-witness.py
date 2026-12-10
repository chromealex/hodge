"""Independent standalone replay of saved AR104 witness and branch list."""
import json
from pathlib import Path
from fractions import Fraction
import sympy as sp

root=Path(__file__).parent
w=json.loads((root/'ar104-witness.json').read_text())
p=98473; xs=[47697,69744,79505]; z=43855; z3=2993
x=sp.symbols('x')
pol=sp.Poly(sum(5**k*x**(30-3*k) for k in range(11)),x)
assert pol.is_irreducible and sp.isprime(p)
assert [X*z3%p for X in xs]==xs[1:]+xs[:1]
assert pow(z,11,p)==1 and z!=1 and (z3*z3+z3+1)%p==0
roots=[[X*pow(z,j,p)%p for j in range(1,11)] for X in xs]
assert len(set(sum(roots,[])))==30 and all(int(pol.eval(a))%p==0 for a in sum(roots,[]))
f=list(map(Fraction,w['coefficients']));assert len(f)==30
v=list(map(sp.Rational,f));cols=[];pc=[int(pol.nth(i)) for i in range(30)]
for _ in range(30):
    cols.append(v);lead=v[-1]
    v=[-lead*pc[0]]+[v[i-1]-lead*pc[i] for i in range(1,30)]
cp=sp.Matrix(cols).T.charpoly().all_coeffs()
assert all(a.q==1 for a in cp) and cp[0]==1 and cp[-1]==1 and list(map(int,cp))==w['charpoly']
logs={pow(z,i,p):i for i in range(11)}
def log(a):return logs[pow(a,(p-1)//11,p)]
def ev(a):
    s=0
    for b in reversed(f):s=(s*a+b.numerator*pow(b.denominator,-1,p))%p
    return s
L=[sum(j*log(ev(a)) for j,a in enumerate(r,1))%11 for r in roots]
H=[(L[(i+1)%3]-L[(i+2)%3])%11 for i in range(3)]
assert L==w['L']==[2,6,3] and H==w['H']==[3,1,7]
u=1
for j in range(1,11):
    u=u*pow((1-z3*pow(z,j,p))*pow(1-z3*z3*pow(z,j,p),-1,p)%p,j,p)%p
assert log(u)==7 and (7*H[1]-7*H[0])%11==8
# AR98 third-layer certificate, recomputed from its two unit elements.
A=[2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1]
B=[11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0]
f5=x**5+x**4-4*x**3-3*x**2+3*x+1
for row in [A,B]:
    a,b,c=[sum(row[5*i+j]*x**j for j in range(5)) for i in range(3)]
    assert sp.resultant(f5,sp.rem(a**3+5*b**3+25*c**3-15*a*b*c,f5,x),x)==-89
    assert int((a+21*b+21**2*c).subs(x,55))%89==0
assert sp.isprime(89) and (21**3-5)%89==0 and int(f5.subs(x,55))%89==0
def uv(row,X,t):return sum(row[5*i+j]*pow(X,i,p)*pow(t,j,p) for i in range(3) for j in range(5))%p
Ls=[]
for X in xs:
    ls=0
    for j in range(1,11):
        t=(pow(z,j,p)+pow(z,-j,p))%p
        ls+=pow(j,-8,11)*log(uv(A,X,t)*pow(uv(B,X,t),-1,p)%p)
    Ls.append(ls%11)
assert Ls==[1,9,5]
line=[(Ls[(i+1)%3]-Ls[(i+2)%3])%11 for i in range(3)]
assert line==[4,4,3]
allowed=[]
for a in range(11):
    for b in range(11):
        c=(-a-b)%11
        v=[-9*a%11,-9*b%11,-9*c%11]
        ok=any(v==[(k*d)%11 for d in line] for k in range(11))
        assert ok==(a==b)
        if ok:allowed.append([a,pow(z,a,p),pow(z,b,p),pow(z,c,p)])
assert len(allowed)==11 and allowed==json.loads((root/'ar104-minus2-remaining.json').read_text())['rows']
print(json.dumps({'status':'PASS','unit':w['unit_index'],'H':H,'minor':8,'third_line':line,'allowed':len(allowed),'excluded':110}))
