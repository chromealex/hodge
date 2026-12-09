import numpy as np, itertools, sys
# u_i = s_i/10 * prod l_k^E[i,k], l = (t, t-1, t-tau, tau, tau-1)
E=np.array([[-1,-1, 2,-2,-2],
            [-1,-1,-2, 2, 2],
            [-1, 0, 2,-2, 2],
            [-1, 4,-2, 2,-2],
            [ 0,-1, 2, 2,-2],
            [ 4,-1,-2,-2, 2]],dtype=float)
sg=np.array([1,1,1,1,-1,-1])/10.0
def ls(z):
    tau,t=z; return np.array([t,t-1,t-tau,tau,tau-1])
def dls(z):  # d l_k / d(tau,t)
    return np.array([[0,1],[0,1],[-1,1],[1,0],[1,0]],dtype=complex)
def logu(z):
    l=ls(z); return np.log(sg.astype(complex))+E@np.log(l)
def dlogu(z):
    l=ls(z); return E@(dls(z)/l[:,None])   # 6x2 complex
r=float(sys.argv[1]) if len(sys.argv)>1 else 0.1
lr=np.log(r)
rng=np.random.default_rng(1)
res={}
for I0 in range(6):
  for I5 in range(6):
    if I5==I0: continue
    I=[i for i in range(6) if i not in (I0,I5)]
    sols=[]
    for trial in range(int(sys.argv[2]) if len(sys.argv)>2 else 4000):
        z=(rng.normal(size=2)+1j*rng.normal(size=2))*np.exp(rng.normal(size=2)*1.5)
        ok=False
        for it in range(60):
            try:
                f=np.real(logu(z))[I]-lr
                J=dlogu(z)[I]          # d Re log u = Re(J dz): real 4x4 in (Re tau, Im tau, Re t, Im t)
                JR=np.concatenate([np.real(J[:,[0]]),-np.imag(J[:,[0]]),np.real(J[:,[1]]),-np.imag(J[:,[1]])],axis=1)
                dx=np.linalg.solve(JR,-f)
            except Exception: break
            z=z+np.array([dx[0]+1j*dx[1],dx[2]+1j*dx[3]])
            if not np.all(np.isfinite(z)): break
            if np.max(np.abs(f))<1e-13: ok=True; break
        if not ok: continue
        u=np.exp(logu(z))
        if abs(u[I5])>=abs(u[I0]): continue
        if any(np.allclose(z,s,atol=1e-8) for s,_ in sols): continue
        sols.append((z,np.sign(np.linalg.det(JR))))
    res[(I0,I5)]=sols
    print(I0,I5,'npts',len(sols),'signed',int(sum(s for _,s in sols)),flush=True)
print('distinct-u check')
for key in [(0,1),(2,3)]:
    for z,s in res[key]: print(key, np.round(z,6), np.round(np.exp(logu(z)),5), s)
