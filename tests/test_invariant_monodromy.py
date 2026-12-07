import copy
import unittest
import sympy as sp
from invariant_block import certificate as reduction_certificate
from invariant_monodromy import (X, companion, geometric_certificate, quartic_irreducibility,
                                 torus_certificate, root_certificate, arithmetic_certificate)


class InvariantMonodromyTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.reductions = reduction_certificate()
        cls.arithmetic = arithmetic_certificate(cls.reductions)
        cls.q31 = cls.reductions[0]['witnesses'][0]['candidates'][0]['quartic']

    def test_exact_geometric_lie_minor(self):
        r = geometric_certificate()
        self.assertEqual(r['signature'], [3,2])
        self.assertEqual(r['form_determinant'], 61917364224)
        self.assertEqual(r['log_span_rank'], 6)
        self.assertEqual(r['lie_rank'], 10)
        self.assertEqual(r['minor_determinant'], '641454461375/147456')
        self.assertEqual(companion((X-1)**5).det(),1)
        with self.assertRaises(ValueError): companion(2*X+1)

    def test_local_irreducibility_and_negative_controls(self):
        r = quartic_irreducibility(self.q31,53)
        self.assertTrue(r['irreducible'])
        self.assertEqual(r['quartic_mod_ell'],[1,-20,-2,-26,16])
        self.assertEqual(r['x_ell2_minus_x_remainder'],[-13,-5,25,20])
        self.assertEqual(r['x_ell4_minus_x_remainder'],[0])
        self.assertEqual(r['gcd_degree'],0)
        self.assertTrue(sp.Poly.from_list(self.q31,X,modulus=53).is_irreducible)
        self.assertFalse(quartic_irreducibility([1,0,0,0,-1],53)['irreducible'])
        self.assertFalse(quartic_irreducibility([1,0,2,0,1],53)['irreducible'])
        with self.assertRaises(ValueError): quartic_irreducibility(self.q31,51)
        with self.assertRaises(ValueError): torus_certificate(31,self.q31,193)

    def test_independent_global_discriminants_and_torus(self):
        r=torus_certificate(31,self.q31)
        self.assertEqual(r['trace_discriminant_squareclass'],2109706)
        self.assertEqual(r['paired_discriminants_norm_squareclass'],193)
        self.assertEqual(r['normalized_trace'],'126/961')
        self.assertEqual(r['multiplicative_rank_modulo_torsion'],2)
        G,_=sp.galois_group(sp.Poly.from_list(self.q31,X))
        self.assertEqual(G.order(),8)
        self.assertEqual(G.is_transitive(),True)
        # Independent check: there is an order-four element and a noncentral involution.
        self.assertTrue(any(g.order()==4 for g in G.generate_schreier_sims()))
        self.assertFalse(G.is_abelian)

    def test_short_roots_and_arithmetic_groups(self):
        self.assertEqual(root_certificate()['span_with_pairwise_brackets'],10)
        self.assertEqual([r['z'] for r in self.arithmetic],['1331/8','125/27'])
        self.assertEqual([[w['local_class'] for w in r['local_witnesses']] for r in self.arithmetic],
                         [[[0,-1],[0,1]],[[0,1],[0,-1]]])
        for r in self.arithmetic:
            self.assertEqual(r['lie_dimension'],10)
            self.assertTrue(r['absolute_irreducibility'])
            self.assertEqual(r['connected_galois_group'],'SO(5)')
            self.assertIn('unknown',r['special_betti_mumford_tate_group'])
            self.assertEqual(r['unrestricted_invariant_hodge_rank'],'unknown: 0 or 1')

    def test_arithmetic_preconditions(self):
        bad=copy.deepcopy(self.reductions)
        bad[0]['witnesses'][1]=copy.deepcopy(bad[0]['witnesses'][0])
        with self.assertRaises(ValueError):arithmetic_certificate(bad)
        bad=copy.deepcopy(self.reductions)
        bad[0]['witnesses'][1]['candidates'][0]['tate_roots']=3
        with self.assertRaises(ValueError):arithmetic_certificate(bad)
        with self.assertRaises(ValueError):arithmetic_certificate(self.reductions,31)
        bad=copy.deepcopy(self.reductions)
        bad[0]['witnesses'][1]['candidates'][0]['complement_determinant_squareclass']=1
        with self.assertRaises(ArithmeticError):arithmetic_certificate(bad)


if __name__=='__main__':unittest.main()
