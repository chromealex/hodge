import sys
from itertools import combinations_with_replacement
from math import comb
n,d=map(int,sys.argv[1:3]); N=n+2; cap=d-2; sig=(n//2+1)*d-n-2
def monos(deg):
    out=[]
    for c in combinations_with_replacement(range(N),deg):
        e=[0]*N
        for i in c:e[i]+=1
        if max(e)<=cap: out.append(tuple(e))
    return out
Md=monos(d)
def S(a): return frozenset(m for m in Md if all(x<=y for x,y in zip(m,a)))
bound=comb(n//2+d,d)+comb(n//2+d-1,d-1)-(3*n*n//8+9*n//4+2)
plane=comb(n//2+d,d)-(n//2+1)**2
A=monos(sig)
seen={}
for a in A:
    k=tuple(sorted(a));
    if k not in seen: seen[k]=(a,len(S(a)))
vals=sorted(set(v for _,v in seen.values()))
print('n,d',n,d,'plane',plane,'bound',bound,'case1 values',vals[:8])
bad=[k for k,(a,v) in seen.items() if plane<v<bound]
print('case1 alphas with plane<|S|<bound (sorted types):',bad[:10], len(bad))
# case 2 for plane-type alpha
for k,(a,v) in seen.items():
    if v!=plane: continue
    sa=S(a)
    others=[b for b in monos(sig-1) if not all(x<=y for x,y in zip(b,a))]
    m=min(len(sa|S(b)) for b in others)
    print('plane-type',k,'case2 min',m)
