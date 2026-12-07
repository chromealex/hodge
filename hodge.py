"""Exact character census for Fermat fourfolds and sextic Dwork deformations."""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product
from math import factorial, gcd
import json


def multiplicity(a):
    result = factorial(len(a))
    for count in Counter(a).values():
        result //= factorial(count)
    return result


def linear(a, d):
    counts = Counter(a)
    return all(counts[v] == counts[d-v] for v in range(1, d)) and (
        d % 2 != 0 or counts[d//2] % 2 == 0)


def fermat_census(d):
    if d < 2:
        raise ValueError('degree must be at least 2')
    units = [u for u in range(1, d) if gcd(u, d) == 1]
    hodge = paired = 0
    for a in combinations_with_replacement(range(1, d), 6):
        if sum(a) != 3*d or any(sum(u*v % d for v in a) != 3*d for u in units):
            continue
        weight = multiplicity(a)
        hodge += weight
        if linear(a, d):
            paired += weight
    return {'degree': d, 'hodge': hodge, 'linear': paired, 'gap': hodge-paired}


def shift(a, n):
    return tuple((v+n) % 6 for v in a)


def negate(a):
    return tuple(-v % 6 for v in a)


def sextic_analysis():
    chars = {a for a in product(range(1, 6), repeat=6) if sum(a) % 6 == 0}
    hodge = {a for a in chars if sum(a) == 18}
    upper = {a for a in chars if sum(a) < 18}
    remaining = hodge.copy()
    dimensions = [len(remaining)]
    complex_first = len(hodge - {shift(a, 1) for a in upper})
    for n in range(1, 7):
        targets = {shift(a, n) for a in upper} & hodge
        remaining -= targets | {negate(a) for a in targets}
        dimensions.append(len(remaining))
    blocks = defaultdict(set)
    for a in chars:
        blocks[min(shift(a, n) for n in range(6))].add(a)
    pure = [block for block in blocks.values() if block <= hodge]
    assert set().union(*pure) == remaining
    types = Counter((min(tuple(sorted(a)) for a in b), len(b)) for b in pure)
    pairs = Counter(sum(min(Counter(a)[v], Counter(a)[6-v]) for v in (1, 2))
                    + Counter(a)[3]//2 for a in hodge)
    return {'primitive_rank': len(chars), 'hodge': len(hodge),
            'complex_first': complex_first, 'dimensions': dimensions,
            'pair_counts': dict(sorted(pairs.items())),
            'block_ranks': dict(sorted(Counter(map(len, pure)).items())),
            'types': [{'representative': list(a), 'rank': rank, 'blocks': count}
                      for (a, rank), count in sorted(types.items())]}


def main():
    print(json.dumps({'fermat': [fermat_census(d) for d in range(2, 15)],
                      'dwork_sextic': sextic_analysis()}, indent=2))


if __name__ == '__main__':
    main()
