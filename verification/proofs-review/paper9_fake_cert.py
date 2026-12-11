# Reviewer (independent): paper9 Thm 4.6 / Prop 4.5 for fake linear cycles of the Fermat sextic fourfold.
# Own construction of L, Q from Griffiths reduction (Lemma 4.2), rescaled so P-coefficients are gamma^{u_odd};
# own random 13-dim E in ker L (seed 2026), Singular scripts for the elimination over F_p in three charts.
import itertools, random, sys
from fractions import Fraction
from math import factorial
p=32003
n=6
M=[e for e in itertools.product(range(5),repeat=6) if sum(e)==6]
assert len(M)==426
B=[(0,)*6]+M
kB=[1]+[2]*len(M)
def poch(x,u):
    r=Fraction(1)
    for i in range(u): r*=x+i
    return r
def integral(g,K):
    # returns (coef Fraction, gamma exponent tuple) or None ; coefficient of rescaled P at 5-a
    a=[(gi+1)%6 for gi in g]
    if 0 in a: return None
    for j in range(3):
        if a[2*j]+a[2*j+1]!=6: return None
    u=[(g[i]-a[i]+1)//6 for i in range(6)]
    assert sum(u)==K-3
    c=Fraction(2,factorial(K-1))
    for i in range(6): c*=poch(Fraction(a[i],6),u[i])
    return c,(u[1],u[3],u[5])
def add(v,w): return tuple(x+y for x,y in zip(v,w))
# linear part
Lrows=[]; gam_in_L=False
for bi,b in enumerate(B):
    k=kB[bi]; row={}
    for mi,m in enumerate(M):
        r=integral(add(b,m),k+1)
        if r:
            c,ge=r
            if ge!=(0,0,0): gam_in_L=True
            row[mi]=c*k
    Lrows.append(row)
print('gamma in L:',gam_in_L)
# quadratic part: Q[comp][bi] = dict (mi,mj)->coef (mi<=mj), comp: 0 const, 1..3 gamma_j
Q=[[{} for _ in B] for _ in range(4)]
bad=set()
for bi,b in enumerate(B):
    k=kB[bi]
    for i in range(len(M)):
        gi=add(b,M[i])
        for j in range(i,len(M)):
            r=integral(add(gi,M[j]),k+2)
            if not r: continue
            c,ge=r
            fac=Fraction(factorial(k+1),factorial(k-1)*(2 if i==j else 1))
            if ge==(0,0,0): comp=0
            elif sum(ge)==1: comp=1+ge.index(1)
            else: bad.add(ge); continue
            Q[comp][bi][(i,j)]=Q[comp][bi].get((i,j),0)+c*fac
print('other gamma exponents in Q:',bad)
def modp(x): return x.numerator*pow(x.denominator,-1,p)%p
# dense L mod p
import numpy as np
NB,NM=len(B),len(M)
Lm=np.zeros((NB,NM),dtype=np.int64)
for bi,row in enumerate(Lrows):
    for mi,c in row.items(): Lm[bi,mi]=modp(c)
def rref_null(A):  # right nullspace mod p
    A=A.copy()%p; rows,cols=A.shape; piv=[]; r=0
    for c in range(cols):
        pr=next((i for i in range(r,rows) if A[i,c]),None)
        if pr is None: continue
        A[[r,pr]]=A[[pr,r]]; A[r]=A[r]*pow(int(A[r,c]),-1,p)%p
        for i in range(rows):
            if i!=r and A[i,c]: A[i]=(A[i]-A[i,c]*A[r])%p
        piv.append(c); r+=1
        if r==rows: break
    free=[c for c in range(cols) if c not in piv]
    N=np.zeros((cols,len(free)),dtype=np.int64)
    for t,f in enumerate(free):
        N[f,t]=1
        for i,c in enumerate(piv): N[c,t]=(-A[i,f])%p
    return N,len(piv)
K,rk=rref_null(Lm); print('rank L mod p =',rk,' dim ker =',K.shape[1])
Pi,rk2=rref_null(Lm.T.copy()); Pi=Pi.T; print('coker dim =',Pi.shape[0])
random.seed(2026)
def Emat(e):
    E=np.array([[random.randrange(p) for _ in range(K.shape[1])] for _ in range(e)],dtype=np.int64)
    return (K@E.T)%p   # NM x e
def quad_forms(E,comp):
    e=E.shape[1]; out=[]
    for bi in range(NB):
        A=np.zeros((e,e),dtype=np.int64)
        for (i,j),c in Q[comp][bi].items():
            cc=modp(c); A=(A+cc*np.outer(E[i],E[j]))%p
        out.append((A+A.T)%p)   # symmetric form 2*q; consistent factor
    return np.array(out)  # NB x e x e
def projected(E):
    QF=[quad_forms(E,c) for c in range(4)]
    PQ=[np.tensordot(Pi,QF[c],axes=([1],[0]))%p for c in range(4)]  # coker x e x e
    return PQ
def polystr(A,names):
    e=A.shape[0]; terms=[]
    for i in range(e):
        for j in range(i,e):
            c=int(A[i,j]) if i==j else int((A[i,j]+A[j,i])%p)
            if i==j: c=int(A[i,i])
            if c: terms.append('%d*%s*%s'%(c,names[i],names[j]))
    return '+'.join(terms) if terms else '0'
def run(e,charts,tag):
    E=Emat(e); PQ=projected(E)
    S=(PQ[0]-PQ[1]-PQ[2]-PQ[3])%p
    print(tag,'Prop4.5(3) check on E (pi(Q0-Q1-Q2-Q3)|E == 0):',not S.any())
    ys=['y%d'%i for i in range(1,e+1)]
    for ch,(d0,d1,d2) in charts.items():
        dv=[v for v in (d0,d1,d2) if v not in ('0','1')]
        polys=[]
        for row in range(PQ[1].shape[0]):
            parts=[]
            for d,c in zip((d0,d1,d2),(1,2,3)):
                if d=='0': continue
                ps=polystr(PQ[c][row],ys)
                if ps=='0': continue
                parts.append('(%s)*(%s)'%(d,ps))
            if parts: polys.append('+'.join(parts))
        vars_=dv+ys
        with open('/tmp/p9_%s_%s.sing'%(tag,ch),'w') as f:
            f.write('LIB "elim.lib";\nring R=%d,(%s),dp;\noption(redSB);\n'%(p,','.join(vars_)))
            f.write('ideal I=\n'+',\n'.join(polys)+';\n')
            f.write('ideal Y=%s;\n'%','.join(ys))
            f.write('ideal J=sat(I,Y)[1];\n')
            f.write('ideal G=eliminate(J,%s);\n'%('*'.join(ys)))
            f.write('print("RESULT %s %s"); print(G); print(dim(std(J)));\nquit;\n'%(tag,ch))
        print('wrote',tag,ch,len(polys),'polys')
run(13,{'c1':('1','r','s'),'c2':('0','1','s'),'c3':('0','0','1')},'E13')
run(13,{'join_ctrl':('1','r','s')},'CTRL') if False else None
run(18,{'d100':('1','0','0')},'E18')
