from hodge_engine import PRIMES
from dim6_table import cases

def test_exceptional_counts():
    exc = {G.name.split()[0] + ' ' + G.name: sum(h - l for _, h, l in G.table(PRIMES[0])) for G in cases}
    got = {k: v for k, v in exc.items() if v}
    assert sorted(got.values()) == [2, 2, 2, 2, 2, 7]
    assert any('III' in k and v == 7 for k, v in got.items())
    assert any('(3,3)' in k and v == 2 for k, v in got.items())
