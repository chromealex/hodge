import numpy as np
from scipy.integrate import quad
from scipy.special import ive

counts=dict(flow=0,haar_moment=0,cap=0,weighted_moment=0,budget=0)
# u=6s is rescaled time. w=cot(theta/2), t=exp(-u).
for u in (0.,.01,.1,1.,2.,4.,8.,12.,16.):
    t=np.exp(-u)
    for w in (.001,.01,.1,.4,1.,3.,100.):
        theta=2*np.arctan2(1,w)
        final=2*np.arctan2(t,w)
        m=t*(1+w*w)/(t*t+w*w)
        assert np.isclose(np.sin(final)/np.sin(theta),m,rtol=1e-10)
        counts['flow']+=1
    # w=t*z gives stable integral at small t. Use the logarithm of z to resolve the narrow saddle cap.
    def kernel(y):
        return np.exp(3*y-2*np.logaddexp(0,2*y)-np.logaddexp(0,2*(y-u)))
    I=16/np.pi*t*quad(kernel,-40,40+u,epsabs=1e-12,points=[0,u],limit=300)[0]
    assert np.isclose(I,4*t/(1+t)**2,rtol=2e-7,atol=1e-14),(u,I)
    counts['haar_moment']+=1
    cap=16/np.pi*t**3*quad(lambda x:x*x/(1+t*t*x*x)**3,0,1)[0]
    assert cap>=2/(3*np.pi)*t**3-1e-15
    counts['cap']+=1
    for k in (0.,.2,1.,6.,20.,60.):
        zscaled=1. if k==0 else 2*ive(1,k)/k
        # tilted Haar exp(k Re q), with Re q=(w^2-1)/(w^2+1)
        # integrate in the same logarithmic variable as the Haar moment.
        def integrand(y):
            w=np.exp(y-u); ww=w*w
            return kernel(y)*np.exp(-2*k/(1+ww))/zscaled
        Iw=16/np.pi*t*quad(integrand,-40,40+u,epsabs=1e-12,points=[0,u],limit=300)[0]
        haar=4*t/(1+t)**2
        assert np.exp(-2*k)*haar<=Iw+1e-13
        assert Iw<=np.exp(2*k)*haar+1e-13
        counts['weighted_moment']+=1
    # K=8 int_0^u (1+w0^2 exp(2v))^-1/2 dv; cap w0<=e^-u.
    for alpha in (.0,.01,.2,.5,1.):
        K=8*quad(lambda v:1/np.sqrt(1+(alpha*np.exp(v-u))**2),0,u)[0]
        assert K>=8*u-2-1e-12
        counts['budget']+=1
print(dict(status='PASS',counts=counts,total=sum(counts.values())))
