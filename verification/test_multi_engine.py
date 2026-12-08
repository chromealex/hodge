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


if __name__ == '__main__':
    unittest.main()
