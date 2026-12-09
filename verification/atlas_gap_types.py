"""Gaps of the 5 non-full atlas components (atlas/STRUCTURE-C.md) after the chain types QP3, QZ (block_types.py).
base = pair criterion + hl_smooth roles; then fano-quotients classify. extra = all pair-factor / chain variants of
the NEW-TYPES search (needs /tmp/w/lib1.pkl, lib2.pkl from that search; skipped if absent).
Run from verification/: python3 atlas_gap_types.py
"""
import sys,pickle,itertools,collections
import os
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); sys.path.insert(0,os.path.join(H,'fano-quotients'))
import pair_quotient as pq, hl_smooth as hs, join_blocks as jb
from census import classify
PERMS=list(itertools.permutations(range(6)))
rs=hs.role_sets()
extra={}
for f in [p for p in ['/tmp/w/lib1.pkl','/tmp/w/lib2.pkl'] if os.path.exists(p)]:
    for k,ch in pickle.load(open(f,'rb')).items():
        extra[k]={frozenset(tuple(a[q.index(i)] for i in range(6)) for a in ch) for q in PERMS}
pickle.dump((rs,extra),open('/tmp/rs_all.pkl','wb'))
Ts=[((0,0,0,0,3,3),(0,0,3,3,0,0),(1,1,1,1,1,1),(3,3,0,0,0,0)),
((0,0,1,1,1,3),(0,0,2,2,2,0),(2,4,0,0,0,0),(3,3,0,0,0,0),(4,2,0,0,0,0)),
((0,0,1,1,2,2),(0,0,3,3,0,0),(2,4,0,0,0,0),(3,3,0,0,0,0),(4,2,0,0,0,0)),
((0,0,0,0,3,3),(0,0,1,1,2,2),(0,0,2,2,1,1),(0,0,3,3,0,0),(2,4,0,0,0,0),(3,3,0,0,0,0),(4,2,0,0,0,0)),
((0,0,0,0,3,3),(0,0,1,1,1,3),(0,0,1,1,4,0),(0,0,2,2,2,0),(0,0,3,3,0,0),(2,4,0,0,0,0),(3,3,0,0,0,0),(4,2,0,0,0,0))]
out={}
for T in Ts:
    M=list(T); P,cov=pq.covered(M); P=set(P)
    def un(sets):
        u=set(cov)&P
        for ss in sets.values():
            for R in ss:
                if R<=P: u|=R
        return u
    u_old={k:v for k,v in rs.items() if k not in ('QP3','QZ')}
    b0=un(u_old); b1=un(rs); b2=un({**rs,**extra})
    def fq(u): return {a for a in P-u if not any(classify(a,M).values())}
    g0,g1,g2=fq(b0),fq(b1),fq(b2)
    print(T,'P',len(P),'gap old',len(g0),'with QP3,QZ',len(g1),'with all variants',len(g2),collections.Counter(tuple(sorted(a)) for a in g1),flush=True)
    out[T]=(P,g1)
pickle.dump(out,open('/tmp/gaps5.pkl','wb'))
