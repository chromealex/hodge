import sys, pickle
import os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H,'..')); sys.path.insert(0, os.path.join(H,'..','atlas-general'))
from cycle_engine import triple_family, fermat_characters, symmetry_closure
from components import Setting
from coverage_f import covered_F
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
d=12; W=(3,3,3,1,1,1)
ch,p=fermat_characters(d, triple_family(d,3)); T=symmetry_closure(ch,W)
st=Setting(d,6); S=[W]; Pidx,_=st.P(S)
u=covered_F(st,S,Pidx)|covered_PQ(st,S,Pidx)|covered_FS(st,S,Pidx)
P=[tuple(int(x) for x in st.C[i]) for i in Pidx]
op={a for a,c in zip(P,u) if not c}
# Galois closure of triple chars (rational span)
units=[1,5,7,11]
TG={tuple((x*v)%d for x in a) for a in T for v in units}
print('triple chars',len(T),'galois closure',len(TG),'in P',len(TG&set(P)),'open∩triple',len(op&TG),'open remaining',len(op-TG))
pickle.dump(sorted(op-TG),open(os.path.join(H,'d12_open.pkl'),'wb'))
