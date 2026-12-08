"""Finite checks for stages 63–64; not a certificate of motivic/Hodge theorems."""
import unittest
import sympy as sp


class SpinSpecialChecks(unittest.TestCase):
    def test_bad_fibers(self):
        q, u = sp.symbols("q u")
        curves = (u**3-3*u+2-4*q, u**3+(u+q/27)**2/4)
        discriminants = (-432*q*(q-1), -q**3*(q-1)/314928)
        c4s = (144, 1-8*q/9)
        for curve, disc, c4 in zip(curves, discriminants, c4s):
            a2, a4, _ = sp.Poly(curve, u).all_coeffs()[1:]
            self.assertEqual(sp.expand(sp.discriminant(curve, u)-disc), 0)
            self.assertEqual(sp.expand(16*a2**2-48*a4-c4), 0)
            for value in (0, 1):
                self.assertNotEqual(sp.sympify(c4).subs(q, value), 0)

    def test_node_blowup(self):
        x, y, a, b = sp.symbols("x y a b")
        for p, o, i, j in ((x,y,a,b),(y,x,a,b),(a,b,x,y),(b,a,x,y)):
            sub = {o:p*o, i:p*i, j:p*j}
            equation = sp.cancel((x*y-a*b).subs(sub, simultaneous=True)/p**2)
            self.assertEqual(sp.solve(equation, o), [i*j])
            boundary = sp.expand((x*y).subs(sub, simultaneous=True).subs(o,i*j))
            self.assertEqual(boundary,p**2*i*j)

    def test_character_obstructions(self):
        for a in (-1,1):
            for b in (-1,1):
                self.assertNotEqual(abs(3*a), abs(b))
                self.assertNotEqual(sp.Matrix([[3,1],[a,b*3]]).det(), 0)
        self.assertEqual(sp.Matrix([[3,1],[3,-1]]).det(), -6)


if __name__ == "__main__":
    unittest.main()
