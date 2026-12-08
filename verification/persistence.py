"""Exact persistent Hodge classes for monomial deformations of Fermat
hypersurfaces, via Taylor expansion of periods (no monodromy input).

Setting: X_s = {x_0^d + ... + x_{N}^d - sum_j s_j x^{m_j} = 0} in P^N, N+1 = n
variables, middle dimension n-2 even, m_j of degree d. See PERSISTENCE.md for the
proof that the rational classes which stay Hodge for all small s are exactly
spanned by the characters a whose Galois conjugates u*a (u in (Z/d)^*) all lie
in 'pure' cosets a + <m_j> (cosets whose valid characters are all of middle type).
"""
from itertools import product
from math import gcd


def subgroup(gens, d, n):
    span = {(0,) * n}
    frontier = [(0,) * n]
    while frontier:
        s = frontier.pop()
        for g in gens:
            t = tuple((x + y) % d for x, y in zip(s, g))
            if t not in span:
                span.add(t)
                frontier.append(t)
    return span


def persistent_characters(d, n, monomials):
    mid = d * ((n - 2) // 2 + 1)
    chars = [a for a in product(range(1, d), repeat=n) if sum(a) % d == 0]
    G = subgroup([tuple(x % d for x in m) for m in monomials], d, n)
    coset_of, cosets = {}, {}
    for a in chars:
        if a in coset_of:
            continue
        members = [b for b in (tuple((x + g) % d for x, g in zip(a, h)) for h in G) if 0 not in b]
        key = min(members)
        cosets[key] = members
        for b in members:
            coset_of[b] = key
    pure = {k: all(sum(b) == mid for b in v) for k, v in cosets.items()}
    units = [u for u in range(1, d) if gcd(u, d) == 1]
    return [a for a in chars if sum(a) == mid and
            all(pure[coset_of[tuple(u * x % d for x in a)]] for u in units)]


if __name__ == '__main__':
    print(len(persistent_characters(6, 6, [(1,) * 6])))
