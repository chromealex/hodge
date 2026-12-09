"""Census over the 221 symmetric sextic families with persistent classes (symmetric_families.py).

For each family: persistent classes P; classes covered by the pair-quotient criterion (proved, see
PAIR-QUOTIENT.md); and classes in the support of a Fermat surface of a known type (I, II, C, PTS = I-split
limit, lines LWC/LWD of cubic_lines.py) in some role whose whole Fermat class is persistent.
Such a role is only a CANDIDATE: it still has to be shown to deform (the C role of the 2-parameter
family is all-persistent and obstructed). Writes /tmp/catalog_rows.pkl and CATALOG.md.
"""
import pickle, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from itertools import permutations
import symmetric_families as sf, pair_quotient as pq, cycle_engine as ce, cycle_span as cs
import pts_roles as pr, cubic_lines as cl
from sympy import symbols
from multi_engine import X
# Fermat surface types: characters at t=0
types={}
for nm in ('I','II','C'):
    types[nm]=ce.fermat_characters(6,(lambda n:(lambda tt: cs.families(tt)[n]))(nm))[0]
types['PTS']=pr.BASE
for nm in cl.LINES:
    types['L'+nm]=ce.fermat_characters(6,(lambda n:(lambda tt:(cl.fermat_family(n),cl.RELS)))(nm))[0]
import block_types as bt
for nm,f in bt.TYPES.items():
    types[nm]=ce.fermat_characters(6,f)[0]
PERMS=list(permutations(range(6)))
role_sets={}
for nm,ch in types.items():
    seen=set()
    for q in PERMS:
        S=frozenset(tuple(a[q.index(i)] for i in range(6)) for a in ch)
        seen.add(S)
    role_sets[nm]=seen
    print(nm,len(ch),'roles',len(seen),flush=True)
pickle.dump(role_sets,open('/tmp/role_sets.pkl','wb'))
rows=[]
for M,(n,L,U,h,S) in sf.monomial_families(2).items():
    P,cov=pq.covered(list(M))
    if not P: continue
    cand=set(); used={}
    for nm,sets in role_sets.items():
        for R in sets:
            if R<=P:
                new=R-cand
                if new: used[nm]=used.get(nm,0)+1
                cand|=R
    tot=len((cov|cand)&P)
    rows.append((S,len(M),len(P),len(cov&P),len(cand&P),tot,used))
pickle.dump(rows,open('/tmp/catalog_rows.pkl','wb'))
full=[r for r in rows if r[2]==r[5]]
print('families',len(rows),'fully covered (criterion+candidate roles)',len(full))
print('total persistent',sum(r[2] for r in rows),'covered',sum(r[5] for r in rows))
for r in sorted(rows,key=lambda r:r[5]-r[2])[:15]: print(r[0],r[1],r[2],r[3],r[4],r[5])

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'CATALOG.md'),'w') as fh:
    fh.write('# Catalog census (catalog_census.py)\n\n')
    fh.write(f'{len(rows)} families with persistent classes; {sum(r[2] for r in rows)} persistent classes in total. ')
    fh.write(f'Pair criterion (proved) covers {sum(r[3] for r in rows)}. Together with candidate roles: {sum(r[5] for r in rows)}. ')
    fh.write(f'Fully covered by criterion + candidates: {len(full)} families.\n\n')
    fh.write('Candidate roles are not proofs: each must be shown to deform (explicit formula, IFT certificate or at least Newton continuation).\n\n')
    fh.write('| generating monomials | #monomials | persistent | pair criterion | candidate roles | union |\n|---|---|---|---|---|---|\n')
    for r in sorted(rows,key=lambda r:(r[2]-r[5],-r[2])):
        fh.write(f'| {r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]} | {r[5]} |\n')
