"""Type III abelian sixfolds: H = D^3, D=(a,b) definite, Phi skew-hermitian diag(mu_k).
K=Q(sqrt a) subset D. Compute det of K-hermitian form H(x,y)=E(ix,y)+iota E(x,y), E=Trd Phi."""
from fractions import Fraction as Fr
import itertools, random, sympy

def qmul(x,y,a,b):
    # basis 1,i,j,k ; i^2=a j^2=b k=ij k^2=-ab ; ij=-ji=k, jk=-kj=-b i, ki=-ik=-a j
    x0,x1,x2,x3=x; y0,y1,y2,y3=y
    return (x0*y0+a*x1*y1+b*x2*y2-a*b*x3*y3,
            x0*y1+x1*y0-b*x2*y3+b*x3*y2,
            x0*y2+x2*y0+a*x1*y3-a*x3*y1,
            x0*y3+x3*y0+x1*y2-x2*y1)
def conj(x): return (x[0],-x[1],-x[2],-x[3])
def trd(x): return 2*x[0]

def E(x,y,mus,a,b):  # x,y lists of 3 quaternions
    s=0
    for xk,yk,mu in zip(x,y,mus):
        s+=trd(qmul(qmul(xk,mu,a,b),conj(yk),a,b))
    return s

def lmul(q,x,a,b): return [qmul(q,xk,a,b) for xk in x]

def herm_det(a,b,mus):
    I=(0,1,0,0); J=(0,0,1,0); one=(1,0,0,0); zero=(0,0,0,0)
    basis=[]
    for k in range(3):
        for q in (one,J):
            v=[zero]*3; v[k]=q; basis.append(v)
    # entries in K as sympy with s=sqrt(a)
    s=sympy.sqrt(a)
    M=sympy.zeros(6,6)
    for r,x in enumerate(basis):
        for c,y in enumerate(basis):
            M[r,c]=E(lmul(I,x,a,b),y,mus,a,b)+s*E(x,y,mus,a,b)
    d=sympy.simplify(sympy.expand(M.det()))
    return d

def hilbert(x,y,p):
    x=sympy.Rational(x); y=sympy.Rational(y)
    # make integers
    x=x.p*x.q; y=y.p*y.q
    def val(n,p):
        v=0
        while n%p==0: n//=p; v+=1
        return v,n
    if p==-1: return -1 if (x<0 and y<0) else 1
    al,u=val(x,p); be,v=val(y,p)
    if p!=2:
        leg=lambda t: sympy.legendre_symbol(t%p,p)
        r=(-1)**(al*be*((p-1)//2)) * leg(u)**be * leg(v)**al
        return r
    eps=lambda t: ((t-1)//2)%2
    om=lambda t: ((t*t-1)//8)%2
    e=eps(u)*eps(v)+al*om(v)+be*om(u)
    return (-1)**e

def is_norm(c,a):
    c=sympy.Rational(c)
    ps=set(sympy.primefactors(abs(c.p)))|set(sympy.primefactors(c.q))|set(sympy.primefactors(abs(a)))|{2}
    return all(hilbert(c,a,p)==1 for p in list(ps)+[-1])

def quat_algebra_ram(a,b):
    ps=set(sympy.primefactors(abs(a)))|set(sympy.primefactors(abs(b)))|{2}
    return sorted([p for p in ps if hilbert(a,b,p)==-1]) + (['inf'] if hilbert(a,b,-1)==-1 else [])

if __name__=='__main__':
    random.seed(1)
    rows=[]
    for a in [-1,-2,-3,-5,-7,-11]:
        for b in [-1,-2,-3,-5,-6,-7,-10,-13]:
            ram=quat_algebra_ram(a,b)
            if 'inf' not in ram: continue
            res=set()
            for trial in range(3):
                mus=[(0,random.randint(-3,3),random.randint(-3,3),random.randint(-3,3)) for _ in range(3)]
                d=herm_det(a,b,mus)
                if d==0: continue
                res.add(is_norm(-d,a))
                nr=[ -a*m[1]**2 -b*m[2]**2 + a*b*m[3]**2 for m in mus]
            print(f"a={a} b={b} ram={ram} split(-det in Nm)={res} (-1,a)?D=(a,-1): {quat_algebra_ram(a,-1)==ram}")
