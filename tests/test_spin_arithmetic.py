import unittest
from fractions import Fraction as Q
from itertools import product
import numpy as np
import sympy as sp
from spin_arithmetic import Field, polynomial, primitive_wedge_polynomial, dwork_polynomial, quotient_trace, certificate

class SpinArithmeticTest(unittest.TestCase):
    def test_field_tables(self):
        for p,d in ((5,1),(5,2),(7,2)):
            F=Field(p,d)
            self.assertTrue(np.all(F.mul[F.x[1:],F.inv[1:]]==1))
            for i,j in product(range(F.q),repeat=2):
                self.assertEqual(int(F.chi[F.mul[i,j]]),int(F.chi[i]*F.chi[j]))
                self.assertEqual(F.mul[i,F.add[j,1]],F.add[F.mul[i,j],i])
            self.assertEqual(int(F.chi.sum()),0)
        with self.assertRaises(ValueError):Field(9)

    def test_nodal_signs_and_smooth_curve_counts(self):
        for p in (5,7,13,31):
            F=Field(p);a,b=F.elliptic_traces()
            self.assertEqual(list(a[:2]),[int(F.chi[3]),int(F.chi[F.const(-3)])])
            self.assertEqual(list(b[:2]),[1,int(F.chi[F.const(Q(-1,12))])])
            for q in range(2,p):
                self.assertLessEqual(int(a[q])**2,4*p);self.assertLessEqual(int(b[q])**2,4*p)
                points=lambda f:1+sum(y*y%p==f(u)%p for u,y in product(range(p),repeat=2))
                self.assertEqual(a[q],p+1-points(lambda u:u**3-3*u+2-4*q))
                self.assertEqual(b[q],p+1-points(lambda u:u**3+(u+q*pow(27,-1,p))**2*pow(4,-1,p)))

    def test_wedge_on_known_eigenvalues(self):
        p=5;n=p**3;x=sp.Symbol('x');roots=[1,5,n,n//5]
        P=list(map(int,sp.Poly(sp.prod(x-v for v in roots),x).all_coeffs()))
        self.assertEqual(P,polynomial(p,sum(roots),sum(v*v for v in roots)))
        from itertools import combinations
        w=[a*b//p for a,b in combinations(roots,2)];w.remove(p*p)
        self.assertEqual(primitive_wedge_polynomial(p,P),list(map(int,sp.Poly(sp.prod(x-v for v in w),x).all_coeffs())))

    def test_direct_quotient_control(self):
        # Brute projective quotient points over F5, including its boundary.
        p=5;z=Q(-1,8);F=Field(p);a=F.const(1/z)
        count=0
        for i in range(7):
            for tail in product(range(p),repeat=6-i):
                v=(0,)*i+(1,)+tail;ys=v[:6];Z=v[6]
                from math import prod
                if (sum(ys)-6*Z)%p==0 and (prod(ys)-a*Z**6)%p==0:count+=1
        self.assertEqual(quotient_trace(F,z),count-sum(p**i for i in range(5)))

    def test_certificate(self):
        c=certificate();r=c['witnesses'];self.assertEqual(len(r),6)
        self.assertTrue(all(v['comparison_sign']==1 for v in r))
        self.assertEqual([(v['p'],v['r'],v['spin_trace'],v['spin_square_trace']) for v in r],[(13,2,-36,-5152),(13,7,-36,-5152),(31,14,243,-67927),(31,20,-243,-67927),(31,14,243,-67927),(31,20,-243,-67927)])
        self.assertEqual([v['dwork_traces'] for v in c['independent_controls']],[[11,481],[-5,1187],[-95,2645],[79,56369],[179,192079]])
        self.assertEqual(c['ordinary_hodge_rank'],'unknown: 0 or 1')

if __name__=='__main__':unittest.main()
