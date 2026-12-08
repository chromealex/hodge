import unittest
from itertools import product
from fractions import Fraction as Q
from invariant_periods import I, SCALE
from spin_height import bound, best_bounds, shortest_squared, strengthen
from spin_period_coordinates import interval_projectors, projector
from sympy import Matrix


class SpinHeightTests(unittest.TestCase):
    def test_shortest_vector_needs_combination(self):
        self.assertEqual(shortest_squared([[2,1],[3,1]])[0],1)

    def test_shortest_vector_matches_small_exhaustive_controls(self):
        for basis in ([[3,1],[1,2]], [[3,1,0],[1,2,0],[0,1,2]],
                      [[2,0,1],[0,3,1],[1,1,2]], [[2,0],[0,3]]):
            n=len(basis)
            brute=min(sum(sum(c[i]*basis[i][j] for i in range(n))**2 for j in range(n))
                      for c in product(range(-4,5),repeat=n) if any(c))
            self.assertEqual(shortest_squared(basis)[0],brute)

    def test_rational_line_not_excluded(self):
        # A known integer vector of height seven with four exact ratios.
        ratios=[I(Q(k,7)) for k in (7,3,-2,1,4)]
        for size in (2,3,4):
            w=bound(ratios,tuple(range(1,size+1)),10**10)
            self.assertLessEqual(w['excluded_integer_height'],6)
            self.assertLessEqual(strengthen(w)['excluded_integer_height'],6)

    def test_interval_fermat_projectors(self):
        c=[1,0,1,0,1]
        d,p,q=interval_projectors([I(v) for v in c]); self.assertLessEqual(d.lo,16*SCALE)
        self.assertGreaterEqual(d.hi,16*SCALE)
        for exact,intervals in zip(projector(c),(p,q)):
            for i,j in product(range(4),repeat=2):
                x=Q(str(exact[i,j])); lo,hi=intervals[i][j].fractions()
                self.assertLessEqual(lo,x); self.assertLessEqual(x,hi)

    def test_strict_bound_and_certificate(self):
        ratios=[I(1),I(Q(1,7)),I(Q(2,7)),I(Q(3,7)),I(Q(4,7))]
        for w in best_bounds(ratios,0):
            h=w['excluded_integer_height']; e=1+sum(Q(x)**2 for x in w['errors']); s=w['shortest_squared']
            self.assertLess(h*h*e,s); self.assertGreaterEqual((h+1)**2*e,s)
            self.assertEqual(abs(Matrix(w['unimodular_transform']).det()),1)


if __name__=='__main__': unittest.main()
