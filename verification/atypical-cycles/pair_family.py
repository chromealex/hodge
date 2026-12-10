# S1 in closed form: 4 points x1..x4 on A^1 (tau = infinity), u_ij = eps_ij d_ij^A d_kl^C / (d_ik d_il d_jk d_jl)^B, A+C=4B.
# S1 = (A,C,B) = (4,0,1), eps/10. Scan (A,C,B) for an identity sum a_ij u_ij = 1 with constant a_ij (1-dim kernel).
import itertools, random
from fractions import Fraction
P=2**61-1; random.seed(7)
pts=[[random.randrange(P) for _ in range(4)] for _ in range(12)]
prs=[(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
def d(x,i,j): return (x[i]-x[j])%P
def u(x,i,j,A,C,B):
    k,l=[m for m in range(4) if m not in (i,j)]
    num=pow(d(x,i,j),A%(P-1),P)*pow(d(x,k,l),C%(P-1),P)%P
    den=d(x,i,k)*d(x,i,l)%P*d(x,j,k)%P*d(x,j,l)%P
    return num*pow(den,(-B)%(P-1),P)%P
def kernel(cols):
    n=len(cols); m=len(pts); M=[[cols[j][i] for j in range(n)] for i in range(m)]; piv=[]; r=0
    for c in range(n):
        pr=next((i for i in range(r,m) if M[i][c]),None)
        if pr is None: continue
        M[r],M[pr]=M[pr],M[r]; iv=pow(M[r][c],P-2,P); M[r]=[x*iv%P for x in M[r]]
        for i in range(m):
            if i!=r and M[i][c]: f=M[i][c]; M[i]=[(x-f*y)%P for x,y in zip(M[i],M[r])]
        piv.append(c); r+=1
    free=[c for c in range(n) if c not in piv]; ker=[]
    for f in free:
        v=[0]*n; v[f]=1
        for i,c in enumerate(piv): v[c]=(-M[i][f])%P
        ker.append(v)
    return ker
def ratrec(a):
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    f=Fraction(r1,s1); return f if (f.numerator*pow(f.denominator,-1,P)-a)%P==0 else None
for B in range(-6,7):
    for A in range(-30,31):
        C=4*B-A
        if (A,B)==(0,0): continue
        cols=[[u(x,i,j,A,C,B) for x in pts] for (i,j) in prs]+[[1]*len(pts)]
        ker=kernel(cols)
        if len(ker)==1 and all(ker[0]):
            k=ker[0]; iv=pow(k[-1],P-2,P); a=[(-x*iv)%P for x in k[:-1]]; c=1
            for x in a: c=c*x%P
            print('A,C,B =',(A,C,B),'coeffs',[ratrec(x) for x in a],'c',ratrec(c),'w',ratrec(c)*46656 if ratrec(c) else None)
        elif len(ker)>1: print('A,C,B =',(A,C,B),'kernel dim',len(ker))
