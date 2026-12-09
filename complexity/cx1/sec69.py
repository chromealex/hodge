from sympy import *
import itertools
Y=symbols('y0:12'); a=Y[0:4]; b=Y[4:8]; c=Y[8:12]
F=sum(a[i]*b[j]*c[k] for i,j,k in itertools.permutations(range(4),3))
al,be,s,t,lam,eta=symbols('alpha beta s t lambda eta'); ga=-al-be
u=Matrix([1,-1,0,0]); r=Matrix([0,0,1,1]); P0=u*u.T; P1=u*r.T
def diag3(X,Yb,Z): return diag(X,Yb,Z)
T=diag(al*eye(4),be*eye(4),ga*eye(4))
def ok(A,ell):
    dA=expand(sum(A[i,j]*Y[j]*diff(F,Y[i]) for i in range(12) for j in range(12)))
    v=[x for x in Y if diff(ell,x)!=0][0]
    sol=solve(ell,v)[0]
    return expand(dA.subs(v,sol))==0
Z4=zeros(4)
w=Matrix([1,-1,-1,-1]); Pm=w*Matrix([[1,0,0,0]])
Q0=Matrix([[-1,-1,-1,-1],[0,0,1,1],[0,1,0,1],[0,1,1,0]]); R0=Matrix([[0,1,1,1],[0,1,-1,-1],[0,-1,1,-1],[0,-1,-1,1]])
K0=u*(-lam*u+eta*r).T
cases={'pair sum a3+a4':(a[2]+a[3], T+s*diag(-P0,P0,P0)+t*diag(Z4,P1,-P1)),
 'pair diff a1-a2':(a[0]-a[1], T+s*diag(Z4,-P0,P0)+t*diag(P1,-P1,-P1)),
 'coord a1':(a[0], T+s*diag(Z4,Pm,-Pm)+t*diag(R0,Q0,Q0)),
 'generic diff':(lam*(a[0]-a[1])+eta*(a[2]+a[3]), T+s*diag(Z4,K0,-K0))}
for k,(ell,A) in cases.items(): print(k, ok(A,ell))
def Fat(av,bv,cv): return F.subs(dict(zip(a,av))).subs(dict(zip(b,bv))).subs(dict(zip(c,cv)))
print("witness pair sum",Fat([1,0,0,0],[0,0,1,-1],[0,0,1,-1]))
print("witness pair diff",Fat([1,1,0,0],[0,0,1,-1],[0,0,1,-1]))
print("witness coord",Fat([0,1,0,0],[0,0,1,0],[0,0,0,1]))
print("Q0 eig",Q0.eigenvals(), "K0 trace", K0.trace(), "rank", K0.rank())
