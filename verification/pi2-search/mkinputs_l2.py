import json,sys,os
from seqs import load_ops, series
from lam2 import lam2
from scan import normalize
from drive import opinput
ops=load_ops(); meta=[]
os.makedirs('inputs_l2',exist_ok=True)
sel=sys.argv[1] if len(sys.argv)>1 else 'all'
for o in ops:
    if sel!='all' and o['new_number'] not in sel.split(','): continue
    try:
        w=lam2(o['operator'],70)
        c,wi=normalize(w)
        if wi is None: raise Exception('nonint')
        a=series(o['operator'],420)
        rr=[abs(a[n]/a[n+1]) for n in range(395,419) if a[n+1]!=0]
        r=float(min(rr))/c
    except Exception as e:
        meta.append({'id':o['new_number'],'err':str(e)[:80]}); continue
    open(f"inputs_l2/{o['new_number']}.in",'w').write(opinput(wi,r))
    meta.append({'id':o['new_number'],'aesz':o['aesz'],'c':c,'r':r})
json.dump(meta,open('inputs_l2/meta.json' if sel=='all' else '/tmp/meta_l2_test.json','w'))
print(len(meta), sum(1 for m in meta if 'err' in m))
