import numpy as np
from scipy.optimize import minimize
from scipy.linalg import expm
sz=np.diag([1.,0,-1]); spl=np.zeros((3,3)); spl[0,1]=spl[1,2]=np.sqrt(2); sm=spl.T
h=np.kron(sz,sz)+0.5*(np.kron(spl,sm)+np.kron(sm,spl))
I9=np.eye(3).reshape(9)
def M_of(th,U):
    b=-(np.cos(th)*h+np.sin(th)*h@h)
    K=np.kron(np.eye(3),U.conj().T)@b@np.kron(np.eye(3),U)
    T=K.reshape(3,3,3,3)  # a c b d  (row a,c ; col b,d)
    M=T.transpose(0,2,1,3).reshape(9,9)  # (a b),(c d)
    return M
def score(th,U):
    M=M_of(th,U); M=(M+M.conj().T)/2
    # best shift c along vec(I): maximize min eig of M + c P ; take c large: then only complement matters
    P=np.eye(9)-np.outer(I9,I9)/3
    Mc=P@M@P
    w=np.linalg.eigvalsh(Mc)
    w=np.sort(w)[1:]  # drop the zero from projected-out direction
    return w[0], np.linalg.norm(M-M.conj().T)
def U_of(x):
    A=x[:9].reshape(3,3)+1j*x[9:].reshape(3,3); A=A-A.conj().T
    return expm(A)
for th in []:
    best=-9
    for s in range(30):
        x0=np.random.randn(18)*(0 if s==0 else 1)
        f=lambda x: -score(th,U_of(x))[0]
        r=minimize(f,x0,method='Nelder-Mead',options={'maxiter':4000,'xatol':1e-9,'fatol':1e-12})
        best=max(best,-r.fun)
    print("theta",round(th,4),"best min-eig (>=0 means RP)",best, "id:",score(th,np.eye(3))[0])

print("---- with hermiticity penalty")
for th in [0,0.05,0.1,0.2,np.arctan(1/3)]:
    best=-9;bx=None
    for s in range(40):
        x0=np.random.randn(18)*(0 if s==0 else 1)
        def f(x):
            m,hn=score(th,U_of(x)); return -m+10*hn
        r=minimize(f,x0,method='Nelder-Mead',options={'maxiter':6000,'xatol':1e-10,'fatol':1e-13})
        if -r.fun>best: best=-r.fun;bx=r.x
    U=U_of(bx); m,hn=score(th,U)
    M=M_of(th,U); P=np.eye(9)-np.outer(I9,I9)/3
    print("theta",round(th,4),"min-eig",m,"herm-err",hn, "eigs",np.round(np.linalg.eigvalsh((P@M@P+(P@M@P).conj().T)/2),3))
