import json,os
from math import comb
from seqs import load_ops, series
from scan import normalize
PR3=[29,31,37,41,43,47,53]
os.makedirs('inputs3',exist_ok=True)
meta=[]
for o in load_ops():
    a=series(o['operator'],420)
    c,ai=normalize(a[:70])
    if ai is None: meta.append({'id':o['new_number'],'err':'nonint'}); continue
    a=[x*c**n for n,x in enumerate(a)]
    rr=[abs(a[n]/a[n+1]) for n in range(395,419) if a[n+1]!=0]
    r=float(min(rr))/64
    b=[comb(2*n,n)**3*int(a[n]) for n in range(60)]
    s=[f"{len(PR3)} {r*1.0001:.12e} {r/1e6:.12e}"]
    for p in PR3:
        M=p**3; s.append(str(p))
        for k in range(4): s.append(' '.join(str((n**k*b[n])%M) for n in range(p)))
    open(f"inputs3/{o['new_number']}.in",'w').write('\n'.join(s)+'\n')
    meta.append({'id':o['new_number'],'aesz':o['aesz'],'c':c,'r':r})
json.dump(meta,open('inputs3/meta.json','w'))
