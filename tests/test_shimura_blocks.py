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
        self.assertEqual([r['cm'] for r in rows],[False,True])
        self.assertEqual(rows[1]['cm_discriminant'],-120)
        self.assertEqual(rows[1]['w5_fixed_point'],'7/30')

    def test_conditional_bounds(self):
        rows=bounds()
        self.assertEqual([(r['hodge_lower_bound'],r['hodge_upper_bound'],r['remaining_capacity']) for r in rows],[(1200,1391,191),(1290,1481,191)])
        self.assertEqual([len(r['symmetry_compatible_ranks']) for r in rows],[36,36])
        self.assertEqual([r['algebraic_lower_bound'] for r in rows],[1200,1200])


if __name__=='__main__':unittest.main()
