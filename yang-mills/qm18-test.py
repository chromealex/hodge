import numpy as np
from itertools import product
from scipy.integrate import quad
from scipy.special import ive,i0e
rng=np.random.default_rng(20261210)
counts=dict(pair_matrix=0,tilted_projection=0,geometry=0,anchored_bound=0,flat_trial=0)
C0=3*np.pi**3*np.exp(.5)/8; C2=4*C0

def ad(q):
    w=q[0];u=q[1:]; x,y,z=u
    skew=np.array([[0,-z,y],[z,0,-x],[-y,x,0]])
    return (w*w-u@u)*np.eye(3)+2*np.outer(u,u)+2*w*skew
for _ in range(200):
    q,r=rng.normal(size=(2,4));q/=np.linalg.norm(q);r/=np.linalg.norm(r)
    u,v=q[1:],r[1:];s=u@u+v@v
    A=ad(q)-np.eye(3);B=ad(r)-np.eye(3);M=A.T@A+B.T@B
    assert np.allclose(M,4*(s*np.eye(3)-np.outer(u,u)-np.outer(v,v)),atol=1e-12)
    sigma=np.linalg.eigvalsh(M)[0]
    assert sigma+1e-12>=4*np.linalg.norm(np.cross(u,v))**2/s
    if np.linalg.norm(u)>=np.linalg.norm(v):
        perp=v-u*(u@v)/(u@u)
    else:perp=u-v*(u@v)/(v@v)
    assert sigma+1e-12>=2*(perp@perp)
    counts['pair_matrix']+=1
# Check the inherited tilted Haar disk-density estimate on a grid.
for H in (0.,.1,1.,6.,20.,100.,1000.):
    zscaled=1 if H==0 else 2*ive(1,H)/H
    for angle in np.linspace(0,np.pi/2,9):
        for r in np.linspace(0,.5,9):
            v=H*np.sin(angle);u=H*np.cos(angle);x=v*np.sqrt(1-r*r)
            ratio=np.exp(u*r+x-H)*i0e(x)/zscaled
            assert ratio<=C2*(1+H)+1e-10
            counts['tilted_projection']+=1
# Open 4D cells. Two based plaquettes per anchor, disjoint across anchors.
for L in (1,2,3):
    for side in (2*L,2*L+1,4*L-1):
        if side<2:continue
        D=4;shape=(side,)*D;sites=list(product(range(side),repeat=D));ix={x:i for i,x in enumerate(sites)}
        def sh(x,i):y=list(x);y[i]+=1;return tuple(y)
        edges=[(x,i) for x in sites for i in range(D) if x[i]+1<side];ei={e:k for k,e in enumerate(edges)}
        anchors=list(product(range(0,2*L,2),repeat=D));pairs=[];seen=set()
        for x in anchors:
            loops=[]
            for i,j in ((0,1),(0,2)):
                loops.append([(x,i,1),(sh(x,i),j,1),(sh(x,j),i,-1),(x,j,-1)])
            eids={ei[(x,i)] for loop in loops for x,i,s in loop}
            assert not seen.intersection(eids);seen.update(eids)
            assert len(eids)==7
            pairs.append(loops)
        assert len(anchors)==L**4;counts['geometry']+=1
        # Independent Haar link configurations used only as deterministic controls.
        for _ in range(4):
            q=rng.normal(size=(len(edges),4));q/=np.linalg.norm(q,axis=1)[:,None]
            R=np.array([ad(x) for x in q]); phi=rng.normal(size=(len(sites),3))
            residual=np.array([phi[ix[x]]-R[k]@phi[ix[sh(x,i)]] for k,(x,i) in enumerate(edges)])
            E=np.sum(residual**2);sigma=[]
            for x,loops in zip(anchors,pairs):
                M=np.zeros((3,3));local=0.
                for loop in loops:
                    U=np.eye(3)
                    for y,i,s in loop:
                        j=ei[(y,i)];U=U@(R[j] if s==1 else R[j].T);local+=residual[j]@residual[j]
                    W=U-np.eye(3);M+=W.T@W
                assert phi[ix[x]]@M@phi[ix[x]]<=4*local+1e-10
                sigma.append(np.linalg.eigvalsh(M)[0])
            sigma=np.array(sigma);k=max(1,(len(anchors)+1)//2);good=np.argsort(sigma)[-k:];th=sigma[good].min()
            g=np.linalg.norm(phi,axis=1);mean=g.mean();V=np.sum((g-mean)**2);N=len(sites);G=np.array([ix[anchors[j]] for j in good]);
            assert np.sum(g[G]**2)<=8*E/th+1e-9
            scalar=sum((g[ix[x]]-g[ix[sh(x,i)]])**2 for x,i in edges)
            assert V<=side**2/4*scalar+1e-9
            bound=(1+2*N/k)*side**2/4+16*N/(k*th)
            assert g@g<=bound*E+1e-9
            counts['anchored_bound']+=1
# Flat Dirichlet box trial (analytic sine eigenvalue in four dimensions).
for L in (2,4,8,16,32,64):
    n=np.arange(1,L+1);v=np.sin(np.pi*n/(L+1));ev=np.sum(np.diff(np.r_[0,v,0])**2)/(v@v)
    assert np.isclose(4*ev,16*np.sin(np.pi/(2*(L+1)))**2)
    assert 4*ev<=4*np.pi**2/(L+1)**2+1e-12
    counts['flat_trial']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values()),C2=C2))
