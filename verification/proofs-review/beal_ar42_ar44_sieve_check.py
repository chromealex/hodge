# Independent check of AR42 / AR44 (Beal branch): A^3+B^5=2^r, gcd(r,15)=1, r=15k+s.
# Unit-label sieve t3^s-x = eps^e b^5, t5^s-y = U^a V^c g^3 at moduli 9, 25, 29 (own code).
# Also PARI: h(Q(2^(1/3)))=h(Q(2^(1/5)))=1 (certified), unit bases mod powers, Wieferich facts.
import itertools, cypari2
pari = cypari2.Pari()
def pmul(a, b, m, d):
    r = [0]*(2*d-1)
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b):
                r[i+j] += x*y
    for k in range(2*d-2, d-1, -1):   # T^d = 2
        r[k-d] += 2*r[k]; r[k] = 0
    return tuple(c % m for c in r[:d])
def ppow(a, n, m, d):
    res = tuple([1]+[0]*(d-1)); b = tuple(c % m for c in a)
    while n:
        if n & 1: res = pmul(res, b, m, d)
        b = pmul(b, b, m, d); n >>= 1
    return res
def Tpow(s, m, d): return ppow(tuple([0, 1]+[0]*(d-2)), s, m, d)
eps = lambda m: (m-1, 1, 0)                 # t-1
U = lambda m: (1, 1, 1, 1, 1)               # 1+v+..+v^4
V = lambda m: (1, 1, 0, 1, 0)               # 1+v+v^3
def powset(q, d):
    m = q*q
    return {ppow(b, q, m, d) for b in itertools.product(range(q), repeat=d)}
P5 = powset(5, 3); P3 = powset(3, 5)
# sanity: binomial claim, compare with full enumeration for the cubic ring mod 25 on a sample
full = {ppow(b, 5, 25, 3) for b in itertools.product(range(25), repeat=3)}
assert full == P5, 'q^2 power-set shortcut failed'
twist5 = {e: {pmul(ppow(eps(25), e, 25, 3), w, 25, 3) for w in P5} for e in range(5)}
twist3 = {(a, c): {pmul(pmul(ppow(U(9), a, 9, 5), ppow(V(9), c, 9, 5), 9, 5), w, 9, 5) for w in P3}
          for a in range(3) for c in range(3)}
# unit independence mod powers (AR42/AR44 claim)
print('eps^e fifth power mod 25 for e=1..4:', [tuple(eps(25)) and ppow(eps(25), e, 25, 3) in P5 for e in range(1, 5)])
print('U^aV^c cube mod 9 for (a,c)!=0:', [(a, c) for a in range(3) for c in range(3) if (a, c) != (0, 0) and pmul(ppow(U(9), a, 9, 5), ppow(V(9), c, 9, 5), 9, 5) in P3])
# F_{29^2} = F_29[i]/(i^2-n), n nonresidue
p = 29; n = next(z for z in range(2, p) if pow(z, (p-1)//2, p) == p-1)
def fm(a, b): return ((a[0]*b[0] + n*a[1]*b[1]) % p, (a[0]*b[1] + a[1]*b[0]) % p)
def fpow(a, k):
    r = (1, 0)
    while k:
        if k & 1: r = fm(r, a)
        a = fm(a, a); k >>= 1
    return r
def finv(a): return fpow(a, p*p-2)
def roots(d):
    rs = [(a, b) for a in range(p) for b in range(p) if fpow((a, b), d) == (2, 0)]
    return rs
def ev(poly, x):
    r = (0, 0); xp = (1, 0)
    for c in poly:
        r = ((r[0] + c*xp[0]) % p, (r[1] + c*xp[1]) % p); xp = fm(xp, x)
    return r
def isqpow(w, q):
    if w == (0, 0): return True
    N = p*p - 1
    return fpow(w, N // __import__('math').gcd(q, N)) == (1, 0)
R3, R5 = roots(3), roots(5)
assert len(R3) == 3 and len(R5) == 5
def adm29(s):
    labs = set()
    for x in range(p):
        for y in range(p):
            if (x**3 + y**5 - 2**s) % p: continue
            es = [e for e in range(5) if all(isqpow(fm(ev([(-x) % p, 0, 0], r) if False else ((fpow(r, s)[0]-x) % p, fpow(r, s)[1]), finv(fpow(ev([p-1, 1, 0], r), e))), 5) for r in R3)]
            acs = [(a, c) for a in range(3) for c in range(3)
                   if all(isqpow(fm(((fpow(r, s)[0]-y) % p, fpow(r, s)[1]), finv(fm(fpow(ev([1, 1, 1, 1, 1], r), a), fpow(ev([1, 1, 0, 1, 0], r), c)))), 3) for r in R5)]
            labs |= {(e, a, c) for e in es for (a, c) in acs}
    return labs
def adm9(s):
    acs = set()
    for x in range(9):
        for y in range(9):
            if (x**3 + y**5 - 2**s) % 9: continue
            w = tuple((c - (y if i == 0 else 0)) % 9 for i, c in enumerate(Tpow(s, 9, 5)))
            acs |= {ac for ac in twist3 if w in twist3[ac]}
    return {(e,) + ac for e in range(5) for ac in acs}
def adm25(s):
    es = set()
    for x in range(25):
        for y in range(25):
            if (x**3 + y**5 - 2**s) % 25: continue
            w = tuple((c - (x if i == 0 else 0)) % 25 for i, c in enumerate(Tpow(s, 25, 3)))
            es |= {e for e in range(5) if w in twist5[e]}
    return {(e, a, c) for e in es for a in range(3) for c in range(3)}
for s in (1, 2, 4, 7, 8, 11, 13, 14):
    L9 = adm9(s); L25 = L9 & adm25(s); L29 = L25 & adm29(s)
    print('s=%2d: labels after 9,25,29: %d,%d,%d  remaining %s' % (s, len(L9), len(L25), len(L29), sorted(L29)))
# PARI facts
for d in (3, 5):
    b = pari('bnfinit(x^%d-2,1)' % d)
    print('Q(2^(1/%d)): h=%s certify=%s' % (d, b.bnf_get_no(), pari.bnfcertify(b)))
b5 = pari('B5=bnfinit(x^5-2,1)')
print('U,V exponents on fund. units (mod 3 must be invertible matrix):',
      pari('M=matconcat([bnfisunit(B5,Mod(1+x+x^2+x^3+x^4,x^5-2))[1..2], bnfisunit(B5,Mod(1+x+x^3,x^5-2))[1..2]]); [M, matdet(M)]'))
print('t-1 vs fund unit of Q(2^(1/3)):', pari('B3=bnfinit(x^3-2,1); bnfisunit(B3,Mod(x-1,x^3-2))'))
print('Wieferich: 2^2 mod 9 =', pow(2, 2, 9), ' 2^4 mod 25 =', pow(2, 4, 25))
