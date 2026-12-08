import unittest
from itertools import permutations
from collections import Counter
from fractions import Fraction
from chow_k3 import blocks,census,certificate,geometry,projector,group,H,G,phase,eligible

class ChowK3Test(unittest.TestCase):
    def test_geometry(self):
        c=geometry();self.assertEqual((c['degree'],c['kernel_order'],c['larger_group_order']),(36,36,72))
    def test_projector(self):
        p=projector();self.assertEqual(Counter(p.values()),{Fraction(1,72):36,Fraction(-1,72):36})
        h,k=group(H),group((*H,G))
        for a in blocks():
            # Direct generator criterion cross-check by whole groups.
            fixed=lambda gg:all(sum(x*y for x,y in zip(a,e))%6==0 for e in gg)
            self.assertEqual(eligible((*a,0),H,G),fixed(h) and not fixed(k))
    def test_missing_orbits(self):
        rows=census();extra=[r for r in rows if not r['hesse'] and r['involution']]
        self.assertEqual([r['rep'] for r in extra],[(1,1,1,1,4,4),(1,2,2,2,2,3)])
        for r in extra:
            a=r['involution'];self.assertEqual(len(set(a[:3])),1);self.assertEqual((a[3]-a[4])%2,1)
    def test_independent_coverage(self):
        # Direct search of triple and single pairs, without orbit representatives.
        from itertools import combinations
        from chow_k3 import PH,PG
        n=0
        for k,aa in blocks().items():
            a=aa[0]
            h=any(eligible(p,PH,PG) for p in set(permutations(a)))
            g=any(len({a[i] for i in triple})==1 and len({a[j]%2 for j in range(6) if j not in triple})==2 for triple in combinations(range(6),3))
            if not h and g:n+=1
            if not (h or g):self.assertEqual(k,(0,)*5)
        self.assertEqual(n,45)
    def test_total(self):
        c=certificate();self.assertEqual((c['covered_blocks'],c['additional_blocks'],c['additional_h22']),(1295,45,60));self.assertEqual(c['fixed_hodge_vector'],[0,14,20,14,0]);self.assertEqual(len(c['missing']),1)
if __name__=='__main__':unittest.main()
