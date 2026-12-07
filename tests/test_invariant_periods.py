import unittest
from fractions import Fraction as Q
from itertools import product
from math import comb
from invariant_periods import (I,C,SCALE,GRID,FIBERS,SQUARES,initial,step,
                               gamma_sixth,line_ratios,simplest,certificate,lattice_bound)


class InvariantPeriodsTest(unittest.TestCase):
    def test_outward_rounding(self):
        for a,b in product([Q(-7,3),Q(-1,17),Q(1,13),Q(5,2)],repeat=2):
            for interval,exact in ((I(a)+I(b),a+b),(I(a)*I(b),a*b),
                                   (I(a)/I(b),a/b),(I(a).square(),a*a)):
                lo,hi=interval.fractions()
                self.assertLessEqual(lo,exact);self.assertLessEqual(exact,hi)
        lo,hi=I(3).sqrt().fractions()
        self.assertLessEqual(lo*lo,3);self.assertGreaterEqual(hi*hi,3)

    def test_gamma_and_fermat_positive_control(self):
        # Machin's identity gives independent pi bounds with alternating series.
        def arctan_bounds(x):
            s=sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(100))
            return I(I(s).lo,I(s+x**201/201).hi)
        pi=arctan_bounds(Q(1,5)).scale(16)-arctan_bounds(Q(1,239)).scale(4)
        for a,b in ((gamma_sixth(3).square(),pi),
                    (gamma_sixth(1)*gamma_sixth(5),pi.scale(2)),
                    (gamma_sixth(2)*gamma_sixth(4)*I(3).sqrt(),pi.scale(2))):
            self.assertLessEqual(max(a.lo,b.lo),min(a.hi,b.hi))
        for j in range(1,6):self.assertLess(gamma_sixth(j).hi-gamma_sixth(j).lo,10**8)
        # At Fermat the character n=2 is rational; the kernel must contain it.
        rows=initial(Q(1));pivot,ratios=line_ratios(rows[:2]);expected=(1,0,1,0,1)
        self.assertEqual(expected[pivot],1)
        for a,b in zip(ratios,expected):
            lo,hi=a.fractions();self.assertLessEqual(lo,b);self.assertLessEqual(b,hi)

    def test_local_step_against_independent_origin_series(self):
        # Frobenius solution normalized by f(0)=1 and f^(1..4)(0)=0.
        z=Q(2);h=Q(1,GRID);jet=[[C(int(k==0)) for _ in range(5)] for k in range(5)]
        out,M=step(jet,C(),C(h),z,60)
        a=Q(1);sums=[Q(1),Q(0),Q(0),Q(0),Q(0)];r=z*h**6
        for m in range(1,21):
            n=6*(m-1)
            den=1
            for i in range(2,7):den*=n+i
            a*=r*Q((n+1)**5,den)
            for k in range(5):sums[k]+=a*comb(6*m,k)
        # All coefficients are positive and ratios <=r. For derivatives
        # beyond n=120 the ratio of successive nonzero terms is <=2r.
        for k in range(5):
            tail=2*a*r*comb(126,k)
            lo,hi=out[k][0].r.fractions()
            self.assertLessEqual(lo,sums[k]);self.assertGreaterEqual(hi,sums[k]+tail)
            self.assertTrue(out[k][0].i.lo<=0<=out[k][0].i.hi)

    def test_minimum_denominator_and_lattice_control(self):
        for i,j in product(range(-12,13),repeat=2):
            if i>j:continue
            lo,hi=Q(i,13),Q(j,17)
            if lo>hi:continue
            a=simplest(lo,hi);self.assertLessEqual(lo,a);self.assertLessEqual(a,hi)
            for d in range(1,a.denominator):
                self.assertGreater(-((-lo.numerator*d)//lo.denominator),(hi.numerator*d)//hi.denominator)
        # A known rational line with common denominator 7 cannot be excluded at H=7.
        out=lattice_bound([I(Q(2,7)),I(Q(3,7))],(0,1),10**20)
        self.assertLess(out['excluded_integer_height'],7)

    def test_full_certificate(self):
        rows=certificate();self.assertEqual([r['z'] for r in rows],['1331/8','125/27'])
        self.assertEqual([r['single_ratio_excluded_integer_height'] for r in rows],
                         [3993648499004792,5031170393343967188])
        self.assertEqual([r['simultaneous_lattice_bound']['excluded_integer_height'] for r in rows],
                         [100489833687045723131,1723726728461758485592216])
        self.assertTrue(all(r['max_majorant']==4 and r['path_steps']==80 and r['pivot']==0 and
                            r['unrestricted_rational_hodge_rank']=='unknown' for r in rows))


if __name__=='__main__':unittest.main()
