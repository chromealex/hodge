# Case-coverage sanity check; not a substitute for the geometric proof.
from itertools import product
import json
# States: L/R noncross, l/r cross in one outer base, b cross in both.
states=('L','R','l','r','b')
base={'L':{0},'R':{1},'l':{0},'r':{1},'b':{0,1}}
kind={z:('noncross' if z.isupper() else 'shared' if z=='b' else 'single') for z in states}
counts={}
for x,y in product(states,repeat=2):
    nx=sum(kind[z]=='noncross' for z in (x,y))
    ns=sum(kind[z]=='shared' for z in (x,y))
    if nx==2: case='prior_noncross'
    elif nx==1:
        case='noncross_rule' if base[x]&base[y] else 'one_cross_two_triangles'
    elif ns==2: case='both_shared'
    elif ns==1: case='one_shared'
    else: case='two_single_same' if base[x]==base[y] else 'two_single_distinct'
    counts[case]=counts.get(case,0)+1
assert counts=={'prior_noncross':4,'noncross_rule':8,'one_cross_two_triangles':4,'two_single_same':2,'two_single_distinct':2,'one_shared':4,'both_shared':1}
for outer,expected in [(3,[(1,1)]),(6,[(1,2),(2,1)])]:
    got=[p for p in product((1,2),repeat=2) if p!=(2,2) and (outer+sum(p))%2]
    assert got==expected
assert [k for k in range(4) if 6-2*k==2]==[2]
assert 6>2 and 3>1
print(json.dumps({'status':'PASS_EXACT_PATH_CASE_AUDIT','ordered_placements':25,'cases':counts,'local_parity_rows':2,'scope':'case coverage and cardinalities only'}))
