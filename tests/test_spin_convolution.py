import unittest
from fractions import Fraction as Q
from math import prod
import sympy as sp
from spin_convolution import K,ALPHA,dm,wedge2,intertwiner,rigid_tuple,convolution,period_coefficients,centralizer_dim,geometric_certificate
from spin_lift import data

class SpinConvolutionTest(unittest.TestCase):
    def test_rigid_tuple(self):
        a,r,b=rigid_tuple()
        self.assertEqual(dm(a*r),dm(b))
        self.assertEqual(dm(r-sp.eye(4)).rank(),1)
        self.assertEqual(dm(r-sp.eye(4))**2,dm(sp.zeros(4)))
        self.assertEqual([centralizer_dim(m) for m in (a,r,b)],[4,10,4])
        self.assertNotEqual(dm(a-sp.eye(4)).det(),K.zero)
        self.assertEqual(dm(b-sp.eye(4))**4,dm(sp.zeros(4)))
        self.assertNotEqual(dm(b-sp.eye(4))**3,dm(sp.zeros(4)))

    def test_exterior_square(self):
        a,r,b=rigid_tuple()
        self.assertEqual(wedge2(a*r),wedge2(a)*wedge2(r))
        self.assertEqual((wedge2(r)-dm(sp.eye(6))).rank(),2)
        self.assertEqual((wedge2(r)-dm(sp.eye(6)))**2,dm(sp.zeros(6)))

    def test_forward_reverse(self):
        c=geometric_certificate()
        self.assertEqual((c['spin_rank'],c['convolution_rank'],c['reverse_rank']),(4,6,4))
        self.assertEqual(c['exterior_square_intertwiner_rank'],6)
        self.assertEqual(c['convolution_kernel_dimensions'],[2,0])
        self.assertEqual(c['reverse_kernel_dimensions'],[6,2])
        self.assertFalse(c['ordinary_hodge_endomorphism_comparison_proved'])

    def test_negative_controls(self):
        with self.assertRaises(ValueError):convolution(sp.eye(2),sp.eye(2),1)
        with self.assertRaises(ArithmeticError):intertwiner([dm(sp.eye(2))],[dm(2*sp.eye(2))])

    def test_euler_recurrence(self):
        c=period_coefficients(20)
        self.assertEqual(c[1],Q(77,2592))
        for k in range(1,len(c)):
            self.assertEqual(k**4*c[k],prod(k-1+a for a in ALPHA)*c[k-1])
        # Independent rising factorial calculation for the first 21 coefficients.
        from math import factorial
        for k,v in enumerate(c):
            self.assertEqual(v,prod(prod(a+j for j in range(k)) for a in ALPHA)/factorial(k)**4)

if __name__=='__main__':unittest.main()
