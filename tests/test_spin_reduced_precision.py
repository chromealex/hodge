import unittest
from fractions import Fraction as Q
import invariant_periods as ip
from spin_reduced_precision import precision,gamma_bounds,initial,step,kernel,search_height


class ReducedPrecisionTests(unittest.TestCase):
    def test_precision_restored_on_error(self):
        old=ip.SCALE
        with self.assertRaises(RuntimeError):
            with precision(120):
                self.assertEqual(ip.SCALE,10**120)
                raise RuntimeError('control')
        self.assertEqual(ip.SCALE,old)

    def test_gamma_enclosure(self):
        with precision(180):
            for k in range(1,6):
                lo,hi=gamma_bounds(k)
                self.assertTrue(0<lo<hi and hi-lo<Q(1,10**250))
                old=ip.gamma_sixth(k)
                a,b=old.fractions()
                self.assertLessEqual(a,lo)
                self.assertLessEqual(hi,b)

    def test_three_column_step_matches_full_step(self):
        with precision(180):
            z,square=ip.FIBERS[0],ip.SQUARES[0]
            jet=initial(square); c=ip.C(); h=ip.C(Q(1,ip.GRID))
            small,M=step(jet,c,h,z,24)
            large,N=ip.step([row+[ip.C(),ip.C()] for row in jet],c,h,z,24)
            self.assertEqual(M,N)
            for a,b in zip(small,large):
                for x,y in zip(a,b):
                    self.assertEqual((x.r.lo,x.r.hi,x.i.lo,x.i.hi),(y.r.lo,y.r.hi,y.i.lo,y.i.hi))

    def test_rational_kernel_and_height(self):
        with precision(100):
            C=ip.C
            periods=[[C(1,0),C(-7,-3),C(0,1)], [C(),C(),C()]]
            p,ratios,count=kernel(periods)
            self.assertEqual(p,0)
            self.assertGreater(count,0)
            c=(7,2,-1,1,3)
            for v,r in zip(c,ratios):
                lo,hi=r.fractions(); self.assertLessEqual(lo,Q(v,7)); self.assertLessEqual(Q(v,7),hi)
            self.assertLess(search_height(ratios,p)['excluded_integer_height'],7)


if __name__=='__main__': unittest.main()
