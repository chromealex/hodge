"""Criterion FP (PROOFS WW-9): pencil of hyperplane sections x_{i1} = lambda x_{i0} of Y (two weight-1 coordinates).
Per character b: some pair (i0, i1) passes the character test (pencil_chars.fp_pairs), and with random coefficients
(seeds) (a) Y quasi-smooth, (b) base locus B' = Y ∩ {x_i0 = x_i1 = 0} quasi-smooth, (c) a random member F_lambda
quasi-smooth, (d) if Y has >= 4 weight-1 coordinates: no fibre of the cubic fibration T -> P^{a-1} has a point of
multiplicity >= 3 (excludes cones over plane cubics; needed for the Bloch-Srinivas support bound in WW-9).
Usage: fp_check.py pieces...   (pieces with ok=0)."""
import sys, random, subprocess
import linear_var as LV
from close_pieces import piece_chars
from linear_var import rewrite
from knorrer import y_quasismooth, sing_dim, ptxt
from pencil_chars import fp_pairs
def subst(G, i0, i1, lam, drop=False):
    P = LV.P; out = {}
    for mo, c in G.items():
        if drop:
            if mo[i0] or mo[i1]: continue
            key = tuple(e for j, e in enumerate(mo) if j not in (i0, i1))
            out[key] = (out.get(key, 0) + c) % P
        else:
            key = list(mo); k = key[i1]; key[i0] += k; key[i1] = 0
            key = tuple(e for j, e in enumerate(key) if j != i1)
            out[key] = (out.get(key, 0) + c * pow(lam, k, P)) % P
    return {k: v for k, v in out.items() if v}
def no_triple(W, G):
    P = LV.P; n = len(W); xs = [j for j in range(n) if W[j] == 1]; oth = [j for j in range(n) if W[j] != 1]
    for ci in xs:
        ts = [j for j in xs if j != ci]; F = {}
        for mo, c in G.items():
            k2 = sum(mo[j] for j in xs) + sum(mo[j] for j in oth if W[j] == 3)
            key = tuple(mo[j] for j in ts) + (k2 // 2,) + tuple(mo[j] for j in oth)
            F[key] = (F.get(key, 0) + c) % P
        F = {k: v for k, v in F.items() if v}
        tn = [f't{i}' for i in range(len(ts))]; fn = ['s'] + [f'f{j}' for j in range(len(oth))]
        sc = f"ring r = {P}, ({','.join(tn + fn)}), dp;\npoly F = {ptxt(F, tn + fn)};\nideal I = F;\n"
        sc += ''.join(f"I = I + diff(F, {v});\n" for v in fn)
        sc += ''.join(f"I = I + diff(diff(F, {v}), {u});\n" for i, v in enumerate(fn) for u in fn[i:])
        sc += "print(dim(std(I)));\nquit;\n"
        dm = int(subprocess.run(['Singular', '-q'], input=sc, capture_output=True, text=True, timeout=900).stdout.split()[0])
        if dm > len(ts): return False
    return True
def fp(b, cols, gm, N, seeds=(3, 5, 7)):
    W0, pairs = fp_pairs(b, cols, gm, N)
    if not pairs: return ('FPbad', tuple(sorted(W0)))
    a = W0.count(1)
    if a > 4 or any(w not in (1, 2, 3, 4) for w in W0) or len(W0) - a < 2: return ('FPshape', tuple(sorted(W0)))  # WW-9 local-term argument
    for sd in seeds:
        rng = random.Random(sd * 1000003 + sum(b) * 31 + b[0])
        W, G = rewrite(b, cols, gm, rng)
        if not y_quasismooth(W, G): continue
        if a >= 4 and not no_triple(W, G): continue
        for (i0, i1) in pairs:
            Bp = subst(G, i0, i1, 0, drop=True); nb = [f'z{j}' for j in range(len(W) - 2)]
            if sing_dim([ptxt(Bp, nb)], nb) > 0: continue
            Fl = subst(G, i0, i1, rng.randrange(2, LV.P)); nf = [f'z{j}' for j in range(len(W) - 1)]
            if sing_dim([ptxt(Fl, nf)], nf) > 0: continue
            return ('FP', tuple(sorted(W)), (i0, i1), sd)
    return ('FPsing', tuple(sorted(W0)))
if __name__ == '__main__':
    for fn in sys.argv[1:]:
        for line in open(fn):
            cnt, ok, rest = line.split(' ', 2)
            if ok == '1': continue
            left, bv, _ = rest.split(' | ', 2)
            gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
            N = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(N))
            res = []
            for b in piece_chars(gm, bvec):
                r = fp(b, cols, gm, N); res.append(r)
                if r[0] != 'FP': break
            print(cnt, int(all(r[0] == 'FP' for r in res)), left, '|', bv, '|', res, flush=True)
