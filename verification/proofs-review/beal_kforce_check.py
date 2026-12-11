"""Own check of BAKER3Q sec.12.1 k-forcing certificates (feature/beal-search 4ad4185, kforce_cert.txt).
For x - theta = eps^k alpha^q (eps = 1+theta+theta^2), at a prime l = 1 mod 6q with 2 a cube mod l:
chi(x - t_i) = k chi(eps(t_i)) whenever x != t_i; x^3-2 in (F_l^*)^q or 0.  Own numpy enumeration of x in F_l.
Checks: l prime, l = 1 mod 6q, 2 cube; intersection of S_l over certificate primes = {-1 mod q}; coverage of all primes q."""
import sys, random, numpy as np
from sympy import isprime, primerange
cert = {}
for line in open(sys.argv[1]):
    a = list(map(int, line.split())); cert[a[0]] = a[2:2+a[1]]
qs = sorted(cert)
allq = list(primerange(13, 159487))
print('coverage: all primes 13..159486 present:', qs == allq, len(qs))
def powmod_vec(base, e, l):
    r = np.ones_like(base); b = base % l
    while e:
        if e & 1: r = r*b % l
        b = b*b % l; e >>= 1
    return r
def S_l(q, l):
    assert isprime(l) and l % (6*q) == 1
    t = [x for x in [int(v) for v in np.nonzero(powmod_vec(np.arange(l, dtype=np.int64)**0, 1, l))[0][:0]]]  # placeholder
    # cube roots of 2 mod l
    g = 2
    while pow(g, (l-1)//2, l) == 1 or any(pow(g, (l-1)//pp, l) == 1 for pp in {3, q}): g += 1  # crude: g with order not dividing (l-1)/2,(l-1)/3,(l-1)/q
    assert pow(2, (l-1)//3, l) == 1, '2 not a cube'
    xs = np.arange(l, dtype=np.int64)
    cub = xs*xs % l*xs % l
    ts = [int(v) for v in np.nonzero(cub == 2)[0]]; assert len(ts) == 3
    m = (l-1)//q
    # q-th roots of unity table: w = h^m for h a generator candidate with w != 1 of order q
    h = 2
    while pow(h, m, l) == 1: h += 1
    w = pow(h, m, l); tab = {}; cur = 1
    for j in range(q): tab[cur] = j; cur = cur*w % l
    def chi(a): return tab[pow(a % l, m, l)]
    v = (cub - 2) % l
    cand = np.nonzero((v == 0) | (powmod_vec(v, m, l) == 1))[0]
    e = [chi(1 + ti + ti*ti) for ti in ts]
    S = set()
    for x in map(int, cand):
        ks = None   # set of admissible k mod q
        okx = True
        for ti, ei in zip(ts, e):
            if (x - ti) % l == 0: continue
            c = chi(x - ti)
            if ei == 0:
                if c != 0: okx = False; break
                continue
            k = c*pow(ei, -1, q) % q
            if ks is None: ks = {k}
            elif k not in ks: okx = False; break
        if not okx: continue
        S |= set(range(q)) if ks is None else ks
    return S
sample = [q for q in qs if len(cert[q]) > 1] + random.Random(1).sample([q for q in qs if max(cert[q]) < 3*10**7], 150)
bad = 0; done = 0
for q in sample:
    if max(cert[q]) > 3*10**7: continue
    I = set(range(q))
    for l in cert[q]: I &= S_l(q, l)
    done += 1
    if I != {q - 1}: bad += 1; print('FAIL', q, sorted(I)[:5])
print('checked %d q (all multi-l cases with l<3e7 + random sample): failures %d' % (done, bad))
