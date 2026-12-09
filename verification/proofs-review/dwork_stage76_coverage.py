from itertools import product, combinations
I=range(6)
def pairings(xs):
    if not xs: return [[]]
    a=xs[0]; out=[]
    for b in xs[1:]:
        rest=[x for x in xs if x not in (a,b)]
        out+= [[(a,b)]+p for p in pairings(rest)]
    return out
P=pairings(list(I)); T=[(t,[x for x in I if x not in t]) for t in combinations(I,3)]
def hesse(c):
    # need some ordered choice: chi trivial on h1,h2 (pairs 1,2 sums even) and nontrivial on g (pair1 sum != pair2 sum mod 6)
    for p in P:
        s=[(c[i]+c[j])%6 for i,j in p]
        if all(x%2==0 for x in s) and len(set(s))>1: return True
    return False
def k3(c):
    return any(len({c[i] for i in t})==1 and any((c[i]-c[j])%2 for i in b for j in b) for t,b in T)
tot=h=k=both=0; neither=[]
for v in product(range(6),repeat=4):
    c=list(v)+[(-sum(v))%6,0]; tot+=1
    x,y=hesse(c),k3(c); h+=x;k+=y;both+=x and y
    if not(x or y): neither.append(c)
print(tot,h,k,both,neither)
