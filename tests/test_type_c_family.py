import unittest
import sympy as sp
from type_c_family import identity, fermat_support, modular_orbit, symbolic_block, quotient, R, T, D, forms, sextic, X


class TypeCFamilyTest(unittest.TestCase):
    def test_identity(self):
        self.assertTrue(identity()['identity'])
        self.assertEqual(identity()['surface_degree'],12)

    def test_exact_fermat_orbit(self):
        data=fermat_support()
        self.assertEqual(data['nonzero_terms'],24)
        self.assertEqual([x['terms'] for x in data['multisets']],[12,12])
        self.assertEqual(data['full_diagonal_and_permutation_orbit_rank'],360)
        self.assertEqual(data['restricted_blocks'],180)
        self.assertEqual(data['rank_per_block'],2)

    def test_symbolic_minor(self):
        data=symbolic_block()
        r,s,t,d=sp.symbols('r s t d')
        self.assertEqual(sp.cancel(sp.sympify(data['minor'])-186624*d*d*(r-s)*(r*s+2*t*t)/t),0)

    def test_modular_orbit(self):
        for p,t,minor in ((37,3,29),(43,10,1),(103,6,34)):
            with self.subTest(p=p,t=t):
                data=modular_orbit(p,t)
                self.assertEqual(data['minor_mod_p'],minor)
                self.assertEqual(data['orbit_rank_lower_bound'],360)

    def test_singular_rejected(self):
        for p,t in ((37,1),(37,0),(39,3)):
            with self.assertRaises(ValueError):quotient(p,t)


if __name__=='__main__':unittest.main()
