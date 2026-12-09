"""Well-formedness check for the LV/KN carriers Z (reviewer caveat on WW-5: K_Z = O(sum deg - sum w) needs a
well-formed quasi-smooth complete intersection).  Z ⊂ P(W_Z) is well-formed iff for every prime p the locus
Z ∩ Π_p, Π_p = {x_i = 0 for all i with p ∤ w_i}, has codimension ≥ 2 in Z (this also forces P(W_Z) well-formed:
a non-well-formed P(W_Z) has a coordinate hyperplane inside some Π_p).  Checked with Singular on the affine cones.
For every accepted LV/KN character we redo the search (seeds; first linear variable v that passes) and now also
demand well-formedness (after dividing all weights and degrees by their common gcd).  Usage: wf_check.py lvkn_outputs...  (prints per piece: cnt ok gm | bvec | verdicts)"""
import sys, random, subprocess
from math import gcd
import linear_var as LV
from close_pieces import piece_chars
from linear_var import rewrite
from knorrer import y_quasismooth, ptxt, padd, pmul
def zcheck(polys, names, Wz):
    """returns (sing-dim of cone, dim of cone, ok_wellformed, worst p)"""
    P = LV.P; ps = sorted({p for w in Wz for p in (2, 3, 5, 7) if w % p == 0})
    sc = f"ring r = {P}, ({','.join(names)}), dp;\nideal I = {','.join(polys)};\nmatrix J = jacob(I);\n"
    sc += f"print(dim(std(I + minor(J, size(I)))));\nprint(dim(std(I)));\n"
    for p in ps:
        kill = [nm for nm, w in zip(names, Wz) if w % p]
        sc += f"print(dim(std(I + ideal({','.join(kill) if kill else '0'}))));\n"
    sc += "quit;\n"
    out = [int(x) for x in subprocess.run(['Singular', '-q'], input=sc, capture_output=True, text=True, timeout=900).stdout.split()]
    sd, zd = out[0], out[1]
    bad = [p for p, dp in zip(ps, out[2:]) if dp > zd - 2]
    return sd, zd, not bad, bad
def lv_try(W, G):
    n = len(W); names = [f'z{j}' for j in range(n)]; last = None
    for v in range(n):
        if max(mo[v] for mo in G) != 1: continue
        A = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in G.items() if mo[v] == 1}
        B = {tuple(x for j, x in enumerate(mo) if j != v): c for mo, c in G.items() if mo[v] == 0}
        if all(sum(mo) == 0 for mo in A): continue
        # normalise: if every weight of Y is divisible by g, P(W) = P(W/g) and degrees become (6 - w_v)/g, 6/g
        g = 0
        for w in W: g = gcd(g, w)
        Wz = [w // g for j, w in enumerate(W) if j != v]; K = ((6 - W[v]) + 6) // g - sum(Wz)
        if K >= 0: continue
        nm = [x for j, x in enumerate(names) if j != v]
        sd, zd, wf, bad = zcheck([ptxt(A, nm), ptxt(B, nm)], nm, Wz)
        if sd <= 0 and zd == n - 3:
            if wf: return ('LVwf', W, v, K)
            last = ('LVnotwf', W, v, K, bad)
    return last or ('noLV',)
def kn_try(W, G):
    P = LV.P; n = len(W); Y3 = [j for j in range(n) if W[j] == 3]; X = [j for j in range(n) if W[j] != 3]
    if len(Y3) < 2: return ('noKN',)
    import knorrer as KNm
    r = KNm.knorrer(W, G)
    if r[0] != 'KN' or r[3] > 0: return ('noKN',)
    # rebuild Z exactly as knorrer() does (re-run its internals through a hook)
    Z, names, Wz = KNm.last_Z
    sd, zd, wf, bad = zcheck([ptxt(Z, names)], names, Wz)
    return ('KNwf', W) if wf and sd <= 0 else ('KNnotwf', W, bad)
if __name__ == '__main__':
    for fn in sys.argv[1:]:
        for line in open(fn):
            cnt, ok, rest = line.split(' ', 2)
            if ok != '1': continue
            left, bv, info = rest.split(' | ', 2)
            if 'LV' not in info and 'KN' not in info: continue
            gm = [tuple(int(c) for c in m) for m in left.split()]; bvec = tuple(int(c) for c in bv)
            n = len(bvec); cols = tuple(tuple(mm[i] for mm in gm) if i < len(gm[0]) else tuple(0 for _ in gm) for i in range(n))
            good = True; out = []
            for b in piece_chars(gm, bvec):
                res = None; last = None
                for seed in range(1, 6):
                    W, G = rewrite(b, cols, gm, random.Random(seed * 7919 + sum(b) * 31 + b[0]))
                    r = lv_try(W, G)
                    if r[0] != 'LVwf':
                        k = kn_try(W, G); r = k if k[0] == 'KNwf' else (r if r[0] != 'noLV' else k)
                    last = r
                    if r[0] in ('LVwf', 'KNwf') and y_quasismooth(W, G): res = r; break
                if not res: good = False; out.append(last); break
                out.append(res[:2] + res[2:3])
            print(cnt, int(good), left, '|', bv, '|', out, flush=True)
