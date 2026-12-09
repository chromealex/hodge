import numpy as np
from fractions import Fraction as F
rng=np.random.default_rng(20261210)
counts=dict(gram_diameter=0, angle_bound=0, sharp_tilts=0, spectral_tail=0, rare_bridge=0)
def rho(K,l,r):
    p=l[:,None]*K*r[None,:];p/=p.sum()
    u=p.sum(1);v=p.sum(0)
    return np.linalg.svd(p/np.sqrt(u[:,None]*v[None,:]),compute_uv=False)[1]
# Actual positive-semidefinite kernels in finite controls; Gram matrices
# of nonnegative feature vectors. Not Wilson gauge simulations.
for N in (3,5,8):
    for _ in range(20):
        X=rng.lognormal(0,1.3,size=(N,N+2));K=X@X.T
        norm=np.sqrt(np.diag(K));G=K/norm[:,None]/norm[None,:];c=G.min()
        L=np.log(K);D=max(np.ptp(L[i]-L[j]) for i in range(N) for j in range(N))
        assert np.isclose(D,-2*np.log(c),atol=2e-12);counts['gram_diameter']+=1
        for _ in range(3):
            l=rng.lognormal(0,2,size=N);r=rng.lognormal(0,2,size=N)
            assert rho(K,l,r)<=(1-c)/(1+c)+1e-12;counts['angle_bound']+=1
        i,j=np.unravel_index(G.argmin(),G.shape);J=[i,j]
        w=1/norm[J]
        assert np.isclose(rho(K[np.ix_(J,J)],w,w),(1-c)/(1+c),atol=1e-12);counts['sharp_tilts']+=1
# Reversible positive semidefinite Markov kernels. Spectral tail in a
# split 2s+r slab from symmetric conjugation by sqrt(pi).
for N in (4,7):
    for _ in range(20):
        X=rng.lognormal(0,1,size=(N,N));M=X@X.T
        d=M.sum(1);pi=d/d.sum();S=M/np.sqrt(d[:,None]*d[None,:]);ev,U=np.linalg.eigh(S)
        for s,r,tau in ((1,1,.25),(2,3,.5),(3,2,.75)):
            hi=(ev<tau)&(ev>0);V=U[:,hi]/np.sqrt(pi[:,None]);x=ev[hi]
            D=(V*V)@(x**(2*s));R=(V*x**(2*s+r))@V.T
            bound=tau**r*np.sqrt(D[:,None]*D[None,:])
            assert np.all(np.abs(R)<=bound+1e-12);counts['spectral_tail']+=1
# Exact rational rare-bridge control: P=q I+(1-q)Pi, stationary gap=1-q.
# Condition both endpoints to r at times 0 and 3n, observe n and 2n.
for n in (1,2,4,8,16,32,64,128):
    q=F(1,2);z=q**n;p=z**6
    def P(k,i,j):return q**k*(i==j)+(1-q**k)*(p if j==0 else 1-p)
    Z=P(3*n,0,0)
    j=[[P(n,0,i)*P(n,i,k)*P(n,k,0)/Z for k in range(2)] for i in range(2)]
    assert sum(map(sum,j))==1
    alpha=sum(j[1]);assert alpha==j[0][1]+j[1][1]
    joint=j[1][1]
    assert joint/alpha==(1-p*(1-z))/(1+z)
    corr=(joint-alpha**2)/(alpha*(1-alpha))
    assert 0<=corr<=1 and corr>=1-2*z
    assert alpha<=z**3
    counts['rare_bridge']+=1
    print(dict(n=n,stationary_corr=float(z),bridge_corr=float(corr),rare_variance_mass=float(alpha)))
print(dict(status='PASS',counts=counts,total=sum(counts.values())))
