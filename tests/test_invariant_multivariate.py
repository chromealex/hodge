import unittest
from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations_with_replacement, permutations
from math import factorial, prod
from random import Random
import sympy as sp
from invariant_deformations import T,add,character,tangent_kernel,quotient,quadratic_supports
from invariant_prolongation import X,Y,Z
from invariant_multivariate import (ZERO,neg,chadd,normal_basis,normal_gradient,cubic_terms,quartic_terms,
    diagonal_symmetries,quartic_syzygies,pair_obstructions,normalized_pair_polynomials,weight_matching,certificate)


# Independent numerical-exact reduction: choose the last eligible coordinate
# rather than the first, and reduce directly over Q at a smooth rational t.
@lru_cache(None)
def direct_residue(m):
    t=Q(2);k=sum(m)//6
    if len(set(m))==1:return (Q(0),Q(0),Q(1),Q(2,7)/t,Q(3,11)/t**2)[k]
    i=max(i for i,v in enumerate(m) if v>=6)
    a=tuple(v+1-6*(j==i) for j,v in enumerate(m))
    b=tuple(v-6*(j==i) for j,v in enumerate(m))
    return t*direct_residue(a)+Q(m[i]-5,6*k)*direct_residue(b)


def evaluate(p):return Q(p.subs({T:2,X:sp.Rational(2,7),Y:sp.Rational(3,11)}))


