import unittest
import sympy as sp
from triple_sections import (x,y,q,binary_forms,symmetric_discriminant,character,
    min_degrees,rank_lower_bound,symmetric_character_ranks,type_c_restrictions,
    symmetric_evaluation_rank_mod109,certificate)


class TripleSectionTests(unittest.TestCase):
    def test_symmetric_binary_sextic(self):
        A,B = binary_forms(-1,-1)
        self.assertEqual(sp.expand(B-3*A**2-2*(x*x+x*y+y*y)**3),0)
        self.assertEqual(sp.expand(B-sp.Rational(33,2)*A**2-
            (x-y)**2*(x+2*y)**2*(2*x+y)**2/2),0)
        self.assertEqual(sp.expand(symmetric_discriminant()-
            139968*(q-1)**4*(2*q-11)**3),0)
        self.assertEqual(sp.discriminant(B.subs(y,1),x).is_zero,False)

    def test_character_degrees(self):
        m=min_degrees()
        self.assertEqual(len(m),36)
        self.assertEqual({k for k,v in m.items() if v==6},{(2,4),(4,2)})
        self.assertEqual(character((0,2,4)),(2,4))

    def test_interpolation_bound(self):
        self.assertEqual([rank_lower_bound(n) for n in range(4)],[0,36,72,106])
        with self.assertRaises(ValueError):
            rank_lower_bound(-1)

    def test_exact_rank_crosscheck(self):
        self.assertEqual(sum(symmetric_character_ranks().values()),106)
        self.assertEqual(symmetric_evaluation_rank_mod109(),106)

    def test_type_c_overlap_is_not_coverage(self):
        c=type_c_restrictions()
        self.assertEqual((c[(2,4)],c[(4,2)]),(18,18))
        r=certificate()
        self.assertEqual(r['symmetric']['defect'],2)
        self.assertEqual(r['new_persistent_algebraic_rank_constructed'],0)


if __name__ == '__main__':
    unittest.main()
