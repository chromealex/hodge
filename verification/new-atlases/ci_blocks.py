"""Block supports of the Fermat-adapted complete-intersection blocks of semiregularity/quartic6 (L, Q, AS1, AS2).
For a design (partition of the variables into blocks) the Jacobian of (A, B) is block diagonal, so det Jac(A,B) is the
product of the block determinants and the support of [Z] (Villaflor: a with coefficient of x^{3-a} != 0) is the
Cartesian product of the block supports.  Exact computation in Q(zeta_8) with sympy.
Usage: python3 ci_blocks.py  -> prints the four block supports (characters on the block variables, in the given order)"""
import sympy as sp
z8 = sp.sqrt(2) / 2 * (1 + sp.I)
z = z8; I = sp.I; r = sp.sqrt(2)
def block(kind):
    if kind in ('L', 'Q'):
        x0, x1 = xs = sp.symbols('y0 y1')
        if kind == 'L': A = x0 - z * x1; B = sum(z**k * x0**(3 - k) * x1**k for k in range(4)); eqs = [(A, B)]
        else: eqs = [(x0**2 - I * x1**2, x0**2 + I * x1**2)]
    else:
        y0, y1, y2, y3 = xs = sp.symbols('y0 y1 y2 y3')
        if kind == 'AS1':
            eqs = [(y0**2 - r * y1 * y2, y0**2 + r * y1 * y2), (y1**2 + y2**2 - I * y3**2, y1**2 + y2**2 + I * y3**2)]
        else:
            eqs = [(y0 * y3 - I * y1 * y2, -2 * (y0 * y3 + I * y1 * y2)), (y0**2 + y3**2 - I * (y1**2 + y2**2), y0**2 + y3**2 + I * (y1**2 + y2**2))]
    F = sum(x**4 for x in xs)
    assert sp.simplify(sp.expand(sum(a * b for a, b in eqs) - F)) == 0
    polys = [a for a, b in eqs] + [b for a, b in eqs]
    D = sp.Poly(sp.expand(sp.Matrix([[sp.diff(p, x) for x in xs] for p in polys]).det()), *xs)
    sup = sorted(tuple(3 - e for e in mon) for mon, c in D.terms() if sp.simplify(c) != 0 and max(mon) <= 2)
    return sup
SUP = {k: block(k) for k in ('L', 'Q', 'AS1', 'AS2')}
if __name__ == '__main__':
    for k, v in SUP.items(): print(k, len(v), v)
