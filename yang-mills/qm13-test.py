import numpy as np
from scipy.integrate import quad, solve_ivp
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import expm_multiply
from itertools import product
rng=np.random.default_rng(20261210)
counts=dict(barta=0,one_link=0,weighted_adjoint=0,local_saddle=0)
# Check the two explicit one-dimensional supersolution identities.
for k in (0.,.01,.5,2.,10.,50.,100.):
    for t in np.linspace(.05,np.pi-.05,31):
        x=np.cos(t); s=np.sin(t); cot=x/s
        for l in (1,2):
            c=l*k/5; z=cot+c*s; zp=-1/s**2+c*x
            a=-(zp+z*z+(2*cot-k*s)*z-2/s**2-(k*x if l==2 else 0))
            expected=3+(4 if l==1 else 6)*k*k*s*s/25
            assert np.isclose(a,expected,rtol=1e-11,atol=1e-10)
            counts['barta']+=1
# Zonal powers of cos(theta) and degree-one angular harmonics times
# sin(theta)*cos(theta)^j, with the exact S^2 second moment 1/3.
for k in (0.,.1,1.,6.,20.,100.):
    def I(f): return quad(lambda t:f(t)*np.sin(t)**2*np.exp(k*(np.cos(t)-1)),0,np.pi,epsabs=1e-12)[0]
    Z=I(lambda t:1.)
    for j in (1,2,3,4):
        m=I(lambda t:np.cos(t)**j)/Z
        var=I(lambda t:(np.cos(t)**j-m)**2)/Z
        energy=I(lambda t:(j*np.cos(t)**(j-1)*np.sin(t))**2)/Z
        assert 3*var<=energy+1e-10;counts['one_link']+=1
        f=lambda t:np.sin(t)*np.cos(t)**j
        fp=lambda t:np.cos(t)**(j+1)-j*np.sin(t)**2*np.cos(t)**(j-1)
        var=I(lambda t:f(t)**2)/Z/3
        energy=I(lambda t:fp(t)**2+2*np.cos(t)**(2*j))/Z/3
        assert 3*var<=energy+1e-10;counts['one_link']+=1
# Nonautonomous symmetric matrix model. H >= -diag(V), off-diagonal
# absolute row sums <=2. Integrate backward tangent with its exact budget.
N=12; dist=np.arange(N); T=.7
for _ in range(24):
    rates=rng.uniform(.1,.8,N-1); v=rng.uniform(0,2,N); phase=rng.uniform(0,6,N)
    H0=np.diag(np.r_[rates,0]+np.r_[0,rates])-np.diag(rates,1)-np.diag(rates,-1)
    def pot(t):return v*(1+np.sin(t+phase))/2
    for lam in (0.,.2,.7):
        w=np.exp(lam*dist); q=np.eye(N)[0]
        def ode(r,Y):
            y=Y[:N]; V=pot(T-r); H=H0-np.diag(V); z=w*y
            return np.r_[-H@y,np.dot(V,z*z)/np.dot(z,z)]
        Y=solve_ivp(ode,[0,T],np.r_[q,0.],rtol=1e-10,atol=1e-12).y[:,-1]
        y=Y[:N];budget=Y[-1]; upper=np.exp(budget+2*T*(np.cosh(lam)-1))
        assert np.linalg.norm(w*y)<=upper+1e-8; counts['weighted_adjoint']+=1
        for R in (2,5,8):
            assert np.linalg.norm(y[R:])<=np.exp(-lam*R)*upper+1e-8;counts['weighted_adjoint']+=1
# Actual central SU(2) saddle Hessian in one color, periodic 4D lattice.
for N in (4,5):
    sites=list(product(range(N),repeat=4)); edges=[(x,i) for x in sites for i in range(4)]; ix={e:i for i,e in enumerate(edges)}
    def shift(x,i):y=list(x);y[i]=(y[i]+1)%N;return tuple(y)
    I=[];J=[];V=[];row=0
    for x in sites:
        for i in range(4):
            for j in range(i+1,4):
                for e,s in [((x,i),1),((shift(x,i),j),1),((shift(x,j),i),-1),((x,j),-1)]:
                    I.append(row);J.append(ix[e]);V.append(s)
                row+=1
    d=coo_matrix((V,(I,J)),shape=(row,len(edges))).tocsr(); sign=np.where(d[:,0].toarray().ravel()!=0,-1.,1.)
    assert np.sum(sign<0)==6;counts['local_saddle']+=1
    H=d.T@d.multiply(sign[:,None]);e=np.eye(1,len(edges),0).ravel()
    assert np.isclose(e@(H@e),-6);counts['local_saddle']+=1
    for t in (.05,.2,1.):
        assert expm_multiply(-t*H,e)[0]>=np.exp(6*t)-1e-8;counts['local_saddle']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values())))
