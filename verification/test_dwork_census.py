import unittest
from dwork_census import census


class DworkCensus(unittest.TestCase):
    def test_sextic_regression(self):
        r, _ = census(6, (1,) * 6)
        self.assertEqual((r['mid_prim'], r['persistent'], r['persistent_linear'], r['mixed_mid']),
                         (1751, 1170, 810, 581))

    def test_quartic_k3_picard_19(self):
        r, _ = census(4, (1,) * 4)
        self.assertEqual(r['persistent'] + 1, 19)

    def test_septic_target(self):
        r, _ = census(7, (2, 1, 1, 1, 1, 1))
        self.assertEqual((r['persistent'], r['persistent_linear'], r.get('unresolved', 0)), (2100, 1140, 0))


if __name__ == '__main__':
    unittest.main()
