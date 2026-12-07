import unittest
from itertools import product
import sympy as sp
from projectors import (GROUP, ORDER, A, TARGET, C_KEYS, PAIR_KEYS, TRACE,
                        key, neg, dot, group_lift, projector, fourier,
                        verify_projector, character_dimensions, monodromy_group,
                        quotient_identities, certificate)


class ProjectorTests(unittest.TestCase):
    def test_group_and_character(self):
        self.assertEqual(ORDER, 1296)
        self.assertEqual(TARGET, (3, 3, 5, 0))
        self.assertEqual({dot(g, TARGET) for g in GROUP}, set(range(6)))
        for g in GROUP:
            b = group_lift(g)
            self.assertEqual(sum(b) % 6, 0)
            self.assertEqual(sum(x*y for x, y in zip(A, b)) % 6, dot(g, TARGET))
        self.assertEqual(key(tuple((v+4)%6 for v in A)), TARGET)
        self.assertEqual(len([g for g in GROUP if dot(g, TARGET)==0]), 216)
        with self.assertRaises(ValueError):
            key((1, 2))

    def test_type_c_rank(self):
        dims = character_dimensions()
        self.assertEqual(len(C_KEYS), 180)
        self.assertEqual({neg(k) for k in C_KEYS}, C_KEYS)
        self.assertEqual(sum(dims[k] for k in C_KEYS), 360)
        self.assertEqual(sum(dims[k] for k in PAIR_KEYS), 4)
        self.assertTrue(all(k != neg(k) for k in C_KEYS))

    def test_full_projector(self):
        den, w = projector(C_KEYS)
        self.assertEqual((den, len(w)), (216, 936))
        self.assertEqual(w[(0, 0, 0, 0)], 30)
        self.assertEqual(sum(w.values()), 0)
        self.assertTrue(verify_projector(C_KEYS))
        self.assertEqual(fourier(w, TARGET), (den, 0))
        self.assertEqual(fourier(w, (0,0,0,0)), (0,0))

    def test_rational_pair_projector(self):
        den, w = projector(PAIR_KEYS)
        self.assertEqual((den, len(w)), (1296, 1296))
        self.assertTrue(all(w[g] == TRACE[dot(g, TARGET)] for g in GROUP))
        self.assertTrue(verify_projector(PAIR_KEYS))
        with self.assertRaises(ValueError):
            projector(frozenset((TARGET,)))

    def test_monodromy(self):
        group = monodromy_group()
        self.assertEqual(len(group), 6)
        self.assertEqual({int(m.det()) for m in group}, {-1,1})
        self.assertTrue(all(a*b in group for a in group for b in group))
        r = sp.ImmutableMatrix([[0,-1],[1,-1]])
        s = sp.ImmutableMatrix([[0,1],[1,0]])
        self.assertEqual(s*r*s, r.inv())
        self.assertEqual(r.charpoly().as_expr(), sp.Symbol('lambda')**2+sp.Symbol('lambda')+1)

    def test_quotient(self):
        self.assertTrue(quotient_identities())

    def test_scope(self):
        c = certificate()
        self.assertEqual(c['quotient_degree_with_double_swap'],432)
        self.assertEqual(c['new_generic_persistent_rank_constructed'],0)
        self.assertEqual(c['generic_constructed_rank'],810)
        self.assertEqual(c['generic_remaining_rank'],360)


if __name__ == '__main__':
    unittest.main()
