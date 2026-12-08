import unittest
from persistence import persistent_characters as pc
from dwork_census import census


class Persistence(unittest.TestCase):
    def test_dwork(self):
        self.assertEqual(len(pc(6, 6, [(1,) * 6])), 1170)
        self.assertEqual(len(pc(4, 4, [(1,) * 4])), 18)

    def test_agrees_with_katz_census(self):
        for d, W in [(7, (2, 1, 1, 1, 1, 1)), (9, (2, 2, 2, 1, 1, 1)), (8, (2, 2, 1, 1, 1, 1))]:
            r, P = census(d, W)
            self.assertEqual(sorted(P), sorted(pc(d, 6, [W])))

    def test_general_quartic_has_none(self):
        from itertools import product
        mons = [m for m in product(range(3), repeat=4) if sum(m) == 4]
        self.assertEqual(pc(4, 4, mons), [])


if __name__ == '__main__':
    unittest.main()
