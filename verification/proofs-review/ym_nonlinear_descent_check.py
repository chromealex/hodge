# Own numerical test of the uniform third-variation bound |f''(s)-f''(0)| <= C|s| for f(s)=n*S(U(s)),
# U(s)_e = exp(s w_e) U_e on an N x N periodic SU(2) lattice, with smooth U (bounded scaled energy) and smooth w
# of per-edge size ~1/N (so ||Z(0)||_2 ~ 1/N as in the note). Quaternions.
import numpy as np
def qmul(a,b):
    a0,a1,a2,a3=np.moveaxis(a,-1,0); b0,b1,b2,b3=np.moveaxis(b,-1,0)
    return np.stack([a0*b0-a1*b1-a2*b2-a3*b3,a0*b1+a1*b0+a2*b3-a3*b2,a0*b2-a1*b3+a2*b0+a3*b1,a0*b3+a1*b2-a2*b1+a3*b0],-1)
def qconj(a): return a*np.array([1,-1,-1,-1])
def qexp(v):  # v imaginary 3-vector
    t=np.linalg.norm(v,axis=-1,keepdims=True); s=np.where(t>0,np.sin(t)/np.where(t>0,t,1),1)
    return np.concatenate([np.cos(t),s*v],-1)
def field(N,seed,amp):
    rng=np.random.default_rng(seed); x=np.arange(N)/N
    X,Y=np.meshgrid(x,x,indexing='ij'); A=np.zeros((2,N,N,3))
    for mu in range(2):
        for c in range(3):
            for k in range(1,3):
                ph=rng.uniform(0,2*np.pi,2); A[mu,:,:,c]+=rng.normal()*np.sin(2*np.pi*k*X+ph[0])*np.cos(2*np.pi*k*Y+ph[1])
    return amp*A/N
def action(U,N):
    Ux,Uy=U[0],U[1]
    P=qmul(qmul(qmul(Ux,np.roll(Uy,-1,0)),qconj(np.roll(Ux,-1,1))),qconj(Uy))
    return (1-P[...,0]).sum()
for seed in [0,1]:
    out=[]
    for N in [32,64,128,256]:
        n=N*N
        U=qexp(field(N,seed,3.0)); w=field(N,seed+100,1.0)*N  # w smooth, per edge O(1) before scaling
        w=w/N  # per-edge M/N
        f=lambda s: n*action(qmul(qexp(s*w),U),N)
        h=1e-3; f2=lambda s:(f(s+h)-2*f(s)+f(s-h))/h**2
        ratios=[abs(f2(s)-f2(0))/s for s in [0.05,0.1,0.2,0.4]]
        out.append((N,round(f2(0),3),round(max(ratios),3)))
    print('seed',seed,out)
