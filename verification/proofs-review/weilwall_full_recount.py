"""FULL independent recount of the weil-wall stages WW-5..WW-10 on the sextic-sixfold residual after PFT
(181 components, 53 628 classes; branch claim: 53 612 closed, 16 left, 180 components closed -> atlas 770/771).
Own code only (modules in this folder): class -> Shioda-Katsura pieces (own blocks), easy pieces (points, curves,
(1,1)-surfaces, PFT 3/4-folds by own kappa), and for each character of each hard piece the criteria
LV/KN/CU/DC/FC (weilwall_lvdcfc_check), FH/FP character tests (weilwall_fh_fp_recount) WITH own quasi-smoothness
checks (T in all charts; B', general member; no triple points for a>=4), and JW (join with the 2 leftover variables).
Usage: PART=i NPART=n python3 weilwall_full_recount.py residual_after_pft_d6_n8.txt.gz > out_i.txt"""
import sys, os, gzip, random, itertools, time
from math import gcd, comb
import sympy as sp
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import weilwall_lvdcfc_check as LVC
import weilwall_fh_fp_recount as FR
from weilwall_lvdcfc_check import sdim, tostr, PR
D = 6
ORIG_BP = LVC.best_partition
def blocks(mons, n=8):
    adj = {i: set() for i in range(n)}
    for m in mons:
        s = [i for i in range(n) if m[i]]
        for i in s: adj[i] |= set(s)
    seen, out = set(), []
    for i in range(n):
        if i in seen: continue
        st, comp = [i], []
        while st:
            v = st.pop()
            if v in seen: continue
            seen.add(v); comp.append(v); st += list(adj[v])
        out.append(sorted(comp))
    return out
def lattice(vecs, n):
    S = {(0,)*n}; fr = list(S)
    while fr:
        nf = []
        for s in fr:
            for v in vecs:
                t = tuple((x+y) % D for x, y in zip(s, v))
                if t not in S: S.add(t); nf.append(t)
        fr = nf
    return S
def kappa(b, cols):
    N = len(b); tot = 0
    for P in FR.all_best(b, cols)[:1]:
        pass
    byc = {}
    for j in range(N): byc.setdefault(cols[j], []).append(j)
    for cl in byc.values():
        bestc = -1
        def rec(i, parts):
            nonlocal bestc
            if i == len(cl):
                r = 0
                for U in parts:
                    q = D
                    for j in U:
                        q = gcd(q, b[j])
                        for e in cols[j]: q = gcd(q, e)
                    if len(U) == 1: r += q-1; continue
                    vals = [b[j] for j in U]
                    if len(set(vals)) < len(U): return
                    rp = D
                    for v in vals: rp = gcd(rp, v-vals[0])
                    r += rp*comb(len(U), 2) + (q-1)*len(U)
                bestc = max(bestc, r); return
            j = cl[i]
            for Pp in parts:
                Pp.append(j); rec(i+1, parts); Pp.pop()
            parts.append([j]); rec(i+1, parts); parts.pop()
        rec(0, []); tot += bestc
    return D - N - tot
# ---------------- quasi-smoothness helpers ----------------
def Gsym(out, M):
    lines = dict((l.split(' ', 1)[0], l.split(' ', 1)[1]) for l in out.strip().splitlines() if ' ' in l)
    if lines.get('INVAR') != '1' or lines.get('YQS') != '0': return None
    Y = sp.symbols('y1:%d' % (M+1))
    return Y, sp.expand(sp.sympify(lines['G'].replace('^', '**').replace('y(', 'yy('), locals={'yy': lambda i: Y[int(i)-1]}))
