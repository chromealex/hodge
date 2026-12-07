import unittest
import sympy as sp
from sections import (Z, Y, C, K, section_kind, section_polynomial,
                      verify_singular_identities, cover_identity,
                      affine_cover_certificate, nodal_character_crosscheck, certificate)


class SectionTests(unittest.TestCase):
    def test_exact_section_classification(self):
        for c,k,label in ((0,1,"isolated_vertex"), (2,1,"nodal_plus"),
                          (-2,1,"nodal_minus"), (16,2,"nodal_plus"),
                          (1,2,"smooth"), (0,0,"fermat_cone"), (1,0,"smooth")):
            with self.subTest(c=c,k=k):
                self.assertEqual(section_kind(c,k),label)
        with self.assertRaises(ValueError):
            section_kind(1.0,1)
        with self.assertRaises(ValueError):
            section_kind(C,K)

    def test_gradient_identities(self):
        self.assertTrue(verify_singular_identities())
        f = section_polynomial()
        gradient = [sp.diff(f,v) for v in (Y,)+Z]
        for c,point in ((0,(1,0,0,0,0)),(2,(1,1,1,1,1)),
                        (-2,(1,sp.I,-sp.I,sp.I,sp.I))):
            values = dict(zip((Y,)+Z,point)) | {C:c,K:1}
            self.assertEqual(sp.expand(f.subs(values)),0)
            self.assertTrue(all(sp.expand(g.subs(values)) == 0 for g in gradient))

    def test_homogeneous_cover(self):
        self.assertTrue(cover_identity())

    def test_affine_monic_cover(self):
        self.assertEqual(affine_cover_certificate(),
                         {"monic_degrees":[2,2,2,6],"finite_free_rank":48})

    def test_nodal_crosscheck(self):
        self.assertEqual(nodal_character_crosscheck(),
                         {"evaluation_rank":204,"missing":12,
                          "type_c_restrictions":99,"intersection":0})

    def test_scope(self):
        r = certificate()
        self.assertEqual(r["new_type_c_algebraic_rank_constructed"],0)
        self.assertEqual(r["previously_constructed_rank"],810)
        self.assertEqual(r["remaining_rank"],360)


if __name__ == "__main__":
    unittest.main()
