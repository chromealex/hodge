"""Exact certificates for coordinate-pair hyperplane sections of the Dwork sextic.

The symbolic checks accompany the Chow-group proof in docs/pair-sections.md.
They do not construct new type-C cycles or verify the general Hodge conjecture.
"""
from itertools import product, permutations
import json
import sympy as sp

Z = sp.symbols("z0:4")
S = sp.symbols("s0:4")
Y, R, K, C = sp.symbols("y r k c")
TYPE_C = ((1, 1, 3, 4, 4, 5), (1, 2, 2, 3, 5, 5))


def section_kind(c, k):
    """Classify exact constant parameters; do not guess for symbolic inputs."""
    c, k = map(sp.sympify, (c, k))
    if c.free_symbols or k.free_symbols or c.has(sp.Float) or k.has(sp.Float):
        raise ValueError("exact constant parameters required")
    if k.is_zero is None or c.is_zero is None:
        raise ValueError("zero status is undecidable")
    if k.is_zero:
        return "fermat_cone" if c.is_zero else "smooth"
    if c.is_zero:
        return "isolated_vertex"
    for sign, label in ((1, "nodal_plus"), (-1, "nodal_minus")):
        zero = sp.simplify(c - sign*2*k**3).is_zero
        if zero is None:
            raise ValueError("zero status is undecidable")
        if zero:
            return label
    return "smooth"


def section_polynomial():
    return sum(z**6 for z in Z) + C*Y**6 - 6*K*Y**2*sp.prod(Z)


def verify_singular_identities():
    """Affine gradient equations imply c=2kp and p^2=k^4 on the torus."""
    p = sp.prod(Z)
    f = section_polynomial().subs(Y, 1)
    g = [sp.expand(z*sp.diff(f, z)/6) for z in Z]
    if sp.expand(f - sum(g) - (C-2*K*p)) != 0:
        return False
    # Telescoping identity for the product of z_i^6 modulo the g_i.
    witness = sum(g[i]*sp.prod(z**6 for z in Z[:i])*(K*p)**(3-i)
                  for i in range(4))
    return sp.expand(witness - (p**6-(K*p)**4)) == 0


def cover_identity():
    """Homogeneous degree-six rational map from a smooth Fermat threefold."""
    p = sp.prod(S)
    source = sum(s**12 for s in S)-R**12
    coords = (R**6,) + tuple(p*s**2 for s in S)
    target = sum(z**6 for z in Z)-Y**2*sp.prod(Z)
    pullback = target.subs(dict(zip((Y,)+Z, coords)), simultaneous=True)
    return (
        sp.expand(pullback-p**6*source) == 0
        and all(sp.Poly(v, R, *S).total_degree() == 6 for v in coords)
    )


def affine_cover_certificate():
    """On z0=s0=1, use three monic squares and one monic sixth power."""
    p = sp.prod(S[1:])
    target = 1+sum(z**6 for z in Z[1:])-Y**2*sp.prod(Z[1:])
    source = 1+sum(s**12 for s in S[1:])-R**12
    relations = [s**2-z for s,z in zip(S[1:], Z[1:])]
    relations.append(R**6-Y*p)
    degrees = [sp.degree(f, v) for f,v in zip(relations, S[1:]+(R,))]
    if not all(sp.Poly(f,v).LC()==1 for f,v in zip(relations,S[1:]+(R,))):
        raise ValueError("relations must be monic")
    pulled = target.subs(dict(zip(Z[1:], (s**2 for s in S[1:]))))
    if sp.expand(pulled-source-relations[-1]*(R**6+Y*p)) != 0:
        raise ValueError("affine cover identity failed")
    return {"monic_degrees": [int(v) for v in degrees],
            "finite_free_rank": int(sp.prod(degrees))}


def node_character(a):
    return tuple((v-a[-1]) % 6 for v in a[:-1])


def nodal_character_crosscheck():
    """Independently re-enumerate the stage-08 evaluation-character disjointness."""
    group = set(product(range(6), repeat=3))
    evaluated = {node_character(a) for a in product(range(8), repeat=4)
                 if sum(a) <= 7}
    missing = group-evaluated
    type_c = {node_character(b[2:]) for a in TYPE_C for b in permutations(a)}
    return {"evaluation_rank": len(evaluated), "missing": len(missing),
            "type_c_restrictions": len(type_c), "intersection": len(missing & type_c)}


def certificate():
    if not verify_singular_identities() or not cover_identity():
        raise ValueError("symbolic identity failed")
    return {
        "nonzero_parameter_section_kinds": ["smooth", "nodal_plus", "nodal_minus", "isolated_vertex"],
        "cover": affine_cover_certificate(),
        "nodal_crosscheck": nodal_character_crosscheck(),
        "new_type_c_algebraic_rank_constructed": 0,
        "previously_constructed_rank": 810,
        "remaining_rank": 360,
    }


if __name__ == "__main__":
    print(json.dumps(certificate(), indent=2))
