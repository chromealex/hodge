"""Note: (q = 1 mod p^2 suffices for (5); kept small so that pX has manageable height.)
Independent check of BSD e483fbd identity (5): (2/p) log_q h_q(pX) = log_q t_p(R,R) mod p, with PARI's own
Tate pairing (elltatepairing) instead of the D_R^2 formula, on actual rational points of rank-2 curves.
h_q(Y) = d(Y)/t(Y) mod q, x=a/d^2, t=-x/y. X = m_q * P (reduces into C = E(F_q)[p]), and also X = m*P1 + k*P2."""
import cypari2, sys
pari = cypari2.Pari(); pari.allocatemem(10**9)
def run(label, ainv, gens, p, nq=3, combos=((1, 0), (0, 1), (1, 1), (2, 3))):
    E = pari.ellinit(ainv)
    G = [pari(g) for g in gens]
    disc = int(pari('abs(%s.disc)' % E))
    found = 0; q = 1
    while found < nq:
        q += p**2
        if not pari.isprime(q) or disc % q == 0: continue
        N = int(pari.ellcard(E, q))
        if N % p or (N//p) % p == 0: continue
        found += 1; m = N//p
        Eq = pari.ellinit(ainv, pari.Mod(1, q)); g = pari.znprimroot(q)
        res = []
        for (u, v) in combos:
            X = pari.elladd(E, pari.ellmul(E, G[0], u*m), pari.ellmul(E, G[1], v*m))
            pX = pari.ellmul(E, X, p)
            x, y = pX[0], pX[1]
            d = pari.sqrtint(pari.denominator(x)); a = pari.numerator(x); b = y*d**3
            h = pari.Mod(-b, q)/pari.Mod(a, q)
            L = int(pari.znlog(h, g))
            assert L % p == 0, 'h not a p-th power class'
            lhs = (2*(L//p)) % p
            if X == pari('[0]') or int(pari.denominator(X[0])) % q == 0:
                res.append((u, v, lhs, 'R=O', 'OK' if lhs == 0 else 'MISMATCH')); continue
            # same point on E/F_q
            Rq = pari('[Mod(%s,%d),Mod(%s,%d)]' % (X[0], q, X[1], q))
            # t(R,R) = t(R,R+S)/t(R,S) mod p-th powers (PARI's Miller loop degenerates for Q=P)
            S = pari.random(Eq)
            while S == pari('[0]') or pari.elladd(Eq, Rq, S) == pari('[0]'): S = pari.random(Eq)
            tp = pari.elltatepairing(Eq, Rq, pari.elladd(Eq, Rq, S), p)/pari.elltatepairing(Eq, Rq, S, p)
            rhs = int(pari.znlog(tp, g)) % p
            res.append((u, v, lhs, rhs, 'OK' if lhs == rhs else 'MISMATCH'))
        print(label, 'p=%d q=%d N_q=%d' % (p, q, N), res, flush=True)
import sys
which = sys.argv[1] if len(sys.argv) > 1 else 'all'
if which in ('all', 'a'): run('389a1', [0, 1, 1, -2, 0], ['[-1,1]', '[0,0]'], 5)
if which in ('all', 'b'): run('389a1', [0, 1, 1, -2, 0], ['[-1,1]', '[0,0]'], 7, nq=1)
if which in ('all', 'c'): run('433a1', [1, 0, 0, 0, 1], ['[0,1]', '[-1,1]'], 5, nq=1)
if which in ('all', 'd'): run('446d1', [1, 1, 0, -4, 4], ['[0,2]', '[2,2]'], 5, nq=1)
