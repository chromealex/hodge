import sys, pickle, itertools
from tpoly import TP, jacdet, roots
p=TP.p=int(sys.argv[1]) if len(sys.argv)>1 else 997
X=[TP.var(i) for i in range(6)]
Pi,_=pickle.load(open("pi.pkl","rb")); Pi=set(Pi)
I=roots(lambda z:z*z+1,p); EPS=roots(lambda z:z*z+3,p)
def Q(u,v,w): return u*u+v*v+w*w-u*v-v*w-w*u
def Delta(u,v,w): return (u-v)*(u-w)*(v-w)
def full(forms):
    TP.trunc=False; F=sum(f for f in []) ; TP.trunc=True
def check_identity(As,Bs,t=0):
    TP.trunc=False
    F=sum((x**6 for x in X),TP())-6*t*X[0]*X[1]*X[2]*X[3]*X[4]*X[5]
    S=sum((a*b for a,b in zip(As,Bs)),TP())
    ok=(F-S).d=={}
    TP.trunc=True; return ok
def support(D): return {tuple(e+1 for e in k) for k in D.d}
def orbit(sup): return {tuple(a[s] for s in perm) for a in sup for perm in itertools.permutations(range(6))}
res={}
x0,x1,x2,x3,x4,x5=X
# Family I
supI=set(); 
for lam in I:
    TP.trunc=False
    U=x0*x1*x2; V=x3*x4*x5
    As=[x0**2+x1**2+x2**2, x3**2+x4**2+x5**2, U-lam*V]
    Bs=[Q(x0**2,x1**2,x2**2),Q(x3**2,x4**2,x5**2),3*(U+lam*V)]
    TP.trunc=True
    assert check_identity(As,Bs)
    D=jacdet([As[0],Bs[0],As[1],Bs[1],As[2],Bs[2]])
    TP.trunc=True
    claim=864*lam*Delta(x0**2,x1**2,x2**2)*Delta(x3**2,x4**2,x5**2)
    print("I lam",lam,"factor ok",(D-claim).d=={}, "nmon",len(D.d))
    supI|=support(D)
# Family II
supII=set()
ALS=roots(lambda z:pow(z,6,p)+1,p)
for al in ALS:
  for i in I:
    TP.trunc=False
    p_=x2**3+x3**3; q_=x4**3+x5**3
    As=[x0-al*x1, p_+i*q_, x2*x3+x4*x5]
    Bs=[sum((x0**(5-j)*(al*x1)**j for j in range(6)),TP()), p_-i*q_, -2*Q(x2*x3,x4*x5,TP())]
    assert check_identity(As,Bs)
    TP.trunc=True
    D=jacdet([As[0],Bs[0],As[1],Bs[1],As[2],Bs[2]])
    claim=648*i*al*(x2-x3)*(x4-x5)*(x2*x3-x4*x5)*(x2**2+x2*x3+x3**2)*(x4**2+x4*x5+x5**2)*sum((x0**(4-j)*(al*x1)**j for j in range(5)),TP())
    supII|=support(D)
    if not (D-claim).d=={}: print("II mismatch",al,i)
print("II branches",len(ALS)*len(I))
supC=set()
RS=roots(lambda z:z**3-2,p)
for r in RS:
  for e in EPS:
    TP.trunc=False
    x,y,z,a,b,c=X; U=x*y*z; V=a*b*c; p_=y**3+z**3
    As=[x**2-r*y*z, a**2+b**2+c**2, p_+e*V]
    Bs=[x**4+r*x**2*y*z+r*r*y**2*z**2, a**4+b**4+c**4-a*a*b*b-a*a*c*c-b*b*c*c, p_-e*V]
    assert check_identity(As,Bs)
    TP.trunc=True
    D=jacdet([As[0],Bs[0],As[1],Bs[1],As[2],Bs[2]])
    claim=-432*e*r*x*(y-z)*(x**2+r*y*z)*(y**2+y*z+z**2)*Delta(a**2,b**2,c**2)
    print("C",r,e,"factor ok",(D-claim).d=={},"nmon",len(D.d))
    supC|=support(D)
SI,SII,SC=orbit(supI),orbit(supII),orbit(supC)
print("sizes",len(SI),len(SII),len(SC),"disjoint",not(SI&SII or SI&SC or SII&SC),"union==Pi",(SI|SII|SC)==Pi)
