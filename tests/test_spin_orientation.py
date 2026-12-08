import unittest
import numpy as np
from spin_orientation import cubic_field_7,purity_signs,third_trace_sign,squareclass_candidates,certificate

class SpinOrientationTest(unittest.TestCase):
    def test_cubic_field(self):
        F=cubic_field_7();x=F.x
        self.assertTrue(np.all(F.mul[x[1:],F.inv[1:]]==1))
        self.assertEqual(F.mul[F.mul[7,7],7],2)
        for a,b in ((1,2),(4,7),(48,213),(342,342)):
            self.assertTrue(np.all(F.mul[a,F.add[b,x]]==F.add[F.mul[a,b],F.mul[a,x]]))
    def test_sign_filters(self):
        self.assertEqual(purity_signs(7,-5,1187),[-1,1])
        self.assertEqual(purity_signs(13,79,56369),[1])
        self.assertEqual(purity_signs(17,179,192079),[1])
        self.assertEqual(third_trace_sign(7,-5,1187,-94247),(1,'-581','-28469'))
        with self.assertRaises(ValueError):third_trace_sign(7,1,1,0)
        self.assertEqual(squareclass_candidates([(13,1),(17,1)]),[-1,1])
        self.assertEqual(squareclass_candidates([(7,1),(13,1),(17,1)]),[1])
    def test_independent_anchor(self):
        c=certificate();self.assertEqual([r['traces'] for r in c['witnesses']],[[-5,1187,-94247],[79,56369],[179,192079]])
        self.assertEqual([r['determinant'] for r in c['witnesses']],[1,1,1]);self.assertEqual(c['unramified_squareclasses'],[1])
if __name__=='__main__':unittest.main()
