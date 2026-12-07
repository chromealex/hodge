import unittest
import sympy as sp
from cycles import (X, F, t, triple_cycle, pair_cycle, verify_identity,
                    fermat_class, pure_characters, orbit_support, certificate)


class CycleTests(unittest.TestCase):
    def test_generic_identities(self):
        for family in (triple_cycle, pair_cycle):
            with self.subTest(family=family.__name__):
                self.assertTrue(verify_identity(family))
                forms, p, relation = family()
                self.assertEqual(sp.expand(relation.subs({p:sp.I,t:0})), 0)
                self.assertEqual(sp.expand(sum(forms[i]*forms[i+1]
                    for i in (0,2,4)).subs({p:sp.I,t:0})-F.subs(t,0)), 0)

    def test_homogeneous_degrees(self):
        for family,degrees in ((triple_cycle,[2,4,2,4,3,3]),
                               (pair_cycle,[1,5,3,3,2,4])):
            forms,_,_ = family()
            self.assertEqual([sp.Poly(f,*X).total_degree() for f in forms], degrees)
            self.assertTrue(all(sp.Poly(f,*X).is_homogeneous for f in forms))

    def test_fermat_determinants(self):
        triple = fermat_class(triple_cycle)
        pair = fermat_class(pair_cycle)
        self.assertEqual(len(triple),36)
        self.assertEqual(len(pair),40)
        self.assertEqual({sp.expand(c*c) for c in triple.values()}, {-864**2})
        self.assertTrue(all(sum(a)==18 and max(a)<=5 for a in triple.keys()|pair.keys()))
        self.assertEqual(len(orbit_support(triple)),90)
        self.assertEqual(len(orbit_support(pair)),720)

    def test_full_coverage(self):
        r = certificate()
        self.assertEqual(len(pure_characters()),1170)
        self.assertEqual((r["covered_rank"],r["remaining_rank"]),(810,360))
        self.assertEqual(r["blocks"], {
            "A":{"covered":360,"total":360},
            "B":{"covered":360,"total":360},
            "C":{"covered":0,"total":360},
            "D":{"covered":90,"total":90}})


if __name__ == "__main__":
    unittest.main()
