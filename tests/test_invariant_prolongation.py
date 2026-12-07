import unittest
from fractions import Fraction as Q
from itertools import product
import sympy as sp
from invariant_deformations import T,E,character,quotient,tangent_kernel
from invariant_periods import C,SCALE
from invariant_prolongation import (U,B,C3,D,X,Y,Z,fixed_slice,higher_eta,residue,
    potential,effective,eval_rational,certificate)


class InvariantProlongationTest(unittest.TestCase):
    def test_fixed_slice_and_kernel(self):
        rows=fixed_slice();a=tangent_kernel()[0];chi=character(a)
        H=[e for e in product(range(6),repeat=5) if sum(e[i]*chi[i] for i in range(5))%6==0]
        # The restricted characters use the first five exponents, with
        # the sixth group exponent determined by their negative sum.
        self.assertEqual(len(H),6**4)
        fixed=[m for m in quotient(6)[1] if all(sum(x*y for x,y in zip(character(m),e))%6==0 for e in H)]
        self.assertEqual(set(fixed),{m for row in rows for m in row})
        self.assertEqual(set(fixed)&set(tangent_kernel()),{a})
        self.assertEqual([len(r) for r in rows],[1,1,1,1,1,0])

    def test_higher_pf_and_reduction(self):
        es=higher_eta();f=sp.Function('f')(T)
        theta=lambda expr:T*sp.diff(expr,T)
        lhs=f;rhs=f
        for k in range(5):
            lhs=theta(lhs)-k*lhs;rhs=theta(rhs)+rhs
        eq=sp.expand(lhs-T**6*rhs)
        f5=sp.solve(eq,sp.diff(f,T,5))[0]
        subst={sp.diff(f,T,k):6**k*sp.factorial(k)*E[k] for k in range(5)}
        self.assertEqual(sp.cancel(f5.subs(subst)/(6**5*sp.factorial(5))-es[5]),0)
        self.assertEqual(sp.cancel((sp.diff(es[5],T)+sum(sp.diff(es[5],e)*6*(k+1)*es[k+1] for k,e in enumerate(E)))/36-es[6]),0)
        self.assertEqual(residue((5,)*6),es[5]);self.assertEqual(residue((6,)*6),es[6])
        for m in ((0,0,0,6,12,18),(0,0,0,8,14,8),(0,0,0,0,0,36)):
            # Only invariant examples are eligible; changing the reduction
            # coordinate must not change the answer.
            if len({v%6 for v in m})!=1:continue
            k=sum(m)//6
            for i,v in enumerate(m):
                if v<6:continue
                a=tuple(w+1-6*(j==i) for j,w in enumerate(m));b=tuple(w-6*(j==i) for j,w in enumerate(m))
                self.assertEqual(sp.cancel(residue(m)-T*residue(a)-sp.Rational(v-5,6*k)*residue(b)),0)
        with self.assertRaises(ValueError):residue((1,2,3,0,0,0))

    def test_exact_potential_and_elimination(self):
        f=potential();p=sp.Poly(f,U,B,C3,D)
        self.assertEqual(len(p.terms()),9)
        self.assertTrue(all(sum((i+1)*v for i,v in enumerate(m))==6 for m,_ in p.terms()))
        self.assertEqual(p.coeff_monomial(B*D),2)
        self.assertEqual(p.coeff_monomial(C3**2),1)
        self.assertEqual(p.coeff_monomial(U**2*D),-3*X-1)
        b,c,g=effective()
        self.assertEqual(sp.expand(b-(3*X+1)/2),0)
        self.assertEqual(sp.expand(c-(9*X**2/2+5*X/3-2*Y+sp.Rational(47,216))),0)
        self.assertEqual(sp.cancel(sp.diff(f,D).subs({U:1,B:b})),0)
        self.assertEqual(sp.cancel(sp.diff(f,C3).subs({U:1,B:b,C3:c})),0)
        self.assertEqual(sp.cancel(g-f.subs({U:1,B:b,C3:c,D:0})),0)
        for x,y,z in ((0,0,2),(sp.Rational(2,7),sp.Rational(1,11),sp.Rational(7,3))):
            v=eval_rational(g,C(Q(x)),C(Q(y)),Q(z));exact=Q(g.subs({X:x,Y:y,Z:z}))*SCALE
            self.assertLessEqual(v.r.lo,exact);self.assertGreaterEqual(v.r.hi,exact)
            self.assertLessEqual(v.i.lo,0);self.assertGreaterEqual(v.i.hi,0)

    def test_certified_fibers(self):
        r=certificate();self.assertEqual(r['weight_six_terms'],9)
        expected=[(Q('-0.00017235'),Q('-0.00017216')),(Q('-0.000641521'),Q('-0.000641520'))]
        for f,(lo,hi) in zip(r['fibers'],expected):
            a,b=f['normalized_sixth_coefficient']['real_scaled']
            self.assertLessEqual(lo*SCALE,a);self.assertLessEqual(b,hi*SCALE)
            self.assertLessEqual(a,b);self.assertLess(b,0)
            self.assertTrue(f['quadratic_A_nonzero']);self.assertTrue(f['quadratic_B_nonzero'])
            self.assertTrue(f['symmetric_hodge_germ_isolated'])
            self.assertEqual(f['unrestricted_hodge_rank'],'unknown: 0 or 1')
            self.assertEqual(f['max_majorant'],4)

if __name__=='__main__':unittest.main()
