import json,re,glob,sys
ops=[]
for f in sorted(glob.glob('/tmp/cydb/d*.json')):
    h=open(f).read()
    m=re.search(r'console\.log\("(\{\\"count.*?)"\)</script>',h,flags=re.S)
    if not m: continue
    s=m.group(1).encode().decode('unicode_escape')
    try: d=json.loads(s)
    except Exception as e:
        print('fail',f,e); continue
    for r in d['data']:
        ops.append({k:r.get(k) for k in ['id','new_number','aesz','degz','operator','dim_h','text','sol','h3','c3','c2h']})
print(len(ops))
json.dump(ops,open('cydb_ops.json','w'))
from collections import Counter
print(Counter(o['operator'].split()[0] for o in ops))
print(ops[0])
