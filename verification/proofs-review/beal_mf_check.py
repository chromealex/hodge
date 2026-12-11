# Reviewer (independent): Beal Theorem MF (feature/beal-search, n2multifrey) + paper thm:mod3: two Frey curves.
# Curve 1 (Kraus (3,3,q)): A^3 + B^3 = C^q with a = 2^{n/3-ish} ... specialised per n; Curve 2 (q,q,3): F: Y^2+3xXY+2^nY=X^3.
import cypari2, random
from math import gcd
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
def F2(x, n): return pari.ellinit([3*x, 0, 2**n, 0, 0])
def C1(x, n):
    # n = 3j+r; write 2^n - x^3 = y^q as A^3 + B^3 = C^q form used in N23/N13/P2:
    if n % 3 == 2: w = 2**((n-2)//3); return pari.ellinit([0, 0, 0, -12*w*x, 4*(4*w**3 + x**3)])
    if n % 3 == 1: w = 2**((n-1)//3); return pari.ellinit([0, 0, 0, -6*w*x, 2*(2*w**3 + x**3)])
    a = 2**(n//3); b = -x; return pari.ellinit([0, 0, 0, 3*a*b, b**3 - a**3])
def v(N, p): return int(pari.valuation(N, p))
random.seed(5)
# 1) conductor exponents at 2,3 for curve 2 and curve 1, by class, only for 3 ∤ (2^n - x^3) and x odd
for label, ns in [('n=2', [2]), ('n=3', [3]), ('n=1 mod 3', list(range(4, 80, 3)))]:
    st2 = {}; st1 = {}
    for _ in range(600):
        n = random.choice(ns); x = random.randrange(-10**6, 10**6) | 1
        y = 2**n - x**3
        if y == 0 or y % 3 == 0: continue
        N2 = pari.ellglobalred(F2(x, n))[0]; N1 = pari.ellglobalred(C1(x, n))[0]
        st2.setdefault((x % 4, n % 6), set()).add((v(N2, 2), v(N2, 3)))
        st1.setdefault((x % 4,), set()).add((v(N1, 2), v(N1, 3)))
    print(label, 'curve2 (v2,v3) by (x mod 4, n mod 6):', st2)
    print(label, 'curve1 (v2,v3) by x mod 4:', st1)
# n=3, 3 | y class for curve 2
st = set()
for _ in range(300):
    x = random.randrange(-10**6, 10**6) | 1
    if (8 - x**3) % 3: continue
    N2 = pari.ellglobalred(F2(x, 3))[0]; st.add((v(N2, 2), v(N2, 3), int(pari.valuation(pari.denominator(F2(x, 3)[12]), 3)) > 0))
print('n=3, 3|y: curve2 (v2, v3, pot.mult at 3):', st)
# where does v3(N(F)) = 4,5 occur for n = 1 mod 3?  (claim: only when 3 | y)
bad = set()
for _ in range(2000):
    n = random.choice(list(range(4, 80, 3))); x = random.randrange(-10**6, 10**6) | 1
    y = 2**n - x**3
    if y == 0: continue
    e = v(pari.ellglobalred(F2(x, n))[0], 3)
    if e >= 4: bad.add((e, x % 3, n % 6, v(y, 3)))
print('n=1 mod 3 cases with v3(N(F))>=4: (e, x mod 3, n mod 6, v3(y^q)) ->', bad)
# 2) joint sieve
def forms(N):
    mf = pari.mfinit([N, 2], 0); return [pari.mfcoefs(f, 200) for f in pari.mfeigenbasis(mf)]
def joint(f1s, f2s, n_mode, lmax=120):
    res = {}
    for i, c1 in enumerate(f1s):
        for j, c2 in enumerate(f2s):
            g = 0
            for l in pari.primes([5, lmax]):
                l = int(l); prod = pari(1)
                if n_mode == 'n1': pw = sorted(set((2*pow(2, 3*t, l)) % l for t in range(l)))
                else: pw = [pow(2, n_mode, l)]
                for P in pw:          # P = 2^n mod l
                    for x in range(l):
                        if (P - x**3) % l == 0:
                            t1 = (l+1)**2 - c1[l]**2; t2 = (l+1)**2 - c2[l]**2
                        else:
                            if n_mode == 'n1':
                                # w with 2w^3 = P: any cube root; Frey 1 depends on w: pick all w with 2w^3=P
                                ws = [w for w in range(l) if (2*w**3 - P) % l == 0]
                            else: ws = [None]
                            # curve 2 over F_l depends on 2^n mod l only: model Y^2+3xXY+P Y = X^3
                            a2 = pari.ellap(pari.ellinit([3*x, 0, P, 0, 0]), l); t2 = int(a2) - c2[l]
                            ts = []
                            for w in ws:
                                if n_mode == 'n1': E1 = pari.ellinit([0, 0, 0, -6*w*x, 2*(2*w**3 + x**3)])
                                elif n_mode == 2: E1 = pari.ellinit([0, 0, 0, -12*x, 4*(4 + x**3)])
                                else: E1 = pari.ellinit([0, 0, 0, -6*x, -x**3 - 8])
                                ts.append(int(pari.ellap(E1, l)) - c1[l])
                            t1 = ts
                        if not isinstance(t1, list): t1 = [t1]
                        for tt in t1:
                            prod *= pari.gcd(pari.norm(tt) if pari.type(tt) != 't_INT' else tt,
                                             pari.norm(t2) if pari.type(t2) != 't_INT' else t2)
                g = pari.gcd(g, prod*l)
                if g != 0 and all(int(pp) <= 3 for pp in pari.factor(abs(g))[0]): break
            res[(i, j)] = [int(pp) for pp in pari.factor(abs(g))[0]] if g != 0 else 'ZERO'
    return res
F54 = forms(54); print('#forms level 54:', len(F54))
print('n=2: 216x54', joint(forms(216), F54, 2)); print('n=2: 432x54', joint(forms(432), F54, 2))
E_CM = pari.ellinit([0, 0, 0, -1080, -13662]); cm = [0]+[int(pari.ellak(E_CM, k)) for k in range(1, 201)]
print('n=1 mod 3: E_CM x 54', joint([cm], F54, 'n1'))
for N in (72, 144):
    print('n=3: %d x 54' % N, joint(forms(N), F54, 3))
# n=3, 3 | y with large v3(y^q) (as for a genuine solution, v3 >= q >= 11)
st = set()
for k in range(9, 25):
    for _ in range(6):
        t = random.randrange(1, 10**5)
        if t % 3 == 0: continue
        x = 2 + 3**k*t
        if x % 2 == 0: x += 2*3**k  # keep odd? (x must be odd)
        if x % 2 == 0: continue
        e = F2(x, 3); N2 = pari.ellglobalred(e)[0]
        st.add((k, v(8 - x**3, 3), v(N2, 3), int(pari.valuation(pari.denominator(e[12]), 3))))
print('n=3, 3|y high valuation: (k, v3(y^q), v3(N(F)), -v3(j)):', sorted(st)[:40])
# paper model for n=3: F: Y^2 = X^3 - 6AX + (A^3+8)
st = {}
for _ in range(400):
    A = random.randrange(-10**6, 10**6) | 1
    if (8 - A**3) % 3 == 0 or 8 - A**3 == 0: continue
    N = pari.ellglobalred(pari.ellinit([0, 0, 0, -6*A, A**3 + 8]))[0]; st.setdefault(A % 4, set()).add((v(N, 2), v(N, 3)))
print('paper model n=3 (v2,v3) by A mod 4:', st)
Em1 = pari.ellinit([0, 0, 0, 6, 7]); print('paper F_{-1}: N =', pari.ellglobalred(Em1)[0], ' j =', Em1[12], ' v3(j) =', pari.valuation(Em1[12], 3))
print('n=1 mod 3: ALL 1728 x 54', joint(forms(1728), F54, 'n1', lmax=150))
