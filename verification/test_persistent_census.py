import unittest
from persistent_census import census


class PersistentCensus(unittest.TestCase):
    def test_counts(self):
        r = census()
        self.assertEqual(r["h4_prim"], 2605)
        self.assertEqual(r["h22_prim"], 1751)
        self.assertEqual(r["blocks"], 1296)
        self.assertEqual(r["persistent"], 1170)
        self.assertEqual(r["mixed_22"], 581)
        self.assertEqual(r["persistent"] + r["mixed_22"], r["h22_prim"])
        # no mixed block becomes reducible after the degree-6 Kummer pullback
        self.assertEqual(r["kummer_induced_mixed"], 0)

    def test_type_c_in_pure_blocks(self):
        m = census()["persistent_by_multiset"]
        self.assertEqual(m[(1, 1, 3, 4, 4, 5)], 180)
        self.assertEqual(m[(1, 2, 2, 3, 5, 5)], 180)


if __name__ == "__main__":
    unittest.main()
