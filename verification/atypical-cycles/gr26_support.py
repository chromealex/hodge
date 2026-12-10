# Gr(2,6): classes supported on 6 of 15 fixed points (6-edge graphs on 6 vertices up to S6), connected GKM support
import itertools, sys, loc2, io, contextlib
from multiprocessing import Pool
n=6
FP=[tuple(p) for p in itertools.combinations(range(n),2)]
def canon(S):
    return min(tuple(sorted(tuple(sorted((g[a],g[b]))) for a,b in S)) for g in itertools.permutations(range(n)))
def adj(I,J): return len(set(I)&set(J))==1
def connected(S):
    seen={S[0]}; st=[S[0]]
    while st:
        x=st.pop()
        for y in S:
            if y not in seen and adj(x,y): seen.add(y); st.append(y)
    return len(seen)==len(S)
def job(S):
    buf=io.StringIO()
    m,f,e,must=loc2.gr2n_support(n,list(S))
    with contextlib.redirect_stdout(buf): loc2.run('Gr26 support '+str(S),m,f,e,must=must,maxsol=2*10**5)
    return buf.getvalue()
if __name__=='__main__':
    seen=set(); reps=[]
    for S in itertools.combinations(FP,6):
        if not connected(S): continue
        # supports spanning <=4 indices are inside Gr(2,4)/Gr(2,5): skip those already done
        if len(set(itertools.chain(*S)))<6: continue
        c=canon(S)
        if c in seen: continue
        seen.add(c); reps.append(c)
    print(len(reps),'orbits',flush=True)
    with Pool(4) as p:
        for out in p.imap_unordered(job,reps): print(out,flush=True)
