import sys, pickle
import os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H,'..'))
from dwork_census import census, katz_lists
from fractions import Fraction as Fr
from collections import Counter
d=12; W=(3,3,3,1,1,1)
res,pc=census(d,W); op=set(pickle.load(open(os.path.join(H,'d12_open.pkl'),'rb')))
def blk(a):
    orb=[]
    for r in range(d):
        b=tuple((x+r*w)%d for x,w in zip(a,W))
        if 0 not in b and b not in orb: orb.append(b)
    return frozenset(orb)
def sym_type(up,dn):
    n=sum(up.values())
    targets=[]
    A=Counter(Fr(k,n+1) for k in range(1,n+1))
    for p in range(1,n+1):
        q=n+1-p
        B=Counter([Fr(k,p) for k in range(p)]+[Fr(k,q) for k in range(q)]); B[Fr(0)]-=1; B=+B
        targets.append((A,B,p,q))
    for s in [Fr(k,36*4) for k in range(36*4)]:
        U=Counter((x+s)%1 for x in up.elements()); D=Counter((x+s)%1 for x in dn.elements())
        for A,B,p,q in targets:
            if (U==A and D==B) or (U==B and D==A): return f'S_{n+1} (trinomial p={p},q={q}), shift {s}'
    return None
seen=set(); out=Counter()
for a in sorted(pc):
    B=blk(a)
    if B in seen: continue
    seen.add(B); up,dn=katz_lists(d,W,a)
    out[(len(B),'open' if a in op else 'cov', sym_type(up,dn) is not None)]+=1
for k,v in sorted(out.items()): print(k,v)
