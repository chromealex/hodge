# Extended candidate shape: dens = ({2,3,5,7} ∪ primes|d)-smooth times q^e (q in 11..23, e<=2), <=1e9;
# nums = {2..23}-smooth <= 30.
import os, sys
from qcands import squarefree
from qcands2 import gen
H=10**9; EX=(11,13,17,19,23)
os.makedirs('qdens2',exist_ok=True)
for d in range(2,41):
    if not squarefree(d): continue
    P=tuple(sorted(set([2,3,5,7]+[q for q in range(2,d+1) if d%q==0 and all(q%t for t in range(2,q))])))
    base=gen(H,P); S=set(base)
    for q in EX:
        if q in P: continue
        for m in (q,q*q):
            S.update(x*m for x in base if x*m<=H)
    D=sorted(S); open(f'qdens2/{d}.txt','w').write(f"{len(D)}\n"+' '.join(map(str,D))+'\n')
N=gen(30,(2,3,5,7,11,13,17,19,23)); open('qnums2.txt','w').write(f"{len(N)}\n"+' '.join(map(str,N))+'\n')
print(len(N))
