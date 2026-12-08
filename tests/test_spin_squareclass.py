import unittest
from fractions import Fraction as Q
from pathlib import Path
import json
import sympy as sp
from spin_squareclass import (norm_interval,sqrt_interval,integral_multiplier,
                              extra_ratio,lattice,replay,squarefree)


class SquareclassTests(unittest.TestCase):
    def test_hyperbolic_form(self):
        G=sp.Matrix([[1,-1,0],[-1,3,-1],[0,-1,-13]])
        M=sp.Matrix([[5,1,5],[2,-2,5],[1,-1,1]])
        self.assertEqual(M.det(),18)
        self.assertEqual(M.T*G*M,sp.Matrix([[0,18,0],[18,0,0],[0,0,27]]))

    def test_denominator(self):
        self.assertEqual([integral_multiplier(D) for D in (1,2,3,10,33)],[1,1,3,1,3])
        self.assertFalse(squarefree(12))
        with self.assertRaises(ValueError): integral_multiplier(12)
        # a=1,b=d=0: N=1/3=3*(1/3)^2.
        w=extra_ratio((Q(0),Q(0)),(Q(0),Q(0)),3,10**40)
        self.assertLessEqual(w[0],1)
        self.assertGreaterEqual(w[1],1)

    def test_sqrt_enclosure(self):
        lo,hi=sqrt_interval((Q(2,3),Q(3,4)),10**30)
        self.assertLessEqual(lo*lo,Q(2,3))
        self.assertGreaterEqual(hi*hi,Q(3,4))

    def test_known_split_line_not_excluded(self):
        b,d=(Q(1,2),)*2,(Q(0),)*2
        self.assertEqual(norm_interval(b,d),(Q(1,4),)*2)
        w=extra_ratio(b,d,1,10**40)
        self.assertLessEqual(w[0],Q(1,2))
        self.assertGreaterEqual(w[1],Q(1,2))
        self.assertLess(lattice([b,d,w],10**20)["excluded_integer_height"],2)

    def test_saved_split_certificates(self):
        data=json.loads((Path(__file__).resolve().parents[1]/"docs/stage72-intervals.json").read_text())
        rows=replay(data,[1])
        self.assertEqual([r["squareclass_certificates"][0]["witness"]["excluded_integer_height"]
                          for r in rows],
                         [33173735207144006311692175658840908673387459181808287496751249152611,
                          1563714464046836340096500263607796062389924950182739584342406718515515134])


if __name__=="__main__":
    unittest.main()
