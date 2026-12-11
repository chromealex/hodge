"""AB6-016 helper: search Fermat degree N (n | N <= 240) for a curve piece realising the partner needed by the V4 families:
E with CM by Q(sqrt-10) (n=40 biquadratic) or a CM surface with CM by the cyclic L (type stable under H)."""
import sys, math
sys.path.insert(0,'.')
from ab6_016_klein import units, name_quad
from itertools import product
def search(n, H, want, Nmax=240):
    for N in range(n, Nmax+1, n):
        U = units(N)
        HN = [u for u in U if u % n in H]
        q = lambda c: sum(x % N for x in c)//N - 1
        found = None
        for b0, b1 in product(range(1, N), repeat=2):
            b = (b0, b1, (-b0-b1) % N)
            if 0 in b or math.gcd(math.gcd(*b), N) != 1 and False: continue
            T = frozenset(u for u in U if q(tuple(u*x % N for x in b)) == 0)
            if want(N, U, HN, T): found = b; break
        print(n, H, 'N=', N, found, flush=True)
        if found: return N, found
def want_L(N, U, HN, T):
    return all(t*h % N in T for t in T for h in HN)
def want_quad(d):
    def w(N, U, HN, T):
        from sympy import isprime
        from sympy.functions.combinatorial.numbers import legendre_symbol
        Hs = set()
        for u in U:
            p = u
            while not (isprime(p) and p > 2 and (4*abs(d)) % p): p += N
            if legendre_symbol(d % p, p) == 1: Hs.add(u)
        return all(t*h % N in T for t in T for h in Hs)
    return w
which = sys.argv[1]
if which == 'm10': search(40, (1,9,11,19), want_quad(-10))
if which == 'c40': search(40, (1,19,29,31), want_L)
if which == 'c48': search(48, (1,23,31,41), want_L)
if which == 'c48b': search(48, (1,7,17,23), want_L)
