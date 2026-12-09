"""Collect distinct (block, columns, character) PFT cases from residual dumps. Usage: count_cases.py dumps... out.pkl"""
import sys
from close_pieces import judge, piece_chars
from classify_pieces import groups_of
from piece_ft import best_K
d=6
cases=set()
out=sys.argv[-1]
for line in [l for fn in sys.argv[1:-1] for l in open(fn)]:
    S,_,rest=line.strip().partition(' : ')
    if not rest.strip(): continue
    mons=[tuple(int(c) for c in m) for m in S.split()]
    for w in rest.split():
        a=tuple(int(c) for c in w)
        for g in groups_of(mons):
            gm=[tuple(m[i] for i in g) for m in mons if any(m[i] for i in g)]
            if not gm: continue
            k=(-sum(a[i] for i in g))%d
            bvec=tuple([a[i] for i in g]+([k] if k else []))
            cols=tuple(tuple(m[i] for m in gm) for i in range(len(g)))+((tuple(0 for _ in gm),) if k else ())
            if len(bvec)-2 in (3,4):
                for b in piece_chars(gm,bvec): cases.add((tuple(gm),cols,b))
print(len(cases))
import pickle; pickle.dump(sorted(cases),open(out,'wb'))
