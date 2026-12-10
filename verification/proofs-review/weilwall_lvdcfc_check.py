"""Independent re-check (own code) of weil-wall WW-5..7 criteria on a random sample of accepted characters.
For a piece (block monomials, character b): random block equation mod p; own reflection-group partition (max
reflection weight); basic invariants; rewriting f as G(invariants) by Singular normal form in an elimination order
(own route, not the project's linear algebra); then own tests:
  Y quasi-smooth; LV (deg_v G = 1, Z = {A=B=0} CI, quasi-smooth, Fano); KN (weight-3 quadratic, Z after
  completing squares); CU (all weights even, smooth cubic); DC (weights 1,2^k,3, square, x even, cubic smooth);
  FC (weights 1,1,2^k(,3), cubic-fibration total space smooth in both charts, + B smooth for e=0).
Usage: python3 weilwall_lvdcfc_check.py N_LV N_DC N_FC seed"""
import sys, gzip, random, subprocess, itertools, os
from math import gcd, comb
D = 6; PR = 10009
WW = '/home/user/hodge/verification/weil-wall/'
def parse(line):
    head, bs, tags = [s.strip() for s in line.split('|')]
    mons = [tuple(int(c) for c in w) for w in head.split()[2:]]
    b = tuple(int(c) for c in bs)
    return mons, b, tags
def best_partition(b, cols):
    N = len(b); byc = {}
    for j in range(N): byc.setdefault(cols[j], []).append(j)
    out = []
    for cl in byc.values():
        best = None
        def rec(i, parts):
            nonlocal best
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
                if best is None or r > best[0]: best = (r, [list(U) for U in parts])
                return
            j = cl[i]
            for Pp in parts:
                Pp.append(j); rec(i+1, parts); Pp.pop()
            parts.append([j]); rec(i+1, parts); parts.pop()
        rec(0, [])
        out += best[1]
    return out
def invariants(b, cols):
    inv = []
    for U in best_partition(b, cols):
        q = D
        for j in U:
            q = gcd(q, b[j])
            for e in cols[j]: q = gcd(q, e)
        if len(U) == 1:
            inv.append((q, 'x(%d)^%d' % (U[0]+1, q))); continue
        vals = [b[j] for j in U]; rp = D
        for v in vals: rp = gcd(rp, v-vals[0])
        for k in range(1, len(U)):
            inv.append((rp*k, '+'.join('x(%d)^%d' % (j+1, rp*k) for j in U)))
        inv.append((len(U)*q, '*'.join('x(%d)^%d' % (j+1, q) for j in U)))
    return inv
SING_LIB = r'''
proc qs(poly G, int n) { ideal J = G, jacob(G); return(dim(std(J))); }
'''
def singular(code):
    r = subprocess.run(['Singular', '-q', '--no-warn'], input=code, capture_output=True, text=True, timeout=600)
    return r.stdout
def analyse(mons, b, seed):
    N = len(b); L = len(mons[0])
    if N == L+1: mons = [m+(0,) for m in mons]
    cols = tuple(tuple(m[j] for m in mons) for j in range(N))
    rng = random.Random(seed)
    terms = ['x(%d)^6' % (j+1) for j in range(N)]   # the family: Fermat (coefficient 1) + s_m x^m
    for m in mons:
        terms.append('%d*' % rng.randrange(1, PR) + '*'.join('x(%d)^%d' % (j+1, e) for j, e in enumerate(m) if e))
    f = '+'.join(terms)
    inv = invariants(b, cols); M = len(inv); W = [w for w, _ in inv]
    code = 'ring R=%d,(x(1..%d),y(1..%d)),(dp(%d),wp(%s));\n' % (PR, N, M, N, ','.join(map(str, W)))
    code += 'ideal I=' + ','.join('y(%d)-(%s)' % (i+1, p) for i, (_, p) in enumerate(inv)) + ';\n'
    code += 'option(redSB); option(redTail); ideal S=std(I); poly f=%s; poly G=reduce(f,S);\n' % f
    code += 'int ok=1; int i; for(i=1;i<=%d;i++){ if(diff(G,x(i))!=0){ok=0;} }\n' % N
    code += 'print("INVAR " + string(ok));\n'
    code += 'ring T=%d,(y(1..%d)),wp(%s); poly G=imap(R,G); print("G " + string(G));\n' % (PR, M, ','.join(map(str, W)))
    code += 'ideal J=G,jacob(G); print("YQS " + string(dim(std(J))));\n'
    # LV: variables with deg 1
    code += 'int v; for(v=1;v<=%d;v++){ matrix C=coef(G,y(v)); int dv=deg(G,intvec(%s)); }\n' % (M, ','.join('0' for _ in range(M)))
    out = singular(code)
    return out, W, M, N
