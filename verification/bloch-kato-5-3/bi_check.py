"""BK-11: for split p (11 <= p < PMAX), check Loeffler–Zerbes hypotheses for W (U_Q|G_K = W + W^sigma):
 ord: pi ordinary at both P | p  <=>  v_p(N(a_P)) == 1  (slopes {1,2} at one place, {0,3} at the other; det = N(P)^3)
 BI : residual images at v = (p, sqrt19 - r) of rho and rho^sigma contain SL2(F_p), not twist-equivalent (Goursat).
     SL2 test: (a) some Frob with irreducible char poly and t != 0 [not Borel, not off-Cartan]
               (b) some t^2/det not in {0,1,2,4} and not root of x^2-3x+1 [not A4/S4/A5 projective]
               (c) not dihedral: for every quadratic L = K(sqrt delta) unramified outside {2,19,p,inf}
                   some P inert in L has a_P != 0 mod v.
Uses aP.json from residual3.py (a_P labelled: a_P in P)."""
import json, itertools, sys
PMAX = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
d = json.load(open('aP.json'))
S = {int(k): v for k, v in json.load(open('../common-conjectures/u_split_3000.json')).items()}
def mul(a, b): return (a[0]*b[0] + 19*a[1]*b[1], a[0]*b[1] + a[1]*b[0])
def legP(delta, kind, rr, p):
    v = (delta[0] + delta[1]*rr) % p if kind == 'split' else (delta[0]**2 - 19*delta[1]**2) % p
    return 0 if v == 0 else (1 if pow(v, (p-1)//2, p) == 1 else -1)
def normgen(p):
    for y in range(0, 10**5):
        for sg in (1, -1):
            x2 = sg*p + 19*y*y
            if x2 >= 0:
                x = int(round(x2**0.5))
                if x*x == x2: return (x, y)
# conjugate data: a_{sigma P}: for split P=(q, sqrt19 - rr), sigma P = (q, sqrt19 + rr), a_{sigma P} = sigma(a_P)
byP = {}
for kind, rr, q, (x, y), NP in d: byP[(q, rr)] = (kind, x, y, NP)
def red(x, y, s, p): return (x + y*s) % p
res = []
for p in sorted(S):
    if p < 11 or p >= PMAX or p == 19: continue
    u, AA = S[p]
    ordn = (AA % p == 0) and (AA % (p*p) != 0)
    if not ordn: res.append((p, 'not ordinary')); continue
    s = next(t for t in range(p) if (t*t - 19) % p == 0)
    ok = {}
    for sv in (s, p - s):           # v = (p, sqrt19 - sv); rho mod v and rho^sigma mod v
        for which in ('rho', 'rho_sigma'):
            tr = []
            for kind, rr, q, (x, y), NP in d:
                if q == p: continue
                if which == 'rho': t = red(x, y, sv, p)
                else: t = red(x, -y, sv, p)     # a_{sigma P} = sigma(a_P) evaluated, i.e. trace of rho^sigma at Frob_P ... at P' resp.
                tr.append((kind, rr, q, t, pow(NP, 3, p)))
            A = any(tt != 0 and all((z*z - tt*z + dt) % p for z in range(p)) for _, _, _, tt, dt in tr)
            bad = {0, 1, 2, 4} | {z for z in range(p) if (z*z - 3*z + 1) % p == 0}
            B = any(dt % p and (tt*tt*pow(dt, -1, p)) % p not in bad for _, _, _, tt, dt in tr)
            gens = [(-1, 0), (170, 39), (13, 3), (0, 1)]
            g = normgen(p); gens += [g, (g[0], -g[1])]
            C = True
            for e in itertools.product((0, 1), repeat=len(gens)):
                if not any(e): continue
                delta = (1, 0)
                for gg, k in zip(gens, e):
                    if k: delta = mul(delta, gg)
                if not any(legP(delta, kind, rr, q) == -1 and tt != 0 for kind, rr, q, tt, dt in tr if q != p):
                    C = False; break
            ok[(sv, which)] = (A, B, C)
        # Goursat: rho, rho^sigma mod v not twist-equivalent: some P with t^2 != t'^2 (dets equal)
        tw = any((red(x, y, sv, p)**2 - red(x, -y, sv, p)**2) % p for kind, rr, q, (x, y), NP in d if q != p)
        ok[(sv, 'goursat')] = tw
    allok = all((v if isinstance(v, bool) else all(v)) for v in ok.values())
    res.append((p, 'BI ok' if allok else f'BI fail {ok}'))
good = [p for p, r in res if r == 'BI ok']
print('split p checked:', len(res)); print('not ordinary:', [p for p, r in res if r == 'not ordinary'])
print('BI fail:', [(p, r) for p, r in res if r.startswith('BI fail')])
print('LZ-eligible (ordinary + BI):', len(good), good)
json.dump(good, open('lz_primes.json', 'w'))
