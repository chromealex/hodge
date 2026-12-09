# Independent check of AR45 (Beal branch): A^3+B^7=2^r, gcd(r,21)=1, r=21k+s.
# Labels: t3^s-x=(t-1)^e beta^7 (e mod 7), t7^s-y=U1^a U2^b U3^c gamma^3 ((a,b,c) mod 3). Moduli 9, 49, 43.
import itertools, cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
def pmul(a, b, m, d):
    r = [0]*(2*d-1)
    for i, x in enumerate(a):
        if x:
            for j, y in enumerate(b): r[i+j] += x*y
    for k in range(2*d-2, d-1, -1): r[k-d] += 2*r[k]; r[k] = 0
    return tuple(c % m for c in r[:d])
def ppow(a, n, m, d):
    res = tuple([1]+[0]*(d-1)); b = tuple(c % m for c in a)
    while n:
        if n & 1: res = pmul(res, b, m, d)
        b = pmul(b, b, m, d); n >>= 1
    return res
def Tpow(s, m, d): return ppow(tuple([0, 1]+[0]*(d-2)), s, m, d)
def P(coeffs, d): return tuple(coeffs + [0]*(d-len(coeffs)))
U1 = P([1, 1, 0, 0, -1], 7); U2 = P([-1, 0, 0, 0, -1, -1, -1], 7); U3 = P([-1, 1, 0, -1, 0, 0, -1], 7)
eps = P([-1, 1], 3)
# PARI: class numbers and unit bases
b7 = pari('B7=bnfinit(x^7-2,1)'); print('h(Q(2^(1/7))) =', b7.bnf_get_no(), ' certify =', pari.bnfcertify(b7))
print('unit exponent matrix of U1,U2,U3 on fundamental units, det:', pari('M=matconcat([bnfisunit(B7,Mod(1+x-x^4,x^7-2))[1..3], bnfisunit(B7,Mod(-1-x^4-x^5-x^6,x^7-2))[1..3], bnfisunit(B7,Mod(-1+x-x^3-x^6,x^7-2))[1..3]]); [matdet(M), matdet(M)%3]'))
b3 = pari('B3=bnfinit(x^3-2,1)'); print('t-1 in Q(2^(1/3)):', pari('bnfisunit(B3,Mod(x-1,x^3-2))'))
P3 = {ppow(b, 3, 9, 7) for b in itertools.product(range(3), repeat=7)}
P7 = {ppow(b, 7, 49, 3) for b in itertools.product(range(7), repeat=3)}
labs3 = list(itertools.product(range(3), repeat=3))
tw3 = {}
for (a, b, c) in labs3:
    u = pmul(pmul(ppow(U1, a, 9, 7), ppow(U2, b, 9, 7), 9, 7), ppow(U3, c, 9, 7), 9, 7)
    tw3[(a, b, c)] = {pmul(u, w, 9, 7) for w in P3}
tw7 = {e: {pmul(ppow(eps, e, 49, 3), w, 49, 3) for w in P7} for e in range(7)}
print('nonzero unit labels that are cubes mod 9:', [l for l in labs3 if l != (0, 0, 0) and pmul(pmul(ppow(U1, l[0], 9, 7), ppow(U2, l[1], 9, 7), 9, 7), ppow(U3, l[2], 9, 7), 9, 7) in P3])
print('nonzero e with (t-1)^e a 7th power mod 49:', [e for e in range(1, 7) if ppow(eps, e, 49, 3) in P7])
def adm(s):
    A9 = set()
    for x in range(9):
        for y in range(9):
            if (x**3 + y**7 - 2**s) % 9: continue
            w = tuple((c - (y if i == 0 else 0)) % 9 for i, c in enumerate(Tpow(s, 9, 7)))
            A9 |= {l for l in labs3 if w in tw3[l]}
    L9 = {(e,) + l for e in range(7) for l in A9}
    E49 = set()
    for x in range(49):
        for y in range(49):
            if (x**3 + y**7 - 2**s) % 49: continue
            w = tuple((c - (x if i == 0 else 0)) % 49 for i, c in enumerate(Tpow(s, 49, 3)))
            E49 |= {e for e in range(7) if w in tw7[e]}
    L49 = {l for l in L9 if l[0] in E49}
    return L9, L49
def mod43_e(s, e):
    p = 43; roots = [r for r in range(p) if (r**3 - 2) % p == 0]
    assert len(roots) == 3
    sev = {pow(z, 7, p) for z in range(p)}
    ok = []
    for x in range(p):
        if all(((pow(r, s, p) - x) * pow(pow(r - 1, e, p), -1, p)) % p in sev for r in roots): ok.append(x)
    return ok
for s in (1, 2, 4, 5, 8, 10, 11, 13, 16, 17, 19, 20):
    L9, L49 = adm(s)
    print('s=%2d: after 9: %d, after 49: %d  %s' % (s, len(L9), len(L49), sorted(L49)))
print('s=11, e=2: residues x mod 43 passing all three roots:', mod43_e(11, 2))
print('Wieferich: 2^2 mod 9 =', 4 % 9, ' 2^6 mod 49 =', pow(2, 6, 49))
