import numpy as np
from itertools import product
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import lsqr

def profile(n,b,D=4):
    M=n*b
    # A_1(x)=product sin^2(pi*x_i/M), zero-extended. Its transverse differences are curvature.
    x=np.arange(-2,M+3)
    f=np.where((x>=0)&(x<=M),np.sin(np.pi*x/M)**2,0.)
    f[(x==0)|(x==M)]=0.
    g=np.r_[np.diff(f),0.]
    def local(q):
        sums=[]; sq=[]
        for k in range(n):
            v=q[(x>=k*b-1)&(x<=(k+1)*b)]
            sums.append(v.sum());sq.append(v@v)
        return np.array(sums),np.array(sq)
    sf,ff=local(f);sg,gg=local(g)
    # Sum all rectangular local-mean variances for one component by separability.
    loc=ff.sum()**(D-1)*gg.sum()-(sf@sf)**(D-1)*(sg@sg)/(b+2)**D
    norm=(f@f)**(D-1)*(g@g)
    return loc/norm

def incidence(D,M):
    edges=[(x,i) for x in product(range(M+1),repeat=D) for i in range(D) if x[i]<M]
    ix={e:k for k,e in enumerate(edges)}
    rows={};I=[];J=[];V=[]
    def shift(x,k,s):
        y=list(x);y[k]+=s;return tuple(y)
    # For each edge, every plaquette incident to it, with oriented coefficients.
    for k,(x,i) in enumerate(edges):
        for j in range(D):
            if i==j:continue
            a,b=sorted((i,j));sgn=1 if i==a else -1
            for p,s in ((x,sgn),(shift(x,j,-1),-sgn)):
                row=rows.setdefault((p,a,b),len(rows));I.append(row);J.append(k);V.append(s)
    return edges,rows,coo_matrix((V,(I,J)),shape=(len(rows),len(edges))).tocsr()

counts={'witness':0,'projection':0,'smooth_limit':0,'qm9_arithmetic':0}
C0=3*np.pi**3*np.exp(.5)/8;C=12*C0**(5/3)
for beta in (1,2,10,100,1e3,1e6):
    assert 2*np.sin(1/np.sqrt(beta))**2>1/(100*np.sqrt(C)*(1+6*beta))
    counts['witness']+=1
for D,n,b in ((2,2,2),(2,3,2),(3,2,2),(4,2,2)):
    M=n*b;edges,rows,d=incidence(D,M)
    a=np.array([np.prod(np.sin(np.pi*np.array(x)/M)**2) if i==0 else 0. for x,i in edges]);v=d@a
    assert v@v>0
    R=0.;bound=0.
    for idx in product(range(n),repeat=D):
        lo=np.array(idx)*b;hi=lo+b
        cols=[k for k,(x,i) in enumerate(edges) if np.all(np.array(x)>=lo) and np.all(np.array(x)+np.eye(D,dtype=int)[i]<=hi)]
        db=d[:,cols];p=db@lsqr(db,v,atol=1e-12,btol=1e-12)[0]
        # Orientation-wise constants on the support of d_B annihilate its range.
        z=np.zeros(len(rows)); active=np.asarray(abs(db).sum(axis=1)).ravel()>0
        for i in range(D):
            for j in range(i+1,D):
                mask=np.array([a==i and b_==j for x,a,b_ in rows]) & active
                if mask.any():z[mask]=v[mask].mean()
        assert np.linalg.norm(db.T@z)<1e-10
        err=np.linalg.norm((v-z)[active])**2
        assert p@p<=err+1e-9
        R+=p@p;bound+=err;counts['projection']+=1
    assert R/(v@v)<=bound/(v@v)+1e-10<=profile(n,b,D)+1e-9
    print(dict(D=D,n=n,b=b,rayleigh=R/(v@v),rectangle_bound=profile(n,b,D)))
for n in (10,20,50,100):
    r=profile(n,200)
    # At finite b the extra boundary layers give a slightly larger constant.
    assert n*n*r<9
    counts['smooth_limit']+=1
    print(dict(n=n,b=200,n2_bound=n*n*r))
for n,upper in ((20,.024694),(50,.002496),(100,.000718)):
    m=n**3;delta=(np.sqrt(.0001*m)+np.sqrt(80))**2/(.5*m-80)
    assert delta<=upper;counts['qm9_arithmetic']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values()),C=C))