class InvariantMultivariateTest(unittest.TestCase):
    def test_exact_cubic_and_normal_hessian(self):
        K=tangent_kernel();cs=list(map(character,K));ns,hs=normal_basis()
        self.assertEqual(len(ns),306)
        self.assertEqual(set(ns),{character(m) for m in quotient(6)[1] if m not in K})
        for c,n in ns.items():
            self.assertEqual(evaluate(hs[c]),2*direct_residue(add(n,ns[neg(c)])))
            self.assertNotEqual(evaluate(hs[c]),0)
        for c,rows in normal_gradient().items():
            for (i,j),q in rows.items():
                self.assertEqual(chadd(chadd(cs[i],cs[j]),c),ZERO)
                self.assertEqual(evaluate(q),-(3 if i==j else 6)*direct_residue(add(add(K[i],K[j]),ns[c])))
        direct={}
        for tr in combinations_with_replacement(range(len(K)),3):
            if chadd(chadd(cs[tr[0]],cs[tr[1]]),cs[tr[2]])!=ZERO:continue
            self.assertEqual(len(set(tr)),3)
            direct[tr]=-6*direct_residue(add(add(K[tr[0]],K[tr[1]]),K[tr[2]]))
        self.assertEqual(len(direct),280)
        self.assertEqual(direct,{tr:evaluate(c) for tr,c in cubic_terms().items()})

    def test_quartic_against_ordered_partition_expansion(self):
        K=tangent_kernel();cs=list(map(character,K));ns,hs=normal_basis();raw,g=quartic_terms()
        self.assertEqual(len(raw),7350);self.assertEqual(len(g),7350)
        # Every repeated-index quartic, and a deterministic sample of distinct
        # quadruples. Independently expand the original ordered cubic products.
        repeated=[m for m in g if len(set(m))<4]
        distinct=[m for m in g if len(set(m))==4]
        self.assertEqual(len(repeated),240);self.assertEqual(len(distinct),7110)
        for tr in repeated+Random(46).sample(distinct,200):
            r=Q(24,prod(factorial(n) for n in Counter(tr).values()))*direct_residue(tuple(sum(K[i][j] for i in tr) for j in range(6)))
            self.assertEqual(evaluate(raw[tr]),r)
            for i,j,k,l in set(permutations(tr)):
                c=neg(chadd(cs[i],cs[j]));d=neg(c)
                if c not in ns:continue
                a=direct_residue(add(add(K[i],K[j]),ns[c]))
                b=direct_residue(add(add(K[k],K[l]),ns[d]))
                h=2*direct_residue(add(ns[c],ns[d]))
                r-=Q(9,2)*a*b/h
            self.assertEqual(evaluate(g[tr]),r)

    def test_diagonal_syzygies(self):
        W=diagonal_symmetries();tri=cubic_terms();_,g=quartic_terms()
        self.assertEqual(W.shape,(120,5));self.assertEqual(W.rank(),5)
        self.assertTrue(all(sum(W[i,j] for i in m)==0 for m in tri for j in range(5)))
        for j,q in enumerate(quartic_syzygies()):
            expected={m:sp.expand(sum(W[i,j] for i in m)*v) for m,v in g.items() if sum(W[i,j] for i in m)}
            self.assertEqual(q,expected);self.assertEqual(len(q),3300)
        # Independently rule out any other diagonal weights, modulo a prime:
        # a rank >=115 mod p is also a rational rank >=115.
        basis={};p=101
        for m in tri:
            row=[int(i in m) for i in range(120)]
            for i,v in basis.items():
                if row[i]:row=[(x-row[i]*y)%p for x,y in zip(row,v)]
            lead=next((i for i,x in enumerate(row) if x),None)
            if lead is not None:basis[lead]=[x*pow(row[lead],-1,p)%p for x in row]
        self.assertEqual(len(basis),115)

    def test_pair_planes(self):
        groups=pair_obstructions();K=tangent_kernel();_,g=quartic_terms();tri=cubic_terms()
        self.assertEqual({k:len(v) for k,v in groups.items()},{(0,0,0,3,3,6):60,(0,0,3,3,3,3):180})
        for rows in groups.values():
            for i,j,c in rows:
                self.assertTrue(all(len(set(m)&{i,j})<2 for m in tri))
                self.assertEqual({m:v for m,v in g.items() if set(m)<={i,j}},{(i,i,j,j):c})
        a,b=normalized_pair_polynomials()
        self.assertEqual(sp.expand(a[3]+(972*X**2+360*X-432*Y+47)/72),0)
        self.assertEqual(sp.expand(b[3]+(324*X**2*Z+648*X**2+36*X*Z-432*Y*Z+11*Z)/72),0)
        self.assertEqual((a[2],b[2]),(2,-4))

    def test_weight_order_matching(self):
        r=weight_matching();w=r['weights'];q=quadratic_supports()
        self.assertTrue(all(x>0 for x in w));self.assertEqual(len(r['matching']),35)
        self.assertEqual(len({i for e in r['matching'] for i in e}),70)
        for row,lead in zip(q,r['leading_pairs']):
            self.assertTrue(all(lead==(i,j) or sum(w[k] for k in lead)>w[i]+w[j] for i,j,_ in row))
        self.assertTrue(set(r['matching'])<=set(r['leading_pairs']))
        self.assertEqual(r['dimension_upper_bound'],85)

    def test_complete_interval_certificate(self):
        r=certificate();self.assertEqual(r['quartic_sha256'],'708bae89127f4a7b635a626cfd62bb42c4180a5cfbd1fc7ef39dffefad677ea3')
        expected=[(('0.0481943','0.0481947'),('-2.578388','-2.578372')),
                  (('0.1417543882437','0.1417543882439'),('-0.3214837569872','-0.3214837569870'))]
        for row,intervals in zip(r['fiber_obstructions'],expected):
            self.assertEqual(row['mixed_pairs_excluded'],240);self.assertEqual(row['majorant'],4)
            self.assertTrue(row['cubic_coefficients_nonzero'])
            for a,(lo,hi) in zip(row['pair_coefficients'],intervals):
                m,M=a['normalized_coefficient']['real_scaled'];s=row['scale']
                self.assertLessEqual(Q(lo)*s,m);self.assertLessEqual(M,Q(hi)*s)
                self.assertLessEqual(m,M);self.assertTrue(m>0 or M<0)
        self.assertEqual(r['unrestricted_hodge_rank'],'unknown: 0 or 1')

if __name__=='__main__':unittest.main()
