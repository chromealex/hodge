import itertools, numpy as np
from math import comb
# eigen-labels j in units mod 18, h10_j
h={1:0,5:0,7:1,11:1,13:2,17:2}
U=list(h)
# basis of H^{1,0}: (j,k) k<h_j ; H^{0,1}: (j,k) k<2-h_j ; mu3 weight = j mod 3, L weight = j
H10=[(j,k) for j in U for k in range(h[j])]
H01=[(j,k) for j in U for k in range(2-h[j])]
def inv_dim(p,q,mod):
    c=0
    for A in itertools.combinations(H10,p):
        for B in itertools.combinations(H01,q):
            w=sum(x[0] for x in A)+sum(x[0] for x in B)
            if w%mod==0: c+=1
    return c
# mu3 weight of e_j is zeta18^{6j}: invariant iff 6*sum j = 0 mod 18 iff sum j = 0 mod 3
print('dim H^{p,q}(A)^{mu3}  /  ^{mu18}:')
for (p,q) in [(1,1),(2,2),(3,3),(2,4),(1,2),(2,3),(0,2),(1,3),(0,3),(0,4),(1,5),(0,5)]:
    print((p,q), inv_dim(p,q,3), inv_dim(p,q,18))
# deformation directions: H^1(T)=H^{0,1} x (H^{1,0})^* ; weight j'(0,1) - j(1,0); symmetric part counted separately
d=sum(1 for a in H10 for b in H01 if (b[0]-a[0])%3==0)
dL=sum(1 for a in H10 for b in H01 if (b[0]-a[0])%18==0)
print('Hom(H10,H01)^mu3 =',d,' ^mu18 =',dL)
