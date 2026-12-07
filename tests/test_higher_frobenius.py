"""Independent checks of finite-field counts and exhaustive candidate bounds."""
import unittest
from fractions import Fraction
from itertools import product
import numpy as np
import sympy as sp
from frobenius import CounterEngine, certificate as old_certificate, group, canon
from higher_frobenius import (Field,TwistedCounter,FIBERS,certificate,combine,witness,
                              candidate_polynomials,tate_root_count,cyclotomic_list)


def slow_count(F,z,base,e):
    """No canonicalization or cube scaling; enumerate all triple histograms."""
    q=F.q
    coeff=[int(F.mul[a,F.pows[j]]) for a,j in zip(base,e)]
    k=int(F.mul[6%F.p,F.pows[sum(e)//6]])
    assert F.mul[F.power(k,6),1]  # nonzero coefficient
    def triple(cs):
        a,b,c=(F.mul[u,F.sixth] for u in cs)
        s=F.add[a[:,None],b[None,:]];u=F.mul
        h=np.zeros(q*q,dtype=np.int64)
        for i in range(q):
            h+=np.bincount((F.mul[u,i]*q+F.add[s,c[i]]).ravel(),minlength=q*q)
        return h.reshape(q,q)
    A,B=triple(coeff[:3]),triple(coeff[3:])
    N=0;rows=np.arange(q)[:,None]
    for i in range(q):
        target=F.mul[F.mul[k,i],:]
        N+=int((A[i,None,:]*B[rows,F.add[target[:,None],F.neg[None,:]]]).sum(dtype=np.int64))
    assert (N-1)%(q-1)==0
    return (N-1)//(q-1)

class HigherFrobeniusTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):cls.data=certificate()

    def test_field_and_roots(self):
        for p in (13,31):
            f=Field(p);g=Field(p,2,root=f.root)
            self.assertEqual(g.root,f.root)
            self.assertEqual(len(g.logs),p*p-1)
            self.assertEqual(g.power(p,2),g.nonsquare)
            for i,j in product(range(p),repeat=2):
                self.assertEqual(g.mul[i,j],i*j%p)
                self.assertEqual(g.add[i,j],(i+j)%p)
            for i in range(1,g.q):self.assertEqual(g.power(i,g.q-1),1)
        for p,d in ((12,2),(11,2),(13,3),(61,2)):
            with self.assertRaises(ValueError):Field(p,d)

    def test_prime_counts_match_previous_engine(self):
        f=Field(13);new=TwistedCounter(f,12);old=CounterEngine(13,2)
        for e in sorted({canon(e) for e in group()}):self.assertEqual(new.count(e),old.count(e))
        # Same actual model need not exist in standard t-form over F_p.
        z=8;new=TwistedCounter(f,z)
        for e in ((0,)*6,(0,0,0,1,1,4),(1,1,1,1,0,2)):
            self.assertEqual(new.count(e),slow_count(f,z,new.base,e))

    def test_extension_counts_without_scaling(self):
        f=Field(13);g=Field(13,2,root=f.root)
        for z,e in ((12,(0,0,0,1,1,4)),(8,(1,1,1,1,0,2)),(8,(0,)*6)):
            a=TwistedCounter(g,z)
            self.assertEqual(a.count(e),slow_count(g,z,a.base,e))

    def test_exhaustive_polynomials_and_positive_controls(self):
        for p,T,S,expected in ((31,-310,-2227598,[1,310,1161849,286291510,852891037441]),
                               (37,-518,2395750,[1,518,-1063713,970815398,3512479453921]),
                               (13,234,-28730,[1,-234,41743,-6683274,815730721])):
            a=list(candidate_polynomials(p,4,(T,0),(S,0)))
            self.assertEqual(a,[tuple((i,0) for i in expected)])
            self.assertEqual(tate_root_count(p,a[0]),0)
        # All roots of (x-p^2)*(x^4+p^8) are normalized roots of unity.
        p=13;positive=((1,0),(-p*p,0),(0,0),(0,0),(p**8,0),(-p**10,0))
        self.assertIn(positive,list(candidate_polynomials(p,5,(p*p,0),(p**4,0))))
        self.assertEqual(tate_root_count(p,positive),5)
        self.assertEqual(len(cyclotomic_list(10)),20)
        with self.assertRaises(ValueError):list(candidate_polynomials(13,4,(1,0),(0,0)))

    def test_full_witnesses_and_bounds(self):
        for i,r in enumerate(self.data):
            s=r['summary'];self.assertEqual(s['excluded_arithmetic_capacity'],430)
            self.assertEqual(s['arithmetic_algebraic_upper_bound'],1321)
            self.assertEqual(s['conditional_combined_algebraic_upper_bound'],(1201,1291)[i])
            self.assertEqual(s['if_hodge_conjecture_and_prior_arguments_hold_rank_bounds'],((1200,1201),(1290,1291))[i])
            self.assertEqual([x['blocks'] for x in s['mixed'] if x['algebraic_capacity']==0],[15,120,240,20])
            self.assertTrue(all(v['twists']==[14,14] for v in r['reductions']))
        # Previous independent prime-field traces, all mixed blocks, same root convention.
        old=old_certificate(13,2)
        new=self.data[0]['reductions'][0]
        for row in new['orbits']:
            r=next(v for v in old['orbits'] if tuple(v['representative'])==row['representative'])
            self.assertEqual(tuple(r['trace']),row['trace'])

if __name__=='__main__':unittest.main()
