"""BK-9: residual representation of W (U_Q|G_K = W + W^sigma, K = Q(sqrt19)) mod lambda = (3, sqrt19 - 1).
Split p: roots a, sigma(a) of t^2 - u t + AA in Z[sqrt19]; label a_P := the root lying in P = (p, sqrt19 - r).
Inert p: a_P = -INERT[p] (Euler factor 1 + INERT X^2 + p^6 X^4 = det(1 - Frob_P X^2 | W)).
det W(Frob_P) = N(P)^3.  Mod lambda: sqrt19 -> 1."""
import json, math, itertools
D = '../common-conjectures/'
S = {int(k): v for k, v in json.load(open(D+'u_split_3000.json')).items()}
I = {int(k): v for k, v in json.load(open(D+'inert_3000.json')).items()}
def sqrtmod(a, p):
    for r in range(p):
        if r*r % p == a % p: return r
data = []   # (P-description, residue r or None, p, (x,y) with a_P = x + y sqrt19, N(P))
for p, (u, AA) in sorted(S.items()):
    if p in (2, 3, 19): continue
    disc = u*u - 4*AA; assert disc % 19 == 0
    y2 = disc // 19; Y = math.isqrt(y2); assert Y*Y == y2 and Y % 2 == 0, p; y = Y // 2
    assert u % 2 == 0 or True
    r = sqrtmod(19, p)
    for (rr) in (r, p - r):          # P = (p, sqrt19 - rr)
        cands = [((u + s*2*y) , s) for s in (1, -1)]
        # a = (u + s*2y sqrt19)/2 ... write a = (u/2) + s*y*sqrt19 ; need u even
        assert u % 2 == 0
        chosen = [(u//2, s*y) for s in (1, -1) if (u//2 + s*y*rr) % p == 0]
        assert len(chosen) >= 1, (p, u, AA)
        if len(chosen) == 2: assert chosen[0] == chosen[1]
        data.append(('split', rr, p, chosen[0], p))
for p, a in sorted(I.items()):
    if p in (2, 3, 19): continue
    data.append(('inert', None, p, (-a, 0), p*p))
json.dump(data, open('aP.json', 'w'))
def red(x, y): return (x + y) % 3
irr = []; stats = {}
for kind, rr, p, (x, y), NP in data:
    t = red(x, y); d = pow(NP, 3, 3)
    key = (t, d); stats[key] = stats.get(key, 0) + 1
    # x^2 - t x + d irreducible over F3?
    if all((z*z - t*z + d) % 3 for z in range(3)): irr.append((kind, p, rr, t, d))
print('char poly stats (trace, det) mod lambda:', stats)
print('irreducible char poly examples:', irr[:5], 'count', len(irr), 'of', len(data))
# dihedral exclusion: L = K(sqrt delta), delta in S-units mod squares, S = {2,3,19,inf}
gens = [(-1, 0), (170, 39), (13, 3), (4, 1), (4, -1), (0, 1)]
def mul(a, b): return (a[0]*b[0] + 19*a[1]*b[1], a[0]*b[1] + a[1]*b[0])
def legP(delta, kind, rr, p):
    # Legendre symbol of delta in residue field of P
    if kind == 'split':
        v = (delta[0] + delta[1]*rr) % p
        return 0 if v == 0 else (1 if pow(v, (p-1)//2, p) == 1 else -1)
    # inert: F_{p^2} = F_p[s]/(s^2-19); delta is a square iff N(delta) is a square in F_p
    n = (delta[0]**2 - 19*delta[1]**2) % p
    return 0 if n == 0 else (1 if pow(n, (p-1)//2, p) == 1 else -1)
bad = []
for e in itertools.product((0, 1), repeat=6):
    if not any(e): continue
    delta = (1, 0)
    for g, k in zip(gens, e):
        if k: delta = mul(delta, g)
    wit = None
    for kind, rr, p, (x, y), NP in data:
        if legP(delta, kind, rr, p) == -1 and red(x, y) != 0:
            wit = (kind, p, rr); break
    if wit is None: bad.append(e)
    else: print('L = K(sqrt', e, '): witness P inert in L with a_P != 0 mod lambda:', wit)
print('quadratic L NOT excluded:', bad)
