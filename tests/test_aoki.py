import unittest
from itertools import product
import sympy as sp
from aoki import (X, WEIGHTS, TYPE_C, aoki_forms, aoki_support,
                  verify_fermat_identity, filtration, fourier,
                  projected_support, pure, binary_factor, binary_subsets,
                  binary_annihilator, certificate)


class AokiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.support = aoki_support()

    def test_exact_fermat_identity(self):
        self.assertTrue(verify_fermat_identity())
        self.assertEqual([sp.Poly(f, *X).total_degree() for f in aoki_forms()],
                         [2, 4, 3, 3, 1, 5])

    def test_individual_cycle_obstruction(self):
        self.assertEqual(len(self.support), 20)
        self.assertEqual(filtration(self.support), [20, 8, 8, 8, 8, 8, 8])
        self.assertEqual(sum(pure(a) for a in self.support), 8)

    def test_integer_fourier_filter(self):
        self.assertEqual(sum(WEIGHTS), 0)
        self.assertEqual([k for k in range(6) if not fourier(WEIGHTS, k).is_zero], [1, 5])
        self.assertEqual(projected_support(self.support), {a for a in self.support if pure(a)})
        self.assertEqual({tuple(sorted(a)) for a in projected_support(self.support)}, TYPE_C)
        # Every rational frequency-(1,5) weight vector obeys this recurrence.
        for a, b in product(range(-2, 3), repeat=2):
            w = (a, b, b-a, -a, -b, a-b)
            if any(w):
                self.assertGreaterEqual(sum(v != 0 for v in w), 4)
                self.assertEqual([k for k in range(6) if not fourier(w, k).is_zero], [1, 5])

    def test_no_proper_pure_subset(self):
        self.assertEqual(binary_subsets(self.support), [(0,)*6, (1,)*6])

    def test_complete_intersection_obstruction(self):
        self.assertEqual(len(binary_factor(self.support)), 4)
        for degree in range(4):
            cols, mat = binary_annihilator(degree)
            indices = [j for j, a in enumerate(cols) if 0 in a]
            self.assertEqual(mat[:, indices].rank(), len(indices))
            for j, a in enumerate(cols):
                if 0 not in a:
                    self.assertEqual(mat[:, j], sp.zeros(mat.rows, 1))

    def test_certificate_scope(self):
        r = certificate()
        self.assertEqual(r['projected_terms'], 8)
        self.assertEqual(r['type_c_fermat_orbit_rank'], 360)
        self.assertTrue(r['single_ci_obstruction_at_fermat'])
        self.assertFalse(r['generic_fiber_type_c_algebraicity_proved'])


if __name__ == '__main__':
    unittest.main()
