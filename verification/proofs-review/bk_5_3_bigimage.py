# Reviewer (independent): BK-11 big-image + ordinarity checks for split p, 11 <= p < 3000.
import sys; sys.argv = ['x']
exec(open('/home/user/hodge/verification/proofs-review/bk_5_3_review.py').read().split('# ---- BK-9')[0])
def sq(a, p): a %= p; return a == 0 or pow(a, (p-1)//2, p) == 1
res = {}
for p, (u, AA) in sorted(S.items()):
    if p < 11 or p in (19,): continue
    ordi = (AA % p == 0) and (AA % (p*p) != 0)
    r = int(pari(f'lift(sqrt(Mod(19,{p})))'))
    ok_all = True; why = []
    for lr in (r, p - r):              # coefficient prime lambda = (p, w - lr)
        # sigma-conjugate traces: a_{sigma P}; for split P (w->rr) the conjugate prime is (w -> p-rr) and a_{sigma P} = sigma(a_P)
        recs = []
        for (q, NP, a, rr) in aP:
            if q == p: continue
            t = red(a, lr, p); ts = red((a[0], -a[1]), lr, p); d = pow(NP, 3, p)
            recs.append((q, rr, t, ts, d))
        for which in (2, 3):  # 2: rho_v (trace t), 3: rho_v^sigma (trace ts)
            irr = any((x[which]**2 - 4*x[4]) % p and not sq(x[which]**2 - 4*x[4], p) for x in recs)
            ratios = set((x[which]**2 * pow(x[4], -1, p)) % p for x in recs)
            exc = {0, 1, 2, 4} | {z for z in range(p) if (z*z - 3*z + 1) % p == 0}
            nonexc = bool(ratios - exc)
            g = {k: gens_base[k] for k in ('-1', 'eps', 'pi2', 'w')}
            # primes above p: generators of (p, w - r) and (p, w + r); find via PARI
            fa = pari(f'idealprimedec(nfinit(y^2-19),{p})')
            for P in fa:
                gen = pari(f'bnfisprincipal(bnfinit(y^2-19,1),{P})')[1]
                c = pari.nfbasistoalg(pari('nfinit(y^2-19)'), gen); c = pari.lift(c)
                c0 = int(pari.polcoef(c, 0)); c1 = int(pari.polcoef(c, 1)); g['P%d' % len(g)] = (c0, c1)
            dih = []
            for lab, d in subsets(g):
                killed = False
                for (q, NP, a, rr) in aP:
                    if q == p: continue
                    ii = inert_in(d, q, rr, p)
                    tr = red(a, lr, p) if which == 2 else red((a[0], -a[1]), lr, p)
                    if ii and tr != 0: killed = True; break
                if not killed: dih.append(lab)
            if not (irr and nonexc and not dih): ok_all = False; why.append((lr, which, irr, nonexc, dih))
        twist = any((x[2]**2 - x[3]**2) % p for x in recs)
        if not twist: ok_all = False; why.append((lr, 'twist-equiv'))
    res[p] = (ordi, ok_all, why)
bad = {p: v for p, v in res.items() if not (v[0] and v[1])}
print('split p checked:', len(res), ' passing both:', len(res) - len(bad))
print('failures:', bad)
