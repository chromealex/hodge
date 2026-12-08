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


if __name__ == '__main__':
    unittest.main()
