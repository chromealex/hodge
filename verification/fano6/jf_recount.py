"""Independent recount of criterion JF (k3-quotients/PROOFS.md K3-2) and of the union J ∪ QS ∪ JF ∪ QB for a
sixfold atlas.  Own vectorised implementation of the JF test (block pieces, Fano supports, constant type on the
block coset); J from atlas-general (reviewed); QS per-class sets from the reviewer's recount pickles
(proofs-review/qs_recount_d.py -> <rvdir>/qs_cov_*.pkl).  Also compares JF with k3-quotients/coverage_k3.covered_JK.
Usage: python3 jf_recount.py d components.pkl rvdir [PART NPART]"""
import sys, os, glob, pickle, time
from math import gcd
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
for sub in ('atlas-general', 'k3-quotients'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
from components import Setting
from coverage_j import covered_J
from coverage_k3 import covered_JK
from quadric_bundle import qb_mask


def my_blocks(S, n):
    par = list(range(n))
    def f(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    for m in S:
        sup = [i for i in range(n) if m[i]]
        for i in sup[1:]: par[f(i)] = f(sup[0])
    comps = {}
    for i in range(n):
        if any(m[i] for m in S): comps.setdefault(f(i), []).append(i)
    return list(comps.values())


def my_span(gens, d, k):
    span = {tuple([0] * k)}; fr = [tuple([0] * k)]
    while fr:
        x = fr.pop()
        for g in gens:
            y = tuple((a + b) % d for a, b in zip(x, g))
            if y not in span: span.add(y); fr.append(y)
    return np.array(sorted(span), dtype=np.int64)


def jf_mask(d, S, A):
    n = A.shape[1]; ok = np.ones(len(A), bool)
    for B in my_blocks(S, n):
        AB = A[:, B]; s = AB.sum(1) % d; ext = s != 0
        chsum = AB.sum(1) + np.where(ext, d - s, 0)
        dim = len(B) + ext - 2; p = chsum // d - 1
        # g_j = gcd(d, ch_j, exponents of x_j in S); u-coordinate: gcd(d, d - s)
        gvar = [gcd(d, *[m[j] for m in S]) for j in B]
        G = np.zeros(len(A), np.int64)
        for t, j in enumerate(B): G += np.gcd(gvar[t], AB[:, t])
        G += np.where(ext, np.gcd(d, (d - s) % d), 0)
        good = (dim <= 1) | ((dim == 2) & (p == 1)) | ((dim == 3) & ((d <= 4) | (G > d))) | \
               ((dim == 4) & (p == 2) & ((d <= 5) | (G > d)))
        # constant type on the coset AB + L_B (elements with a zero entry are skipped)
        L = my_span([tuple(m[j] % d for j in B) for m in S if any(m[j] for j in B)], d, len(B))
        for c0 in range(0, len(A), 2000):
            X = (AB[c0:c0 + 2000, None, :] + L[None]) % d
            nz = (X != 0).all(2)
            sx = X.sum(2) % d; ex = sx != 0
            same_len = ex == ext[c0:c0 + 2000, None]
            px = (X.sum(2) + np.where(ex, d - sx, 0)) // d - 1
            same_t = px == p[c0:c0 + 2000, None]
            good[c0:c0 + 2000] &= (~nz | (same_len & same_t)).all(1)
        ok &= good
    return ok


if __name__ == '__main__':
    d = int(sys.argv[1]); st = Setting(d, 8)
    D = pickle.load(open(sys.argv[2], 'rb'))
    QS = {}
    for f in glob.glob(os.path.join(sys.argv[3], 'qs*cov_*.pkl')):
        for Sw, cov in pickle.load(open(f, 'rb')): QS[frozenset(Sw)] = set(tuple(c) for c in cov)
    part, npart = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (0, 1)
    index = {tuple(int(x) for x in a): i for i, a in enumerate(st.C)}
    T = dict(P=0, J=0, QS=0, JF=0, JF_ref=0, JF_mismatch_comps=0, union=0, full=0, missing_QS=0)
    t0 = time.time()
    for k, (s, p, S) in list(D.items())[part::npart]:
        Pidx, _ = st.P(S); A = st.C[Pidx]
        cj = covered_J(st, S, Pidx); cb = np.asarray(qb_mask(st, S, Pidx), bool)
        jf = jf_mask(d, S, A); ref = covered_JK(st, S, Pidx, fano3=True, f4=True)[0]
        key = frozenset(''.join(map(str, m)) for m in S)
        qs = np.zeros(len(Pidx), bool)
        if key in QS:
            pos = {int(i): t for t, i in enumerate(Pidx)}
            for c in QS[key]:
                if c in index and index[c] in pos: qs[pos[index[c]]] = True
        else:
            T['missing_QS'] += 1
        u = cj | cb | qs | jf
        T['P'] += len(Pidx); T['J'] += int(cj.sum()); T['QS'] += int(qs.sum()); T['JF'] += int(jf.sum())
        T['JF_ref'] += int(ref.sum()); T['JF_mismatch_comps'] += int((jf != ref).any())
        T['union'] += int(u.sum()); T['full'] += bool(u.all())
        if (jf != ref).any():
            print('JF MISMATCH', ' '.join(''.join(map(str, m)) for m in S), int(jf.sum()), int(ref.sum()), flush=True)
    print(f'd={d} part {part}/{npart}', T, '%.0fs' % (time.time() - t0), flush=True)
