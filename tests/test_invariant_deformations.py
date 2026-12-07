import unittest
from collections import Counter
from itertools import product, permutations
import sympy as sp
from invariant_deformations import (T,E,EXPECTED,compositions,add,character,quotient,
    tangent_kernel,det_laurent,safe_minor,annihilator,invariant_residue,quadratic_supports,
    leading_matching,certificate)


def modular_quotient(degree,p,t):
    """Independent weighted disjoint-set reduction over F_p."""
    monomials=compositions(degree);index={m:i for i,m in enumerate(monomials)}
    parent=list(range(len(monomials)));weights=[1]*len(parent);dead=[False]*len(parent)
    def find(i):
        if parent[i]!=i:
            r,w=find(parent[i]);weights[i]=weights[i]*w%p;parent[i]=r
        return parent[i],weights[i]
    for e in compositions(degree-5):
        for i in range(6):
            a=tuple(v+5*(j==i) for j,v in enumerate(e));b=tuple(v+(j!=i) for j,v in enumerate(e))
            ra,wa=find(index[a]);rb,wb=find(index[b])
            if ra==rb:
                if (wa-t*wb)%p:dead[ra]=True
            else:
                parent[ra]=rb;weights[ra]=t*wb*pow(wa,-1,p)%p;dead[rb]=dead[rb] or dead[ra]
    out={}
    for m,i in index.items():
        r,w=find(i)
        if not dead[r]:out[m]=(r,w)
    return out


class InvariantDeformationsTest(unittest.TestCase):
    def test_jacobian_dimensions_and_relations(self):
        for d,dim in EXPECTED.items():
            g,roots=quotient(d);self.assertEqual(len(roots),dim)
            for e in compositions(d-5):
                for i in range(6):
                    a=tuple(v+5*(j==i) for j,v in enumerate(e));b=tuple(v+(j!=i) for j,v in enumerate(e))
                    self.assertEqual(a in g,b in g)
                    if a in g:self.assertEqual(g[a],(g[b][0],g[b][1]+1))
        self.assertEqual(len(tangent_kernel()),120)
        self.assertEqual(sum(sum(m)==6 for m in product(range(3),repeat=6)),141) # Fermat control

    def test_independent_specializations(self):
        for p,t in ((13,2),(17,2)):
            self.assertNotEqual(pow(t,6,p),1)
            g6=modular_quotient(6,p,t);g18=modular_quotient(18,p,t)
            self.assertEqual(len({r for r,w in g6.values()}),426)
            self.assertEqual(len({r for r,w in g18.values()}),426)
            roots=quotient(6)[1];self.assertEqual(len({g6[m][0] for m in roots}),426)
            images=[g18[add(m,(2,)*6)][0] for m in roots if add(m,(2,)*6) in g18]
            self.assertEqual(len(set(images)),306)
            self.assertEqual(tuple(m for m in roots if add(m,(2,)*6) not in g18),tangent_kernel())

    def test_uniform_minors_and_annihilators(self):
        self.assertTrue(safe_minor(det_laurent(((0,0),(0,6))),2))
        self.assertFalse(safe_minor(det_laurent(((0,0),(0,1))),2))
        self.assertFalse(safe_minor({},1))
        self.assertEqual([annihilator(d)['nullity'] for d in (0,6,12)],[0,0,1])
        self.assertEqual(annihilator(12)['minor_counts'],{1:870,2:395,3:30})

    def test_pole_reduction_and_quadratics(self):
        for m in ((6,6,6,0,0,0),(6,0,6,0,6,0)):
            self.assertEqual(invariant_residue(m),E[0]/1296+7*T*E[1]/216+T*T*E[2]/3+T**3*E[3])
        self.assertEqual(invariant_residue((3,)*6),E[3])
        with self.assertRaises(ValueError):invariant_residue((0,0,0,0,1,5))
        K=tangent_kernel();rows=quadratic_supports()
        for a,row in enumerate(rows):
            self.assertEqual(Counter(k for i,j,k in row),{'A':6,'B':1})
            for i,j,k in row:
                self.assertEqual(tuple(sorted(add(add(K[a],K[i]),K[j]))),(3,)*6 if k=='A' else (0,0,0,6,6,6))
        self.assertEqual(len({(i,j) for row in rows for i,j,k in row}),840)
        # Independent direct enumeration for one fixed test monomial.
        expected={(i,j) for i in range(120) for j in range(i,120)
                  if len({v%6 for v in add(add(K[0],K[i]),K[j])})==1}
        self.assertEqual(expected,{(i,j) for i,j,k in rows[0]})

    def test_lex_certificate(self):
        rows=quadratic_supports()
        for case,seed,count in (('A',209,32),('B',0,40),('AB',330,29)):
            m=leading_matching(rows,case,seed);order=m['variable_order']
            self.assertEqual(sorted(order),list(range(120)))
            # Independently compare full exponent vectors in lex order.
            for row,pair in zip(rows,m['leading_pairs']):
                def key(ij):return tuple(ij.count(v) for v in order)
                self.assertEqual(pair,max(((i,j) for i,j,k in row if k in case),key=key))
            matching=m['disjoint_leading_pairs'];self.assertEqual(len(matching),count)
            self.assertEqual(len({v for e in matching for v in e}),2*count)
            self.assertTrue(set(matching)<=set(m['leading_pairs']))

    def test_full_certificate_and_symmetry(self):
        r=certificate();self.assertEqual((r['ivhs_rank'],r['tangent_dimension']),(306,120))
        self.assertEqual(r['second_order']['dimension_upper_bound'],91)
        self.assertEqual(r['symmetry']['group_order'],933120)
        self.assertEqual(r['symmetry']['excluded_t6'],[0,1,15625])
        self.assertFalse(r['symmetry']['automorphism_projector_can_isolate_h22'])
        self.assertEqual(r['unrestricted_invariant_hodge_rank'],'unknown: 0 or 1')

if __name__=='__main__':unittest.main()
