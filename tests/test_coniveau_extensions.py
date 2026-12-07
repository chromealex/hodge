import unittest
from itertools import product, permutations
from collections import Counter
import sympy as sp
from coniveau_extensions import (ROUTES,FIBER_PHASES,blocks,group,key,phase,eligible,
    invariant_monomials,quotient_exponents,route_certificate,coverage,certificate)


class ConiveauExtensionsTest(unittest.TestCase):
    def test_exact_family_sizes_and_hodge_vectors(self):
        expected=[(12,6,[0,24,32,24,0]),(16,8,[0,18,36,18,0]),
                  (16,10,[0,16,36,16,0]),(10,4,[0,6,12,6,0])]
        for name,(n,d,h) in zip(ROUTES,expected):
            c=route_certificate(name)
            self.assertEqual((c['coefficient_count'],c['independent_fermat_tangent_directions'],c['hodge_vector']),(n,d,h))
            ms=set(c['monomials'])
            self.assertTrue(all(tuple(6*int(i==j) for i in range(6)) in ms for j in range(6)))
            self.assertIn((1,)*6,ms)

    def test_independent_projector_and_character_census(self):
        # Enumerate Fermat cohomology and check the whole effective subgroup,
        # not just its generating phases. Characters use volume exponents a=m+1.
        for name,(H,g,*_) in ROUTES.items():
            counts=Counter()
            subgroup=group(H);larger=group((*H,g))
            for aa in blocks().values():
                for a in aa:
                    fixed=lambda gg: all(sum(x*y for x,y in zip(a[:-1],e))%6==0 for e in gg)
                    if fixed(subgroup) and not fixed(larger):counts[sum(a)//6-1]+=1
            self.assertEqual([counts[i] for i in range(5)],route_certificate(name)['hodge_vector'])
        self.assertEqual(len(blocks()),1296)
        self.assertEqual(sum(map(len,blocks().values())),2605)

    def test_actual_monomial_maps(self):
        # Substitute the explicit rational torus coordinates, independently of
        # the matrix-inverse calculation in the certificate.
        x,y,z,a,b=sp.symbols('x y z a b',nonzero=True)
        u=x*y;v=z*a;w=b
        p=x*y*z
        maps={'Hesse':((x/y)**3,(z/a)**3,b**3,u/w,v/w),
              'K3-triple':(x**6/p**2,y**6/p**2,p,a,b),
              'K3-two-pair-pair':((x/y)**3,(z/a)**3,u,v,b),
              'K3-two-pair-singles':((x/y)**3,(z/a)**3,u,v,b)}
        for name,(H,g,mat,nbase,weights,deg) in ROUTES.items():
            for m in invariant_monomials(H,g):
                base,fiber=quotient_exponents(m,name)
                mon=sp.prod(v**e for v,e in zip(maps[name],base+fiber[:-1]))
                if name=='Hesse':mon*=w**3
                target=sp.prod(v**e for v,e in zip((x,y,z,a,b),m[:-1]))
                self.assertEqual(sp.cancel(mon-target),0)

    def test_fermat_fiber_smoothness_and_symplectic_action(self):
        # At all base ratios =1 the Fermat fiber is weighted diagonal. The
        # gradient ideal contains a positive power of every variable.
        for name,(_,_,_,_,weights,_) in ROUTES.items():
            xx=sp.symbols('u:'+str(len(weights)));d=3 if name=='Hesse' else 6
            coeff=(3,1,1,1) if name=='K3-triple' else ((2,2,2) if name=='Hesse' else (2,2,1,1))
            f=sum(c*v**(d//w) for c,v,w in zip(coeff,xx,weights))
            B=sp.groebner([sp.diff(f,v) for v in xx],*xx)
            self.assertTrue(B.is_zero_dimensional)
            for v,w in zip(xx,weights):self.assertEqual(B.reduce(v**(d//w-1))[1],0)
            self.assertEqual(sum(FIBER_PHASES[name])%6,0)
        # The two-pair resolution's ordinary-projective residue characters:
        # (u,v,Y,W,Z) transform with zero total phase; W^2=YZ is invariant.
        for name in ('K3-two-pair-pair','K3-two-pair-singles'):
            a,b,y,z=FIBER_PHASES[name]
            c=(a,b,2*y,y+z,2*z)
            self.assertEqual(sum(c)%6,0)
            self.assertEqual((2*c[3]-c[2]-c[4])%6,0)

    def test_full_orbit_coverage_and_new_route(self):
        r=coverage()
        self.assertEqual(r['all'],{'blocks':1296,'cohomological_dimension':2605,'h22_capacity':1751})
        self.assertEqual(r['covered'],{'blocks':935,'cohomological_dimension':2240,'h22_capacity':1390})
        self.assertEqual(r['additional_pure'],{'blocks':390,'cohomological_dimension':810,'h22_capacity':810})
        self.assertEqual(r['mixed'],{'blocks':545,'cohomological_dimension':1430,'h22_capacity':580})
        self.assertEqual([x['representative'] for x in r['uncovered']],[(1,)*6,(1,2,3,3,4,5)])
        row=next(x for x in r['orbits'] if x['representative']==(1,1,3,4,4,5))
        self.assertEqual(row['routes'],['K3-two-pair-singles'])
        self.assertEqual(row['blocks']*row['h22'],360)

    def test_negative_controls(self):
        for H,g,*_ in ROUTES.values():self.assertFalse(eligible((1,)*6,H,g))
        self.assertFalse(any(eligible(p,H,g) for p in set(permutations((1,2,3,3,4,5))) for H,g,*_ in ROUTES.values()))
        with self.assertRaises(ArithmeticError):quotient_exponents((5,1,0,0,0,0),'K3-triple')
        self.assertEqual(certificate()['invariant_rational_hodge_rank'],'unknown: 0 or 1')

if __name__=='__main__':unittest.main()
