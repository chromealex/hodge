import unittest
import sympy as sp
from spin_lift import Q,J,x, data, certificate, hodge_weights, centralizer_dimension

class SpinLiftTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):cls.d=data()
    def test_witt_split(self):
        a,b,c,d,es,*_=self.d
        self.assertEqual(d,sp.Rational(2592,121))
        self.assertEqual(c.T*Q*c/d,sp.Matrix([[0,0,0,0,1],[0,0,0,1,0],[0,0,2,0,0],[0,1,0,0,0],[1,0,0,0,0]]))
    def test_spin_intertwining(self):
        a,b,c,d,es,sa,sb,ma,mb,*_=self.d
        self.assertEqual((ma,mb),(3,1))
        for g,s,m in ((a,sa,ma),(b,sb,mb)):
            self.assertEqual(s.T*J*s,m*J)
            r=c.inv()*g*c
            for i,e in enumerate(es):
                self.assertEqual(s*e*s.inv(),sum((r[j,i]*es[j] for j in range(5)),sp.zeros(4)))
    def test_local_monodromies(self):
        a,b,c,d,es,sa,sb,*_=self.d
        self.assertEqual(sa**6,-27*sp.eye(4));self.assertEqual((sb-sp.eye(4))**4,sp.zeros(4))
        self.assertNotEqual((sb-sp.eye(4))**3,sp.zeros(4))
        self.assertEqual((sa.inv()*sb)**2,sp.eye(4)/3)
        self.assertEqual(sp.factor(sa.charpoly(x).as_expr()),(x*x+3)*(x*x+3*x+3))
    def test_endomorphism_controls(self):
        es=self.d[4]
        for v,d in [((0,0,1,0,0),1),((1,0,0,0,2),2),((1,0,0,0,-1),-1),((1,0,0,0,0),0)]:
            e=sum((a*b for a,b in zip(v,es)),sp.zeros(4));self.assertEqual(e*e,d*sp.eye(4))
            self.assertEqual(e.charpoly(x).as_expr(),sp.expand((x*x-d)**2))
            self.assertEqual(e.T*J,J*e)
    def test_rigidity_and_hodge_weights(self):
        r=certificate();self.assertEqual(r['orthogonal_centralizers'],[2,2,6]);self.assertEqual(r['symplectic_centralizers'],[2,2,6]);self.assertEqual(r['rigidity_index'],0)
        self.assertEqual(hodge_weights()['orthogonal_adjoint_p_indices'],{-3:1,-2:1,-1:2,0:2,1:2,2:1,3:1})
        self.assertTrue(hodge_weights()['abelian_type_adjoint_obstruction']);self.assertFalse(r['betti_to_etale_comparison_proved'])
if __name__=='__main__':unittest.main()
