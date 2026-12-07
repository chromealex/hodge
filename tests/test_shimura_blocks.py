import unittest
from shimura_blocks import operator_check, rational_pair, adjoint_check, cm_comparison, bounds


class ShimuraBlocksTest(unittest.TestCase):
    def test_operator(self):
        self.assertEqual(operator_check()['target_exponent_differences'],['1/4','1/2','1/6'])

    def test_rational_pair(self):
        data=rational_pair()
        self.assertEqual((data['blocks'],data['rank_of_fixed_rational_piece']),(90,3))

    def test_adjoint(self):
        self.assertTrue(adjoint_check()['fixed_point_identity'])

    def test_signed_cm_comparison(self):
        rows=cm_comparison()
        self.assertEqual([r['s'] for r in rows],['-1750329/42592','-2401/3375'])
        self.assertEqual([r['absolute_value_equals_positive_CM_minus120'] for r in rows],[False,True])

    def test_conditional_bounds(self):
        r=bounds()
        self.assertEqual((r['lower_bound'],r['upper_bound'],r['remaining_capacity']),(1200,1391,191))
        self.assertEqual(len(r['symmetry_compatible_ranks']),36)


if __name__=='__main__':unittest.main()
