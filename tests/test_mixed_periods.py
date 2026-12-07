import unittest
from fractions import Fraction as Q
from mixed_periods import (operators, parameters, coefficient, elliptic_comparison,
                           non_cm_witnesses, bounds, A, B, C, D)


class MixedPeriodsTest(unittest.TestCase):
    def test_all_eight_operators(self):
        rows=operators(120)
        self.assertEqual(len(rows),8)
        self.assertEqual(sum(r['blocks'] for r in rows),546)
        self.assertEqual([r['order'] for r in rows],[5,3,4,3,2,4,3,3])
        for row in rows:
            a=tuple(row['representative'])
            self.assertEqual([n for n in range(6) if coefficient(a,n)],parameters(a)[0])

    def test_projective_and_full_operator_comparisons(self):
        r=elliptic_comparison()
        self.assertTrue(r['projective_comparisons_exact'])
        self.assertEqual({tuple(a) for a in r['symmetric_squares']},{A,C,D})

    def test_ordinary_reductions(self):
        rows=non_cm_witnesses()
        self.assertEqual([r['z'] for r in rows],['1331/8','125/27'])
        self.assertEqual([[r['trace'] for r in x['reductions']] for x in rows],[[6,-6],[4,-8]])
        self.assertEqual([[r['field_squarefree'] for r in x['reductions']] for x in rows],[[-2,-5],[-1,-15]])

    def test_conditional_rank_bounds(self):
        r=bounds()
        self.assertEqual((r['lower_bound'],r['upper_bound'],r['excluded_mixed_capacity'],r['remaining_mixed_capacity']),(1200,1481,270,281))
        self.assertEqual(len(r['possible_ranks_by_remaining_symmetry']),66)


if __name__=='__main__':unittest.main()
