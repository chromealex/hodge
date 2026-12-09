import unittest
import multi_engine as me
import multi_families as mf


class MultiEngine(unittest.TestCase):
    def test_two_parameter_family(self):
        r = me.run(mf.MONOS_2, mf.FAMILIES_2)
        self.assertEqual(r['total'], {'persistent': 672, 'covered': 360, 'outside': 0})

    def test_three_parameter_family(self):
        r = me.run(mf.MONOS_3, mf.FAMILIES_3)
        self.assertEqual(r['total'], {'persistent': 540, 'covered': 108, 'outside': 0})

    def test_implicit_I2s_certificate(self):
        import implicit_families as imf
        n, vals, det = imf.certificate()
        self.assertEqual((n, set(vals), det), (4, {0}, 324))


    def test_isplit_family(self):
        import isplit_family as isf
        self.assertTrue(isf.fermat_identity())
        self.assertLess(isf.generic_residual(), 1e-40)
        _, S, P = isf.coverage()
        self.assertEqual((len(S), len(S & P)), (120, 120))


    def test_pts_roles_coverage(self):
        import pts_roles as pr
        n, nnew, tot, rest = pr.coverage()
        self.assertEqual((n, nnew, tot, len(rest)), (24, 240, 648, 24))


    def test_explicit_roles(self):
        import explicit_roles as er
        self.assertTrue(er.check_b())
        self.assertTrue(er.check_c())


    def test_cubic_lines_complete(self):
        import cubic_lines as cl
        for nm in cl.LINES:
            self.assertTrue(cl.fermat_identity(nm))
            det, vals = cl.ift_det_exact(nm)
            self.assertEqual((str(det), set(vals)), ('324*c*om', {0}))
        self.assertEqual(cl.total_coverage(), (672, 672))


    def test_pair_quotient(self):
        import pair_quotient as pq
        for monos, n in [([(1,)*6], 1170), (mf.MONOS_3, 468), (mf.MONOS_2, 384)]:
            P, cov = pq.covered(monos)
            self.assertEqual(len(cov & P), n)


    def test_hl_smooth(self):
        import hl_smooth as hs
        fams = hs.all_types()
        for n in ('I', 'C'):
            p, out = hs.test(fams[n])
            self.assertTrue(all(V == T for _, _, V, T in out))
            self.assertTrue(all(dm == 3 for dm in hs.ci_check(fams[n])))


    def test_three_param_roles(self):
        import three_param_roles as tp
        self.assertTrue(tp.check())
        S, P = tp.coverage()
        self.assertEqual((len(S), len(S & P)), (72, 72))


if __name__ == '__main__':
    unittest.main()
