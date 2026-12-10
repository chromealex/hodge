# Gr(2,5): classes supported on 6 of the 10 fixed points, up to S5 symmetry
import itertools, sys, loc2
FP=[frozenset(p) for p in itertools.combinations(range(int(sys.argv[1]),) if False else range(5),2)]
n=5
seen=set(); reps=[]
for S in itertools.combinations(FP,6):
    can=min(tuple(sorted(tuple(sorted(g[i] for i in I)) for I in S)) for g in itertools.permutations(range(n)))
    if can in seen: continue
    seen.add(can); reps.append(S)
print(len(reps),'orbits',flush=True)
for S in reps:
    m,f,e,must=loc2.gr2n_support(n,[tuple(sorted(I)) for I in S])
    loc2.run('Gr25 support '+str([tuple(sorted(I)) for I in S]),m,f,e,must=must)
