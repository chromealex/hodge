import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from persistence import persistent_characters
from fano_quotient import fano4, ram

FERMAT = [tuple(6 if j == i else 0 for j in range(6)) for i in range(6)]


class T(unittest.TestCase):
    def test_dwork_has_no_reflection(self):
        M = FERMAT + [(1,) * 6]
        P = persistent_characters(6, 6, [(1,) * 6])
        self.assertEqual(len(P), 1170)
        self.assertFalse(any(fano4(a, M) for a in P))

    def test_ramification(self):
        M = FERMAT + [(0, 0, 0, 0, 3, 3), (2, 2, 2, 0, 0, 0)]
        self.assertEqual(ram((2, 3, 4, 5, 3, 1), M), [2, 1, 2, 1, 3, 1])


if __name__ == '__main__':
    unittest.main()
