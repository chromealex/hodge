import json,ast,sys
from fact import leg
J={}
for f in ['jrows.json','jrows2.json']:
    try: J.update({(r['p'],r['q']):r for r in json.load(open(f))})
    except: pass
rows=[]
for fn in sys.argv[1:]:
  for line in open(fn):
    p,q,rest=line.split(' ',2); p=int(p);q=int(q); R=ast.literal_eval(rest)
    if not isinstance(R,dict): continue
    V=R['P']['V']; V=V if isinstance(V,int) else (V[0] if V[1]==0 else None)
    j=J[(p,q)]['j']; b=J[(p,q)]['b']
    s=0 if j==0 else (1 if V==j%p else (-1 if V==(-j)%p else 9))
    rows.append((p,q,s,b))
from collections import Counter
print(Counter(r[2] for r in rows))
for name,f in [('q%8',lambda p,q,b:q%8),('q%16',lambda p,q,b:q%16),('(17/q)',lambda p,q,b:leg(q,17)),('b%4',lambda p,q,b:b%4),('b%8',lambda p,q,b:b%8),('(2/q)(17/q)',lambda p,q,b:leg(34,q)),('q%17',lambda p,q,b:q%17),('b%17',lambda p,q,b:b%17)]:
    c=Counter((f(p,q,b),s) for p,q,s,b in rows if s in(1,-1)); print(name,sorted(c.items()))
