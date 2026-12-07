import unittest
from itertools import product
import sympy as sp
from higher_frobenius import Field, FIBERS
from invariant_block import (boundary_count, quotient_count, quotient_trace, real_weil_candidates,
                             squarefree, local_class, obstruction, certificate)


class InvariantBlockTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows=certificate(verify_twists=True)

    def test_direct_quotient_counts(self):
        p=7;F=Field(p)
        boundary=0
        for i in range(6):
            for tail in product(range(p),repeat=5-i):
                v=(0,)*i+(1,)+tail
                boundary+=sum(v)%p==0 and 0 in v
        self.assertEqual(boundary,boundary_count(p))
        for z in (2,3,6):
            target=pow(z,-1,p);torus=0
            for a in product(range(1,p),repeat=5):
                u=1
                for x in a:u=u*x%p
                v=target*pow(u,-1,p)%p
                torus+=(sum(a)+v)%p==6%p
            self.assertEqual(quotient_count(F,z),torus+boundary)

    def test_exact_polynomials(self):
        expected={("1331/8",31):(1087,1456787,1,[1,-126,-258695,-116363646,852891037441],193),
                  ("1331/8",43):(-1653,15348437,-1,[1,-196,-5945610,-670084996,11688200277601],282),
                  ("125/27",13):(79,56369,1,[1,90,-9854,2570490,815730721],166),
                  ("125/27",31):(1087,1456787,1,[1,-126,-258695,-116363646,852891037441],193)}
        for r in self.rows:
            for w in r['witnesses']:
                self.assertEqual(len(w['candidates']),1)
                c=w['candidates'][0]
                self.assertEqual((w['trace'],w['trace2'],c['sign'],c['quartic'],c['complement_determinant_squareclass']),expected[(r['z'],w['p'])])
                self.assertEqual(c['tate_roots'],1)
        # Do not silently force a unique sign or a one-dimensional Tate space.
        self.assertTrue(any(c['tate_roots']==3 for c in real_weil_candidates(13,-6,59186)))

    def test_local_discriminants(self):
        self.assertEqual(local_class(193,193),(1,1))
        self.assertEqual(local_class(282,193),(0,-1))
        self.assertEqual(local_class(166,193),(0,1))
        self.assertEqual(squarefree(-12),-3)
        for r in self.rows:
            self.assertTrue(r['obstruction']['disjoint'])
            self.assertEqual(r['invariant_algebraic_rank'],0)
            self.assertEqual(r['invariant_rational_hodge_rank'],'unknown: 0 or 1')
            a,b=r['witnesses']
            with self.assertRaises(ValueError):obstruction(a,b,a['p'])
            with self.assertRaises(ValueError):obstruction(a,a)

    def test_skew_form_identity(self):
        # Explicit isometry for a nonsquare diagonal form; no numerical eigenvalues.
        Q=sp.diag(2,3,5,7)
        A=sp.Matrix([[0,3,0,0],[-2,0,0,0],[0,0,0,7],[0,0,-5,0]])
        I=sp.eye(4);F=(I-A)*(I+A).inv()
        self.assertEqual(F.T*Q*F,Q)
        S=Q*(F-F.inv())
        self.assertEqual(S.T,-S)
        pf=S[0,1]*S[2,3]-S[0,2]*S[1,3]+S[0,3]*S[1,2]
        self.assertEqual(S.det(),pf**2)
        self.assertEqual(Q.det()*(F-I).det()*(F+I).det(),pf**2)

    def test_all_ambiguous_candidates_preserved(self):
        # Synthetic rank-five all-Tate polynomial: no false obstruction.
        p=13;n=p*p
        a=real_weil_candidates(p,5*n,5*n*n)
        self.assertEqual(len(a),1);self.assertEqual(a[0]['tate_roots'],5)
        w={'z':'x','p':13,'candidates':a}
        with self.assertRaises(ValueError):obstruction(w,{'z':'x','p':31,'candidates':a})

if __name__=='__main__':unittest.main()
