import json,sys
from seqs import load_ops
from drive import prep, opinput
ops=load_ops(); meta=[]
for o in ops:
    try: P=prep(o,'c2')
    except Exception as e: P=None
    if P is None: meta.append({'id':o['new_number'],'err':'nonint'}); continue
    c,b,r=P
    open(f"inputs/{o['new_number']}.in",'w').write(opinput(b,r))
    meta.append({'id':o['new_number'],'aesz':o['aesz'],'c':c,'r':r})
json.dump(meta,open('inputs/meta.json','w'))
print(len(meta), sum(1 for m in meta if 'err' in m))
