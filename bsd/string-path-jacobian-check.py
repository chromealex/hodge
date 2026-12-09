# Exact symbolic path Jacobian identities and local multiplicity checks.
import sympy as s
import json
A,R,B,S=s.symbols('A R B S', nonzero=True)
Q=s.Matrix([A,R,B,S]); jac=s.Matrix(4,3,lambda i,j:s.Symbol('q%d%d'%(i,j)))
u=s.Matrix([R/A,B/A,S/B]); D=u.jacobian(Q)*jac
N=s.Matrix.hstack(Q,jac).det()
assert s.cancel(D.det()-N/(A**3*B))==0
r1,r2,r3,p1,p2,w1,w2,w3=s.symbols('r1 r2 r3 p1 p2 w1 w2 w3')
F=s.prod(R-r*A for r in [r1,r2,r3])*s.prod(B-p*A for p in [p1,p2])*s.prod(S-w*B for w in [w1,w2,w3])
prod=s.prod(R/A-r for r in [r1,r2,r3])*(B/A)*s.prod(B/A-p for p in [p1,p2])*s.prod(S/B-w for w in [w1,w2,w3])
assert s.cancel(prod-F/(A**6*B**2))==0
from itertools import product
rows=[]
for k in (1,2,3):
 for n in product((1,2),repeat=k):
  m=sum(n)
  if m>=3 and m%2:
   lower=sum(v-1 for v in n)+(k==3)
   h=(m-3)//2
   assert lower>h
   rows.append([n,lower,h])
assert len(rows)==6
print(json.dumps({'status':'PASS_EXACT_PATH_JACOBIAN','symbolic_identities':2,'local_order_cases':len(rows),'scope':'algebraic identities and local multiplicity bounds, not a correspondence construction'}))
