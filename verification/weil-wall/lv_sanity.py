"""Spot check of LV/KN acceptances with another prime (32003) and fresh coefficients:
(a) Singular verifies G(invariants) == F_B identically (rewrite correctness, independent of the python linear algebra);
(b) recomputes the LV/KN verdict.  Usage: lv_sanity.py N lvkn_outputs...  (random sample of N accepted pieces)"""
import sys, random, subprocess
import linear_var as LV
import knorrer as KN
from close_pieces import piece_chars
LV.P = KN.P = 32003
from linear_var import rewrite, invariants, analyse
from knorrer import knorrer, y_quasismooth
def ptxt(pol, names):
    return '+'.join(f'{c}' + ''.join(f'*{v}^{e}' for v, e in zip(names, mo) if e) for mo, c in pol.items()) or '0'
def check_rewrite(b, cols, gm, seed):
    rng = random.Random(seed); W, G = rewrite(b, cols, gm, rng)
    rng = random.Random(seed)  # same coefficients: rewrite draws them first
    N = len(b); F = {}
    for i in range(N):
        e = [0] * N; e[i] = 6; F[tuple(e)] = F.get(tuple(e), 0) + 1
    for m in gm:
        e = tuple(list(m) + [0] * (N - len(m))); F[e] = (F.get(e, 0) + rng.randrange(1, LV.P)) % LV.P
    xs = [f'x{i}' for i in range(N)]; zs = [f'z{j}' for j in range(len(W))]
    inv = invariants(b, cols)
    sc = f"ring r = {LV.P}, ({','.join(xs + zs)}), dp;\npoly F = {ptxt(F, xs)};\npoly G = {ptxt(G, zs)};\n"
    sc += f"map phi = r, {','.join(xs)}, {','.join(ptxt(p, xs) for w, p in inv)};\npoly D = phi(G) - F;\nprint(D == 0);\nquit;\n"
    return subprocess.run(['Singular', '-q'], input=sc, capture_output=True, text=True).stdout.strip() == '1'
n = int(sys.argv[1]); acc = []
for fn in sys.argv[2:]:
    for line in open(fn):
        cnt, ok, rest = line.split(' ', 2)
        if ok == '1':
            left, bv, _ = rest.split(' | ', 2); acc.append((left, bv))
random.seed(5); sample = random.sample(acc, min(n, len(acc))); bad = 0; tot = 0
for left, bv in sample:
    gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
    nn = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(nn))
    for b in piece_chars(gm, bvec):
        tot += 1; seed = random.randrange(10**6)
        rw = check_rewrite(b, cols, gm, seed)
        good = False
        for s2 in range(3):
            rng = random.Random(seed + 17 * s2); r = analyse(b, cols, gm, rng)
            if r[0] == 'LV' and r[4] <= 0 and r[3] < 0 and r[5] == len(r[1]) - 3: good = True
            else:
                W, G = rewrite(b, cols, gm, rng); k = knorrer(W, G); good = k[0] == 'KN' and k[3] <= 0
            if good:
                W, G = rewrite(b, cols, gm, random.Random(seed + 17 * s2)); good = y_quasismooth(W, G)
            if good: break
        if not (rw and good): bad += 1; print('FLAG', left, b, rw, good, flush=True)
print('sampled pieces', len(sample), 'characters', tot, 'flagged', bad)
