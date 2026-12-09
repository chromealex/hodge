import sys
exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'_open_chars.py')).read())
from math import gcd
from collections import Counter
W=m; res=Counter()
for a in op:
    # equal-column pairs/sets: here classes of coordinates with equal exponent in W
    cols={}
    for i in range(6): cols.setdefault(W[i],[]).append(i)
    score=0; used=set()
    for T in cols.values():
        if len(T)==2:
            i,j=T; r=gcd(d,(a[i]-a[j])%d) if a[i]!=a[j] else 0
            if a[i]!=a[j]:
                score+=r  # reflections x_i = z x_j fixing v_a: z^... r' of them (G(r',r',2))
                used|={i,j}
    for j in range(6):
        if j not in used: score+=gcd(gcd(d,W[j]) if W[j] else d, a[j])-1
    res[d-6-score]+=1
print(dict(res))
