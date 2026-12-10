import numpy as np
from eval import S,T5,X5,y5,fit
from feats import NAMES
from sklearn.inspection import permutation_importance
m=fit(X5,y5)
r=permutation_importance(m,X5,y5,scoring='average_precision',n_repeats=3,random_state=0)
for i in np.argsort(-r.importances_mean)[:8]: print(NAMES[i],round(r.importances_mean[i],3))
# simple rule check
import collections
for nm in ('rankE','npure','maxmult','aut'):
    i=NAMES.index(nm); c=collections.defaultdict(lambda:[0,0])
    for x,y in zip(X5[:,i],y5): c[x][0]+=1; c[x][1]+=y
    print(nm,{k:(v[0],v[1]) for k,v in sorted(c.items())})
