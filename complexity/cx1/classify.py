import sys, ast, itertools
p=int(sys.argv[2]); lines=open(sys.argv[1]).read().splitlines()[2:]
def on_star(v):
    return any(len({v[j]%p for j in range(4) if j!=i})==1 for i in range(4))
def on_diff(v):
    for (i,j),(k,l) in [((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))]:
        if (v[i]+v[j])%p==0 and (v[k]-v[l])%p==0: return True
        if (v[k]+v[l])%p==0 and (v[i]-v[j])%p==0: return True
    return False
def fifteen(v):
    s=[x%p for x in v]
    nz=[x for x in s if x]
    if len(nz)==3 and sorted([x if x<=p//2 else x-p for x in nz]) in ([-1,1,1],[-1,-1,1]) : return True
    if len(nz)==4 and sorted([x if x<=p//2 else x-p for x in s])==[-1,-1,1,1]: return True
    return False
bad=0; tot=0
for L in lines:
    v,kd,o=ast.literal_eval(L); tot+=o
    if not (on_star(v) or on_diff(v) or fifteen(v)): bad+=1; print("UNEXPLAINED",v,kd,o)
print("exceptional points",tot,"unexplained reps",bad)
