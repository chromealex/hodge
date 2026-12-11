import numpy as np
from scipy.optimize import minimize
from scipy.linalg import expm, null_space
exec(open('rp.py').read().split("def score")[0])
I9=np.eye(3).reshape(9); Q=null_space(I9[None,:])  # 9x8 basis orthogonal to vec(I)
def U_of(x):
    A=x[:9].reshape(3,3)+1j*x[9:].reshape(3,3); A=A-A.conj().T; return expm(A)
def mineig(th,U):
    M=M_of(th,U); H=(M+M.conj().T)/2; return np.linalg.eigvalsh(Q.T@H@Q)[0], np.linalg.norm(M-M.conj().T)
for th in [0,0.05,0.1,0.2,np.arctan(1/3)]:
    best=-9
    for s in range(25):
        x0=np.random.randn(18)*(0 if s==0 else 1.5)
        r=minimize(lambda x:-mineig(th,U_of(x))[0]+10*mineig(th,U_of(x))[1],x0,method='Nelder-Mead',options={'maxiter':5000,'fatol':1e-12,'xatol':1e-10})
        best=max(best,-r.fun)
    print(round(th,4),"best min-eig",round(best,6),"-sin",round(-np.sin(th),6),flush=True)