import sympy as sp
def sdim(polys, nvars, minors2=False, dim_only=False):
    """dimension of the affine cone singular-locus ideal over F_PR (Singular).  dim_only: only dim V(Z) (second entry -1)."""
    code = 'ring S=%d,(v(1..%d)),dp; ideal Z=%s;\n' % (PR, nvars, ','.join(polys))
    if dim_only: code += 'print("D "+string(dim(std(Z)))+" -1");\n'
    elif minors2: code += 'ideal J=Z+minor(jacob(Z),2); print("D "+string(dim(std(Z)))+" "+string(dim(std(J))));\n'
    else: code += 'ideal J=Z+jacob(Z); print("D "+string(dim(std(Z)))+" "+string(dim(std(J))));\n'
    o = singular(code)
    for l in o.splitlines():
        if l.startswith('D '): a, b = l.split()[1:]; return int(a), int(b)
    raise RuntimeError(o)
def tostr(expr, syms):
    e = sp.expand(expr)
    rep = {sy: sp.Symbol('v(%d)' % (i+1)) for i, sy in enumerate(syms)}
    return str(e.xreplace(rep)).replace('**', '^')
def modp(expr):
    P = sp.Poly(sp.expand(expr), *sorted(expr.free_symbols, key=str)) if expr.free_symbols else None
    if P is None: return sp.Integer(int(expr) % PR) if expr.is_Integer else sp.Integer(int(sp.Rational(expr).p * pow(sp.Rational(expr).q, -1, PR)) % PR)
    out = 0
    for mon, c in P.terms():
        c = sp.Rational(c); cm = (int(c.p) * pow(int(c.q), -1, PR)) % PR
        if cm: out += cm * sp.prod([g**k for g, k in zip(P.gens, mon)])
    return out
