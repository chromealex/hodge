import numpy as np
from itertools import product
from scipy.integrate import quad
from scipy.special import i0e, ive
rng=np.random.default_rng(20261210)
C0=3*np.pi**3*np.exp(.5)/8
C1=12*C0**(2/3)
C2=4*C0
C=C1*C2/4
counts={'tilt_density':0,'projection_density':0,'inverse_radial':0,'haar_commutator':0,'energy_defect':0,'pair_budget':0,'quaternion_identity':0}
for H in (0.,.01,.1,1.,3.,6.,12.,30.,100.,300.,1000.):
    zscaled=1. if H==0 else 2*ive(1,H)/H
    assert 1/zscaled <= C0*(1+H)**1.5
    counts['tilt_density']+=1
    for angle in np.linspace(0,np.pi/2,13):
        u=H*np.cos(angle); v=H*np.sin(angle)
        for r in np.linspace(0,.5,11):
            x=v*np.sqrt(1-r*r)
            ratio=np.exp(u*r+x-H)*i0e(x)/zscaled
            assert ratio <= C2*(1+H)+1e-10
            counts['projection_density']+=1
    # Worst-axis radial inverse moment sampled over mode directions.
    for angle in np.linspace(0,np.pi/2,7):
        u=H*np.cos(angle); v=H*np.sin(angle)
        def integrand(theta):
            x=v*np.sin(theta)
            # sinh(x)/x = exp(x)*(1-exp(-2*x))/(2*x)
            sx=1. if x==0 else -np.expm1(-2*x)/(2*x)
            return np.exp(u*np.cos(theta)+x-H)*sx
        val=(2/np.pi)*quad(integrand,0,np.pi,epsabs=1e-12)[0]/zscaled
        assert val <= C1*(1+H)+1e-8
        counts['inverse_radial']+=1
for t in np.linspace(.001,2.,100):
    val=(2/np.pi)*quad(lambda th:min(np.sin(th)**2,t*t/4),0,np.pi,points=[np.arcsin(t/2),np.pi-np.arcsin(t/2)],epsabs=1e-12)[0]
    assert val <= t*t/2+1e-10
    counts['haar_commutator']+=1

def mul(q,r):
    return np.r_[q[0]*r[0]-q[1:]@r[1:],q[0]*r[1:]+r[0]*q[1:]+np.cross(q[1:],r[1:])]
for _ in range(500):
    q,r=rng.normal(size=(2,4));q/=np.linalg.norm(q);r/=np.linalg.norm(r)
    qi=q*np.array([1,-1,-1,-1]);ri=r*np.array([1,-1,-1,-1]); comm=mul(mul(mul(q,r),qi),ri)
    assert np.isclose(np.linalg.norm(comm-np.array([1,0,0,0])),2*np.linalg.norm(np.cross(q[1:],r[1:])),atol=2e-14)
    counts['quaternion_identity']+=1
# Product Bernoulli controls on a periodic index chain. Window of two terms,
# witness set the remaining sites. Actual bound tested on arbitrary vectors
# and exact H spectral subspaces. No Wilson simulations.
N=7; n=2; m=N-n; c=np.array([1.,2.]); s=c.sum(); alpha=.6; d=0
states=np.array(list(product((0,1),repeat=N))); dim=len(states)
for p in (.001,.02,.1,.4):
    P=[]
    for x in range(N):
        keep=[i for i in range(N) if i!=x]; a=np.sqrt(np.where(states[:,x],p,1-p))
        P.append(np.eye(dim)-a[:,None]*a[None,:]*np.all(states[:,None,keep]==states[None,:,keep],axis=2))
    H=sum(P); H2=H@H; eig,U=np.linalg.eigh(H); far=sum(P[x]@P[y] for x in range(N) for y in range(N) if x!=y)
    assert np.linalg.norm(far-H2+H,2)<1e-10
    counts['pair_budget']+=1
    Bad=np.zeros_like(H)
    for w in range(N):
        inside=[w,(w+1)%N]; outside=[i for i in range(N) if i not in inside]
        J=states[:,outside].sum(axis=1)>=alpha*m
        W=sum(c[i]*P[x] for i,x in enumerate(inside));Bad+=J[:,None]*W
    for L in (1.01,2.01,3.01,7.01):
        E=U[:,(eig>1e-8)&(eig<=L)]; delta=(np.sqrt(p*m)+np.sqrt(L+d-1))**2/(alpha*m-d)
        assert np.linalg.eigvalsh(E.T@(delta*s*H-Bad)@E)[0]>=-1e-9
        counts['energy_defect']+=1
        for _ in range(12):
            f=E@rng.normal(size=E.shape[1]); h=f@H@f; actual_L=f@H2@f/h
            # Rayleigh rather than spectral-band version
            b=(np.sqrt(p*m)+np.sqrt(max(0,actual_L+d-1)))**2/(alpha*m-d)
            assert f@Bad@f<=b*s*h+1e-9
            counts['energy_defect']+=1
# Noncommuting projection chains: verify budget for distant pairs.
for _ in range(12):
    N=6; st=np.array(list(product((0,1),repeat=N))); P=[]
    for x in range(N):
        q=np.r_[0.,rng.normal(size=3)]; q/=np.linalg.norm(q)
        y=(x+1)%N; idx=2*st[:,x]+st[:,y]; keep=[i for i in range(N) if i not in (x,y)]
        P.append(q[idx][:,None]*q[idx][None,:]*np.all(st[:,None,keep]==st[None,:,keep],axis=2))
    H=sum(P); far=sum(P[x]@P[y] for x in range(N) for y in range(N) if (y-x)%N not in (0,1,N-1))
    assert np.linalg.eigvalsh(H@H+H-far)[0]>=-1e-9
    counts['pair_budget']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values()),C=C))
for n in (20,50,100):
    m=n**3;p=1e-4;L=1;d=80;alpha=.5
    delta=(np.sqrt(p*m)+np.sqrt(L+d-1))**2/(alpha*m-d)
    print(dict(n=n,m=m,delta=delta))
