import unittest
from hodge import fermat_census, linear, sextic_analysis


class HodgeTests(unittest.TestCase):
    def test_fermat_counts(self):
        expected = [(1, 1), (20, 20), (141, 141), (400, 400), (1751, 1001),
                    (1860, 1860), (5881, 3301), (8000, 5120), (19881, 7761),
                    (10900, 10900), (52991, 15101), (19920, 19920), (77401, 26041)]
        for d, (h, l) in enumerate(expected, 2):
            with self.subTest(d=d):
                result = fermat_census(d)
                self.assertEqual((result['hodge'], result['linear']), (h, l))

    def test_pairs(self):
        self.assertTrue(linear((1, 1, 3, 3, 5, 5), 6))
        self.assertFalse(linear((1, 1, 4, 4, 4, 4), 6))
        self.assertEqual(sextic_analysis()['pair_counts'], {0: 30, 1: 720, 3: 1001})

    def test_derivatives(self):
        r = sextic_analysis()
        self.assertEqual(r['primitive_rank'], 2605)
        self.assertEqual(r['complex_first'], 1415)
        self.assertEqual(r['dimensions'], [1751, 1220, 1190, 1190, 1170, 1170, 1170])

    def test_pure_blocks(self):
        r = sextic_analysis()
        self.assertEqual(r['block_ranks'], {1: 360, 2: 360, 3: 30})
        self.assertEqual([(t['representative'], t['rank'], t['blocks']) for t in r['types']], [
            ([1, 1, 2, 4, 5, 5], 2, 180), ([1, 1, 3, 3, 5, 5], 3, 30),
            ([1, 1, 3, 4, 4, 5], 2, 180), ([1, 2, 3, 3, 4, 5], 1, 360)])
        self.assertEqual(sum(t['rank']*t['blocks'] for t in r['types']), 1170)

    def test_invalid_degree(self):
        with self.assertRaises(ValueError):
            fermat_census(1)


if __name__ == '__main__':
    unittest.main()