def inv(c): return pow(int(c) % PR, -1, PR)
def lv_kn_cu_dc_fc(out, W, M, N, mode):
    lines = dict((l.split(' ', 1)[0], l.split(' ', 1)[1]) for l in out.strip().splitlines() if ' ' in l)
    if lines.get('INVAR') != '1': return 'NOT-INVARIANT'
    if lines.get('YQS') != '0': return 'Y-not-qs'
    Y = sp.symbols('y1:%d' % (M+1))
    G = sp.sympify(lines['G'].replace('^', '**').replace('y(', 'Y[').replace(')', ']').replace('Y[', 'yy(').replace(']', ')'), locals={'yy': lambda i: Y[int(i)-1]})
    G = sp.expand(G); m = N - 2; res = []
    if m == 6 and M == 8 and all(w % 2 == 0 for w in W): res.append('CU')
    Wsum = sum(W)
    # LV
    for v in range(M):
        if sp.degree(G, Y[v]) != 1: continue
        A = sp.expand(sp.diff(G, Y[v])); B = sp.expand(G.subs(Y[v], 0))
        if not A.free_symbols: continue
        others = [Y[i] for i in range(M) if i != v]
        degA = 6 - W[v]
        dz, ds = sdim([tostr(A, others), tostr(B, others)], M-1, minors2=True)
        if dz == M-3 and ds <= 0 and degA + 6 < Wsum - W[v]: res.append('LV'); break
    w1 = [i for i in range(M) if W[i] == 1]; w3 = [i for i in range(M) if W[i] == 3]; w2 = [i for i in range(M) if W[i] == 2]
    # KN
    if len(w3) >= 2 and all(sp.degree(G, Y[i]) <= 2 for i in w3):
        ys = [Y[i] for i in w3]; k = len(ys)
        Q = sp.Matrix(k, k, lambda i, j: sp.diff(G, ys[i], ys[j]))
        if all(not q.free_symbols for q in Q) and sp.Matrix(Q).det() % PR != 0:
            Lv = sp.Matrix([sp.diff(G, yy).subs({z: 0 for z in ys}) for yy in ys])
            B = G.subs({z: 0 for z in ys})
            Qi = Q.inv_mod(PR)
            Bp = modp(sp.expand(B - sp.Rational(1, 2)*(Lv.T*Qi*Lv)[0]))
            xs = [Y[i] for i in range(M) if i not in w3]; ts = sp.symbols('t1:%d' % (k-1)) if k > 2 else ()
            Zp = sp.expand(sum(t**2 for t in ts) + Bp)
            dz, ds = sdim([tostr(Zp, list(xs)+list(ts))], len(xs)+len(ts))
            wz = sum(W[i] for i in range(M) if i not in w3) + 3*(k-2)
            if ds <= 0 and wz > 6: res.append('KN')
    # DC
    if len(w1) == 1 and len(w3) == 1 and len(w2) == M-2:
        x, y = Y[w1[0]], Y[w3[0]]
        c = sp.expand(sp.diff(G, y, 2)/2); Lc = sp.expand(sp.diff(G, y).subs(y, 0)); R0 = sp.expand(G.subs(y, 0))
        if not c.free_symbols and c % PR:
            R = modp(sp.expand(R0 - Lc**2*inv(4*c)))
            if sp.expand(R - R.subs(x, -x)) == 0:
                s_, w_ = sp.symbols('s w'); zs = [Y[i] for i in w2]
                F = 0
                for mon, co in sp.Poly(R, x).terms(): F += co * s_**(mon[0]//2)
                F = sp.expand(F + c*s_*w_**2)
                dz, ds = sdim([tostr(F, [s_]+zs+[w_])], M)
                res.append('DC' if ds <= 0 else 'DCsing')
            else: res.append('DCodd')
    # FC
    if m == 6 and len(w1) == 2 and len(w3) <= 1 and len(w2) == M-2-len(w3):
        x0, x1 = Y[w1[0]], Y[w1[1]]; zs = [Y[i] for i in w2]; s_, w_, lam = sp.symbols('s w lam')
        if w3:
            y = Y[w3[0]]; c = sp.expand(sp.diff(G, y, 2)/2); Lc = sp.expand(sp.diff(G, y).subs(y, 0))
            R = modp(sp.expand(G.subs(y, 0) - Lc**2*inv(4*c)))
        else: c = 0; R = G
        F = 0
        for mon, co in sp.Poly(R, x0, x1).terms():
            a0, a1 = mon; F += co * x0**a0 * x1**a1 * s_**((a0+a1)//2)
        F = sp.expand(F + c*s_*w_**2)
        vars_ = [s_]+zs+([w_] if w3 else [])
        ok = True
        for chart in (F.subs({x0: 1, x1: lam}), F.subs({x1: 1, x0: lam})):
            dz, ds = sdim([tostr(sp.expand(chart), [lam]+vars_)], len(vars_)+1)
            if ds > 1: ok = False
        if not w3:
            Bz = sp.expand(R.subs({x0: 0, x1: 0}))
            dz, ds = sdim([tostr(Bz, zs)], len(zs)); ok = ok and ds <= 0
        res.append('FC' if ok else 'FCsing')
    return res
if __name__ == '__main__':
    n, seed = int(sys.argv[1]), int(sys.argv[2])
    random.seed(seed)
    ALL = list(gzip.open(WW+'lvkn_results_d6_n8.txt.gz', 'rt'))
    FCL = list(gzip.open(WW+'fc_results_d6_n8.txt.gz', 'rt'))
    def pick(lines, tag, k):
        L = [l for l in lines if tag in l.split('|')[2]]
        return random.sample(L, min(k, len(L)))
    groups = {'LV': pick(ALL, "('LV'", n), 'KN': pick(ALL, "('KN'", n//2), 'CU': pick(ALL, "('CU'", n//2),
              'DC': pick(ALL, "('DC'", n), 'FC': pick(FCL, "('FC'", n//2), 'FAIL(neg)': pick(ALL, "('fail'", n//2)}
    tally = {}
    for kind, lines in groups.items():
        for line in lines:
            mons, b, tags = parse(line)
            theirs = sorted(set(t for t in ('LV', 'KN', 'CU', 'DC', 'FC') if "('%s'" % t in tags))
            mine = None
            for s_ in (3, 5, 7):
                out, W, M, N = analyse(mons, b, s_)
                r = lv_kn_cu_dc_fc(out, W, M, N, kind)
                mine = r
                if isinstance(r, list) and (set(r) & {'LV', 'KN', 'CU', 'DC', 'FC'}): break
            acc = isinstance(mine, list) and bool(set(mine) & {'LV', 'KN', 'CU', 'DC', 'FC'})
            if kind == 'FAIL(neg)': ok = not acc
            else: ok = acc
            tally.setdefault(kind, [0, 0]); tally[kind][0 if ok else 1] += 1
            print(kind, 'theirs', theirs, 'mine', mine, 'W', W, 'OK' if ok else 'DIFF', flush=True)
    print('TALLY (agree, disagree):', tally)
