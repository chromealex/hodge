"""Операторы AESZ с инволюцией z -> c/z (симметрия множества особых точек) и рациональными неподвижными точками ±sqrt(c)."""
from periods import load, zform
import numpy as np, sympy as sp
from fractions import Fraction as Fr
res = []
for l in open('aesz_ops.txt'):
    a = l.split('|')[0]
    P = load(int(a)); q = zform(P)
    cf = [float(c) for c in q[4]]
    while cf[-1] == 0: cf.pop()
    while cf[0] == 0: cf.pop(0)
    r = np.roots(cf[::-1])
    if len(r) < 2: continue
    cands = set()
    for x in r:
        for y in r:
            cands.add(complex(x*y))
    for c in cands:
        if abs(c.imag) > 1e-9*abs(c) or c.real == 0: continue
        c = c.real
        if all(min(abs(c/x - y) for y in r) < 1e-6*abs(c/x) for x in r):
            fc = Fr(c).limit_denominator(10**9)
            s = sp.sqrt(sp.Rational(fc.numerator, fc.denominator))
            if s.is_rational:
                for fp in (s, -s):
                    sing = min(abs(complex(float(fp)) - x) for x in r) < 1e-9*abs(float(fp))
                    res.append((a, str(fc), str(fp), 'SING' if sing else 'regular'))
seen = set()
for x in res:
    if x not in seen: seen.add(x); print(*x)
