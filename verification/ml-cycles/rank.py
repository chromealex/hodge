import numpy as np, sys
sys.argv=['x']
from feats import feats, primitive, NAMES
L=[l.rsplit(' f=',1) for l in open('../k5d6/list.txt') if l.startswith('k=')]
T=[a for a,b in L if primitive(a)]; print('total',len(L),'primitive',len(T))
X=np.array([feats(t,2) for t in T],float); i=NAMES.index('rankE'); full=X[:,i]==4
print('fullrank',full.sum())
from eval import S,X5,y5,fit
Xa=np.vstack([S[D][1] for D in S]+[X5]); ya=np.concatenate([S[D][2] for D in S]+[y5])
fa=np.r_[np.vstack([S[D][1] for D in S])[:,i]==3, X5[:,i]==4]
m=fit(Xa[fa],ya[fa])
s=m.predict_proba(X[full])[:,1]; Tf=[t for t,f in zip(T,full) if f]; o=np.argsort(-s)
with open('../k5d6/ranked_full.txt','w') as f:
    for j in o: f.write(f'{Tf[j]}\t{s[j]:.4f}\n')
md=fit(Xa,ya); sd=md.predict_proba(X[~full])[:,1]; print('degenerate predicted special >0.5:',(sd>0.5).sum(),'of',(~full).sum())
