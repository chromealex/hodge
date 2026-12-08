import unittest
import cycle_engine as ce
import cycle_span as cs


def fam(name):
    return lambda tt: cs.families(tt)[name]


class CycleEngine(unittest.TestCase):
    def test_sextic_reproduces_1170(self):
        r = ce.run(6, (1,) * 6, {k: fam(k) for k in ('I', 'II', 'C')})
        self.assertEqual({k: r[k]['characters'] for k in ('I', 'II', 'C')},
                         {'I': 90, 'II': 720, 'C': 360})
        self.assertEqual((r['total']['covered'], r['total']['outside_persistent']), (1170, 0))
        self.assertEqual(r['total']['missing_by_multiset'], {})

    def test_two_families_leave_type_c(self):
        r = ce.run(6, (1,) * 6, {k: fam(k) for k in ('I', 'II')})
        self.assertEqual(r['total']['covered'], 810)
        self.assertEqual(sum(r['total']['missing_by_multiset'].values()), 360)

    def test_nonic_pencil_complete(self):
        r = ce.run(9, (2, 2, 2, 1, 1, 1), {'triple': ce.triple_family(9, 2)})
        self.assertEqual((r['total']['persistent'], r['total']['covered'],
                          r['total']['outside_persistent']), (72, 72, 0))

    def test_triple_family_is_sextic_family_I(self):
        r = ce.run(6, (1,) * 6, {'triple': ce.triple_family(6, 1)})
        self.assertEqual(r['triple']['characters'], 90)


if __name__ == '__main__':
    unittest.main()
