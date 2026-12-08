import unittest
from itertools import product, permutations
from collections import Counter
from fractions import Fraction
import sympy as sp
from parity_hesse import (H,G,M,TRIPLE,SINGLE,key,phase,eligible,group,blocks,
    projector,convolve,family_monomials,quotient_exponents,isogeny_certificate,
    projector_certificate,family_certificate,dwork_boundary,flex_certificate,coverage,certificate)


def pairings(indices):
    if not indices:
        yield ()
        return
    i=indices[0]
    for j in indices[1:]:
        for pairs in pairings(tuple(k for k in indices if k not in (i,j))):
            yield ((i,j),)+pairs


class ParityHesseTest(unittest.TestCase):
    def test_isogeny_and_projector(self):
        r=isogeny_certificate()
        self.assertEqual(r['degree'],4)
        self.assertEqual(r['larger_group_order'],12)
        self.assertEqual(r['quotient_fiber_phases'],(2,4))
        p=projector()
        self.assertEqual(Counter(p.values()),{Fraction(1,6):4,Fraction(-1,12):8})
        self.assertEqual(convolve(p,p),p)
        # Independent check of actual group-averaging action on all characters.
        h,k=group(H),group((*H,G))
        for a in blocks():
            f=lambda gg:all(sum(x*y for x,y in zip(a,e))%6==0 for e in gg)
            self.assertEqual(f(h) and not f(k),eligible((*a,0)))
        self.assertEqual(projector_certificate()['hodge_vector'],[0,90,300,90,0])
        self.assertEqual(projector_certificate()['fixed_coordinate_block_count'],216)

    def test_all_48_monomials_independently(self):
        c=family_certificate()
        self.assertEqual((c['coefficients'],c['fermat_tangent_dimension']),(48,36))
        rs=sp.symbols('r s h');ys=sp.symbols('a b c')
        coords=tuple(v for r,y in zip(rs,ys) for v in (r*y,y))
        for m in family_monomials():
            e,f=quotient_exponents(m)
            self.assertEqual(sp.expand(sp.prod(v**i for v,i in zip(coords,m))-
                             sp.prod(v**i for v,i in zip(rs,e))*sp.prod(y**(2*i) for y,i in zip(ys,f))),0)
        expected=set()
        for i,j in ((0,1),(2,3),(4,5)):
            for k in range(7):expected.add(tuple(k*(l==i)+(6-k)*(l==j) for l in range(6)))
        for a,b,c in product(range(3),repeat=3):expected.add((a,2-a,b,2-b,c,2-c))
        self.assertEqual(set(family_monomials()),expected)
        with self.assertRaises(ValueError):quotient_exponents((5,0,1,0,0,0))

    def test_direct_coverage_without_orbit_representatives(self):
        ps=list(pairings(tuple(range(6))))
        self.assertEqual(len(ps),15)
        seen=set();missing=set();pure=0;cap=0;dim=0
        for k,aa in blocks().items():
            a=aa[0]
            match=any(all((a[i]+a[j])%2==0 for i,j in pairs) and
                      len({(a[i]+a[j])%6 for i,j in pairs})>1 for pairs in ps)
            if match:
                seen.add(k);d=len(aa);c=sum(sum(a)==18 for a in aa);dim+=d;cap+=c
                if d==c:pure+=d
            else:
                # Independently search all triple partitions for old K3 witness.
                old=any(len({a[p[i]] for i in range(3)})==1 and a[p[3]]!=a[p[4]]
                        for p in permutations(range(6)))
                if not old:missing.add(k)
        self.assertEqual((len(seen),dim,cap,pure),(1250,2450,1690,1170))
        self.assertEqual(missing,{(0,)*5})
        self.assertEqual(len(blocks())-len(seen)-len(missing),45)

    def test_discriminant_and_singularity_controls(self):
        r=dwork_boundary();self.assertEqual(r['discriminant_constant'],1)
        self.assertEqual(r['original_discriminant_degree'],18)
        u,v,w=sp.symbols('u v w')
        for D,bad in ((-3,True),(0,False),(1,False),(-2,False)):
            F=u**3+v**3+w**3+D*u*v*w
            # Independently test singularity in all three projective charts.
            found=False
            for x in (u,v,w):
                y=[v for v in (u,v,w) if v!=x]
                G=sp.groebner([sp.diff(F,z).subs(x,1) for z in (u,v,w)],*y)
                found|=(list(G)!=[1])
            self.assertEqual(found,bad)

    def test_flex_tangents_and_cover(self):
        r=flex_certificate();self.assertEqual(r['etale_section_cover_degree'],3)
        self.assertEqual(r['relative_graph_torsion_annihilator'],9)
        u,v,w=sp.symbols('u v w')
        # A=B=C=1, gamma=-1: independent tangent restriction for smooth cubic.
        for D in (0,-2,2,5):
            F=u**3+v**3+w**3+D*u*v*w
            self.assertEqual(sp.expand(F.subs(v,-u+sp.Rational(D,3)*w)),(1+sp.Rational(D**3,27))*w**3)
        # The singular discriminant control makes the tangent a component.
        self.assertEqual(sp.expand((u**3+v**3+w**3-3*u*v*w).subs(v,-u-w)),0)

    def test_full_certificate_and_missing_orbits(self):
        r=certificate();c=r['coverage']
        self.assertEqual(c['union'],{'blocks':1295,'cohomological_dimension':2600,'h22_capacity':1750})
        self.assertEqual(c['additional_triple_k3'],{'blocks':45,'cohomological_dimension':150,'h22_capacity':60})
        self.assertEqual(c['pure_by_parity_hesse']['h22_capacity'],1170)
        self.assertEqual([x['representative'] for x in c['uncovered']],[(1,)*6])
        self.assertEqual([x['representative'] for x in c['orbits'] if not x['parity_hesse_witness'] and x['triple_k3_witness']],[(1,1,1,1,4,4),(1,2,2,2,2,3)])
        self.assertEqual(r['invariant_rational_hodge_rank'],'unknown: 0 or 1')

if __name__=='__main__':unittest.main()
