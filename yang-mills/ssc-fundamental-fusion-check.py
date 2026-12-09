import numpy as np
from scipy.special import ive
from scipy.integrate import quad

rng=np.random.default_rng(20261209)
def qinv(a): return a*np.array([1,-1,-1,-1])
def qrand():
    x=rng.normal(size=4)
    return x/np.linalg.norm(x)

checks=0
err=0.
min_slack=1.
for H in [0,.001,.1,1,3,6,12,24,64,128,512]:
    Z=quad(lambda t:np.exp(H*(np.cos(t)-1))*np.sin(t)**2,0,np.pi,epsabs=1e-13)[0]
    m=quad(lambda t:np.cos(t)*np.exp(H*(np.cos(t)-1))*np.sin(t)**2,0,np.pi,epsabs=1e-13)[0]/Z
    s=quad(lambda t:np.cos(t)**2*np.exp(H*(np.cos(t)-1))*np.sin(t)**2,0,np.pi,epsabs=1e-13)[0]/Z
    r1=ive(2,H)/ive(1,H) if H else 0
    r2=ive(3,H)/ive(1,H) if H else 0
    err=max(err,abs(m-r1),abs((4*s-1)/3-r2))
    assert abs(m-r1)<1e-10 and abs((4*s-1)/3-r2)<1e-10
    for _ in range(24):
        B,C,mode=qrand(),qrand(),qrand()
        b,c=qinv(B),qinv(C)
        mean=(1-s)/3*np.dot(b,c)+(s-(1-s)/3)*np.dot(b,mode)*np.dot(c,mode)
        singlet=np.dot(b,c)/4
        adj=np.dot(b,mode)*np.dot(c,mode)-singlet
        err=max(err,abs(mean-singlet-r2*adj))
        assert abs(mean-singlet-r2*adj)<1e-10
        assert abs(adj)<=.75+1e-12
        min_slack=min(min_slack,.75-abs(adj))
        checks+=1
# Finite positive symmetric control kernels, not Wilson simulations.
operator_checks=0
max_ratio=0.
for d in [3,5,9,16]:
    for _ in range(20):
        x=rng.normal(size=(d,3))
        K=np.exp(-.4*np.sum((x[:,None]-x[None,:])**2,axis=2))
        w=np.exp(rng.normal(size=d)*.5)
        A=w[:,None]*K*w[None,:]
        eig,U=np.linalg.eigh(A)
        A/=eig[-1]
        eig/=eig[-1]
        M=rng.uniform(-1,1,d)
        B=(A*M[None,:])@A
        eps=np.max(np.abs(B)/(A@A))
        assert np.linalg.norm(B,2)<=eps+1e-12
        for tau in [.1,.5,.9]:
            V=U[:,eig>=tau]
            val=np.linalg.norm(V.T@(M[:,None]*V),2)
            assert val<=eps/tau**2+1e-11
            max_ratio=max(max_ratio,val/(eps/tau**2))
            operator_checks+=1
print(dict(status='PASS',moment_checks=checks,quadrature_checks=11,max_error=err,operator_checks=operator_checks,max_ratio=max_ratio,min_slack=min_slack))
