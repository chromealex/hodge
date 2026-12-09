"""Second-order cones of fake linear cycles (and controls): codim >= 32 certificates by slicing, see GAP-20-31.md."""
import sys,time; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from exact_second_order import *
from fermat_tangent import plane as planeF
p=10009; z=root_of_unity(12,p); I=pow(z,3,p); om=pow(z,4,p); s3=(2*om+1)%p
def fr(a,b,d): return (a+b*s3)*inv(d,p)%p
us={'u1':fr(1,4,7),'u2':fr(-11,4,13),'u3':fr(11,5,14)}
for k,v in us.items(): assert pow(v,(p-1)//1,p)==1
F={k:I*v%p for k,v in us.items()}; G=z
cases=[('fff u1u1u1',[F['u1']]*3),('fff u1u2u3',[F['u1'],F['u2'],F['u3']]),('ffg u1u2',[F['u1'],F['u2'],G]),
       ('ffg u3u3',[F['u3'],F['u3'],G]),('fgg u1',[F['u1'],G,G]),('fgg u2',[F['u2'],G,G]),('fgg u3',[F['u3'],G,G]),
       ('fgg u1*zeta6',[F['u1']*pow(z,2,p)%p,G,pow(G,3,p)])]
for name,cc in cases:
    t=time.time(); P=planeF([(0,1),(2,3),(4,5)],cc,p); L,Q=system(P,p)
    R,piv=rref_mod(L,p); out=[]
    for e in (10,13):
        dimT,Fs=slice_forms(L,Q,p,e,seed=e); d=singular_dim(Fs,p,e); out.append((e,d))
    print(name,'rankL',len(piv),'dimT',dimT,'slices (e,KrullDim):',out,'=> codim C2 >=', 426-(dimT-13) if out[-1][1]==0 else '?', round(time.time()-t,1),flush=True)
