import sys, pickle
import os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H,'..'))
from dwork_census import census, is_linear, katz_lists, kummer_induced
from collections import Counter
d=12; W=(3,3,3,1,1,1)
res, pc = census(d,W)
op=set(pickle.load(open(os.path.join(H,'d12_open.pkl'),'rb')))
print(res)
n=6
blocks={}
for a in pc:
    for r in range(d):
        b=tuple((x+r*w)%d for x,w in zip(a,W))
for a in pc:
    orb=[]
    for r in range(d):
        b=tuple((x+r*w)%d for x,w in zip(a,W))
        if 0 not in b and b not in orb: orb.append(b)
    blocks[a]=len(orb)
up_dn=lambda a: katz_lists(d,W,a)
print('open: block rank',Counter(blocks[a] for a in op),'linear',sum(is_linear(a,d) for a in op))
cov=set(pc)-op
print('covered: block rank',Counter(blocks[a] for a in cov),'linear',sum(is_linear(a,d) for a in cov))
print('open multisets',Counter(tuple(sorted(a)) for a in op).most_common(12))
seen=set()
def blk(a):
    orb=[]
    for r in range(d):
        b=tuple((x+r*w)%d for x,w in zip(a,W))
        if 0 not in b and b not in orb: orb.append(b)
    return frozenset(orb)
from fractions import Fraction
rows=Counter()
for a in sorted(op|cov):
    B=blk(a)
    if B in seen: continue
    seen.add(B)
    up,dn=katz_lists(d,W,a)
    key=(len(B), 'open' if a in op else 'cov', tuple(sorted(str(x) for x in up.elements())), tuple(sorted(str(x) for x in dn.elements())), kummer_induced(d,up,dn))
    rows[key]+=1
for k,v in sorted(rows.items()): print(v,'x',k)
