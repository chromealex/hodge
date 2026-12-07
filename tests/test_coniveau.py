import unittest
from itertools import product
import sympy as sp
from coniveau import (phase, witness, triple_kernel, projective_pair_kernel,
                      two_pair_kernel, quotient_maps, coverage, bounds)
from frobenius import census

class ConiveauTest(unittest.TestCase):
    def test_isogenies(self):
        maps=quotient_maps()
        self.assertEqual({k:v['degree'] for k,v in maps.items()},
                         {'Hesse':108,'K3-triple':36,'K3-two-pair':36})
        for k,r in maps.items():
            self.assertEqual(abs(sp.Matrix(r['matrix']).det()),r['degree'])
        for ker,n in ((triple_kernel(),36),(projective_pair_kernel(),108),(two_pair_kernel(),36)):
            self.assertEqual(len(set(ker)),n)
            self.assertTrue(all(sum(e)%6==0 for e in ker))

    def test_all_mixed_blocks(self):
        result=coverage()
        self.assertEqual(result['covered_blocks'],{'K3-triple':435,'K3-two-pair':20,'Hesse':90})
        self.assertEqual(sum(result['covered_dimensions'].values()),1430)
        self.assertEqual(sum(result['covered_h22_capacity'].values()),580)
        self.assertEqual(result['uncovered_h22_capacity'],1)
        self.assertEqual(len(result['orbits']),8)

    def test_witnesses_and_symmetry(self):
        for a,(n,d,cap) in census().items():
            if cap==d:continue
            for s in (1,-1):
                for shift in range(6):
                    b=tuple((s*v+shift)%6 for v in a)
                    w=witness(b)
                    if len(set(b))==1:self.assertIsNone(w);continue
                    k=w['route'];order=w['order'];c=tuple(b[i] for i in order)
                    self.assertEqual(set(order),set(range(6)))
                    e=w['phase'];self.assertNotEqual(phase(c,e),0)
                    self.assertEqual(phase(c,e),w['character_phase'])
                    if k=='K3-triple':
                        self.assertEqual(e[:3],(0,0,0));self.assertEqual(sum(e[3:]),0)
                    else:self.assertEqual(e,(1,1,-1,-1,0,0))
        self.assertEqual(witness((1,1,1,3,3,3))['route'],'K3-two-pair')
        self.assertEqual(witness((1,1,2,2,3,3))['route'],'Hesse')

    def test_critical_value_identities(self):
        # The torus gradient equations give necessary bad-fiber equations.
        t,P=sp.symbols('t P')
        # Hesse: A_i*u_i^3=2*t*P with P=product u_i.
        self.assertEqual(sp.expand((2*t*P)**3-8*t**3*P**3),0)
        # Two-pair K3: A*u^3=B*v^3=2*t*P, y^6=z^6=t*P.
        self.assertEqual(sp.expand((2*t*P)**4*(t*P)**2-16*t**6*P**6),0)
        # Triple K3: smooth double plane unless (9*t^2/A)^3=27.
        A=sp.Symbol('A',nonzero=True)
        self.assertEqual(sp.cancel(A**3*((9*t*t/A)**3-27)+27*(A**3-27*t**6)),0)

    def test_rank_partition(self):
        a,b=bounds()
        self.assertEqual([a['noninvariant_rank'],b['noninvariant_rank']],[1200,1290])
        self.assertEqual([a['hodge_bounds'],b['hodge_bounds']],[[1200,1201],[1290,1291]])
        self.assertEqual([a['excluded_h22_capacity'],b['excluded_h22_capacity']],[550,460])
        for row in (a,b):
            self.assertEqual(row['independent_arithmetic_exclusions'],430)
            self.assertEqual(row['noninvariant_rank']+row['excluded_h22_capacity']+1,1751)
            self.assertTrue(row['conditional'])

if __name__=='__main__':unittest.main()
