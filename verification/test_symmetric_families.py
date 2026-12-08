import unittest
import symmetric_families as sf


class SymmetricFamilies(unittest.TestCase):
    def test_dwork_group(self):
        dwork = [tuple(1 if j == i else (5 if j == 5 else 0) for j in range(6)) for i in range(5)]
        n, L, U = sf.bounds(dwork)
        self.assertEqual((n, L), (1, 1170))
        self.assertGreaterEqual(U, L)   # first-order bound is 1220, not sharp here

    def test_cyclic_families_have_no_persistent_classes(self):
        for g in sf.cyclic_classes():
            if len(set(g)) > 1:
                self.assertEqual(sf.bounds([g])[2], 0, g)


if __name__ == '__main__':
    unittest.main()
