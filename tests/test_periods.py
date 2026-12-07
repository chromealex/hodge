import unittest
from fractions import Fraction
import sympy as sp
from periods import (T, residue_character, residue_coefficient,
                     verify_recurrence_symbolically, verify_radical_solutions,
                     cover_discriminant, node_character, node_defect, node_hessian,
                     pair_fermat_support, pair_orbit_node_characters,
                     type_c_node_characters, certificate)


class PeriodTests(unittest.TestCase):
    def test_residue_characters(self):
        self.assertEqual([n for n in range(6) if 0 not in residue_character(n)], [0,4])
        self.assertEqual(residue_character(4), (5,5,1,2,2,3))
        self.assertEqual(residue_coefficient(4), Fraction(1,2))

    def test_exact_recurrence(self):
        self.assertTrue(verify_recurrence_symbolically())
        for n in range(6, 121):
            self.assertEqual(n*(n-4)*residue_coefficient(n),
                             (n-5)*(n-2)*residue_coefficient(n-6))
        self.assertEqual(residue_coefficient(6), Fraction(1,3))
        self.assertEqual(residue_coefficient(10), Fraction(1,3))

    def test_radicals(self):
        self.assertTrue(verify_radical_solutions())
        self.assertEqual(sp.expand(cover_discriminant()), 108*T**6-108)
        self.assertEqual(residue_coefficient(0), 1)

    def test_node_defect(self):
        self.assertEqual(len(node_defect()), 12)
        self.assertEqual(node_defect(8), set())
        self.assertEqual(node_character((1,2,3,4)), node_character((2,3,4,5)))
        self.assertEqual(node_hessian(), 36*sp.eye(4)-6*sp.ones(4))
        self.assertEqual(node_hessian().det(), 12*36**3)

    def test_pair_orbit_saturates_defect(self):
        support = pair_fermat_support()
        self.assertEqual(len(support), 40)
        orbit = pair_orbit_node_characters(support)
        self.assertEqual(orbit, node_defect())
        self.assertFalse(orbit & type_c_node_characters())

    def test_scope(self):
        r = certificate()
        self.assertEqual(r["nodal_hyperplane"]["defect"], 12)
        self.assertEqual(r["persistent_algebraic_rank_previously_constructed"], 810)
        self.assertEqual(r["new_type_c_algebraic_rank_on_deformed_fibers"], 0)


if __name__ == "__main__":
    unittest.main()
