import unittest
from fractions import Fraction as Q
import sympy as sp
from spin_operator import (x,r,h,a,b,operators,connection,wedge_connection,exterior_certificate,
                           hadamard_certificate,analytic_coefficients,legendrian,special_parameters,
                           all_order_hadamard,elliptic_models)


class SpinOperatorTest(unittest.TestCase):
    def test_exterior_square(self):
        c=exterior_certificate()
        self.assertEqual(c['rank'],5)
        self.assertEqual(c['sample_minor'],'-247/18')
        self.assertTrue(c['exact_identity'])
        # Independent infinitesimal wedge test with explicit vectors.
        A=sp.Matrix([[1,2,0,3],[0,2,1,0],[1,0,2,3],[0,1,0,1]])
        u=sp.Matrix([1,2,3,4]);v=sp.Matrix([2,-1,3,1])
        from itertools import combinations
        wedge=lambda u,v:sp.Matrix([u[i]*v[j]-u[j]*v[i] for i,j in combinations(range(4),2)])
        self.assertEqual(wedge_connection(A)*wedge(u,v),wedge(A*u,v)+wedge(u,A*v))

    def test_pullback_and_quadratic_cover(self):
        c=hadamard_certificate();self.assertTrue(c['exact_identity'])
        self.assertEqual(sp.cancel(sp.sympify(c['jet_determinant'])-(1+r)**6/(1-r)**6),0)
        rows=special_parameters();self.assertEqual([v['quadratic_squareclass'] for v in rows],[33,10])
        for row in rows:
            xx=sp.Rational(row['x']);f=sp.Poly(sp.sympify(row['cover_polynomial']),r)
            self.assertEqual(f.LC(),f.TC())
            self.assertEqual(sp.rem(xx*(1-r)**2+4*r,f.as_expr(),r),0)
        self.assertEqual(sp.cancel(1+4*r/(1-r)**2-(1+r)**2/(1-r)**2),0)

    def test_all_order_recurrence(self):
        self.assertTrue(all_order_hadamard()['symbolic_recurrence_zero'])
        _,_,Lh=operators();N=50
        f,g=legendrian(Q(1,6),N),legendrian(Q(1,3),N)
        self.assertEqual(analytic_coefficients(Lh,r,N),[u*v for u,v in zip(f,g)])
        self.assertEqual(f[1]*g[1],Q(217,324))

    def test_legendrian_gauss_pullbacks(self):
        # Direct full operator identity under q=r/(r-1), f=(1-r)^-1 G(q).
        q=sp.Symbol('q');phi=r/(r-1)
        for alpha in (a,b):
            L=sp.Poly(h*h-q*(h+alpha)*(h+1-alpha),h)
            A=connection(L).subs(q,phi).applyfunc(sp.cancel)
            chain=sp.cancel(r*sp.diff(phi,r)/phi);logd=r/(1-r)
            rows=[sp.Matrix([[1,0]])]
            for k in range(2):rows.append((r*rows[-1].diff(r)+chain*rows[-1]*A+logd*rows[-1]).applyfunc(sp.cancel))
            D=sp.Poly(h*h-r*(2*h*h+2*h+1-alpha*(1-alpha))+r*r*(h+1)**2,h)
            self.assertEqual(sum((D.nth(k)*rows[k] for k in range(3)),sp.zeros(1,2)).applyfunc(sp.cancel),sp.zeros(1,2))

    def test_elliptic_models_and_parabolic_rank(self):
        c=elliptic_models();self.assertEqual(c['parabolic_rank'],4)
        self.assertEqual(c['local_fixed_dimensions'],[2,0,0,2])
        q,u=sp.symbols('q u')
        for row in c['models']:
            P=sp.Poly(sp.sympify(row['cubic']),u)
            for z in (sp.Rational(1,2),sp.Rational(2,7)):
                self.assertNotEqual(sp.discriminant(P.as_expr().subs(q,z),u),0)
            for z in (0,1):self.assertEqual(sp.discriminant(P.as_expr().subs(q,z),u),0)
        J=sp.Matrix([[1,2],[0,1]]);K=sp.Matrix([[1,-3],[0,1]])
        self.assertEqual((sp.kronecker_product(J,K)-sp.eye(4)).rank(),2)

if __name__=='__main__':unittest.main()
