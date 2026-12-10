# Reviewer: symbolic check of AB6-013 step 2 (continuant identity) and n=6 corollary
import sympy as sp
from itertools import product
for k in range(1,6):
    d=sp.symbols('d0:%d'%(k+1))
    G=sp.zeros(k)
    for i in range(1,k+1):
        G[i-1,i-1]=-(1-d[i-1]*d[i])/((1-d[i-1])*(1-d[i]))
    for i in range(1,k):  # product G_{i,i+1}G_{i+1,i} = d_i/(d_i-1)^2
        G[i-1,i]=d[i]/(d[i]-1)**2; G[i,i-1]=1
    lhs=sp.factor(G.det()); rhs=(-1)**k*(1-sp.prod(d))/sp.prod([1-x for x in d])
    print(k, sp.simplify(lhs-rhs)==0)
# n=6 corollary: P=prod(1-z^a) rational, sign/2-adic: non-split iff #(a_i=3) odd
z=sp.exp(2*sp.pi*sp.I/6)
for a in [(1,1,1,3,4,4,5,5),(1,1,3,3,3,4,4,5),(1,1,3,3,4,4,4,4),(2,2,3,3,3,3,3,5),(1,2,3,3,3,3,4,5)]:
    P=sp.nsimplify(sp.N(sp.prod([1-z**x for x in a]),40),rational=True)
    print(a,P,'#3=',a.count(3))
