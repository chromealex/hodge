import unittest
from fractions import Fraction as Q
from monodromy_families import (residue, congruence_classes, parameter_certificate,
                                squareclass_rank, signed_permutation_certificate,
                                auxiliary_prime_certificate, certificate)


class MonodromyFamiliesTest(unittest.TestCase):
    def test_exact_congruences(self):
        rows=congruence_classes()
        self.assertEqual([(r['integer_residue'],r['integer_modulus']) for r in rows],[(333,1333),(333,403)])
        self.assertEqual(residue(Q(1331,8),31),23)
        self.assertIsNone(residue(Q(1,31),31))

    def test_recount_and_negative_controls(self):
        r=parameter_certificate(333,recount=True)
        self.assertTrue(r['full_connected_group_certified'])
        self.assertEqual(len(r['matched_classes']),2)
        self.assertTrue(parameter_certificate(Q(1331,8))['full_connected_group_certified'])
        self.assertTrue(parameter_certificate(Q(125,27))['full_connected_group_certified'])
        self.assertFalse(parameter_certificate(2)['full_connected_group_certified'])
        self.assertFalse(parameter_certificate(Q(1,31))['full_connected_group_certified'])
        for z in (0,1):
            with self.assertRaises(ValueError):parameter_certificate(z)

    def test_quadratic_independence(self):
        self.assertEqual(squareclass_rank([2109706,193,282,166]),4)
        self.assertEqual(squareclass_rank([2,3,6,36]),2)
        self.assertEqual(squareclass_rank([-1,1,-4]),1)
        with self.assertRaises(ValueError):squareclass_rank([0])

    def test_finite_group_density(self):
        self.assertEqual(signed_permutation_certificate(),{'all':32,'four_cycles':8,'first_family':4,'second_family':4,'both_families':2})
        r=auxiliary_prime_certificate()
        self.assertEqual(r['chebotarev_densities'],{'four_cycles':'1/4','first_family':'1/8','second_family':'1/8','both_families':'1/16'})
        self.assertEqual(r['common_auxiliary_primes_below_limit'],[53,149,439,503,599,743,787,823,859,877,887])

    def test_full_certificate(self):
        r=certificate()
        self.assertEqual((r['integer_union_modulus'],r['integer_union_classes'],r['integer_union_density']),(17329,55,'55/17329'))
        self.assertFalse(r['special_betti_mumford_tate_comparison_proved'])


if __name__=='__main__':unittest.main()
