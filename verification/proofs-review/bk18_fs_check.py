"""Own check of BK-17/BK-18 (bloch-kato-5-3, main 139d026), computational part:
(a) the residual field L (Galois over Q, degree 12, contains sqrt19, Gal(L/K)=S3);
(b) residual step: Frob_P has order 3 in Gal(L/K) <=> a_P(W) odd, for all P in aP.json;
(c) Faltings-Serre step 2: S4 case via quadratic characters of Cl(L, m_L)/2 (m_L = prod P|2 P^(2e+1) * prod P|19 P),
    S3xC2 case via K(sqrt delta); coverage by the 8 primes T of BK-18."""
import cypari2, json, itertools
pari = cypari2.Pari(); pari.allocatemem(4*10**9)
gp = pari
Lp = pari('x^12 + 16*x^10 + 89*x^8 + 204*x^6 + 212*x^4 + 88*x^2 + 4')
print('disc', pari.factor(pari.nfdisc(Lp)))
L = pari.bnfinit(Lp, 1); print('L sign', L.nf_get_sign() if hasattr(L,'nf_get_sign') else pari('(L)->L.sign')(L), 'cl', pari('(L)->L.cyc')(L))
aut = pari.nfgaloisconj(Lp); print('#Aut', len(aut))
s19 = pari.nfisincl(pari('x^2-19'), Lp)[0]
comp = pari('(a,b,P)->lift(subst(a,x,Mod(b,P)))')
GK = [g for g in aut if comp(s19, g, Lp) == s19]
def order(g):
    h = g; n = 1
    while h != pari('x'): h = comp(g, h, Lp); n += 1
    return n
print('#Gal(L/K)', len(GK), 'orders', sorted(order(g) for g in GK))
# (b) residual: Frob order in L/K from splitting in L
def frob_order(p, inert):
    dec = pari.idealprimedec(L, p)
    f = int(dec[0][3]); assert all(int(q[3]) == f for q in dec)
    return f//2 if inert else f
aP = json.load(open('/home/user/hodge/verification/bloch-kato-5-3/aP.json'))
ok = bad = 0
for e in aP:
    kind = e[0]; p = int(e[2]) if kind == 'split' else None
    if kind == 'split':
        x0, y0 = e[3]; p = e[2]
    else:
        p = e[2]; x0, y0 = e[3]
    if p in (2, 19): continue
    inert = kind != 'split'
    o = frob_order(p, inert)
    odd = (x0 % 2 == 1)   # a_P = x + y sqrt19 ; parity mod lambda2: x + y*sqrt19 = x + y (mod 1+sqrt19)
    odd = ((x0 + y0) % 2 == 1)
    if (o == 3) == odd: ok += 1
    else: bad += 1
print('residual check: agree', ok, 'disagree', bad)
# (c) Faltings-Serre step 2
nfL = L
m = pari(1)
for q in pari.idealprimedec(L, 2): m = pari.idealmul(L, m, pari.idealpow(L, q, 2*int(q[2]) + 1))
for q in pari.idealprimedec(L, 19): m = pari.idealmul(L, m, q)
bnr = pari.bnrinit(L, pari('(m)->[m,[]]')(m), 1)
cyc = [int(c) for c in pari('(b)->b.cyc')(bnr)]; print('ray cyc', cyc)
I2 = [i for i, c in enumerate(cyc) if c % 2 == 0]; r = len(I2); print('2-rank', r)
def vec2(J):
    v = pari.bnrisprincipal(bnr, J, 0)
    return [int(v[i]) % 2 for i in I2]
gens = pari('(b)->b.gen')(bnr)
def actmat(g):  # column k = class of g(gen_k)
    cols = [vec2(pari.nfgaloisapply(L, g, gens[i])) for i in I2]
    return [[cols[k][j] for k in range(r)] for j in range(r)]
tau = [g for g in GK if order(g) == 2][0]; sig = [g for g in GK if order(g) == 3][0]; sig2 = comp(sig, sig, Lp)
At, As, As2 = actmat(tau), actmat(sig), actmat(sig2)
# solve psi*(At - I) = 0 and psi*(I + As + As2) = 0 over F2 by brute force on basis via pari matker
Mrows = []
for j in range(r):
    pass
