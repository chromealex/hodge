"""Hodge classes vs. Lefschetz (divisor-generated) classes on an abelian variety, from its complexified
Hodge group G acting on V = H^1(A,C) (dim 2g).

Input: a Cartan subalgebra given by diagonal matrices (list of integer vectors of length 2g, the torus of G
including its centre) and the simple raising operators E_alpha (2g x 2g integer matrices).
Hodge classes in H^k = (wedge^k V)^G = {v of torus weight 0 : E_alpha v = 0 for all simple alpha}
(for connected reductive G: weight 0 for a maximal torus + killed by simple raising operators = trivial isotypic part).
Divisor-generated part in H^{2k} = span of wedge products of k classes from H^2.
All ranks exact mod a large prime P (entries are small integers; kernels mod P >= over Q, ranks mod P <= over Q,
so 'exceptional' printed is >= the true value only if P is unlucky; we use two primes).
"""
import itertools
from collections import defaultdict

PRIMES = (1000003, 998244353)

def popcount(x): return bin(x).count('1')

def wedge_basis(n, k):
    return [sum(1 << i for i in S) for S in itertools.combinations(range(n), k)]

def apply_matrix(X, vec, n):
    """derivation action of matrix X (dict (j,i)->val meaning X e_i = sum_j X[j,i] e_j) on vec (dict mask->coef)."""
    out = defaultdict(int)
    for S, c in vec.items():
        for (j, i), x in X.items():
            if not (S >> i) & 1: continue
            if i != j and (S >> j) & 1: continue
            T = (S & ~(1 << i)) | (1 << j)
            lo, hi = min(i, j), max(i, j)
            between = popcount(S & (((1 << hi) - 1) & ~((1 << (lo + 1)) - 1)))
            sgn = -1 if between % 2 else 1
            out[T] += sgn * c * x
    return {k: v for k, v in out.items() if v}

def rank_mod(rows, ncols, P):
    """rows: list of dict col->val. returns rank and reduced pivot rows."""
    piv = {}
    r = 0
    for row in rows:
        row = {k: v % P for k, v in row.items() if v % P}
        while row:
            c = min(row)
            if c in piv:
                prow = piv[c]; f = row[c]
                for k, v in prow.items():
                    row[k] = (row.get(k, 0) - f * v) % P
                    if row[k] == 0: del row[k]
            else:
                inv = pow(row[c], P - 2, P)
                row = {k: v * inv % P for k, v in row.items()}
                piv[c] = row; r += 1; break
    return r, piv

def kernel_mod(columns_images, dim, P):
    """columns_images[i] = image (dict) of basis vector i under the stacked map. returns kernel basis (list of dict i->coef)."""
    # Build matrix with rows = target coords; we do elimination on the transpose: find linear relations among images.
    # Augment each image with an identity tag.
    rows = []
    for i, img in enumerate(columns_images):
        row = {('t', k): v for k, v in img.items()}
        row[('z', i)] = 1
        rows.append(row)
    # order: all target coords before tags
    def key(k): return (0, k[1]) if k[0] == 't' else (1, k[1])
    piv = {}
    kernel = []
    for row in rows:
        row = {k: v % P for k, v in row.items() if v % P}
        while True:
            tkeys = [k for k in row if k[0] == 't']
            if not tkeys:
                kernel.append({k[1]: v for k, v in row.items()}); break
            c = min(tkeys, key=key)
            if c in piv:
                prow = piv[c]; f = row[c]
                for k, v in prow.items():
                    row[k] = (row.get(k, 0) - f * v) % P
                    if row[k] == 0: del row[k]
            else:
                inv = pow(row[c], P - 2, P)
                row = {k: v * inv % P for k, v in row.items()}
                piv[c] = row; break
    return kernel

def wedge(u, v):
    out = defaultdict(int)
    for S, a in u.items():
        for T, b in v.items():
            if S & T: continue
            # sign of merging S then T into sorted order: count pairs (s in S, t in T) with s > t
            sgn = 0
            tt = T
            while tt:
                t = (tt & -tt).bit_length() - 1
                sgn += popcount(S >> (t + 1))
                tt &= tt - 1
            out[S | T] += (-1 if sgn % 2 else 1) * a * b
    return {k: v for k, v in out.items() if v}

class Group:
    def __init__(self, n, cartan, raising, name=''):
        self.n = n; self.cartan = cartan; self.name = name
        self.raising = [{(j, i): x for (j, i), x in E.items() if x} for E in raising]

    def invariants(self, k, P):
        n = self.n
        basis = [S for S in wedge_basis(n, k)
                 if all(sum(h[i] for i in range(n) if (S >> i) & 1) == 0 for h in self.cartan)]
        imgs = []
        for S in basis:
            img = {}
            for a, E in enumerate(self.raising):
                for T, c in apply_matrix(E, {S: 1}, n).items():
                    img[(a, T)] = c
            imgs.append(img)
        ker = kernel_mod(imgs, len(basis), P)
        return [{basis[i]: c for i, c in kv.items()} for kv in ker]

    def table(self, P=PRIMES[0], kmax=None):
        n = self.n; g = n // 2
        kmax = kmax or n
        inv = {k: self.invariants(k, P) for k in range(0, kmax + 1, 2)}
        H2 = inv[2]
        res = []
        for k in range(0, kmax + 1, 2):
            p = k // 2
            if p == 0:
                lef = 1
            else:
                prods = []
                for combo in itertools.combinations_with_replacement(range(len(H2)), p):
                    w = {0: 1}
                    for c in combo: w = wedge(w, H2[c])
                    prods.append(w)
                lef, _ = rank_mod(prods, None, P)
            res.append((k, len(inv[k]), lef))
        return res

