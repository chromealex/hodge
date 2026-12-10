import numpy as np, parse
from eval import S,T5,X5,y5,fit,rep,PK5,PK4
from feats import NAMES
from recon import crt, ratrec
i=NAMES.index('rankE')
for D in S:
    T,X,y=S[D]; f=X[:,i]==3
    print('k4 D',D,'fullrank n',f.sum(),'pos',y[f].sum(), [t for t,yy,ff in zip(T,y,f) if yy and ff])
f5=X5[:,i]==4
d=[{r['typ']:r for r in parse.parse(f'g13_D5_k5_p{p}.txt')} for p in PK5]
for t,yy,ff in zip(T5,y5,f5):
    if yy and ff:
        rs=[dd[t] for dd in d]; x,M=crt([(r['c0']*pow(6,6,p)%p,p) for r,p in zip(rs,PK5)])
        print(t,'z0=',ratrec(x,M),[round(r['h0']/r['msup'],2) for r in rs],[r['nsup'] for r in rs])
Xa=np.vstack([S[D][1] for D in S]); ya=np.concatenate([S[D][2] for D in S]); fa=Xa[:,i]==3
m=fit(Xa[fa],ya[fa]); rep('k4 fullrank -> k5 fullrank',y5[f5],m.predict_proba(X5[f5])[:,1])
