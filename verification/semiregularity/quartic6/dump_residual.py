"""Dump the 324 residual classes (after J3/QS/JF/QB) of the quartic sixfold atlas to /tmp/res4.pkl (~3 min)."""
import sys, os, pickle
HERE='/home/user/hodge/verification/k3-quotients'
for sub in ('atlas-general', 'derived', 'diagonal', 'fano6'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
sys.path.insert(0,HERE)
from components import Setting
from coverage_k3 import covered_JK
from coverage_qs import covered_QB
d,n=4,8; st=Setting(d,n)
D=pickle.load(open(os.path.join(HERE,'..','atlas-general',f'components_d{d}_n{n}.pkl'),'rb'))
out={}
for k,(s,p,S) in D.items():
    Pidx,_=st.P(S)
    u=covered_JK(st,S,Pidx,fano3=True,f4=True)[0]|covered_QB(st,S,Pidx)[0]
    op=[tuple(int(x) for x in st.C[ai]) for t,ai in enumerate(Pidx) if not u[t]]
    if op: out[tuple(map(tuple,S))]=(op,[tuple(int(x) for x in st.C[ai]) for ai in Pidx])
pickle.dump(out,open('/tmp/res4.pkl','wb'))
for S,(op,P) in out.items(): print(S,len(op),len(P),op[:3])