# ---------- building blocks ----------
def E(i, j, x=1): return {(i, j): x}
def add(*ds):
    out = defaultdict(int)
    for d in ds:
        for k, v in d.items(): out[k] += v
    return {k: v for k, v in out.items() if v}

def gl_std_dual(offW, offWd, m, special=False, center=True):
    """gl_m (or sl_m) acting on W (coords offW..) by std and on W* (coords offWd..) by dual.
    returns (cartan list of (coord, value) dicts, raising list)."""
    cart = []
    for a in range(m - 1):  # sl Cartan: e_a - e_{a+1}
        cart.append({offW + a: 1, offW + a + 1: -1, offWd + a: -1, offWd + a + 1: 1})
    if center and not special:
        cart.append({**{offW + a: 1 for a in range(m)}, **{offWd + a: -1 for a in range(m)}})
    rais = []
    for a in range(m - 1):
        # E_{a,a+1} on W ; on W*: -E^T = -E_{a+1,a}
        rais.append(add(E(offW + a, offW + a + 1), E(offWd + a + 1, offWd + a, -1)))
    return cart, rais

def sp_std(off, m):
    """sp_{2m} on coords off..off+2m-1, basis e_1..e_m, f_1..f_m."""
    e = lambda a: off + a; f = lambda a: off + m + a
    cart = [{e(a): 1, f(a): -1} for a in range(m)]
    rais = [add(E(e(a), e(a + 1)), E(f(a + 1), f(a), -1)) for a in range(m - 1)]
    rais.append(E(e(m - 1), f(m - 1)))
    return cart, rais

def so_even(off, m):
    """so_{2m} on coords off.., basis e_1..e_m, f_1..f_m with q(e_a,f_a)=1."""
    e = lambda a: off + a; f = lambda a: off + m + a
    cart = [{e(a): 1, f(a): -1} for a in range(m)]
    rais = [add(E(e(a), e(a + 1)), E(f(a + 1), f(a), -1)) for a in range(m - 1)]
    rais.append(add(E(e(m - 2), f(m - 1)), E(e(m - 1), f(m - 2), -1)))
    return cart, rais

def copies(cart, rais, block, ncopies):
    """repeat a representation on ncopies blocks of size `block` (tensor with trivial C^ncopies)."""
    C = [{c + t * block: v for c, v in h.items()} for h in cart for t in [0]]
    C = []
    for h in cart:
        d = {}
        for t in range(ncopies):
            for c, v in h.items(): d[c + t * block] = v
        C.append(d)
    R = []
    for Ea in rais:
        d = {}
        for t in range(ncopies):
            for (j, i), v in Ea.items(): d[(j + t * block, i + t * block)] = v
        R.append(d)
    return C, R

def make(n, parts, extra_cartan=(), name=''):
    cart, rais = [], []
    for c, r in parts: cart += c; rais += r
    cart += list(extra_cartan)
    cart = [[h.get(i, 0) for i in range(n)] for h in cart]
    return Group(n, cart, rais, name)

def show(G, P=PRIMES[0]):
    rows = G.table(P)
    s = f"{G.name}:  " + "  ".join(f"H^{k}: {h}" + (f"(+{h-l} exc)" if h != l else "") for k, h, l in rows)
    print(s, flush=True)
    return rows

def subproduct_table(G, blocks, P=PRIMES[0]):
    """blocks: list of coordinate lists, one per simple factor (isogeny factor) of A.
    Returns rows (k, dim Hodge, dim of span of products of Hodge classes pulled back from PROPER sub-products).
    The second number counts classes whose algebraicity follows from HC in dimension < dim A (Markman: dim <= 5)."""
    n = G.n
    full = {k: G.invariants(k, P) for k in range(0, n + 1, 2)}
    gens = []  # (degree, vector) generators coming from proper sub-products
    for r in range(1, len(blocks)):
        for sub in itertools.combinations(range(len(blocks)), r):
            mask = 0
            for b in sub:
                for c in blocks[b]: mask |= 1 << c
            for k in range(2, n + 1, 2):
                for v in full[k]:
                    pass
            # classes supported in the sub-product coordinates
            for k in range(2, n + 1, 2):
                basis_ok = [S for S in wedge_basis(n, k) if S & ~mask == 0]
                # invariants restricted: recompute invariants among supported basis
                sub_inv = [v for v in G_invariants_supported(G, k, mask, P)]
                gens += [(k, v) for v in sub_inv]
    rows = []
    # build graded algebra spanned by products of generators
    span = {0: [{0: 1}]}
    for k in range(2, n + 1, 2):
        vecs = [v for (d, v) in gens if d == k]
        for d in range(2, k, 2):
            for a in span.get(d, []):
                for (e, b) in gens:
                    if e == k - d: vecs.append(wedge(a, b))
        r, piv = rank_mod(vecs, None, P)
        span[k] = [dict(v) for v in piv.values()]
        rows.append((k, len(full[k]), r))
    return [(0, 1, 1)] + rows

def G_invariants_supported(G, k, mask, P):
    n = G.n
    basis = [S for S in wedge_basis(n, k) if S & ~mask == 0
             and all(sum(h[i] for i in range(n) if (S >> i) & 1) == 0 for h in G.cartan)]
    imgs = []
    for S in basis:
        img = {}
        for a, E in enumerate(G.raising):
            for T, c in apply_matrix(E, {S: 1}, n).items():
                img[(a, T)] = c
        imgs.append(img)
    ker = kernel_mod(imgs, len(basis), P)
    return [{basis[i]: c for i, c in kv.items()} for kv in ker]
