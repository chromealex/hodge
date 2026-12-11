# Reviewer (independent) check of verification/bloch-kato-5-3 BK-6, BK-8..BK-12 (own code, PARI via cypari2).
# Inputs: common-conjectures/u_split_3000.json {p:[u,AA]}, inert_3000.json {p:I}  (branch data, taken as given).
import json, math, cypari2
pari = cypari2.Pari(); pari.allocatemem(10**9)
D = '/home/user/hodge/verification/common-conjectures/'
S = {int(k): v for k, v in json.load(open(D+'u_split_3000.json')).items()}
I = {int(k): v for k, v in json.load(open(D+'inert_3000.json')).items()}
print('split', len(S), 'inert', len(I))
# ---- BK-6: v_l = l^4 P_l(l^-2)
def v_split(l, u, AA):  # P = 1 - uX + (AA+2l^3)X^2 - u l^3 X^3 + l^6 X^4
    X = pari(f'1/{l}^2'); return int(l**4*(1 - u*X + (AA+2*l**3)*X**2 - u*l**3*X**3 + l**6*X**4))
def v_inert(l, Ip):
    X = pari(f'1/{l}^2'); return int(l**4*(1 + Ip*X**2 + l**6*X**4))
vals = {l: (v_split(l, *S[l]) if l in S else v_inert(l, I[l])) for l in sorted(set(S) | set(I)) if l not in (2, 3, 19)}
for l in (11, 13, 17): print('v_%d =' % l, vals[l], pari.factor(vals[l]))
g = 0
for l, v in vals.items(): g = math.gcd(g, v)
print('gcd over all l<3000:', g)
for p in (11, 13, 17):
    print(' p=%d divides' % p, [l for l in (11, 13, 17) if vals[l] % p == 0])
