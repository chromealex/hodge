"""Exact slices of the second-order cone of fake linear cycles, as a function of delta_j = gamma_j + 1 = c_j^6 + 1.

L does not depend on gamma, and Q = Q0 + sum_j gamma_j Q_j (gamma_system.py). The plane (gamma = -1) is unobstructed, so
modulo im L the obstruction is q(v) = sum_j delta_j q_j(v), q_j = Q_j projected. Hence C2 depends only on [delta0:delta1:delta2].
This script restricts the q_j to a random integer subspace E of ker L (dim e) and writes Singular input.
"""
import sys, os, pickle, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fractions import Fraction
import numpy as np
from exact_second_order import MON, BETAS

CACHE = '/tmp/gammaLQ.pkl'


def load():
    if os.path.exists(CACHE):
        return pickle.load(open(CACHE, 'rb'))
    from gamma_system import system
    LQ = system(); pickle.dump(LQ, open(CACHE, 'wb')); return LQ


def pw(m):
    return tuple((m[2*j] + m[2*j+1]) % 6 for j in range(3))


def build(e, seed=0):
    L, Q = load()
    n = len(MON); nb = len(BETAS)
    # integer L (scale 6), only q = 0 occurs
    Lm = np.zeros((nb, n), dtype=np.int64)
    for (b, m), d in L.items():
        assert set(d) == {(0, 0, 0)}
        Lm[b, m] = int(d[(0, 0, 0)] * 6)
    # column blocks: kernel of L restricted to each pair-weight
    cols = {}
    for i, m in enumerate(MON):
        cols.setdefault(pw(m), []).append(i)
    rng = random.Random(seed)
    kern = []                                   # elementary integer kernel vectors
    for w, ix in cols.items():
        sub = Lm[:, ix]
        nzrows = [r for r in range(nb) if sub[r].any()]
        if not nzrows:
            kern += [{i: 1} for i in ix]; continue
        kap = sub[nzrows[0]]
        assert np.linalg.matrix_rank(sub[nzrows].astype(float)) == 1
        piv = [k for k in range(len(ix)) if kap[k]][0]
        for k in range(len(ix)):
            if k == piv: continue
            if kap[k] == 0:
                kern.append({ix[k]: 1})
            else:
                kern.append({ix[k]: int(kap[piv]), ix[piv]: -int(kap[k])})
    assert len(kern) == 407, len(kern)
    E = np.zeros((n, e), dtype=np.int64)
    for c in range(e):
        for v in rng.sample(kern, 60):
            s = rng.choice([-2, -1, 1, 2])
            for i, x in v.items():
                E[i, c] += s * x
    if os.environ.get('CTRL'):
        E[:, 0] = 0; E[MON.index((4, 2, 0, 0, 0, 0)), 0] = 1
    assert not (Lm @ E).any()
    assert np.linalg.matrix_rank(E.astype(float)) == e
    # row blocks and their image vector
    rows = {}
    for b, beta in enumerate(BETAS):
        rows.setdefault(pw(beta), []).append(b)
    # sliced quadratic forms per beta and per q-type: F[t][b] = e x e integer (scaled by 6)
    F = np.zeros((4, nb, e, e), dtype=np.int64)
    qidx = {(0, 0, 0): 0, (1, 0, 0): 1, (0, 1, 0): 2, (0, 0, 1): 3}
    for (b, i, j), d in Q.items():
        for q, c in d.items():
            cc = c * 6
            assert cc.denominator == 1
            F[qidx[q], b] += int(cc) * np.outer(E[i], E[j])
    # projection to coker L by 2x2 minors inside each row block
    out = []                                    # list of (coeffs per q-type) as e x e
    for w, rb in rows.items():
        sub = Lm[rb]
        if not sub.any():
            for b in rb:
                out.append(F[:, b])
            continue
        col = int(np.nonzero(sub.any(axis=0))[0][0])
        ell = sub[:, col]
        p0 = [k for k in range(len(rb)) if ell[k]][0]
        for k in range(len(rb)):
            if k == p0: continue
            out.append(ell[p0] * F[:, rb[k]] - ell[k] * F[:, rb[p0]])
    return out


def poly(M, e, mult=''):
    terms = []
    for i in range(e):
        for j in range(i, e):
            c = int(M[i, j] + (M[j, i] if i != j else 0))
            if c:
                terms.append('%s%d*y(%d)*y(%d)%s' % ('+' if c > 0 else '', c, i+1, j+1, mult))
    return terms


def singular_input(out, e, mode, char=0):
    """mode: 'one' (delta=(1,0,0)), 'two' (delta=(1,r,0)), 'three' (delta=(1,r,s)), 'plane' (delta=0 check),
    or 'qj' to dump (q1,q2,q3) differences. Obstruction = q1*delta0 + q2*delta1 + q3*delta2 where q_j = F[j] (gamma_j
    coefficient); the constant part F[0] must equal q1+q2+q3 modulo im L (checked separately)."""
    params = {'one': '', 'two': ',r', 'three': ',r,s', 'chart1': ',s', 'chart2': ''}[mode]
    polys = []
    for M in out:
        if mode == 'chart1':                    # delta = (0, 1, s)
            t = poly(M[2], e) + poly(M[3], e, '*s')
            if t: polys.append(''.join(t).lstrip('+'))
            continue
        if mode == 'chart2':                    # delta = (0, 0, 1)
            t = poly(M[3], e)
            if t: polys.append(''.join(t).lstrip('+'))
            continue
        t = poly(M[1], e)
        if mode in ('two', 'three'):
            t += poly(M[2], e, '*r')
        if mode == 'three':
            t += poly(M[3], e, '*s')
        if t:
            polys.append(''.join(t).lstrip('+'))
    s = 'ring R=%d,(y(1..%d)%s),dp;\noption(redSB);\nideal I=\n%s;\n' % (char, e, params, ',\n'.join(polys))
    return s


if __name__ == '__main__':
    e = int(sys.argv[1]); mode = sys.argv[2]; char = int(sys.argv[3]) if len(sys.argv) > 3 else 0
    out = build(e, seed=e)
    # consistency: F0 == F1+F2+F3 (plane unobstructed), up to im L (here exact after projection)
    bad = sum(1 for M in out if ((M[0] - M[1] - M[2] - M[3]) + (M[0] - M[1] - M[2] - M[3]).T).any())
    print('// plane check: projected rows with F0 != F1+F2+F3:', bad, file=sys.stderr)
    sys.stdout.write(singular_input(out, e, mode, char))
