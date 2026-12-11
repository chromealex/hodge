# Reviewer's independent modular sieve for AR147 (j = 4, 10; d = 5^s, s = 1, 2; levels 1350, 10800).
# Frey curve E(A,Z,d): y^2 = x^3 - 3dAZ x + d(dZ^3 + A^3) (AR67), twist sign unknown -> allow +-a_l.
# Local cubic condition: Z X^s - A = eps^j beta^11 in O_E/l, checked by direct enumeration of (A,Z) mod l.
import cypari2, sys, time, json
pari = cypari2.Pari(); pari.allocatemem(6*10**9)
import os
D = int(os.environ.get('CORE','5')); EPS = os.environ.get('EPS','1-4*x+2*x^2')
JS = [int(a) for a in os.environ.get('JS','4,10').split(',')]
LEVELS = [int(a) for a in sys.argv[1:]] or [1350, 10800]
LMAX = int(os.environ.get('LMAX','0'))
SS = [int(a) for a in os.environ.get('SS','1,2').split(',')]
if os.environ.get('PRS'): PRS_ENV=[int(a) for a in os.environ['PRS'].split(',')]
else: PRS_ENV=None
PR = PRS_ENV if PRS_ENV else [7,13,17,19,23,67,89,199,263,1123] if not LMAX else [l for l in range(7, LMAX+1) if pari.isprime(l) and l not in (11,)]
def allowed(l, j, s):
    # exact enumeration over projective classes [A:Z] and scalings h (only the order-11 character of h matters;
    # scaling (A,Z)->(hA,hZ) twists the Frey curve by h, covered by allowing +-a_l)
    d = D**s
    fa = pari(f'factormod(x^3-{D},{l})')[0]
    comps = []
    for i in range(len(fa)):
        g = pari.lift(fa[i]); deg = int(pari.poldegree(g)); q = l**deg
        if (q-1) % 11 == 0:
            e = pari(f'Mod(Mod(1,{l})*({EPS}), Mod(1,{l})*({g}))')
            comps.append((g, q, e**j))
    gen = int(pari.znprimroot(l).lift())
    hs = [pow(gen, k, l) for k in range(11)] if (l-1) % 11 == 0 else [1]
    reps = [(A, 1) for A in range(l)] + [(1, 0)]
    res = set()
    for A0, Z0 in reps:
        for h in hs:
            A, Z = (h*A0) % l, (h*Z0) % l
            ok = True
            for g, q, ej in comps:
                v = pari(f'Mod(Mod({Z},{l})*x^{s}-{A}, Mod(1,{l})*({g}))')
                if v == 0: continue
                if (v / ej)**((q-1)//11) != 1: ok = False; break
            if not ok: continue
            Bc = (d*Z**3 - A**3) % l
            if Bc == 0:
                t = (l+1) % 11; res |= {t, (-t) % 11}
            else:
                a4 = (-3*d*A*Z) % l; a6 = (d*(d*Z**3 + A**3)) % l
                ap = int(pari.ellap(pari.ellinit([a4, a6]), l))
                res |= {ap % 11, (-ap) % 11}
    return res
t0 = time.time()
ALW = {}
for l in PR:
    for j in JS:
        for s in SS:
            ALW[(l,j,s)] = allowed(l, j, s)
    print(f"l={l}: " + ' | '.join(f'j{j}: {sorted(ALW[(l,j,SS[0])])}' for j in JS) + f'  ({time.time()-t0:.0f}s)', flush=True) if (not LMAX or l<40) else None
for N in LEVELS:
    t1 = time.time()
    mf = pari.mfinit([N, 2], 0)
    dim = int(pari.mfdim(mf))
    B = pari.mfeigenbasis(mf)
    flds = pari.mffields(mf)
    degs = [int(pari.poldegree(f)) for f in flds]
    print(f"level {N}: newspace dim {dim}, {len(B)} orbits, degree sum {sum(degs)}  ({time.time()-t1:.0f}s)", flush=True)
    survivors = {j: [] for j in JS}
    for k in range(len(B)):
        f = B[k]; P = flds[k]; deg = degs[k]
        co = pari.mfcoefs(f, max(PR))
        if deg == 1:
            primes = [None]
        else:
            nf = pari.nfinit(P)
            primes = list(pari.idealprimedec(nf, 11))
        for j in JS:
            surv_any = False
            for pr in primes:
                if deg > 1:
                    modpr = pari.nfmodprinit(nf, pr)
                    tab = [pari.nfmodpr(nf, c, modpr) for c in range(11)]
                    reds = {}
                    for l in PR:
                        if N % l == 0 or D % l == 0: continue
                        al = co[l]
                        red = pari.nfmodpr(nf, pari.lift(al) if pari.type(al) == 't_POLMOD' else al, modpr)
                        reds[l] = next((c for c in range(11) if red == tab[c]), None)
                for s in SS:
                    alive = True
                    for l in PR:
                        if N % l == 0 or D % l == 0: continue
                        al = co[l]
                        if deg == 1:
                            r = int(al) % 11
                        else:
                            r = reds[l]
                            if r is None: alive = False; break   # not in F11: cannot equal an integer trace
                        if r not in ALW[(l, j, s)]: alive = False; break
                    if alive: surv_any = True
            if surv_any: survivors[j].append((k, deg))
    print(f"level {N}: survivors " + str(survivors) + f"  ({time.time()-t1:.0f}s)", flush=True)
