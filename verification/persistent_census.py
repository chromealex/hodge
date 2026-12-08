"""Independent census of persistent primitive Hodge directions in the sextic
Dwork pencil X_t: x0^6+...+x5^6 - 6 t x0...x5 = 0 (standard library only).

Written from scratch; it imports nothing from the rest of this repository.
See verification/PERSISTENT-CENSUS.md for the argument this computation feeds.
"""
from collections import Counter
from itertools import product

D = N = 6  # degree, number of variables


def characters():
    """Fermat characters a in {1..5}^6 with sum(a) = 0 mod 6 (basis of H^4_prim)."""
    return [a for a in product(range(1, D), repeat=N) if sum(a) % D == 0]


def is_22(a):
    """Griffiths residue of x^(a-1): type (4-q, q) with sum(a) = 6(q+1)."""
    return sum(a) == 3 * D


def shift(a, k):
    b = tuple((x + k) % D for x in a)
    return None if 0 in b else b


def blocks(chars):
    """Eigenspaces of the product-one torus W: a ~ a + k(1,...,1)."""
    out = {}
    for a in chars:
        key = min(s for s in (shift(a, k) for k in range(D)) if s)
        out.setdefault(key, []).append(a)
    return out


def katz_lists(a):
    """Katz, 'Another look at the Dwork family', Thm 5.3: upstairs all characters
    of order dividing 6, downstairs {-a_i}; cancel common entries."""
    down = Counter((-x) % D for x in a)
    up = Counter(range(D))
    common = up & down
    return up - common, down - common


def kummer_induced(up, dn):
    """H = H (x) L_chi for some nontrivial chi of order dividing 6."""
    for s in range(1, D):
        if (Counter((x + s) % D for x in up.elements()) == up
                and Counter((x + s) % D for x in dn.elements()) == dn):
            return True
    return False


def census():
    chars = characters()
    bl = blocks(chars)
    r = {"h4_prim": len(chars), "h22_prim": sum(map(is_22, chars)), "blocks": len(bl)}
    pure, mixed_22, induced, induced_mixed = [], 0, 0, 0
    for key, members in bl.items():
        up, dn = katz_lists(key)
        # Katz Lemma 3.1 / 5.2: rank of the eigenspace = rank of the hypergeometric.
        assert len(members) == sum(up.values()) == sum(dn.values()) == D - len(set(key))
        assert not set(up) & set(dn)  # disjoint lists => irreducible (Katz ESDE 8.4.2)
        all22 = all(map(is_22, members))
        if kummer_induced(up, dn):
            induced += 1
            induced_mixed += not all22
        if all22:
            pure.append(members)
        else:
            mixed_22 += sum(map(is_22, members))
    r.update(pure_blocks=len(pure), persistent=sum(map(len, pure)),
             mixed_blocks=len(bl) - len(pure), mixed_22=mixed_22,
             kummer_induced=induced, kummer_induced_mixed=induced_mixed,
             persistent_by_multiset=dict(sorted(Counter(
                 tuple(sorted(a)) for m in pure for a in m).items())))
    return r


if __name__ == "__main__":
    import json
    print(json.dumps({k: (v if not isinstance(v, dict) else {str(a): n for a, n in v.items()})
                      for k, v in census().items()}, indent=1))
