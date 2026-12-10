import sys; sys.path.insert(0,'../v2')
import parse, glob, numpy as np
from data import special
from sklearn.metrics import roc_auc_score, average_precision_score
sc={}
for l in open('ranked_full.txt'):
    t,s=l.rstrip('\n').split('\t'); sc[t]=float(s)
R={}
for f in glob.glob('scan_p101_s*.txt'):
    for r in parse.parse(f): R[r['typ']]=r
from canon import canon
sc={canon(t):v for t,v in sc.items()}; R={canon(t):r for t,r in R.items()}
T=[t for t in sc if t in R]; y=np.array([special(R[t],101) for t in T]); s=np.array([sc[t] for t in T])
o=np.argsort(-s); n=len(y)
print('fullrank scored & scanned',n,'special@101',y.sum(),'AUC',round(roc_auc_score(y,s),3),'AP',round(average_precision_score(y,s),3),'base',round(y.mean(),4))
for fr in (0.01,0.05,0.2): print(fr, y[o[:int(n*fr)]].sum())
# strong special: ratio>=2.5 or f1
ys=np.array([R[t]['h0']>=2.5*R[t]['msup'] and R[t]['tot']>=50 for t in T]); print('strong',ys.sum(),'AUC',round(roc_auc_score(ys,s),3), 'top5%',ys[o[:n//20]].sum(),'top20%',ys[o[:n//5]].sum())
