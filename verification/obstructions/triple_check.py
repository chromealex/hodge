import sys
import os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H,'..')); sys.path.insert(0, os.path.join(H,'..','atlas-general'))
from cycle_engine import triple_family, fermat_characters, symmetry_closure
from components import Setting
from coverage_f import covered_F
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
from coverage_j import covered_J
d=int(sys.argv[1]); w=int(sys.argv[2]); k=d//3; W=(w,w,w,k-w,k-w,k-w)
ch,p=fermat_characters(d, triple_family(d,w)); T=symmetry_closure(ch,W)
st=Setting(d,6); S=[W]; Pidx,_=st.P(S)
u=covered_F(st,S,Pidx)|covered_PQ(st,S,Pidx)|covered_FS(st,S,Pidx)|covered_J(st,S,Pidx)
P=[tuple(int(x) for x in st.C[i]) for i in Pidx]
op={a for a,c in zip(P,u) if not c}
print(d,W,'|P|',len(P),'quot-covered',int(u.sum()),'triple',len(T),'triple∩P',len(T&set(P)),'open after both',len(op-T),flush=True)
