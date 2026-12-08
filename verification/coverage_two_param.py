"""Coverage of the persistent classes of Fermat + s0 x4^3x5^3 + s1 prod by II2, II2b, C2 and I2s."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cycle_engine as ce, cycle_span as cs, multi_families as mf
from persistence import persistent_characters
from itertools import permutations
from sympy import Integer, expand, symbols
P=set(persistent_characters(6,6,mf.MONOS_2))
perms2=[p for p in permutations(range(6)) if {tuple(m[p[i]] for i in range(6)) for m in mf.MONOS_2}==set(mf.MONOS_2)]
s=symbols('s0:2'); cov=set()
for fam in mf.FAMILIES_2.values():
    G,rels=fam(s); z={x:Integer(0) for x in s}
    ch,_=ce.fermat_characters(6,lambda tt:([g.subs(z) for g in G],{v:expand(r.subs(z)) for v,r in rels.items()}))
    cov|={tuple(a[q[i]] for i in range(6)) for a in ch for q in perms2}
baseI,_=ce.fermat_characters(6,lambda tt:cs.families(tt)['I'])
newI=set()
for q in permutations(range(6)):
    # family coord i -> actual coord q[i]; need actual 4,5 both in family triple {3,4,5} (or both in {0,1,2})
    t2={q[i] for i in (3,4,5)}; t1={q[i] for i in (0,1,2)}
    if {4,5}<=t2 or {4,5}<=t1:
        for a in baseI:
            b=[0]*6
            for i in range(6): b[q[i]]=a[i]
            newI.add(tuple(b))
print('old',len(cov&P),'I-same-triple',len(newI&P),'outside',len(newI-P),'union',len((cov|newI)&P),'of',len(P))
