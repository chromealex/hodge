import unittest
from itertools import product
from frobenius import (CounterEngine, census, group, canon, determinants, norm,
                       tate_candidates, research_certificate)

class FrobeniusTest(unittest.TestCase):
    def test_group_census(self):
        self.assertEqual(len(set(group())),1296)
        self.assertEqual(len({canon(e) for e in group()}),14)
        rows=census().values()
        self.assertEqual(sum(n for n,d,c in rows),1296)
        self.assertEqual(sum(n*d for n,d,c in rows),2605)
        self.assertEqual(sum(n*c for n,d,c in rows),1751)

    def test_direct_projective_chart_counts(self):
        e=CounterEngine(13,2);p=e.p
        for a in ((0,)*6,(0,0,0,1,1,4),(0,0,0,0,1,5)):
            aa=[pow(e.g,j,p) for j in a]
            k=6*e.t*pow(e.g,sum(a)//6,p)%p
            count=0
            for i in range(6):
                for tail in product(range(p),repeat=5-i):
                    v=(0,)*i+(1,)+tail
                    u=1
                    for x in v:u=u*x%p
                    count+=(sum(c*pow(x,6,p) for c,x in zip(aa,v))-k*u)%p==0
            self.assertEqual(count,e.count(a))

    def test_determinants(self):
        for p in (13,43,61,67):
            for d in (2,3):
                a=list(determinants(p,d))
                self.assertEqual(len(set(a)),6*(4*d+1))
                self.assertTrue(all(norm(v)==p**(4*d) for v in a))

    def test_exact_exclusion(self):
        self.assertEqual(tate_candidates(67,3,(5092,-4891)),{0:42})
        self.assertEqual(tate_candidates(43,3,(86,-1032)),{0:42})
        self.assertEqual(tate_candidates(13,2,(182,-52)),{0:1})
        self.assertEqual(tate_candidates(43,2,(-86,-516)),{0:1})
        self.assertEqual(tate_candidates(13,3,(-13,-143)),{0:40,1:2})

    def test_full_certificate(self):
        for r in research_certificate():
            self.assertEqual(sum(a['capacity'] for a in r['excluded_algebraic_orbits']),360)
            self.assertEqual(r['algebraic_upper_bound_from_reductions'],1391)
            self.assertEqual([a['blocks'] for a in r['excluded_algebraic_orbits']],[120,240])

if __name__=='__main__':unittest.main()
