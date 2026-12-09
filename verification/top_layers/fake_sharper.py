"""Sharper slices for fake linear cycles: python3 fake_sharper.py fgg 15 17 18 ; fff 20. Larger e is slow (Groebner)."""
import sys,time; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from exact_second_order import *
from fermat_tangent import plane as planeF
p=10009; z=root_of_unity(12,p); I=pow(z,3,p); om=pow(z,4,p); s3=(2*om+1)%p
c=I*(1+4*s3)*inv(7,p)%p
which=sys.argv[1]
cc={'fgg':[c,z,z],'fff':[c,c,c]}[which]
P=planeF([(0,1),(2,3),(4,5)],cc,p); L,Q=system(P,p)
for e in [int(x) for x in sys.argv[2:]]:
    t=time.time(); dimT,F=slice_forms(L,Q,p,e,seed=100+e); d=singular_dim(F,p,e)
    print(which,'e',e,'Krull',d,'=> codim C2', '>= %d'%(426-dimT+e) if d==0 else '= %d (exact if transversal)'%(426-(dimT-e+d)), round(time.time()-t,1),flush=True)
