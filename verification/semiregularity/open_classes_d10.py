# Open classes of the two d=10 pencils (from obstructions/scan_pencils.py coverage); writes /tmp/open10.pkl. Run from verification/obstructions.
import sys,os
sys.path.insert(0,'../atlas-general'); sys.argv=['x','10']
exec(open('scan_pencils.py').read().split('for m in parts')[0])
import pickle
res={}
for m in [(6,2,1,1,0,0),(4,2,2,1,1,0)]:
    S=[m]; Pidx,_=st.P(S)
    u=covered_F(st,S,Pidx)|covered_PQ(st,S,Pidx)|covered_FS(st,S,Pidx)|covered_J(st,S,Pidx)
    P=[tuple(int(x) for x in st.C[i]) for i in Pidx]
    op=[a for a,c in zip(P,u) if not c]
    res[m]=(P,op); print(m,len(P),len(op)); print(sorted(op)[:64])
pickle.dump(res,open('/tmp/open10.pkl','wb'))
