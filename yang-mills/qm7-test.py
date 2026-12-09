import numpy as np, itertools
def gap(M,tol=1e-9):
    w=np.linalg.eigvalsh((M+M.T.conj())/2); w=w[w>tol]; return w.min()
def kappa_tau(phi,R=1):
    n=len(phi); k=lambda s: float(np.dot(phi[:n-abs(s)],phi[abs(s):])) if abs(s)<n else 0.
    A=min(k(v) for v in range(-R,R+1) if v); B=sum(max(k(v)-A,0) for v in range(-n,n+1))
    return phi.sum()**2/(n*A), B*n/phi.sum()**2
rng=np.random.default_rng(3)
L=12; confs=np.array(list(itertools.product([-1,1],repeat=L)))
for beta in [0.1,0.3,0.6]:
    E=-sum(confs[:,i]*confs[:,(i+1)%L] for i in range(L)); mu=np.exp(-beta*E); mu/=mu.sum(); D=np.sqrt(mu)
    T=[]
    for kk in range(L):
        fl=np.arange(len(confs))^(1<<(L-1-kk)); M=np.zeros((len(confs),)*2); a=np.arange(len(confs)); Z=mu+mu[fl]
        M[a,a]=mu/Z; M[a,fl]=mu[fl]/Z; T.append(np.eye(len(confs))-(D[:,None]*M)/D[None,:])
    g=gap(sum(T))
    for n in [3,4,5,6]:
        gn=gap(sum(T[:n])); t=np.arange(n)
        for name,phi in [("flat",np.ones(n)),("quad",(n+(n-1)*t-t**2).astype(float))]:
            kap,tau=kappa_tau(phi)
            b=kap*(gn-tau)
            print(f"beta={beta} n={n} {name} gamma_n={gn:.3f} tau={tau:.3f} bound={b:+.3f} gap={g:.3f} ok={g>=b-1e-9}")
