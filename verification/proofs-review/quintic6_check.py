"""Independent check (own code) of quintic6 Q6-1 (PFT d=5 + Galois purity) and Q6-2 (LV d=5) on the residual
after J u JF (residual_jf_d5_n8.txt). For each class: own Shioda-Katsura blocks -> pieces; easy pieces; 3-dim pieces:
single Hodge type on the coset, kappa<0 (own formula, D=5), and for all t in (Z/5)^*: coset of t*b single type
and one-dimensional; whole-X 6-dim pieces: own LV (lv_d5_own: invariants, Singular rewrite, Y qs, Z=A=B=0 CI qs
Fano), all tie partitions, seeds 3,5.  Well-formedness of Z NOT checked here."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import weilwall_full_recount as W
import weilwall_fh_fp_recount as FR
import lv_d5_own as LVC
W.D = 5; FR.D = 5
D = 5
from math import gcd
def coset(gmp, bv):
    L = W.lattice(gmp, len(bv))
    return sorted({b for b in (tuple((x+y) % D for x, y in zip(bv, l)) for l in L) if 0 not in b})
def types(ch): return {sum(b)//D - 1 for b in ch}
PC = {}
def piece(gmp, bv):
    key = (tuple(gmp), bv)
    if key in PC: return PC[key]
    N = len(bv); m = N - 2; ch = coset(gmp, bv); ty = types(ch)
    cols = tuple(tuple(mm[j] for mm in gmp) for j in range(N))
    st = 'open'
    if len(ty) == 1 and (m <= 1 or (m == 2 and list(ty)[0] == 1)): st = 'ok'
    elif m == 3:
        k = max(W.kappa(b, cols) for b in ch)
        pure = all(len(types(coset(gmp, tuple(t*x % D for x in bv)))) == 1 and len(coset(gmp, tuple(t*x % D for x in bv))) == 1 for t in range(1, 5))
        if len(ty) == 1 and k < 0 and pure: st = 'PFT'
        else: st = ('m3fail', k, pure, len(ch))
    elif m == 6:
        ok = True
        for b in ch:
            good = False
            for P in FR.all_best(b, cols):
                LVC.best_partition = lambda b_, c_, P_=P: P_
                for seed in (3, 5):
                    out, W2, M, N2 = LVC.analyse(list(gmp), b, seed)
                    r = LVC.lv_kn_cu_dc_fc(out, W2, M, N2, None)
                    if isinstance(r, list) and 'LV' in r: good = True; break
                if good: break
            if not good: ok = False; break
        st = 'LV' if ok else 'LVfail'
    PC[key] = st; return st
tot = {}
for line in open(sys.argv[1]):
    S, _, rest = line.strip().partition(' : ')
    mons = [tuple(int(c) for c in w) for w in S.split()]
    cls = rest.split(); res = {}
    for w in cls:
        a = tuple(int(c) for c in w); tags = []
        for g in W.blocks(mons):
            gm = [tuple(mo[i] for i in g) for mo in mons if any(mo[i] for i in g)]
            if not gm: continue
            k = (-sum(a[i] for i in g)) % D
            if k: bv = tuple(a[i] for i in g) + (k,); gmp = [mo + (0,) for mo in gm]
            else: bv = tuple(a[i] for i in g); gmp = gm
            st = piece(gmp, bv); tags.append(st if isinstance(st, str) else 'm3fail')
        t = 'closed:' + '+'.join(sorted(set(x for x in tags if x not in ('ok',)))) if all(x in ('ok', 'PFT', 'LV') for x in tags) else 'OPEN:' + ','.join(tags)
        res[t] = res.get(t, 0) + 1
    print('COMP', S, '| classes', len(cls), res, flush=True)
    for k_, v_ in res.items(): tot[k_] = tot.get(k_, 0) + v_
print('TOTAL', tot, {k: v for k, v in PC.items() if not isinstance(v, str)} if any(not isinstance(v, str) for v in PC.values()) else '')
