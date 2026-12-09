"""Control for the slicing method: true quadric class (C2 = T, codim 32) and fake quadric P1+3P2 (C2 codim exactly 35 = two planes through a line)."""
import sys,time; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from exact_second_order import *
from census_two_planes import planeP
from fermat_tangent import add, scale
p=10009; z=root_of_unity(12,p); R=[pow(z,2*k+1,p) for k in range(6)]
pr=[(0,1),(2,3),(4,5)]
P1=planeP(pr,[R[0]]*3); P2=planeP(pr,[R[0],R[0],R[1]])
for name,P in [('true quadric P1+P2',add(P1,P2,p)),('fake quadric P1+3P2',add(P1,scale(P2,3,p),p))]:
    L,Q=system(P,p); R_,piv=rref_mod(L,p); out=[]
    for e in (3,4,5,6):
        dimT,F=slice_forms(L,Q,p,e,seed=e); out.append((e,singular_dim(F,p,e)))
    print(name,'rankL',len(piv),'dimT',dimT,out,flush=True)
