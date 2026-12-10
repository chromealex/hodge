import subprocess, sys, cypari2, mpmath
from fractions import Fraction
mpmath.mp.dps=60
g=cypari2.Pari()
def setup(l):
    f=1
    while pow(l,f,33)!=1: f+=1
    # irreducible poly of degree f with x primitive
    q=l**f
    if f==1: return f,None
    P=g('my(P); until(polisirreducible(Mod(1,%d)*P) && fforder(ffgen(Mod(1,%d)*P))==%d^%d-1, P=x^%d+sum(i=0,%d,random(%d)*x^i)); P'%(l,l,l,f,f,f-1,l))
    return f,P
def counts(l):
    f,P=setup(l)
    if f==1:
        gen=int(g('znprimroot(%d)'%l)); irr=[(-gen)%l]  # x - gen  -> x = gen
    else:
        co=[int(c) for c in g('Vecrev(lift(Mod(1,%d)*%s))'%(l,P))][:f]; irr=[c%l for c in co]
    out=subprocess.run(['./jac',str(l),str(f)]+[str(c) for c in irr],capture_output=True,text=True)
    lines=out.stdout.split('\n'); lg2=int(lines[0]); cnt=[list(map(int,lines[1+i].split())) for i in range(33)]
    return f,lg2,cnt
def order(l):
    f,lg2,cnt=counts(l)
    z33=lambda k: mpmath.exp(2j*mpmath.pi*k/33)
    betas=[]
    for a in (1,2):
        for b in range(1,11):
            J=mpmath.fsum(cnt[i][j]*z33(3*b*i)*z33(11*a*j) for i in range(33) for j in range(33) if cnt[i][j])
            betas.append(-z33(3*b*lg2+11*a*lg2)*J)
    S=[0]*21
    for i in range(1,11):
        S[i]= mpmath.fsum(be**(i//f) for be in betas) if i%f==0 else 0
    # Newton: L(T)=prod(1-alpha T): e_k
    e=[mpmath.mpf(1)]+[0]*20
    for k in range(1,11):
        e[k]=mpmath.fsum((-1)**(i-1)*e[k-i]*S[i] for i in range(1,k+1))/k
    c=[ (-1)**k*e[k] for k in range(11)]  # L coefficients a_k, L(T)=sum a_k T^k
    a=[int(mpmath.nint(mpmath.re(x))) for x in c]
    for k in range(11,21): a.append(l**(k-10)*a[20-k])
    return f, a, sum(a)
if __name__=='__main__':
    for l in map(int,sys.argv[1:]):
        f,a,N=order(l); print(l,'f',f,'#J',N, g('factor(%d)'%N), flush=True)