Ct = pari.matrix(r, 2*r, [((At[i][k] - (1 if i == k else 0)) if k < r else (((1 if i == k-r else 0) + As[i][k-r] + As2[i][k-r]))) % 2 for i in range(r) for k in range(2*r)])
# psi (row) * C = 0  <=>  C^T psi^T = 0
ker = pari.matker(pari.Mod(1, 2)*pari.mattranspose(Ct))
dimV = int(pari.matsize(ker)[1]); print('dim V_tau', dimV)
basis = [[int(pari.lift(ker[i, j])) for i in range(r)] for j in range(dimV)]
s19K = pari('y')
def primes_over(tK_p, tK_r):
    """primes of L over the K-prime (p, sqrt19 - r) (r=None: inert prime p)"""
    out = []
    for q in pari.idealprimedec(L, tK_p):
        if tK_r is None or int(pari.idealval(L, s19 - tK_r, q)) > 0: out.append(q)
    return out
def sqrt19_mod(p, gen):
    # gen = a + b sqrt19 generating a split prime of norm p: sqrt19 = -a/b mod p
    a, b = gen; return (-a * pow(b, -1, p)) % p
T = []
for name, p, gen in [('P5', 5, None), ('P5b', 5, None), ('P31', 31, (30, 7)), ('P61', 61, None), ('P61b', 61, None),
                     ('(7)', 7, 'inert'), ('(13)', 13, 'inert'), ('P59', 59, (25, -6))]:
    T.append((name, p, gen))
# split primes: two roots of x^2 = 19 mod p
def roots19(p): return [r for r in range(p) if (r*r - 19) % p == 0]
Tlist = []
r5 = roots19(5); r61 = roots19(61)
Tlist += [('P5', 5, r5[0]), ('P5b', 5, r5[1]), ('P61', 61, r61[0]), ('P61b', 61, r61[1])]
Tlist += [('P31', 31, sqrt19_mod(31, (30, 7))), ('P59', 59, sqrt19_mod(59, (25, -6))), ('(7)', 7, None), ('(13)', 13, None)]
info = []
for name, p, rt in Tlist:
    Qs = primes_over(p, rt)
    f = int(Qs[0][3]); o = f if rt is not None else f//2
    info.append((name, o, [vec2(q) for q in Qs]))
    print(name, 'Frob order in L/K', o, '#primes above', len(Qs))
uncovered = 0
for coeffs in itertools.product([0, 1], repeat=dimV):
    if not any(coeffs): continue
    psi = [sum(c*b[i] for c, b in zip(coeffs, basis)) % 2 for i in range(r)]
    cov = any(o == 2 and any(sum(a*b for a, b in zip(psi, v)) % 2 for v in vs) for (_, o, vs) in info)
    if not cov: uncovered += 1
print('S4 case: psi in V_tau\\0:', 2**dimV - 1, 'uncovered', uncovered)
# (ii) S3xC2: delta in <-1, eps, 13+3sqrt19, sqrt19> mod <-eps>
K = pari.bnfinit(pari('y^2-19'), 1)
gensd = [pari('-1'), pari('170+39*y'), pari('13+3*y'), pari('y')]
def chi_delta(delta, p, rt):
    if rt is None:  # inert: residue field F_{p^2}; chi = (norm delta / p) Legendre
        return int(pari.kronecker(int(pari.norm(pari.Mod(delta, pari('y^2-19')))), p))
    v = int(pari.subst(pari.lift(pari.Mod(delta, pari('y^2-19'))), 'y', rt)) % p
    return int(pari.kronecker(v, p))
unc2 = 0; seen = set()
for e in itertools.product([0, 1], repeat=4):
    # quotient by -eps: normalize so that e[0]==0 using -eps = (-1)*(eps)
    e2 = list(e)
    if e2[0] == 1: e2[0] = 0; e2[1] ^= 1
    key = tuple(e2)
    if key in seen or not any(key): continue
    seen.add(key)
    delta = pari(1)
    for ei, g in zip(e2, gensd):
        if ei: delta = delta*g
    cov = any(o == 3 and chi_delta(delta, p, rt) == -1 for (name, p, rt), (_, o, _) in zip(Tlist, info))
    if not cov: unc2 += 1; print('uncovered delta', delta)
print('S3xC2 case: fields', len(seen), 'uncovered', unc2)
