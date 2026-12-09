import itertools as it
import numpy as np
from scipy.special import ive
from scipy.integrate import quad
rng=np.random.default_rng(20261210)
counts=dict(geometry=0, conditional_action=0, harmonic=0, angle=0, partition_bound=0)
def mul(q,r):
    return np.r_[q[0]*r[0]-q[1:]@r[1:],q[0]*r[1:]+r[0]*q[1:]+np.cross(q[1:],r[1:])]
def inv(q):return q*np.array([1,-1,-1,-1])
I=np.array([1.,0,0,0]); tri=[I,np.array([-.5,np.sqrt(3)/2,0,0]),np.array([-.5,-np.sqrt(3)/2,0,0]),I,-I]
for N in (4,5,6):
    for i,j in it.combinations(range(4),2):
        o=(0,)*4; e=(o,i); f=(o,j)
        def sh(x,k,s=1):a=list(x);a[k]=(a[k]+s)%N;return tuple(a)
        ps=[]
        for x in {o,*[sh(o,k,-1) for k in range(4)]}:
            for k,l in it.combinations(range(4),2):
                p=[((x,k),1),((sh(x,k),l),1),((sh(x,l),k),-1),((x,l),-1)]
                if any(a in (e,f) for a,s in p):ps.append(p)
        common=[p for p in ps if {e,f}<=set(a for a,s in p)]; assert len(common)==1
        ext={}; all_edges=[{a for a,s in p} for p in ps]
        for z in (e,f):
            own=[p for p in ps if z in {a for a,s in p} and p not in common];assert len(own)==5
            for p,g in zip(own,tri):
                a=next(a for a,s in p if a[1]==z[1] and a!=z)
                assert sum(a in S for S in all_edges)==1 and a not in ext
                ext[a]=g
        counts['geometry']+=1
        for _ in range(8):
            q,r=rng.normal(size=(2,4));q/=np.linalg.norm(q);r/=np.linalg.norm(r)
            vals=dict(ext);vals[e]=q;vals[f]=r
            total=0.
            for p in ps:
                h=I
                for a,s in p:
                    u=vals.get(a,I);h=mul(h,u if s==1 else inv(u))
                total+=h[0]
            assert abs(total-q@r)<2e-14
            counts['conditional_action']+=1
for beta in (.01,.1,1,2,6,12,30,100,300):
    r=ive(2,beta)/ive(1,beta)
    Z=quad(lambda t:np.exp(beta*(np.cos(t)-1))*np.sin(t)**2,0,np.pi,epsabs=1e-13)[0]
    mean=quad(lambda t:np.cos(t)*np.exp(beta*(np.cos(t)-1))*np.sin(t)**2,0,np.pi,epsabs=1e-13)[0]/Z
    assert abs(r-mean)<1e-11
    for n in range(2,22):
        a=ive(n,beta)/ive(1,beta)
        assert 0<=a<=r+1e-13
        counts['harmonic']+=1
# General exact two-block angle in finite positive joint models, with hidden overlap.
for _ in range(32):
    p=rng.lognormal(0,1,size=(3,4,2));p/=p.sum(); v=np.sqrt(p.ravel());n=len(v)
    X,Y,Z=np.indices(p.shape);x=X.ravel();y=Y.ravel()
    def projection(labels):
        out=np.zeros((n,n))
        for k in np.unique(labels):
            z=v*(labels==k);out+=np.outer(z,z)/(z@z)
        return out
    A=projection(x);B=projection(y);C=np.outer(v,v)
    rho=np.linalg.norm(A@B-C,2);eig=np.linalg.eigvalsh(2*np.eye(n)-A-B)
    assert np.isclose(eig[1],1-rho,atol=1e-11)
    counts['angle']+=1
    xy=p.sum(axis=2);ind=xy.sum(axis=1)[:,None]*xy.sum(axis=0)[None,:]
    m=np.min(xy/ind)
    assert rho<=1-m+1e-11
    counts['partition_bound']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values())))