# ---- BK-8
x = pari('x'); w = pari('w')
print('BK-8 product:', pari('(1+(2+w)*x+27*x^2)*(1+(2-w)*x+27*x^2)').subst('w', pari('w')).__repr__())
print('   mod w^2-19:', pari('lift(Mod((1+(2+w)*x+27*x^2)*(1+(2-w)*x+27*x^2), w^2-19))'))
# ---- a_P labels in O_K = Z[w], w = sqrt19 (19 = 3 mod 4 -> O_K = Z[sqrt19])
K = pari('nfinit(y^2-19)')
aP = []   # (p, NP, a = (x0, y0) with a = x0 + y0 w, r = residue of w at P or None)
for p, (u, AA) in sorted(S.items()):
    if p in (2, 3, 19): continue
    disc = u*u - 4*AA; y2 = disc // 19; assert disc == 19*y2
    Y = math.isqrt(y2); assert Y*Y == y2 and u % 2 == 0 and Y % 2 == 0
    roots = [(u//2, Y//2), (u//2, -Y//2)]
    r = int(pari(f'lift(sqrt(Mod(19,{p})))'))
    for rr in (r, p - r):
        ch = [a for a in roots if (a[0] + a[1]*rr) % p == 0]
        if len(ch) != 1: print('  ambiguous label p', p, ch, 'vp(AA)=', pari.valuation(AA, p))
        aP.append((p, p, ch[0] if ch else roots[0], rr))
for p, Ip in sorted(I.items()):
    if p in (2, 3, 19): continue
    aP.append((p, p*p, (-Ip, 0), None))
print('#P =', len(aP))
def red(a, lam_r, q):   # reduce x+y w mod prime (q, w - lam_r)
    return (a[0] + a[1]*lam_r) % q
def inert_in(delta, p, rr, q):
    """Is P (above p, w -> rr mod p, or inert p) inert in K(sqrt delta)?  delta = (d0,d1) in Z[w]."""
    if rr is not None:
        dv = (delta[0] + delta[1]*rr) % p
        if dv == 0: return None
        return pow(dv, (p-1)//2, p) == p-1
    # inert p: residue field F_{p^2} = F_p[w]/(w^2-19)
    m = pari(f'Mod({delta[0]}+{delta[1]}*w, w^2-19)'); mm = pari(f'Mod(1,{p})')*m
    n = pari.norm(mm)    # norm to F_p; delta square in F_{p^2} iff norm square in F_p (for F_{p^2})
    nv = int(pari.lift(n)) % p
    if nv == 0: return None
    return pow(nv, (p-1)//2, p) == p-1
def mul(a, b): return (a[0]*b[0] + 19*a[1]*b[1], a[0]*b[1] + a[1]*b[0])
gens_base = {'-1': (-1, 0), 'eps': (170, 39), 'pi2': (13, 3), 'pi3a': (4, 1), 'pi3b': (4, -1), 'w': (0, 1), 'pi5a': (9, 2), 'pi5b': (9, -2)}
for k, v in gens_base.items(): print('  N(%s) =' % k, v[0]**2 - 19*v[1]**2)
def subsets(gens):
    names = list(gens); out = []
    for mask in range(1, 2**len(names)):
        d = (1, 0); lab = []
        for i, n in enumerate(names):
            if mask >> i & 1: d = mul(d, gens[n]); lab.append(n)
        out.append(('*'.join(lab), d))
    return out
def dihedral_survivors(gens, q, lam_r, extra_bad):
    surv = []
    for lab, d in subsets(gens):
        killed = False
        for (p, NP, a, rr) in aP:
            if p in extra_bad: continue
            ii = inert_in(d, p, rr, q)
            if ii and red(a, lam_r, q) != 0: killed = True; break
        if not killed: surv.append(lab)
    return surv
# ---- BK-9 mod lambda | 3, lambda = (3, w-1) (19 = 1 mod 3)
q = 3
print('BK-9: y = 0 mod 3 for all a_P:', all(a[1] % 3 == 0 for (_, _, a, _) in aP))
irr = sum(1 for (p, NP, a, rr) in aP if (red(a, 1, 3)**2 - 4*pow(NP, 3, 3)) % 3 == 2)  # disc nonsquare mod 3 (2 is nonsq)
print('  #P with irreducible char poly mod 3:', irr)
detm1 = [(p, a) for (p, NP, a, rr) in aP if pow(NP, 3, 3) == 2]
print('  #P det=-1:', len(detm1), ' all trace 0:', all(red(a, 1, 3) == 0 for _, a in detm1))
g9 = {k: gens_base[k] for k in ('-1', 'eps', 'pi2', 'pi3a', 'pi3b', 'w')}
print('  survivors (63):', dihedral_survivors(g9, 3, 1, {3}))
# ---- BK-10 mod lambda | 5: 19 = 4 mod 5, w -> 2 or 3; check both
for lr in (2, 3):
    g10 = dict(g9); g10['pi5a'] = gens_base['pi5a']; g10['pi5b'] = gens_base['pi5b']
    surv = dihedral_survivors(g10, 5, lr, {5})
    from collections import Counter
    dist = Counter()
    for (p, NP, a, rr) in aP:
        t = red(a, lr, 5); dt = pow(NP, 3, 5)
        dist[t*t*pow(dt, -1, 5) % 5] += 1
    print('BK-10 lambda=(5,w-%d): survivors' % lr, surv, ' t^2/det dist', dict(sorted(dist.items())))
# ---- BK-12
M1 = pari('[0,1,0,0;0,0,1,0;-1,0,0,0;3,3,0,-1]'); M0 = pari('[1,0,0,0;0,0,0,1;9,1,3,-3;6,0,1,0]')
gens = [M0, M1, M0**-1, M1**-1]
print('BK-12 M0^-1, M1^-1 integral:', all(pari.denominator(G) == 1 for G in gens))
seen = {str(pari.matid(4))}; frontier = [pari.matid(4)]; words = [pari.matid(4)]
for depth in range(7):
    new = []
    for Wm in frontier:
        for G in gens:
            X = Wm*G; s = str(X)
            if s not in seen: seen.add(s); new.append(X)
    words += new; frontier = new
A = pari.matrix(len(words), 16, [int(W[i][j]) for W in words for j in range(4) for i in range(4)])
H = pari.mathnf(pari.mattranspose(A))
print('  words', len(words), 'rank', pari.matrank(A), 'SNF', pari.matsnf(H))
J = pari('[0,0,0,0;0,0,0,0;0,0,0,0;0,0,0,0]')
