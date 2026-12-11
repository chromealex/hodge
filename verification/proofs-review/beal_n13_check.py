# Reviewer (independent): Beal N13 (feature/beal-search 4afc650): x^3+y^q=2^n, n=3j+1>=4, Frey E: Y^2=X^3-6wxX+2(2w^3+x^3), w=2^j.
import cypari2, random
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
def E(x, w): return pari.ellinit([0, 0, 0, -6*w*x, 2*(2*w**3+x**3)])
# 0) discriminant / conductor samples
random.seed(11); st = {}
for _ in range(300):
    j = random.randrange(1, 14); w = 2**j; x = random.randrange(-10**6, 10**6) | 1
    if (2*w**3 - x**3) == 0: continue
    e = E(x, w); assert int(e.disc()) == -2**6*3**3*(2*w**3-x**3)**2
    N = int(pari.ellglobalred(e)[0]); st.setdefault(x % 4, set()).add((int(pari.valuation(N, 2)), int(pari.valuation(N, 3))))
print('conductor exponents (v2,v3) by x mod 4:', st)
# 1) curves of conductor 1728 (Cremona allcurves, isogeny-class reps)
cur = {}
for line in open('/tmp/ecd/allc.txt'):
    f = line.split()
    if f[0] == '1728' and f[2] == '1': cur[f[1]] = pari.ellinit(eval(f[3]))
print('#classes 1728:', len(cur))
D = [-4, 8, -8, 12, -3, 24, -24]   # disc of Q(sqrt d), d=-1,2,-2,3,-3,6,-6
def sig(e):
    out = [int(pari.valuation(pari.ellglobalred(e)[0], 2))]
    for d in D:
        out.append(int(pari.valuation(pari.ellglobalred(pari.ellinit(pari.elltwist(e, d)))[0], 2)))
    return tuple(out)
pm = {k: int(pari.valuation(pari.denominator(e.j()), 2)) > 0 for k, e in cur.items()}
print('potentially multiplicative at 2:', [k for k, v in pm.items() if v])
csig = {k: sig(e) for k, e in cur.items()}
# 2) Frey signatures on random samples
fs = {}
for _ in range(400):
    j = random.randrange(1, 16); w = 2**j; x = random.randrange(-10**7, 10**7) | 1
    fs.setdefault(x % 4, set()).add(sig(E(x, w)))
print('Frey signatures:', fs)
for m4, ss in fs.items():
    for s in ss: print(' x=%d mod 4 sig %s matches classes' % (m4, s), [k for k, v in csig.items() if v == s])
# 3) sieve over all newforms of level 1728 (own), w in <2> mod l, all x mod l
mf = pari.mfinit([1728, 2], 0); Bs = pari.mfeigenbasis(mf); print('#newforms:', len(Bs))
surv = []
for fi in range(len(Bs)):
    f = Bs[fi]; co = pari.mfcoefs(f, 260); g = 0
    for l in pari.primes([5, 200]):
        l = int(l); al = co[l]; prod = pari(1)
        ws = sorted(set(pow(2, t, l) for t in range(l)))
        for w in ws:
            for x in range(l):
                if (2*w**3 - x**3) % l == 0: prod *= (l+1)**2 - al**2
                else: prod *= int(pari.ellap(E(x, w), l)) - al
        try: Bl = pari.norm(prod)*l
        except Exception: Bl = prod*l
        g = pari.gcd(g, Bl)
        if g != 0 and all(int(pp) <= 7 for pp in pari.factor(abs(g))[0]): break
    ok = g != 0 and all(int(pp) <= 7 for pp in pari.factor(abs(g))[0])
    if not ok:
        # identify with a Cremona class by a_p
        ap = [co[p_] for p_ in (5, 7, 11, 13, 17, 19, 23, 29, 31, 37)]
        name = [k for k, e in cur.items() if all(int(pari.ellap(e, p_)) == ap[i] for i, p_ in enumerate((5, 7, 11, 13, 17, 19, 23, 29, 31, 37)))]
        surv.append((fi, name))
print('surviving forms (index, Cremona class):', surv)
for fi, nm in surv:
    for k in nm: print('  ', k, 'sig', csig[k], 'CM' if pari.elliscm(cur[k]) else '', 'j=', cur[k].j())
ecm = pari.ellinit([0, 0, 0, -1080, -13662]); print('E_CM: N=', pari.ellglobalred(ecm)[0], 'j=', ecm.j(), 'CM disc', pari.elliscm(ecm), 'sig', sig(ecm))
