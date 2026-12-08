"""Finite-height exclusions for specified spin-norm squareclasses.

Replay from stage-72 interval endpoints; this does not certify their
analytic continuation or prove unrestricted rationality.
"""
from fractions import Fraction as Q
from math import isqrt
from pathlib import Path
import json

from spin_height import bound, strengthen


def squarefree(D):
    if not isinstance(D, int) or D < 1:
        return False
    p = 2
    while p*p <= D:
        if D % (p*p) == 0:
            return False
        p += 1
    return True


def add(x, y):
    return x[0]+y[0], x[1]+y[1]


def mul(x, y):
    values = [a*b for a in x for b in y]
    return min(values), max(values)


def scale(x, k):
    return mul(x, (Q(k), Q(k)))


def norm_interval(b, d):
    x = (Q(1), Q(1))
    for term in (scale(b,-2), scale(mul(b,b),3), scale(mul(b,d),-2),
                 scale(mul(d,d),-13)):
        x = add(x,term)
    return scale(x,Q(1,3))


def sqrt_interval(x, S):
    if S <= 0 or x[0] <= 0 or x[0] > x[1]:
        raise ValueError("positive ordered interval and scale required")
    values = []
    for i, v in enumerate(x):
        r = v*S*S
        values.append(Q(isqrt(r.numerator//r.denominator)+i,S))
    return tuple(values)


def integral_multiplier(D):
    """If N=D*u^2 with 3*N integer, g*u is integer."""
    if not squarefree(D):
        raise ValueError("positive squarefree class required")
    return 3 if D % 3 == 0 else 1


def extra_ratio(b, d, D, S):
    g = integral_multiplier(D)
    return scale(sqrt_interval(scale(norm_interval(b,d),Q(1,D)),S),g)


class RationalInterval:
    """The minimal exact endpoint interface used by spin_height.bound."""
    def __init__(self, endpoints):
        self.lo, self.hi = map(Q,endpoints)
        if self.lo > self.hi:
            raise ValueError("reversed endpoints")

    def fractions(self):
        return self.lo,self.hi


def lattice(intervals, T):
    rs = [RationalInterval(r) for r in intervals]
    return strengthen(bound(rs,tuple(range(len(rs))),T))


# Explicit tested scales, not a claim of optimality.
WITNESSES = {
    "1331/8": {1:(2,91),10:(7,91),33:(3,91)},
    "125/27": {1:(7,96),10:(7,97),33:(3,97)},
}


def replay(data, classes=None):
    S = 10**data["scale_power"]
    out = []
    for r in data["records"]:
        if r["pivot"] != 0:
            raise ValueError("stage-72 a=1 chart required")
        b,d = (tuple(Q(int(v),S) for v in r[k]) for k in ("b","d"))
        old = lattice([b,d],r["T_factor"]*10**r["T_power"])
        if (old["excluded_integer_height"] != int(r["height"])
                or old["shortest_squared"] != int(r["shortest_squared"])):
            raise ArithmeticError("stage-72 witness mismatch")
        if classes is None:
            selected = WITNESSES[r["z"]]
        else:
            selected = {D:WITNESSES.get(r["z"],{}).get(
                D,(r["T_factor"],r["T_power"])) for D in classes}
        rows = []
        for D,(f,k) in selected.items():
            w = extra_ratio(b,d,D,S)
            cert = lattice([b,d,w],f*10**k)
            rows.append({"squarefree_class":D,"integral_multiplier":integral_multiplier(D),
                         "extra_ratio":list(map(str,w)),"witness":cert})
        out.append({"z":r["z"],"general_height":old["excluded_integer_height"],
                    "squareclass_certificates":rows,"unrestricted_hodge_rank":"unknown"})
    return out


if __name__ == "__main__":
    import argparse
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--intervals",type=Path,default=Path(__file__).parent/"docs/stage72-intervals.json")
    p.add_argument("--classes",type=int,nargs="+")
    a = p.parse_args()
    print(json.dumps(replay(json.loads(a.intervals.read_text()),a.classes),indent=2))
