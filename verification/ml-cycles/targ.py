import sys; sys.path.insert(0,'../v2')
import parse, glob
from feats import primitive, parse_type
import numpy as np
R=[]
for f in sorted(glob.glob('scan_p101_s*.txt')): R+=parse.parse(f)
c=[]
for r in R:
    if r['tot']<50: continue
    for i,(nm,h,z) in enumerate(r['targ']):
        if h>=1.7*r['msup'] and r['h0']==h: c.append((nm,r['typ'],round(h/r['msup'],2),r['nsup']))
print(len(R),'types; target-is-max spikes >=1.7:',len(c))
open('cand_p101.txt','w').write('\n'.join(t for _,t,_,_ in c)+'\n')
import collections; print(collections.Counter(x[0] for x in c))
for x in c[:10]: print(x)
