import numpy as np
from itertools import product
rng=np.random.default_rng(20261210)
counts={'operator':0,'good_boundary':0,'rare_event':0}
def psd(M):
    return np.linalg.eigvalsh((M+M.T)/2)[0] >= -2e-9
def gap(M):
    e=np.linalg.eigvalsh(M); return min(e[e>1e-8])
def windows(P,c):
    N=len(P); n=len(c); H=sum(P)
    U=[sum(P[(w+i)%N] for i in range(n)) for w in range(N)]
    W=[sum(c[i]*P[(w+i)%N] for i in range(n)) for w in range(N)]
    K=np.array([sum(c[i]*c[i+v] for i in range(n-v)) for v in range(n)])
    A=K[1]; B=max(K[0]-A,0)+2*sum(np.maximum(K[1:]-A,0))
    return H,U,W,A,B
# Inhomogeneous projection chains, common vacuum, nearest-neighbour support.
N=6; states=np.array(list(product((0,1),repeat=N)))
for j in range(10):
    P=[]
    for i in range(N):
        q=np.r_[0.,rng.normal(size=3)]; q/=np.linalg.norm(q)
        idx=2*states[:,i]+states[:,(i+1)%N]
        keep=[k for k in range(N) if k not in (i,(i+1)%N)]
        P.append(q[idx][:,None]*q[idx][None,:]*np.all(states[:,None,keep]==states[None,:,keep],axis=2))
    for c in (np.array([1.,2.,1.]),np.ones(3)):
        H,U,W,A,B=windows(P,c); gamma=min(map(gap,U)); S=sum(w@w for w in W)
        assert psd(S-gamma*c.sum()**2/len(c)*H)
        assert psd(A*H@H+B*H-S)
        assert psd(A*H@H-(gamma*c.sum()**2/len(c)-B)*H)
        counts['operator']+=3
# Product probability: single-site projections and arbitrary exterior events.
for p in (.01,.1,.4,.5):
    mass=np.prod(np.where(states,p,1-p),axis=1); root=np.sqrt(mass)
    P=[]
    for i in range(N):
        keep=[k for k in range(N) if k!=i]
        E=np.sqrt(np.where(states[:,i],p,1-p))
        P.append(np.eye(len(states))-E[:,None]*E[None,:]*np.all(states[:,None,keep]==states[None,:,keep],axis=2))
    c=np.array([1.,2.,1.]); H,U,W,A,B=windows(P,c); S=sum(w@w for w in W)
    J=[np.diag(states[:,(w+3)%N]) for w in range(N)]
    Bad=sum(j@w for j,w in zip(J,W))
    for _ in range(30):
        f=rng.normal(size=len(states)); h=f@H@f; b=f@Bad@f; d=b/(c.sum()*h)
        assert -1e-10<=d<=1+1e-10
        assert f@S@f+1e-9 >= (1-d)**2*c.sum()**2/len(c)*h
        assert f@(A*H@H+B*H)@f+1e-9 >= (1-d)**2*c.sum()**2/len(c)*h
        counts['good_boundary']+=2
    # Rare event does not bound energy concentration: f=1_{b=1}(x-p).
    f=root*states[:,1]*(states[:,0]-p)
    assert np.isclose(f@np.diag(states[:,1])@P[0]@f, f@P[0]@f)
    counts['rare_event']+=1
print({'status':'PASS','counts':counts,'total':sum(counts.values())})
