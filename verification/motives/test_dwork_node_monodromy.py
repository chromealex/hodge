import unittest
import dwork_node_monodromy as m


class T(unittest.TestCase):
    def test_all(self):
        hist, by_rank = m.main()
        self.assertEqual(dict(hist), {1: 360, 2: 360, 3: 30})
        self.assertEqual(sum(by_rank.values()), 1170)


if __name__ == '__main__':
    unittest.main()
