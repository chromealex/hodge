"""Own check of BK-18' (main 4cdaf6b): S = {2,3,5,7,19}. (1) traces: a_P(f)chi(P) = a_P(W_Q) for f = (s=1, j=2) of eigT3_s1
(numeric 55 digits, compared to W_Q extracted from uq_coeffs with Mazur label, own chi_{eps sqrt19}); (2) FS step 2 for
enlarged modulus: own ray class group of L, V_tau, invariant characters, coverage by the 15-prime T."""
import json, re, math, itertools, sys, cypari2
pari = cypari2.Pari(); pari.allocatemem(6*10**9)
s = math.sqrt(19)
uq = json.load(open('/home/user/hodge/verification/common-conjectures/uq_coeffs.json')); a = lambda n: uq[n-1]
def WQ(p, r):
    if r is None: return (a(p*p), 0)
    s1 = a(p); aa = s1*s1 - a(p*p) - 2*p**3; Y = math.isqrt((s1*s1 - 4*aa)//19); x, y = s1//2, Y//2
    c = sorted(set((x, sg*y) for sg in (1, -1) if (x + sg*y*r) % p == 0))
    return c[0] if len(c) == 1 else None
def chi(p, r):
    v = ((170 + 39*r)*r) % p if r is not None else (-19) % p
    return 1 if pow(v, (p-1)//2, p) == 1 else -1
fvals = {}
for line in open('/home/user/hodge/verification/hmf-19/eigT3_s1.txt'):
    parts = [t.strip() for t in line.strip().strip('[]').split(',')]
    j, N, p, gen, v = int(parts[0]), int(parts[1]), int(parts[2]), parts[3].replace(' ', ''), float(parts[4].replace(' E', 'e'))
    if j != 2: continue
    if N == p:
        m = re.fullmatch(r'([+-]?\d*)\*?y([+-]\d+)', gen); al = m[1]; al = -1 if al == '-' else (1 if al in ('', '+') else int(al)); be = int(m[2])
        fvals[(p, (-be*pow(al, -1, p)) % p)] = v
    else: fvals[(p, None)] = v
T = [(31, 9), (31, 22), (61, 18), (61, 43), (71, 27), (79, 16), (79, 63), (13, None), (17, 6), (17, 11), (59, 14), (59, 45), (73, 26), (73, 47), (137, 29)]
ok = 0; allok = 0; tot = 0
for (p, r), v in fvals.items():
    if p in (2, 3, 5, 7, 19) or p*p > len(uq): continue
    w = WQ(p, r)
    if w is None: print('label ambiguous', p, r); continue
    good = abs(chi(p, r)*v - (w[0] + w[1]*s)) < 1e-6
    if not good: print('MISMATCH', p, r, v, w)
    tot += 1; allok += good
    if (p, r) in T: ok += good
print('traces: T %d/15 ; all primes with data %d/%d' % (ok, allok, tot))
if len(sys.argv) > 1 and sys.argv[1] == 'traces': sys.exit()
# (2) step 2 with enlarged modulus
Lp = pari('x^12 + 16*x^10 + 89*x^8 + 204*x^6 + 212*x^4 + 88*x^2 + 4'); L = pari.bnfinit(Lp, 1)
comp = pari('(a,b,P)->lift(subst(a,x,Mod(b,P)))'); aut = pari.nfgaloisconj(Lp); s19 = pari.nfisincl(pari('x^2-19'), Lp)[0]
GK = [g for g in aut if comp(s19, g, Lp) == s19]
def order(g):
    h = g; n = 1
    while h != pari('x'): h = comp(g, h, Lp); n += 1
    return n
m = pari(1)
for q in pari.idealprimedec(L, 2): m = pari.idealmul(L, m, pari.idealpow(L, q, 2*int(q[2]) + 1))
for p in (3, 5, 7, 19):
    for q in pari.idealprimedec(L, p): m = pari.idealmul(L, m, q)
bnr = pari.bnrinit(L, pari('(m)->[m,[]]')(m), 1)
cyc = [int(c) for c in pari('(b)->b.cyc')(bnr)]; print('ray cyc', cyc)
I2 = [i for i, c in enumerate(cyc) if c % 2 == 0]; r2 = len(I2); print('2-rank', r2)
def vec2(J): v = pari.bnrisprincipal(bnr, J, 0); return [int(v[i]) % 2 for i in I2]
gens = pari('(b)->b.gen')(bnr)
def actmat(g):
    cols = [vec2(pari.nfgaloisapply(L, g, gens[i])) for i in I2]
    return [[cols[k][j] for k in range(r2)] for j in range(r2)]
tau = [g for g in GK if order(g) == 2][0]; sig = [g for g in GK if order(g) == 3][0]; sig2 = comp(sig, sig, Lp)
At, As, As2 = actmat(tau), actmat(sig), actmat(sig2)
def kernel_rows(Ms):
    # psi row with psi*M = 0 for all M in Ms (r2 x r2 over F2)
    cols = []
    for Mx in Ms:
        for k in range(r2): cols.append([Mx[i][k] % 2 for i in range(r2)])
    C = pari.matrix(len(cols), r2, [c[i] for c in cols for i in range(r2)])
    ker = pari.matker(pari.Mod(1, 2)*C); d = int(pari.matsize(ker)[1])
    return [[int(pari.lift(ker[i, j])) for i in range(r2)] for j in range(d)]
I = [[1 if i == k else 0 for k in range(r2)] for i in range(r2)]
Vt = kernel_rows([[[At[i][k] - I[i][k] for k in range(r2)] for i in range(r2)], [[I[i][k] + As[i][k] + As2[i][k] for k in range(r2)] for i in range(r2)]])
Vinv = kernel_rows([[[At[i][k] - I[i][k] for k in range(r2)] for i in range(r2)], [[As[i][k] - I[i][k] for k in range(r2)] for i in range(r2)]])
print('dim V_tau', len(Vt), ' dim invariant chars', len(Vinv))
def roots19(p): return [x for x in range(p) if (x*x - 19) % p == 0]
info = []
for p, rt in T:
    Qs = [q for q in pari.idealprimedec(L, p) if rt is None or int(pari.idealval(L, s19 - rt, q)) > 0]
    f = int(Qs[0][3]); o = f if rt is not None else f//2
    info.append((o, [vec2(q) for q in Qs]))
print('Frob orders on T', [o for o, _ in info])
def span(B):
    for c in itertools.product([0, 1], repeat=len(B)):
        if any(c): yield [sum(ci*b[i] for ci, b in zip(c, B)) % 2 for i in range(r2)]
dot = lambda u, v: sum(x*y for x, y in zip(u, v)) % 2
unc1 = sum(1 for psi in span(Vt) if not any(o == 2 and any(dot(psi, v) for v in vs) for o, vs in info))
unc2 = sum(1 for psi in span(Vinv) if not any(o == 3 and any(dot(psi, v) for v in vs) for o, vs in info))
print('S4: %d psi, uncovered %d ; S3xC2 (invariant chars of L, value on Frob order 3): %d, uncovered %d' % (2**len(Vt)-1, unc1, 2**len(Vinv)-1, unc2))
