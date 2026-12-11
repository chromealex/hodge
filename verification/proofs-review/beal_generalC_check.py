"""Independent check of beal-search/generalC (GENERAL-C.md, b3c12e5): levels of the two Frey curves
and the joint (E,F) sieve for A^3 + B^q = C^n, n = 3j + r.  Own code (not branch code).
E: Y^2 + 3A XY + K Y = X^3, K = C^n;   F: Y^2 = X^3 - 3DAw X + D(Dw^3 + A^3), D = C^r, w = C^j.
Levels: exhaustive enumeration of local residue data (A mod p^k, w in closure of <C>, j-valuation),
plus the p|B case via p-adic cube roots.  usage: python3 beal_generalC_check.py C r [LM]"""
import sys, math, itertools, cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)

def Eai(A, K): return [3*A, 0, K, 0, 0]
def Fai(A, D, w): return [0, 0, 0, -3*D*A*w, D*(D*w**3 + A**3)]
def cexp(ai, p): return int(pari.elllocalred(pari.ellinit(ai), p)[0])
def ismult(ai, p):
    e = pari.ellinit(ai); return int(pari.elllocalred(e, p)[0]) == 1

def local_exps(C, r, p, k=None, jrange=range(1, 5)):
    """set of (fE, fF) local lowered exponents at p for solutions with n = 3j + r."""
    D = C**r; out = set()
    if k is None: k = {2: 9, 3: 6}.get(p, 3)
    M = p**k
    if C % p == 0:
        for j in jrange:
            w = C**j; K = D*w**3
            for A in range(1, M):
                if A % p == 0: continue
                out.add((cexp(Eai(A, K), p), cexp(Fai(A, D, w), p)))
        return out
    # p does not divide C: w ranges over closure of <C> mod p^k (exponents j >= 1, any residue)
    W, x = set(), C % M
    while x not in W: W.add(x); x = x*C % M
    for w0 in W:
        w = w0 + M  # positive lift
        K = D*w**3
        for A in range(M):
            if (K - A**3) % p == 0: continue        # p | B handled below
            out.add((cexp(Eai(A, K), p), cexp(Fai(A, D, w), p)))
        # p | B: need K = D w^3 a cube in Z_p and A^3 = K - (p b)^q
        for q in (11, 13):
            for b in range(1, 3*p):
                if b % p == 0: continue
                for s in (1, -1):
                    T = K - s*(p*b)**q
                    try: a = pari.sqrtn(T + pari('O(%d^%d)' % (p, q + 25)), 3)
                    except cypari2.PariError: continue
                    A = int(pari.truncate(a))
                    if (K - A**3) % p**(q+1) == 0 or (K - A**3) % p**q: continue
                    fE = 0 if ismult(Eai(A, K), p) else cexp(Eai(A, K), p)
                    fF = 0 if ismult(Fai(A, D, w), p) else cexp(Fai(A, D, w), p)
                    out.add((fE, fF, 'pB'))
    return out

def level_pairs(C, r):
    P = sorted(set([2, 3] + [int(x) for x in pari.factor(C)[0]]))
    loc = {p: sorted({t[:2] for t in local_exps(C, r, p)}) for p in P}
    pairs = set()
    for combo in itertools.product(*[loc[p] for p in P]):
        NE = math.prod(p**c[0] for p, c in zip(P, combo)); NF = math.prod(p**c[1] for p, c in zip(P, combo))
        pairs.add((NE, NF))
    return loc, sorted(pairs)

_nf = {}
def newforms(N, LM):
    if N not in _nf:
        res = []
        if N >= 11:
            mf = pari.mfinit([N, 2], 0)
            if int(pari.mfdim(mf)) > 0:
                for f, P in zip(pari.mfeigenbasis(mf), pari.mffields(mf)):
                    c = pari.mfcoefs(f, LM)
                    res.append((N, P, [c[l] for l in range(LM+1)]))
        _nf[N] = res
    return _nf[N]

def nrm(P, x):
    """norm from Q[y]/P of x (int or polmod or pol)"""
    if int(pari.poldegree(P)) <= 1:
        return int(pari.lift(x)) if pari.type(x) == '"t_POLMOD"' else int(x)
    return int(pari.norm(pari.Mod(pari.lift(x), P)))

_ap = {}
def ap(ai, l):
    key = (tuple(v % l for v in ai), l)
    if key not in _ap: _ap[key] = int(pari.ellap(pari.ellinit(list(key[0])), l))
    return _ap[key]

def sieve(C, r, f, g, LM, joint=True):
    """f at N_F (or None), g at N_E; returns gcd over l of l * prod gcd(...)"""
    G = 0; D = C**r
    for l in [int(x) for x in pari.primes([5, LM])]:
        if C % l == 0: continue
        W, x = set(), C % l
        while x not in W: W.add(x); x = x*C % l
        prod = l
        for w in W:
            K = D*w**3 % l
            for a in range(l):
                if (K - a**3) % l == 0:
                    tg = nrm(g[1], (l+1)**2 - g[2][l]**2)
                    tf = nrm(f[1], (l+1)**2 - f[2][l]**2) if f else 0
                else:
                    tg = nrm(g[1], ap(Eai(a, K), l) - g[2][l])
                    tf = nrm(f[1], ap(Fai(a, D, w), l) - f[2][l]) if f else 0
                prod *= math.gcd(tf, tg)
                if prod == 0: break
            if prod == 0: break
        G = math.gcd(G, prod)
        if G and all(int(p) < 11 for p in pari.factor(G)[0]): return G
    return G

def big(G): return ['ZERO'] if G == 0 else [int(p) for p in pari.factor(G)[0] if int(p) >= 11]

if __name__ == '__main__':
    C, r = int(sys.argv[1]), int(sys.argv[2]); LM = int(sys.argv[3]) if len(sys.argv) > 3 else 150
    loc, pairs = level_pairs(C, r)
    print('C=%d r=%d local (fE,fF):' % (C, r), loc); print(' pairs', pairs, flush=True)
    bad = []
    for NE in sorted({p[0] for p in pairs}):
        gs = [g for g in newforms(NE, LM) if big(sieve(C, r, None, g, LM, False))]
        print(' N_E=%d: %d forms, E-alone survivors %d' % (NE, len(newforms(NE, LM)), len(gs)), flush=True)
        for NE2, NF in pairs:
            if NE2 != NE or not gs: continue
            for f in newforms(NF, LM):
                for g in gs:
                    b = big(sieve(C, r, f, g, LM))
                    if b: bad.append((NF, NE, b)); print('  SURVIVES N_F=%d N_E=%d %s' % (NF, NE, b), flush=True)
    print('RESULT C=%d r=%d:' % (C, r), 'CLOSED' if not bad else bad)