def fibre_charts(G, Y, W):
    """cubic fibration T over P^{a-1}: yield (chart polynomial in (t's, s, others), number of t's, fibre vars)"""
    xs = [i for i in range(len(W)) if W[i] == 1]; oth = [i for i in range(len(W)) if W[i] != 1]
    s_ = sp.Symbol('s'); P = sp.Poly(G, *Y)
    for ci in xs:
        ts = [Y[j] for j in xs if j != ci]; F = 0
        for mon, c in P.terms():
            k2 = sum(mon[j] for j in xs) + sum(mon[j] for j in oth if W[j] == 3)
            if k2 % 2: return
            F += c * sp.prod([Y[j]**mon[j] for j in xs if j != ci]) * s_**(k2//2) * sp.prod([Y[j]**mon[j] for j in oth])
        yield sp.expand(F), ts, [s_] + [Y[j] for j in oth]
def T_qs(G, Y, W):
    n = 0
    for F, ts, fv in fibre_charts(G, Y, W):
        n += 1
        dz, ds = sdim([tostr(F, ts + fv)], len(ts) + len(fv))
        if ds > len(ts): return False
    return n > 0
def no_triple(G, Y, W):
    for F, ts, fv in fibre_charts(G, Y, W):
        sec = [sp.diff(F, a, b_) for a, b_ in itertools.combinations_with_replacement(fv, 2)]
        sec = [q for q in sec if q != 0]
        if not sec: return False
        if any(not q.free_symbols for q in sec): continue        # nonzero constant: no triple point
        dz, ds = sdim([tostr(F, ts + fv)] + [tostr(q, ts + fv) for q in sec], len(ts) + len(fv), dim_only=True)
        if dz > len(ts): return False
    return True
def hyp_qs(F, vars_):
    if F == 0: return False
    dz, ds = sdim([tostr(F, vars_)], len(vars_)); return ds <= 0
# ---------------- per-character criteria ----------------
def char_closed(gm, b, ctx, rng):
    N = len(b); mm = [m + (0,)*(N-len(m)) for m in gm]; cols = tuple(tuple(x[j] for x in mm) for j in range(N))
    m = N - 2
    for Ppart in FR.all_best(b, cols):
        LVC.best_partition = lambda b_, c_, P_=Ppart: P_; FR.PARTITION = Ppart
        try:
            inv, invchars, Gam, bv = FR.setup(gm, b)
            W = [w for w, _ in invchars]
            for seed in (3, 5, 7):
                out, W2, M, N2 = LVC.analyse(gm, b, seed)
                r = LVC.lv_kn_cu_dc_fc(out, W2, M, N2, None)
                if isinstance(r, list) and set(r) & {'LV', 'KN', 'CU', 'DC', 'FC'}: return sorted(set(r) & {'LV', 'KN', 'CU', 'DC', 'FC'})[0]
                gs = Gsym(out, M)
                if gs is None: continue
                Y, G = gs
                a = W.count(1)
                # FH
                if a in (2, 3) and W.count(3) <= 1 and W.count(2) + W.count(3) == 5 and len(W) == a + 5 and \
                        all(w in (1, 2, 3) for w in W) and FR.fh(invchars, Gam, bv) and T_qs(G, Y, W):
                    return 'FH'
                # FP (pairs of equal weight)
                if m in (5, 6) and a >= 3 or (m in (5, 6) and a >= 2):
                    for i0, i1 in itertools.combinations(range(len(W)), 2):
                        if W[i0] != W[i1]: continue
                        memW = [W[i0]] + [W[j] for j in range(len(W)) if j not in (i0, i1)]
                        if memW.count(1) < 2 or sum(memW) <= 6: continue
                        FR.ALLW = True
                        if not FR.fp([invchars[i0], invchars[i1]] + [invchars[j] for j in range(len(W)) if j not in (i0, i1)], Gam, bv, m) \
                                if False else not fp_pair(invchars, Gam, bv, m, i0, i1): continue
                        rest = [Y[j] for j in range(len(W)) if j not in (i0, i1)]
                        lam = rng.randrange(2, PR)
                        if not hyp_qs(sp.expand(G.subs({Y[i0]: 0, Y[i1]: 0})), rest): continue
                        if not hyp_qs(sp.expand(G.subs(Y[i1], lam*Y[i0])), [Y[i0]] + rest): continue
                        if a >= 4 and not no_triple(G, Y, W): continue
                        return 'FP'
                # JW
                if m == 5 and ctx is not None and sum(W) == 12:
                    r = jw(G, Y, W, M, b, gm, ctx, rng)
                    if r: return 'JW'
        finally:
            LVC.best_partition = ORIG_BP; FR.PARTITION = None
    return None
def fp_pair(invchars, Gam, bv, m, i0, i1):
    Gam = FR.restrict(Gam, invchars[i1][1] - invchars[i0][1]); kb, kmb = FR.key(bv, Gam), FR.key(-bv, Gam)
    coords = [invchars[i0]] + [c for j, c in enumerate(invchars) if j not in (i0, i1)]
    sw = sum(w for w, _ in coords)
    qs = range(0, 2) if m == 5 else range(0, 6)
    degs = [6*(q+1) - sw for q in qs]
    J = FR.jac_chars(coords, [d_ for d_ in degs if d_ >= 0], Gam)
    import numpy as np
    shift = (Gam @ sum(v for _, v in coords)) % D
    Sh = set()
    for d_ in degs:
        if d_ < 0: continue
        for kk in J[d_]: Sh.add(((np.frombuffer(kk, dtype=np.int64) + shift) % D).tobytes())
    if m == 5: Sh |= {((-np.frombuffer(k, dtype=np.int64)) % D).tobytes() for k in list(Sh)}
    return kb not in Sh and kmb not in Sh
def jw(G, Y, W, M, b, gm, ctx, rng):
    N = len(b); m2 = ctx
    ui = [i for i, (w, p) in enumerate(LVC.invariants(b, tuple(tuple(x[j] for x in [mm + (0,)*(N-len(mm)) for mm in gm]) for j in range(N)))) if p == 'x(%d)^1' % N]
    if not ui: return False
    u = Y[ui[0]]; P = sp.Poly(G, u)
    if set(mo[0] for mo in P.monoms()) != {0, 6}: return False
    c = P.coeff_monomial(u**6)
    if c.free_symbols: return False
    for v in range(M):
        if Y[v] == u or sp.degree(G, Y[v]) != 1: continue
        A = sp.expand(sp.diff(G, Y[v])); B = sp.expand(G.subs(Y[v], 0))
        if not A.free_symbols or u in A.free_symbols: continue
        others = [Y[i] for i in range(M) if i != v]
        dz, ds = sdim([tostr(A, others), tostr(B, others)], M-1, minors2=True)
        if not (dz == M-3 and ds <= 0): continue
        z0, z1 = sp.symbols('z0 z1')
        f2 = z0**6 + z1**6 + sum(rng.randrange(1, PR)*z0**p_*z1**q_ for p_, q_ in m2)
        Bp = sp.expand(B - c*u**6 + c*f2)
        wv = [Y[i] for i in range(M) if i != v and Y[i] != u] + [z0, z1]
        dz2, ds2 = sdim([tostr(A, wv), tostr(Bp, wv)], len(wv), minors2=True)
        if dz2 == len(wv)-2 and ds2 <= 0 and (6 - W[v]) + 6 - (sum(W) - W[v] + 1) < 0: return True
    return False
# ---------------- driver ----------------
PIECE = {}
def piece_status(gmp, bv, ctx, rng):
    key = (tuple(gmp), bv, ctx)
    if key in PIECE: return PIECE[key]
    N = len(bv); m = N - 2
    L = lattice(gmp, N)
    chars = sorted({b for b in (tuple((x+y) % D for x, y in zip(bv, l)) for l in L) if 0 not in b})
    types = {sum(b)//D - 1 for b in chars}
    cols = tuple(tuple(mm[j] for mm in gmp) for j in range(N))
    st = None
    if len(types) == 1:
        p = types.pop()
        if m <= 1 or (m == 2 and p == 1): st = 'ok'
        elif (m == 3 or (m == 4 and 2*p == 4)) and max(kappa(b, cols) for b in chars) < 0: st = 'PFT'
    if st is None:
        tags = []; done = {}
        for b in chars:
            nb = tuple((-x) % D for x in b)
            if nb in done: tags.append(done[nb]); continue
            t = char_closed(list(gmp), b, ctx, rng)
            done[b] = t; tags.append(t)
            if t is None: break
        st = ('closed', tuple(sorted(set(tags)))) if all(tags) and len(tags) == len(chars) else ('open', m)
    PIECE[key] = st
    return st
if __name__ == '__main__':
    part, npart = int(os.environ.get('PART', 0)), int(os.environ.get('NPART', 1))
    lines = [l for l in gzip.open(sys.argv[1], 'rt') if l.strip().partition(' : ')[2].strip()]
    lim = int(os.environ.get('LIMIT', 0)) or None
    lines = lines[part::npart][:lim]
    skip = set()
    for fn in os.environ.get('SKIPFILES', '').split(','):
        if fn and os.path.exists(fn):
            skip |= {l[5:].split(' | ')[0].strip() for l in open(fn) if l.startswith('COMP ')}
    lines = [l for l in lines if l.strip().partition(' : ')[0].strip() not in skip]
    rng = random.Random(12345 + part)
    Ttot = Tacc = Cfull = 0; t0 = time.time()
    for line in lines:
        S, _, rest = line.strip().partition(' : ')
        mons = [tuple(int(c) for c in w) for w in S.split()]
        cls = rest.split(); acc = 0; why = {}
        for w in cls:
            a = tuple(int(c) for c in w); ok = True
            gs = blocks(mons)
            for g in gs:
                gm = [tuple(mo[i] for i in g) for mo in mons if any(mo[i] for i in g)]
                if not gm: continue
                k = (-sum(a[i] for i in g)) % D
                if k: bv = tuple(a[i] for i in g) + (k,); gmp = [mo + (0,) for mo in gm]
                else: bv = tuple(a[i] for i in g); gmp = gm
                rest_vars = [i for i in range(8) if i not in g]
                ctx = None
                if len(g) == 6 and k and len(rest_vars) == 2:
                    ctx = tuple(sorted((mo[rest_vars[0]], mo[rest_vars[1]]) for mo in mons if any(mo[i] for i in rest_vars)))
                st = piece_status(gmp, bv, ctx, rng)
                if st in ('ok', 'PFT') or st[0] == 'closed':
                    if st not in ('ok', 'PFT'):
                        for t in st[1]: why[t] = why.get(t, 0) + 0
                    continue
                ok = False; break
            acc += ok
        Ttot += len(cls); Tacc += acc; Cfull += acc == len(cls)
        print('COMP', S, '| classes', len(cls), 'closed', acc, '| pieces cached', len(PIECE), '| %.0fs' % (time.time()-t0), flush=True)
    tag = {}
    for k_, v_ in PIECE.items():
        if isinstance(v_, tuple) and v_[0] == 'closed':
            for t in v_[1]: tag[t] = tag.get(t, 0) + 1
    print('TOTAL part %d/%d: components %d, fully closed %d, classes %d, closed %d, open %d; closing tags over pieces %s'
          % (part, npart, len(lines), Cfull, Ttot, Tacc, Ttot - Tacc, tag), flush=True)
