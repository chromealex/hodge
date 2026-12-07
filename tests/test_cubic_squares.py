import unittest
from fractions import Fraction
import sympy as sp
from cubic_squares import (X, square_cases, type_c_keys, special_forms, quotient_graph,
                           character, determinant_mod, normal_form, special_certificate, certificate)


class CubicSquareTests(unittest.TestCase):
    def test_exact_square_cases(self):
        rows=square_cases()
        self.assertEqual(len(rows),4)
        self.assertEqual({Fraction(r["t6"]) for r in rows},
                         {Fraction(1331,8),Fraction(125,27)})

    def test_type_c_quotient(self):
        self.assertEqual(len(type_c_keys()),180)
        for which in (1,2):
            p,t,forms=special_forms(which)
            graph=quotient_graph(p,t)
            roots={r for r,w in graph.values()}
            self.assertEqual(len(roots),1751)
            self.assertEqual(sum(character(a) in type_c_keys() for a in roots),360)
            for a,(r,w) in graph.items():
                self.assertEqual(character(a),character(r))

    def test_bad_reduction_rejected(self):
        for p,t in ((3,2),(79,0),(79,1),(81,2)):
            with self.assertRaises(ValueError):
                quotient_graph(p,t)

    def test_complete_intersection_and_witness(self):
        for which in (1,2):
            r=special_certificate(which)
            self.assertEqual(r["type_c_nonzero_coordinates"],36)
            self.assertEqual(r["type_c_nonzero_blocks"],18)
            self.assertEqual(r["type_c_orbit_rank_lower_bound"],180)
            self.assertNotEqual(r["witness"][1],0)

    def test_scope(self):
        r=certificate()
        self.assertEqual(r["new_generic_persistent_rank"],0)
        self.assertEqual(r["previous_generic_constructed_rank"],810)


if __name__=="__main__":
    unittest.main()
