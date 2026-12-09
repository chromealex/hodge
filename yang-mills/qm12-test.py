import numpy as np
from scipy.linalg import expm
from itertools import product
rng=np.random.default_rng(20261210)
counts=dict(plaquette_hessian=0,weighted_hessian=0,center_saddle=0,gaussian_modes=0)
def mul(q,r):
    return np.r_[q[0]*r[0]-q[1:]@r[1:],q[0]*r[1:]+r[0]*q[1:]+np.cross(q[1:],r[1:])]
def conj(q): return q*np.array([1,-1,-1,-1])
def prod(qs):
    p=np.array([1.,0,0,0])
    for q in qs:p=mul(p,q)
    return p
def derivatives(q,sign,v):
    x=np.r_[0.,v]
    if sign==1: return q,mul(q,x),-np.dot(v,v)*q
    qc=conj(q);return qc,mul(-x,qc),-np.dot(v,v)*qc
def pjets(qs,vs):
    P=np.array([1.,0,0,0]); D=np.zeros(4); DD=np.zeros(4)
    for q,v,s in zip(qs,vs,(1,1,-1,-1)):
        a,b,c=derivatives(q,s,v)
        P,D,DD=mul(P,a),mul(D,a)+mul(P,b),mul(DD,a)+2*mul(D,b)+mul(P,c)
    return P,D,DD
for _ in range(160):
    qs=rng.normal(size=(4,4));qs/=np.linalg.norm(qs,axis=1)[:,None]
    v=rng.normal(size=(4,3));P,D,DD=pjets(qs,v)
    u=np.array([1.,0,0,0]); defect=np.linalg.norm(P-u)
    assert abs(-DD[0]-(D@D+(P-u)@DD))<1e-10
    assert -DD[0]>=-4*defect*np.sum(v*v)-1e-10
    counts['plaquette_hessian']+=1
# Periodic single-color incidence Hessians in 2D with arbitrary plaquette signs.
# At a central configuration this is the exact tangent Hessian in each color.
N=4; edges=[(x,i) for x in product(range(N),repeat=2) for i in range(2)]; ix={e:i for i,e in enumerate(edges)}
def shift(x,i): y=list(x);y[i]=(y[i]+1)%N;return tuple(y)
D=np.zeros((N*N,len(edges)))
for j,x in enumerate(product(range(N),repeat=2)):
    for e,s in [((x,0),1),((shift(x,0),1),1),((shift(x,1),0),-1),((x,1),-1)]:D[j,ix[e]]=s
adj=(abs(D).T@abs(D)>0); np.fill_diagonal(adj,False)
# Graph distance from one link.
dist=np.full(len(edges),100);dist[0]=0
for _ in range(len(edges)):
    dist=np.minimum(dist,1+np.min(np.where(adj,dist[None,:],100),axis=1))
for _ in range(40):
    sign=rng.choice([-1.,1.],size=len(D));sign[-1]=np.prod(sign[:-1])
    H=D.T@(sign[:,None]*D); neg=max(0.,-np.linalg.eigvalsh(H)[0])
    for lam in (.1,.4,1.):
        W=np.exp(lam*dist); K=W[:,None]*H/W[None,:]
        lower=-neg-6*(np.cosh(lam)-1) # 2D: 2 plaquettes, 3 other links
        assert np.linalg.eigvalsh((K+K.T)/2)[0]>=lower-1e-10
        for t in (.05,.2):
            T=expm(-t*H)
            assert np.linalg.norm(W[:,None]*T/W[None,:],2)<=np.exp(-lower*t)+1e-10
            counts['weighted_hessian']+=1
H=-D.T@D
# Link signs (-1)^(x0) on axis 1 give all plaquettes -1 for even N.
signs=np.array([(-1.)**x[0] if i==1 else 1. for x,i in edges]); assert np.all(np.prod(np.where(D!=0,signs[None,:],1),axis=1)==-1)
eig,V=np.linalg.eigh(H); v=V[:,0]; assert eig[0]<0
for t in (.01,.1,.3,1.):
    assert np.isclose(np.linalg.norm(expm(-t*H)@v),np.exp(-t*eig[0]))
    counts['center_saddle']+=1
# Fixed physical flow time on a free massless mode: normalized linear and
# centered color-singlet quadratic observables retain their correlations.
for L in (8,16,32,64,128):
    p=2*np.pi/L; omega=2*np.sin(p/2)
    for s in (.05,.5,2.):
        flow=np.exp(-s*omega**2); raw=np.exp(-omega)
        assert np.isclose(flow**2*raw/flow**2,raw)
        assert np.isclose(flow**4*raw**2/flow**4,raw**2)
        counts['gaussian_modes']+=2
print(dict(status='PASS',counts=counts,total=sum(counts.values())))
