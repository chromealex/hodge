import unittest
import sympy as sp
from exceptional_loci import census, rank_constraints, special_rank, persistent_audit


class ExceptionalLociTest(unittest.TestCase):
    def test_persistent_audit(self):
        r=persistent_audit()
        self.assertEqual(r['earlier_support_sizes'],[36,40])
        self.assertEqual((r['earlier_rank'],r['new_rank'],r['combined_rank']),(810,360,1170))

    def test_full_census(self):
        r=rank_constraints()
        self.assertEqual(len(census()),12)
        self.assertEqual((r['character_blocks'],r['primitive_dimension'],r['persistent_rank'],r['mixed_blocks'],r['additional_h22_capacity']),(1296,2605,1170,546,581))
        self.assertEqual(sum(a['blocks']*a['h22_per_block'] for a in r['orbits']),1751)

    def test_symmetry_rank_constraint(self):
        ranks=rank_constraints()['possible_primitive_ranks_by_symmetry_only']
        self.assertEqual((len(ranks),min(ranks),max(ranks)),(222,1170,1751))
        self.assertIn(1200,ranks)
        self.assertNotIn(1172,ranks)

    def test_special_fiber_orbits(self):
        for which,t6,rank,support,coefficient in ((1,'1331/8',600,114,-9072*sp.sqrt(6)*sp.I/11),(2,'125/27',810,102,2016*sp.sqrt(3)*sp.I/5)):
            with self.subTest(which=which):
                r=special_rank(which)
                self.assertEqual((r['t6'],r['surface_orbit_rank'],r['reduced_support']),(t6,rank,support))
                self.assertEqual((r['nonpersistent_rank'],r['constructed_primitive_lower_bound']),(30,1200))
                self.assertEqual(r['permutations'],720)
                self.assertEqual(r['target_witness']['exponents'],[0,0,0,0,2,10])
                self.assertEqual(sp.simplify(sp.sympify(r['target_witness']['coefficient'])-coefficient),0)
                self.assertEqual(r['target_witness']['nonzero_blocks_in_seed'],6)
                self.assertEqual([a['rank'] for a in r['orbits'] if not a['persistent']],[30])


if __name__=='__main__':unittest.main()
