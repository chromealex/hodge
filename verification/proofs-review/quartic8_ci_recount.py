"""Own recount of NA-2 (quartic eightfolds, P^9, 697 components from atlas-general/components_d4_n10.pkl, S lists only).
(1) Own block supports by Singular over Q(zeta8): det Jac(A,B) of each block (L, Q, AS1, AS2), F_block = sum A B checked,
    and a whole-design check at n=10 for one design per type (product formula).
(2) Own persistence: Galois-stable pure middle cosets (sum a = 20) of the lattice of S mod 4.
(3) Own design enumeration: all partitions of the 10 variables into pairs (L or Q) and quadruples (AS1 with each choice of
    special pair, AS2 with each 2+2 split); a design covers its support if support subset of P."""
import sys, os, pickle, itertools, subprocess, re, numpy as np
d, n = 4, 10
X = lambda k: f"x({k})"; z = "a"; I = "a^2"; r = "(a-a^3)"
def block(kind, vs):
    if kind == 'L':
        i, j = vs; return [(f"{X(i)}-{z}*{X(j)}", f"({X(i)}^3+{z}*{X(i)}^2*{X(j)}+{z}^2*{X(i)}*{X(j)}^2+{z}^3*{X(j)}^3)")]
    if kind == 'Q':
        i, j = vs; return [(f"{X(i)}^2-{I}*{X(j)}^2", f"{X(i)}^2+{I}*{X(j)}^2")]
    if kind == 'AS1':
        y0, y1, y2, y3 = vs
        return [(f"{X(y0)}^2-{r}*{X(y1)}*{X(y2)}", f"{X(y0)}^2+{r}*{X(y1)}*{X(y2)}"), (f"{X(y1)}^2+{X(y2)}^2-{I}*{X(y3)}^2", f"{X(y1)}^2+{X(y2)}^2+{I}*{X(y3)}^2")]
    y0, y3, y1, y2 = vs
    return [(f"{X(y0)}*{X(y3)}-{I}*{X(y1)}*{X(y2)}", f"-2*({X(y0)}*{X(y3)}+{I}*{X(y1)}*{X(y2)})"), (f"{X(y0)}^2+{X(y3)}^2-{I}*({X(y1)}^2+{X(y2)}^2)", f"{X(y0)}^2+{X(y3)}^2+{I}*({X(y1)}^2+{X(y2)}^2)")]
def support(design, nv):
    eqs = [e for k, v in design for e in block(k, v)]
    As = ','.join(a for a, b in eqs); Bs = ','.join(b for a, b in eqs); chk = '+'.join(f"({a})*({b})" for a, b in eqs)
    s = f"""ring R=(0,a),(x(0..{nv-1})),dp; minpoly=a^4+1; poly F=0; int i; for(i=0;i<={nv-1};i++){{F=F+x(i)^4;}}
"CHK"; F-({chk})==0; ideal J={As}; "DIM"; dim(std(J)); matrix M=jacob(ideal({As},{Bs})); poly D=det(M);
"TERMS"; int k; for (k=1;k<=size(D);k++) {{ string(leadexp(D[k])); }} quit;"""
    o = subprocess.run(['Singular', '-q'], input=s, capture_output=True, text=True).stdout
    L = [l for l in o.split('\n') if l.strip()]
    assert L[L.index('CHK')+1] == '1'
    dim = int(L[L.index('DIM')+1])
    exps = [tuple(int(t) for t in re.findall(r'-?\d+', l)) for l in L[L.index('TERMS')+1:]]
    return dim, sorted({tuple(3-e for e in ex) for ex in exps if all(e <= 2 for e in ex)})
BS = {}
if os.environ.get("SKIPSING"): BS = {"L": [(1, 3), (2, 2), (3, 1)], "Q": [(2, 2)], "AS1": [(2, 1, 3, 2), (2, 3, 1, 2)], "AS2": [(1, 1, 3, 3), (1, 3, 1, 3), (3, 1, 3, 1), (3, 3, 1, 1)]}
for kind, vs, nv in ([] if os.environ.get("SKIPSING") else (('L', (0, 1), 2), ('Q', (0, 1), 2), ('AS1', (0, 1, 2, 3), 4), ('AS2', (0, 3, 1, 2), 4))):
    dim, sup = support([(kind, vs)], nv); BS[kind] = sup
    print('block', kind, 'affine dim of V(A)', dim, 'support', sup, flush=True)
# product formula check at n=10 on one design per mixed type
for des in ([] if os.environ.get('SKIPSING') else [[('L', (0, 1)), ('Q', (2, 3)), ('L', (4, 5)), ('Q', (6, 7)), ('L', (8, 9))], [('AS1', (0, 1, 2, 3)), ('AS2', (4, 7, 5, 6)), ('L', (8, 9))]]):
    dim, sup = support(des, 10)
    prod = set()
    parts = []
    for k, vs in des:
        parts.append([(k, vs, s) for s in BS[k]])
    for combo in itertools.product(*parts):
        a = [0]*10
        for k, vs, s in combo:
            # BS[k] is indexed in the order of the block's variable tuple used in support(): for AS2 order (y0,y3,y1,y2)->vars
            order = (vs[0], vs[2], vs[3], vs[1]) if k == 'AS2' else vs
            for v, val in zip(order, s): a[v] = val
        prod.add(tuple(a))
    print('design', [k for k, _ in des], 'CI dim', dim, '(5 = affine dim of 4-fold cone)', 'product formula ok:', set(sup) == prod, len(sup), flush=True)
