"""Dump open persistent classes of the pencil Fermat + t*x^m (fourfold, n=6)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "atlas-general"))
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
d=int(sys.argv[1]); m=tuple(int(x) for x in sys.argv[2].split(','))
st=Setting(d,6); S=[m]
Pidx,_=st.P(S)
u=covered_F(st,S,Pidx)|covered_PQ(st,S,Pidx)|covered_FS(st,S,Pidx)|covered_J(st,S,Pidx)
P=[tuple(int(x) for x in st.C[i]) for i in Pidx]
op=[a for a,c in zip(P,u) if not c]
for a in op: print(*a)
