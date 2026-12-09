import itertools
import numpy as np
from scipy.special import eval_gegenbauer
from numpy.polynomial.legendre import leggauss

# Control checks: exact character fusion and single-sphere quadratures.
fusion=0
for N in range(25):
    for n in (2*N+1, 2*N+2, 2*N+7):
        for k in range(N+1):
            outputs=range(abs(n-k), n+k+1, 2)
            assert all(l>N for l in outputs)
            fusion+=1

# At fixed angular harmonic degree l, radial polynomials are (sin theta)^l
# times Gegenbauer polynomials C_(k-l)^(l+1)(cos theta).
x,w=leggauss(512)
theta=np.pi*(x+1)/2
w=w*np.pi/2
rng=np.random.default_rng(20261209)
radial=0
min_ratio=float('inf')
max_identity_error=0.
for N in range(13):
    for l in range(N+1):
        for _ in range(4):
            c=rng.normal(size=N-l+1)+1j*rng.normal(size=N-l+1)
            g=np.sin(theta)**l*sum(c[k]*eval_gegenbauer(k,l+1,np.cos(theta)) for k in range(N-l+1))
            F=abs(g)**2
            den=(2/np.pi)*np.dot(w,F*np.sin(theta)**2)
            for n in (2*N+1,2*N+3):
                num=(2/np.pi)*np.dot(w,F*np.sin((n+1)*theta)**2)
                pred=np.dot(w,F)/np.pi
                err=abs(num-pred)/max(pred,1e-300)
                assert err<1e-10 and num>=den*(.5-1e-11)
                max_identity_error=max(max_identity_error,err)
                min_ratio=min(min_ratio,num/den)
                radial+=1

# Synthetic product label spaces: operators supported only on transitions
# with at least one high endpoint per coordinate; window vectors satisfy
# exactly the separated joint-tail bounds. Not a Wilson simulation.
mask_checks=0
max_ratio=0.
for k in range(1,7):
    states=list(itertools.product((0,1),repeat=k))
    allowed=np.array([[all(a or b for a,b in zip(s,t)) for t in states] for s in states])
    for delta in (.02,.1,.25,.45):
        amp=np.array([delta**sum(s)*(1-delta**2)**((k-sum(s))/2) for s in states])
        for _ in range(8):
            v=amp*np.exp(1j*rng.uniform(0,2*np.pi,len(states)))
            g=amp*np.exp(1j*rng.uniform(0,2*np.pi,len(states)))
            M=allowed*(rng.normal(size=allowed.shape)+1j*rng.normal(size=allowed.shape))
            M/=np.linalg.norm(M,2)
            val=abs(np.vdot(v,M@g))
            bound=(2*delta)**k
            assert val<=bound+1e-12
            max_ratio=max(max_ratio,val/bound)
            mask_checks+=1
print(dict(status='PASS',fusion=fusion,radial=radial,mask_checks=mask_checks,min_squared_norm_ratio=min_ratio,max_relative_identity_error=max_identity_error,max_mask_ratio=max_ratio))