# ---------------- (2)+(3) coverage ----------------
def hnf(gens):
    rows = [list(g) for g in gens] + [[d if i == j else 0 for j in range(n)] for i in range(n)]
    H = []
    for col in range(n):
        piv = [r_ for r_ in rows if r_[col]]; rest = [r_ for r_ in rows if not r_[col]]
        while len(piv) > 1:
            piv.sort(key=lambda r_: abs(r_[col])); p = piv[0]; new = [p]
            for r_ in piv[1:]:
                q = r_[col]//p[col]; r2 = [x-q*y for x, y in zip(r_, p)]
                (new if r2[col] else rest).append(r2)
            piv = new
        p = piv[0]; p = [-x for x in p] if p[col] < 0 else p; H.append(p); rows = rest
    return np.array(H, dtype=np.int64)
chars = np.array([a for a in itertools.product(range(1, d), repeat=n) if sum(a) % d == 0], dtype=np.int64)
cidx = {tuple(a): i for i, a in enumerate(chars)}
gal = np.array([cidx[tuple((3*a) % d)] for a in chars]); middle = chars.sum(1) == 20
def P_of(S):
    Hn = hnf(S); Xc = chars.copy()
    for i in range(n):
        q = np.floor_divide(Xc[:, i], Hn[i, i]); Xc -= q[:, None]*Hn[i][None, :]
    _, lab = np.unique(Xc, axis=0, return_inverse=True); lab = lab.ravel()
    bad = np.zeros(lab.max()+1, bool); np.logical_or.at(bad, lab[~middle], True); Q = ~bad[lab]
    return Q & Q[gal]
def place(k, vs, s):
    order = (vs[0], vs[2], vs[3], vs[1]) if k == 'AS2' else vs
    return dict(zip(order, s))
def options(rest):
    i = rest[0]; out = []
    for j in rest[1:]:
        out += [('L', (i, j)), ('Q', (i, j))]
    for trio in itertools.combinations(rest[1:], 3):
        q = (i,) + trio
        for pair in itertools.combinations(q, 2):                  # AS1 special pair = (y0,y3)
            o = [v for v in q if v not in pair]
            for y1, y2 in ((o[0], o[1]),):                           # support symmetric in y1<->y2
                out.append(('AS1', (pair[0], y1, y2, pair[1])))
        for t in q[1:]:                                              # AS2 split {i,t} | others ; vs=(y0,y3,y1,y2)
            o = [v for v in q if v not in (i, t)]
            out.append(('AS2', (i, t, o[0], o[1])))
    return out
def cover(Pset):
    Parr = np.array(sorted(Pset)); covered = set()
    projcache = {}
    def proj(vars_):
        key = tuple(sorted(vars_))
        if key not in projcache: projcache[key] = set(map(tuple, Parr[:, list(key)]))
        return projcache[key]
    def rec(rest, assigned_vars, partial):
        if not rest:
            for a in partial:
                if a not in Pset: return
            covered.update(partial); return
        for k, vs in options(rest):
            newv = assigned_vars + [v for v in vs]
            newp = []
            for a in partial:
                for s_ in BS[k]:
                    dct = dict(zip(assigned_vars, a)); dct.update(place(k, vs, s_)); newp.append(tuple(dct[v] for v in newv))
            pr = proj(newv); key = tuple(sorted(range(len(newv)), key=lambda t: newv[t]))
            if all(tuple(p[t] for t in key) in pr for p in newp):
                rec([v for v in rest if v not in vs], newv, newp)
    rec(list(range(n)), [], [()])
    # covered tuples are in order of assignment; they were reordered? we stored partial in assigned order -> fix
    return covered
def cover_sorted(Pset):
    Parr = np.array(sorted(Pset)); covered = set(); projcache = {}
    def proj(mask):
        if mask not in projcache:
            sel = [k for k in range(n) if mask >> k & 1]; projcache[mask] = set(map(tuple, Parr[:, sel]))
        return projcache[mask]
    def rec(rest, mask, partial):
        if not rest:
            if all(a in Pset for a in partial): covered.update(partial)
            return
        for k, vs in options(rest):
            m2 = mask
            for v in vs: m2 |= 1 << v
            sel = [t for t in range(n) if m2 >> t & 1]
            newp = []
            for a in partial:
                for s_ in BS[k]:
                    b = list(a); 
                    for v, val in place(k, vs, s_).items(): b[v] = val
                    newp.append(tuple(b))
            pr = proj(m2)
            if all(tuple(p[t] for t in sel) in pr for p in newp):
                rec([v for v in rest if v not in vs], m2, newp)
    rec(list(range(n)), 0, [tuple([0]*n)])
    return covered
D = pickle.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'atlas-general', 'components_d4_n10.pkl'), 'rb'))
part, npart = int(os.environ.get('PART', 0)), int(os.environ.get('NPART', 1))
tot = cov = full = 0
for idx, (k_, (s_, p_, S)) in enumerate(D.items()):
    if idx % npart != part: continue
    mask = P_of([list(m) for m in S]); Pset = set(map(tuple, chars[mask]))
    c = cover_sorted(Pset)
    tot += len(Pset); cov += len(c & Pset); full += Pset <= c
    print('COMP', ' '.join(''.join(map(str, m)) for m in S), '| P', len(Pset), 'covered', len(c & Pset), flush=True)
print('TOTAL part %d/%d: classes %d covered %d full %d' % (part, npart, tot, cov, full), flush=True)
