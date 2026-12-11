"""Certificate: the second-order cone C2(delta) = {v in ker L : Y(sum_j delta_j Q_j)(v) = 0} meets a fixed integral slice
E of ker L (dim e) only in 0, for all delta in P^2 (charts) -> codim C2 >= rank L + e.  Also checks: L gamma-free,
plane (gamma = -1) unobstructed: Y(Q0 - Q1 - Q2 - Q3)(v) = 0 on ker L.  Writes Singular scripts.
usage: python3 fake_cert.py n d e [p]"""
import sys, pickle, random
from fractions import Fraction
import sympy as sp

n, d, e = map(int, sys.argv[1:4]); p = int(sys.argv[4]) if len(sys.argv) > 4 else 0
M, B, L, Q = pickle.load(open(f'/tmp/fake_{n}_{d}.pkl', 'rb'))
nm, nb = len(M), len(B)
Lm = sp.zeros(nb, nm)
for (b, m), v in L.items():
    assert set(v) == {(0, 0, 0)}
    Lm[b, m] = sp.Rational(v[(0, 0, 0)].numerator, v[(0, 0, 0)].denominator)
rk = Lm.rank(); print('rank L =', rk, file=sys.stderr)
K = Lm.nullspace()                     # ker L basis (columns)
Y = Lm.T.nullspace()                   # left kernel: y^T L = 0
K = [k * sp.ilcm(*[x.q for x in k]) for k in K]
Y = [y * sp.ilcm(*[x.q for x in y]) for y in Y]
print('dim ker L =', len(K), ' dim coker =', len(Y), file=sys.stderr)
qidx = {(0, 0, 0): 0, (1, 0, 0): 1, (0, 1, 0): 2, (0, 0, 1): 3}
# Qt[t][b] as dict (i,j)->coef  (v^T Q v = sum_{i<=j})
Qt = [[{} for _ in range(nb)] for _ in range(4)]
for (b, i, j), v in Q.items():
    for q, c in v.items():
        Qt[qidx[q]][b][(i, j)] = sp.Rational(c.numerator, c.denominator)
def forms(vecs):
    """for basis vecs (list of column vectors in C^M) return per t: list over Y of quadratic forms (matrices e x e)."""
    e_ = len(vecs); V = sp.Matrix.hstack(*vecs)
    out = [[sp.zeros(e_, e_) for _ in Y] for _ in range(4)]
    for t in range(4):
        for b in range(nb):
            if not Qt[t][b]: continue
            A = sp.zeros(e_, e_)
            for (i, j), c in Qt[t][b].items():
                A += c * V[i, :].T * V[j, :]
            for yi, y in enumerate(Y):
                if y[b] != 0: out[t][yi] += y[b] * A
    return out
# plane check on the whole ker L (exact): Q0 - Q1 - Q2 - Q3 projected vanishes on ker L
F = forms(K)
bad = sum(1 for yi in range(len(Y)) if not ((F[0][yi]-F[1][yi]-F[2][yi]-F[3][yi]) + (F[0][yi]-F[1][yi]-F[2][yi]-F[3][yi]).T).is_zero_matrix)
print('plane unobstructed on ker L: bad forms =', bad, file=sys.stderr)
assert bad == 0
rng = random.Random(e)
E = [sum((rng.choice([-2, -1, 1, 2]) * K[i] for i in rng.sample(range(len(K)), min(12, len(K)))), sp.zeros(nm, 1)) for _ in range(e)]
assert sp.Matrix.hstack(*E).rank() == e
G = forms(E)
def poly(A, mult=''):
    terms = []
    for i in range(e):
        for j in range(i, e):
            c = A[i, j] + (A[j, i] if i != j else 0)
            if c != 0:
                c = sp.Rational(c)
                terms.append(f'+({c})*y({i+1})*y({j+1}){mult}')
    return terms
charts = {'chart0': [('', 1), ('*r', 2), ('*s', 3)], 'chart1': [('', 2), ('*s', 3)], 'chart2': [('', 3)]}
for name, parts in charts.items():
    polys = []
    for yi in range(len(Y)):
        t = sum((poly(G[idx][yi], mult) for mult, idx in parts), [])
        if t: polys.append(''.join(t).lstrip('+'))
    par = {'chart0': ',r,s', 'chart1': ',s', 'chart2': ''}[name]
    with open(f'/tmp/cert_{n}_{d}_{e}_{name}.sing', 'w') as f:
        f.write(f'ring R={p},(y(1..{e}){par}),dp;\noption(redSB);\nideal I=\n' + ',\n'.join(polys) + ';\n')
        f.write(f'LIB "elim.lib";\nideal my = maxideal(1); my = my[1..{e}];\ndef S = sat(I, my);\n'
                'if (typeof(S)=="list") { ideal J = S[1]; } else { ideal J = S; }\n'
                'ideal H = eliminate(J, product(my));\nprint(H);\nquit;\n')
# one-factor case delta=(1,0,0): Krull dim of ideal in y only
polys = [''.join(poly(G[1][yi])).lstrip('+') for yi in range(len(Y)) if poly(G[1][yi])]
with open(f'/tmp/cert_{n}_{d}_{e}_one.sing', 'w') as f:
    f.write(f'ring R={p},(y(1..{e})),dp;\nideal I=\n' + ',\n'.join(polys) + ';\nideal G=std(I);\nprint(dim(G));\nquit;\n')
print('written', file=sys.stderr)
