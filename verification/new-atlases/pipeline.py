"""Run the project's criteria pipeline on a monomial atlas of Fermat deformations of arbitrary degree d, n = 8 or 10.
Steps (all existing, reviewed for d = 6 / d = 5; here with d as a parameter):
  J (atlas-general) | JF (fano6/jf_recount.jf_mask) | QB (fano6/quadric_bundle, even d)  -> residual
  per Shioda-Katsura piece of residual classes: ok (points, curves, (1,1)-surfaces), PFT (m = 3, 4; WW-2),
  LV (any m >= 3; WW-5, Singular), 'galois' purity of odd pieces (needed for the CM assembly WW-3 / Q6-1).
Usage: python3 pipeline.py d n [maxLV]   -> prints per-component table, writes pipeline_d{d}_n{n}.txt / residual"""
import sys, os, pickle, random, time
from collections import Counter
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
for sub in ('atlas-general', 'k3-quotients', 'fano6', 'weil-wall', 'quintic6'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
d, n = int(sys.argv[1]), int(sys.argv[2])
import classify_pieces, piece_ft, close_pieces, pft_sanity, linear_var
for mod in (classify_pieces, piece_ft, close_pieces, pft_sanity, linear_var): mod.d = d
import lv_d5
lv_d5.D = d
from components import Setting
from coverage_j import covered_J
from jf_recount import jf_mask, my_blocks
from close_pieces import piece_chars
from piece_ft import best_K

def groups(S):
    return my_blocks(S, n)

def piece_verdict(mons, g, a, cache):
    gm = tuple(tuple(m[i] for i in g) for m in mons if any(m[i] for i in g))
    k = (-sum(a[i] for i in g)) % d
    bvec = tuple([a[i] for i in g] + ([k] if k else []))
    N = len(bvec); m = N - 2
    key = (gm, bvec)
    if key in cache: return cache[key]
    cols = tuple(tuple(mm[i] for mm in gm) for i in range(len(g))) + ((tuple(0 for _ in gm),) if k else ())
    chars = piece_chars(list(gm), bvec)
    types = {sum(b) // d - 1 for b in chars}
    gal = None
    if m % 2 == 1:   # Galois conjugates of an odd piece: pure type needed for the CM assembly
        gal = all(len({sum(b) // d - 1 for b in piece_chars(list(gm), tuple(t * x % d for x in bvec))}) == 1
                  for t in range(1, d) if np.gcd(t, d) == 1)
    if len(types) != 1: v = ('VAR', m)
    else:
        p = types.pop()
        if m <= 1 or (m == 2 and p == 1): v = ('ok', m)
        elif m in (3, 4) and (m == 3 or 2 * p == m) and max(best_K(b, cols) for b in chars) < 0: v = ('PFT', m)
        elif 3 <= m <= 6 and (m % 2 == 1 or 2 * p == m):   # LV conclusion (WW-5 step 6) proved only for m <= 6
            ok = True; info = []
            for b in chars:
                rr = None
                for sd in (1, 2, 3):
                    rr = lv_d5.analyse(b, cols, list(gm), random.Random(sd))
                    if lv_d5.good(rr): break
                info.append(rr[:2])
                if not lv_d5.good(rr): ok = False; break
            v = ('LV', m, str(info[0][1])) if ok else ('open', m, p, str(info[-1][:2]))
        else: v = ('open', m, p)
    v = v + (('gal' if gal else 'NOGAL'),) if m % 2 == 1 else v
    cache[key] = v
    return v

if __name__ == '__main__':
    st = Setting(d, n)
    D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
    use_qb = d % 2 == 0
    if use_qb: from quadric_bundle import qb_mask
    T = Counter(); tot = 0; acc_all = 0; full = 0; cache = {}
    out = open(os.path.join(HERE, f'pipeline_d{d}_n{n}.txt'), 'w')
    res = open(os.path.join(HERE, f'residual_d{d}_n{n}.txt'), 'w')
    t0 = time.time()
    for key, (s, p, S) in D.items():
        Pidx, _ = st.P(S); A = st.C[Pidx]
        cj = covered_J(st, S, Pidx); jf = jf_mask(d, S, A)
        cb = np.asarray(qb_mask(st, S, Pidx), bool) if use_qb else np.zeros(len(Pidx), bool)
        u = cj | jf | cb
        acc = int(u.sum()); kinds = Counter(); left = []
        for a, c in zip(A, u):
            if c: continue
            a = tuple(int(x) for x in a)
            vs = [piece_verdict(S, g, a, cache) for g in groups(S)]
            good = all(v[0] in ('ok', 'PFT', 'LV') for v in vs) and all(v[-1] != 'NOGAL' for v in vs if v[1] % 2 == 1)
            acc += good
            kinds[tuple(sorted(v for v in vs if v[0] != 'ok'))] += 1
            if not good: left.append(''.join(map(str, a)))
        name = ' '.join(''.join(map(str, m)) for m in S)
        line = f'{name} | P={len(Pidx)} J={int(cj.sum())} JF={int(jf.sum())} QB={int(cb.sum())} J|JF|QB={int(u.sum())} final={acc}'
        print(line, flush=True); out.write(line + '\n')
        for k_, v_ in kinds.most_common(): out.write(f'    {v_} {k_}\n')
        if left: res.write(name + ' : ' + ' '.join(left) + '\n')
        tot += len(Pidx); acc_all += acc; full += acc == len(Pidx)
    summ = f'd={d} n={n}: components {len(D)}, classes {tot}, closed {acc_all}, full components {full}  ({time.time()-t0:.0f}s)'
    print(summ); out.write(summ + '\n')
