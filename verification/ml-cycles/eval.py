import numpy as np, collections, parse
from data import load, special
from feats import primitive
from recon import crt, ratrec
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score, average_precision_score
PK4=(101,103,107,109); PK5=(61,67,71,73)
def prim(D,k,P):
    T,X,y,r=load(D,k=k,P=P); keep=np.array([primitive(t) for t in T]); return [t for t,kk in zip(T,keep) if kk],X[keep],y[keep]
S={D:prim(D,4,PK4) for D in (4,5,6,7)}
for D in S: print('k4 D',D,'n',len(S[D][2]),'pos',S[D][2].sum())
T5,X5,y5=prim(5,5,PK5); print('k5 D5 n',len(y5),'pos',y5.sum())
d=[{r['typ']:r for r in parse.parse(f'g13_D5_k5_p{p}.txt')} for p in PK5]
print('consistency k5:',sorted(collections.Counter(sum(special(dd[t],p) for dd,p in zip(d,PK5)) for t in T5).items()))
cnt=collections.Counter(); hits=collections.Counter()
for t,yy in zip(T5,y5):
    rs=[dd[t] for dd in d]
    for i,nm in enumerate(['-(3/4)^6','-1/80^3','(3/5)^6']):
        if all(r['targ'][i][1]>=1.7*r['msup'] for r in rs): hits[nm]+=1
    if yy:
        x,M=crt([(r['c0']*pow(6,6,p)%p,p) for r,p in zip(rs,PK5)]); cnt[str(ratrec(x,M))]+=1
print('k5 special c-values:',cnt.most_common(20)); print('k5 target spikes (all 4 primes):',dict(hits))
def fit(X,y): return HistGradientBoostingClassifier(max_iter=300,learning_rate=0.05,class_weight='balanced',random_state=0).fit(X,y)
def rep(name,y,s):
    o=np.argsort(-s); n=len(y)
    print(f'{name}: n={n} pos={y.sum()} AUC={roc_auc_score(y,s):.3f} AP={average_precision_score(y,s):.3f} base={y.mean():.4f} top1%={y[o[:max(1,n//100)]].sum()} top5%={y[o[:max(1,n//20)]].sum()} top20%={y[o[:max(1,n//5)]].sum()}')
m=fit(np.vstack([S[D][1] for D in (4,5,6)]),np.concatenate([S[D][2] for D in (4,5,6)]))
rep('k4 D4-6 -> k4 D7',S[7][2],m.predict_proba(S[7][1])[:,1])
m=fit(np.vstack([S[D][1] for D in S]),np.concatenate([S[D][2] for D in S]))
rep('k4 D4-7 -> k5 D5',y5,m.predict_proba(X5)[:,1])
rng=np.random.default_rng(0); idx=rng.permutation(len(y5)); a,b=idx[:len(y5)//2],idx[len(y5)//2:]
rep('k5 half -> k5 half',y5[b],fit(X5[a],y5[a]).predict_proba(X5[b])[:,1])
