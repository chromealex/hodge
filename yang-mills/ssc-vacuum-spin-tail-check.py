import itertools
import numpy as np
from scipy.special import gammainc

# Finite positive symmetric control; not the Wilson integral.
# Coordinates 0 and 2 have no common interaction term in b.
nodes, weights = np.polynomial.legendre.leggauss(7)
weights /= 2
basis, _ = np.linalg.qr(np.sqrt(weights)[:,None]*np.vander(nodes,7,increasing=True))
xs=np.array(list(itertools.product(nodes,repeat=3)))
w=np.prod(np.array(list(itertools.product(weights,repeat=3))),axis=1)
sw=np.sqrt(w)
checks=0; max_violation=0.; smallest_slack=float('inf')
for beta in (.02,.1,.4,1.,2.):
    b=np.exp(beta*(xs[:,0]*xs[:,1]+xs[:,1]*xs[:,2]))
    K=(sw*b)[:,None]*np.exp(beta*xs@xs.T)*(sw*b)[None,:]
    A=K/np.linalg.eigvalsh(K)[-1]
    # Use H=2 beta for this control's endpoint interaction.
    for N in range(5):
        Q=np.eye(7)-basis[:,:N+1]@basis[:,:N+1].T
        I=np.eye(7)
        delta=float(gammainc(N+1,4*beta))
        for S in ((0,),(2,),(0,2)):
            proj=np.kron(np.kron(Q if 0 in S else I,I),Q if 2 in S else I)
            norm=np.linalg.svd(proj@A,compute_uv=False)[0]
            bound=delta**len(S)
            assert norm<=bound+2e-12,(beta,N,S,norm,bound)
            smallest_slack=min(smallest_slack,bound-norm)
            max_violation=max(max_violation,norm-bound)
            checks+=1
        for x in np.linspace(0,4*beta,101):
            rem=float(gammainc(N+1,x))
            assert rem<=delta+2e-15
            checks+=1
print(dict(status='PASS',checks=checks,min_operator_slack=smallest_slack,max_operator_violation=max_violation))
