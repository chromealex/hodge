import sys
sys.path.insert(0,''+__import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)),"..","atlas-general")+'')
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
from collections import Counter
d=int(sys.argv[2]) if len(sys.argv)>2 else 10; m=tuple(int(x) for x in sys.argv[1].split(','))
st=Setting(d,6); S=[m]; Pidx,_=st.P(S)
u=covered_F(st,S,Pidx)|covered_PQ(st,S,Pidx)|covered_FS(st,S,Pidx)|covered_J(st,S,Pidx)
P=[tuple(int(x) for x in st.C[i]) for i in Pidx]
op=[a for a,c in zip(P,u) if not c]
