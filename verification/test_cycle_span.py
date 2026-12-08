import unittest
from sympy import symbols, factor
import cycle_span as cs


class CycleSpan(unittest.TestCase):
    def test_identities(self):
        cs.check_identities(0)
        cs.check_identities(cs.t)

    def test_fermat_support(self):
        p, per, union, persistent, other = cs.fermat_support()
        self.assertEqual(per, {'I': 90, 'II': 720, 'C': 360})
        self.assertEqual((union, persistent, other), (1170, 1170, 0))

    def test_type_c_generic(self):
        t, r, s, d = cs.t, cs.r, cs.s, cs.d
        vu, vw, det2, res = cs.type_c_generic()
        self.assertEqual(det2, factor(186624*d**2*(r-s)*(r*s+2*t**2)))
        self.assertEqual(res, factor(16*(t**6-1)**2))


if __name__ == '__main__':
    unittest.main()
