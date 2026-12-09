import itertools as it
import numpy as np

rng = np.random.default_rng(20261210)
counts = dict(geometry=0, convolution=0, conditional_density=0,
              tensorization=0, weighted_marginal=0, centered_overlap=0)

# Exact periodic coarse skeleton geometry; check no plaquette meets two
# selected fine links. The links are represented by (base, positive axis).
for D in (2, 3, 4):
    for N in (2, 3):
        for b in (4, 5, 8):
            side = N*b
            R = set()
            for v in it.product(range(0,side,b),repeat=D):
                for i in range(D):
                    for j in range(1,b-1):
                        x = list(v); x[i] = (x[i]+j)%side
                        e = (tuple(x),i)
                        assert e not in R
                        R.add(e)
            assert len(R)==D*N**D*(b-2)
            def shift(x,i,j):
                y=list(x); y[i]=(y[i]+j)%side; return tuple(y)
            seen=set()
            for x,i in R:
                for j in range(D):
                    if j==i: continue
                    for p in (x,shift(x,j,-1)):
                        face=(p,min(i,j),max(i,j))
                        assert face not in seen, (D,N,b,face)
                        seen.add(face)
            counts['geometry']+=1

# Finite noncommutative Q8 controls, not SU(2) Wilson simulations.
Q=np.vstack((np.eye(4),-np.eye(4)))
def mul(q,r):
    return np.r_[q[0]*r[0]-q[1:]@r[1:],q[0]*r[1:]+r[0]*q[1:]+np.cross(q[1:],r[1:])]
M=np.array([[np.argmax(Q@mul(q,r)) for r in Q] for q in Q]); U=np.ones(8)/8
one=np.ones((8,8))/8
def conv(p,q):
    return np.bincount(M.ravel(),weights=(p[:,None]*q[None,:]).ravel(),minlength=8)
def tilted():
    h=rng.normal(size=4)*rng.uniform(.01,2.0)
    p=np.exp(Q@h); return p/p.sum()
def op(p):
    T=np.zeros((8,8))
    for i in range(8): T[M[i],i]=p
    return T
for k in (2,3,4,8,16,32):
    for _ in range(12):
        ps=[tilted() for i in range(k)]
        Dmax=max(8*p.max() for p in ps)
        r=max(np.linalg.norm(op(p)-one,2) for p in ps)
        p=ps[0]
        for q in ps[1:]: p=conv(p,q)
        delta=(Dmax-1)*r**(k-2)
        assert np.max(np.abs(8*p-1)) <= delta+1e-12
        counts['convolution']+=1

# Conditional product fine links with arbitrary exterior variable Z.
# Each pair of fine links defines a coarse edge by multiplication in Q8.
# Test density and the energy-weighted marginal theorem on exact finite sums.
idx=np.indices((8,8,8,8)); G1=M[idx[0],idx[1]]; G2=M[idx[2],idx[3]]
labels=(8*G1+G2).ravel(); nu=np.ones(64)/64
for trial in range(24):
    nz=3; z=rng.dirichlet(np.ones(nz)); ps=np.array([[tilted() for _ in range(4)] for _ in range(nz)])
    w=np.array([p[0,:,None,None,None]*p[1,None,:,None,None]*p[2,None,None,:,None]*p[3,None,None,None,:] for p in ps])
    mu=z[:,None,None,None,None]*w
    cg=np.array([np.bincount(labels,weights=p.ravel(),minlength=64) for p in w])
    eps=max(np.max(np.abs(64*cg-1)),0.)
    for i,p in enumerate(ps):
        c1=conv(*p[:2]);c2=conv(*p[2:]); assert np.max(np.abs(cg[i]-(c1[:,None]*c2[None,:]).ravel()))<1e-12
        counts['conditional_density']+=1
    for amp in (.001,.02,.1,1.):
        f=rng.normal(size=(nz,1,1,1,1))+amp*rng.normal(size=mu.shape)
        f/=np.sqrt(np.sum(mu*f*f)); g=np.sum(w*f,axis=(1,2,3,4),keepdims=True)
        d2=np.sum(mu*(f-g)**2)
        h=0.
        for i in range(4):
            shape=[nz,1,1,1,1];shape[i+1]=8
            e=np.sum(f*ps[:,i,:].reshape(shape),axis=i+1,keepdims=True)
            h+=np.sum(mu*(f-e)**2)
        assert d2<=h+1e-12;counts['tensorization']+=1
        pf=np.bincount(np.tile(labels,nz),weights=(mu*f*f).ravel(),minlength=64)
        assert .5*np.abs(pf-nu).sum()<=np.sqrt(h)+eps/2+1e-12
        counts['weighted_marginal']+=1
        F=rng.normal(size=(nz,64));F-=F.mean(axis=1,keepdims=True)
        vals=F[:,labels].reshape(mu.shape)
        refnorm=np.sqrt(np.sum(z[:,None]*F*F)/64)
        conditional_mean=np.sum(w*vals,axis=(1,2,3,4))
        assert np.sqrt(np.sum(z*conditional_mean**2))<=eps*refnorm+1e-12
        assert abs(np.sum(mu*f*vals)) <= np.sqrt(h)*np.sqrt(np.sum(mu*vals*vals))+eps*refnorm+1e-12
        counts['centered_overlap']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values())))
