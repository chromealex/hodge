import unittest
import sympy as sp
from special_orbits import (TARGET, exponent_graph, rank_two, modular_orbit,
                            exact_orbit, first_order_obstruction, certificate)
from cubic_squares import character, type_c_keys


class SpecialOrbitTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.result = certificate()

    def test_graph_dimensions(self):
        for degree,expected in ((12,1751),(18,426)):
            graph = exponent_graph(degree)
            roots = {r for r,k in graph.values()}
            self.assertEqual(len(roots),expected)
            self.assertTrue(all(character(a)==character(r) for a,(r,k) in graph.items()))
            self.assertEqual(sum(character(r) in type_c_keys() for r in roots),
                             360 if degree==12 else 0)
        with self.assertRaises(ValueError):
            exponent_graph(4)

    def test_modular_witness(self):
        fibers = self.result['special_fibers']
        a,b = (fibers[k]['modular'] for k in ('1331/8','125/27'))
        self.assertEqual(a['block_rank_mod_p'],1)
        self.assertEqual(b['block_rank_mod_p'],2)
        self.assertEqual(b['minor_mod_p'],40)
        self.assertEqual([w['vector'] for w in b['witnesses']],[[27,94],[97,34]])

    def test_exact_orbit(self):
        fibers = self.result['special_fibers']
        a,b = (fibers[k]['exact'] for k in ('1331/8','125/27'))
        self.assertEqual((a['type_c_orbit_rank'],b['type_c_orbit_rank']),(180,360))
        self.assertEqual(a['permutations_checked'],720)
        self.assertEqual(b['permutations_checked'],720)
        mat = sp.Matrix([[sp.sympify(c) for c in w['vector']] for w in b['witnesses']])
        self.assertEqual(sp.simplify(mat.det()),-sp.Rational(435456,5)*sp.sqrt(30))

    def test_obstruction(self):
        for k,r in self.result['special_fibers'].items():
            f=r['first_order']
            self.assertTrue(f['ci_first_order_lift_obstructed'])
            self.assertTrue(f['individual_class_first_order_hodge_obstructed'])
            self.assertEqual(f['hodge_obstruction_nonzero_coordinates'],6)
            self.assertEqual(f['type_c_degree18_dimension'],0)
            self.assertNotEqual(sp.sympify(f['hodge_witness'][1]),0)
        self.assertEqual(sp.sympify(self.result['special_fibers']['1331/8']['first_order']['ci_remainder']),
                         sp.sqrt(22)*sp.Symbol('x5')**6/11)
        self.assertEqual(sp.sympify(self.result['special_fibers']['125/27']['first_order']['ci_remainder']),
                         sp.sqrt(15)*sp.Symbol('x5')**6/5)

    def test_special_not_generic(self):
        r=self.result
        self.assertEqual(r['special_fibers']['125/27']['persistent_span_rank_on_special_fiber'],1170)
        self.assertEqual(r['special_fibers']['1331/8']['persistent_span_rank_on_special_fiber'],990)
        self.assertEqual(r['generic_constructed_rank'],810)
        self.assertEqual(r['new_generic_persistent_rank'],0)
        self.assertEqual(r['generic_remaining_rank'],360)


if __name__ == '__main__':
    unittest.main()
