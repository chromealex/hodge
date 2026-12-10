import parse, recon, numpy as np
from feats import feats
def special(r,p):
    if r['tot']<p//2: return False
    if r['f']==1: return r['h0']>=0.5*r['tot']
    return r['h0']>=1.7*r['msup'] and (r['h0']-r['msup'])>=5*r['msup']**0.5
def load(D,k=4,P=(101,103,107,109),fam='g13'):
    data=[{r['typ']:r for r in parse.parse(f'{fam}_D{D}_k{k}_p{p}.txt')} for p in P]
    common=set.intersection(*[set(d) for d in data])
    T=sorted(common); X=[];y=[];rat=[]
    for t in T:
        rs=[d[t] for d in data]
        y.append(int(all(special(r,p) for r,p in zip(rs,P))))
        X.append(feats(t,rs[0]['f']))
        rat.append(max(r['h0']/max(r['mean'],1e-9) for r in rs) if rs[0]['f']==2 else 0)
    return T,np.array(X,float),np.array(y),rat
