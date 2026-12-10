import sys; sys.path.insert(0,'.')
from ab6_012_cover_lattice_N import analyze
from ab6_012_kita_yoshida_N import is_norm
import sympy as sp
def herm(n,a,K):
    g,T,E=analyze(n,a,None,None)
    T=sp.Matrix(T.nrows(),T.ncols(),lambda i,j: sp.Rational(int(T[i,j].p),int(T[i,j].q)))
    E=sp.Matrix(E.nrows(),E.ncols(),lambda i,j: sp.Rational(int(E[i,j].p),int(E[i,j].q)))
    N=T.shape[0]; assert T**n==sp.eye(N) and T.T*E*T==E
    x=sp.symbols('x'); Phi=sp.Poly(sp.cyclotomic_poly(n,x),x)
    PT=sp.zeros(N)
    for c,(k,) in zip(Phi.coeffs(),Phi.monoms()): PT+=c*T**k
    V=sp.Matrix.hstack(*PT.nullspace()); m=V.shape[1]
    TV=(V.T*V).inv()*V.T*T*V; EV=V.T*E*V
    if K=='3': k=n//3; io=TV**k-TV.inv()**k
    else: io=TV**(n//4)
    d=(io*io)[0,0]
    basis=[];cols=[]
    for i in range(m):
        e=sp.eye(m)[:,i]
        if sp.Matrix.hstack(*(cols+[e,io*e])).rank()==len(cols)+2: basis.append(e);cols+=[e,io*e]
        if len(basis)==m//2: break
    r=sp.sqrt(d); kk=len(basis)
    H=sp.Matrix(kk,kk,lambda i,j:((io*basis[i]).T*EV*basis[j])[0,0]+r*(basis[i].T*EV*basis[j])[0,0])
    det=sp.Rational(sp.nsimplify(sp.N(sp.radsimp(sp.expand(H.det())),100),rational=True))
    return g,m,det,('SPLIT' if is_norm(-det,int(d)) else 'NON-SPLIT')
for n,K,a in [(3,'3',(1,1,1,1,2,2,2,2)),(6,'3',(1,1,1,3,4,4,5,5)),(6,'3',(1,1,1,1,5,5,5,5)),(6,'3',(2,2,3,3,3,3,3,5)),(4,'4',(1,1,1,2,2,3,3,3)),(6,'3',(1,1,2,2,4,4,5,5))]:
    print(n,a,herm(n,a,K),flush=True)
