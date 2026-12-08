import unittest
from fractions import Fraction as Q
from spin_real import certificate,reduced_ratios
from invariant_periods import C

class SpinRealTests(unittest.TestCase):
    def test_exact_reflection(self):
        bounds=certificate()
        self.assertEqual(len(bounds),4)

    def test_reduced_kernel(self):
        periods=[[C(r,i) for r,i in zip((1,0,0,-7,0),(0,0,0,-3,1))],
                 [C(r,i) for r,i in zip((0,1,0,-2,0),(0,0,1,-2,1))]]
        pivot,ratios=reduced_ratios(periods)
        v=(7,2,-1,1,3)
        self.assertEqual(pivot,0)
        for a,b in zip(v,ratios):
            lo,hi=b.fractions()
            self.assertLessEqual(lo,Q(a,v[pivot]))
            self.assertGreaterEqual(hi,Q(a,v[pivot]))

if __name__=="__main__":
    unittest.main()
