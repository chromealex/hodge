import itertools, random
import numpy as np
from sympy import *
# (a) flattening rank of T_{ijab}
T=np.zeros((16,16))
for i,j,a,b in itertools.permutations(range(4)):
    T[4*i+b,4*a+j]=1
print("flattening rank",np.linalg.matrix_rank(T))
# (b) Clifford: trace identity and rank one, numerically
n=5
basis=[s for k in range(n+1) for s in itertools.combinations(range(n),k)]
ix={s:i for i,s in enumerate(basis)}
def wedge(v):  # left mult by e_v
    M=np.zeros((32,32))
    for s in basis:
        if v in s: continue
        t=tuple(sorted(s+(v,))); sign=(-1)**sum(1 for x in s if x<v)
        M[ix[t],ix[s]]=sign
    return M
def contr(v):
    M=np.zeros((32,32))
    for s in basis:
        if v not in s: continue
        p=s.index(v); t=s[:p]+s[p+1:]
        M[ix[t],ix[s]]=(-1)**p
    return M
E=[wedge(v) for v in range(n)]; Fd=[contr(v) for v in range(n)]
def c(x): return sum(x[i]*E[i] for i in range(n))+sum(x[n+i]*Fd[i] for i in range(n))
J=np.block([[np.zeros((5,5)),np.eye(5)],[np.eye(5),np.zeros((5,5))]])
x=np.random.randn(10); y=np.random.randn(10)
print("Clifford rel err", np.abs(c(x)@c(y)+c(y)@c(x)-(x@J@y)*np.eye(32)).max())
even=[ix[s] for s in basis if len(s)%2==0]
def randiso():
    # random Lagrangian then 4 vectors inside: graph of skew matrix
    S=np.random.randn(5,5); S=S-S.T; Q=np.linalg.qr(np.random.randn(10,10))[0]
    # isotropic subspace: columns (I;S)
    L=np.vstack([np.eye(5),S])
    # apply random isometry? use graph only, then random 4 combos
    return L@np.random.randn(5,4)
def TF(F):
    M=np.eye(32)
    for k in range(4): M=M@c(F[:,k])
    return M[np.ix_(even,even)]
F=randiso(); G=np.vstack([np.random.randn(5,5),np.zeros((5,5))]); G=G@np.random.randn(5,4)  # other Lagrangian V
print("isotropy",np.abs(F.T@J@F).max(),np.abs(G.T@J@G).max())
print("trace id", np.trace(TF(F)@TF(G)), np.linalg.det(F.T@J@G))
print("rank T_F", np.linalg.matrix_rank(TF(F),tol=1e-8))
# (c) det B7
u1,u2,u3,v1,v2,v3,t=symbols('u1 u2 u3 v1 v2 v3 t')
C=Matrix([[0,u3,u2],[u3,0,u1],[u2,u1,0]]); v=Matrix([v1,v2,v3]); w=C*v
B7=Matrix(BlockMatrix([[t*C,w],[w.T,zeros(1)]]))
R=u1*v2*v3+u2*v1*v3+u3*v1*v2
print("detB7", factor(B7.det()), expand(B7.det()+4*u1*u2*u3*t**2*R)==0)
