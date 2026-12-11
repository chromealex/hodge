# Reviewer check of D2-CLOSE sec.1-2: (a) 11-adic disc coverage of t for T_(2,j), j=1,7,8,10, derived from
# Z X^s - A = +-eps^j beta^11 => (t+X)^3/(t^3+2) = eps^(3j) * 11th power at both 11-adic places (eps = X-1);
# (b) the a_11 comparison: for every non-t0 disc, a_11 of the Frey curve E_{A,Z} (good at 11) vs +-a_11(f)
# for the forms surviving my own sieve (beal_ar147_modsieve.py with CORE=2 EPS=x-1) at that j and chart.
import cypari2
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
M = 121
def qm(a,b): return ((a[0]*b[0]-a[1]*b[1])%M,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%M)
def qp(a,n):
    r=(1,0)
    while n:
        if n&1: r=qm(r,a)
        a=qm(a,a); n>>=1
    return r
def unit(a): return (a[0]*a[0]-a[0]*a[1]+a[1]*a[1])%11!=0
def qinv(a): return qp(a,11*120-1)
R = next(r for r in range(M) if (r**3-2) % M == 0)
XL, XQ = (R,0), (0,R)
def eps(X): return ((X[0]-1)%M, X[1])
def is11(v, lin): return qp(v,10 if lin else 120) == (1,0)
discs = {}
for j in (1,7,8,10):
    ok = []; sing = []
    for t in range(M):
        good = True; bad = False
        for X, lin in ((XL,True),(XQ,False)):
            tX = ((t+X[0])%M, X[1]); num = qp(tX,3); den = ((t**3+2)%M, 0)
            if not (unit(num) and unit(den)): bad = True; break
            v = qm(qm(num, qinv(den)), qinv(qp(eps(X),3*j)))
            if not is11(v, lin): good = False; break
        if bad: sing.append(t); continue
        if good: ok.append(t)
    okS = []
    for s_ in range(0, M, 11):
        if all(is11(qm(qm(qp(((1+s_*X[0])%M,(s_*X[1])%M),3), qinv(((1+2*s_**3)%M,0))), qinv(qp(eps(X),3*j))), lin) for X,lin in ((XL,True),(XQ,False))):
            okS.append(s_)
    discs[j] = ok
    print(f"j={j}: integral nonsingular t mod 121 allowed {ok}; nonintegral (s=1/t) {okS}")
# singular t = -R mod 11: linear place t+R has valuation m, t^3+2 valuation m -> (t+X)^3/(t^3+2) valuation 2m at lin:
# 11 | 2m needed -> t = -R mod 11^11 at least -> impossible to be an 11th-power class unless m = 0 mod 11; branch says
# v11(t+R)=1 kills; m >= 11 would need separate treatment.
print("R =", R, " singular residue -R mod 11 =", (-R) % 11)
t0 = {1: -1, 7: 1, 8: -2, 10: pari('-5/4')}
for j in t0: print(f"  t0 for j={j} mod 121:", int(pari(f'lift(Mod({t0[j]},121))')))
# ---- (b) a_11 comparison
surv = {(1,1):[4,7,12,15], (7,1):[5,6,13,14], (8,1):[0,1,5,6,13,14,18,19], (10,1):[8,9,10,11],
        (8,2):[0,5], (10,2):[6,7]}
a11 = {}
for N in (1728, 432):
    mf = pari.mfinit([N,2],0); B = pari.mfeigenbasis(mf)
    a11[N] = [(int(c) if str(pari.type(c)) == 't_INT' else None) for c in (pari.lift(pari.mfcoefs(f, 11)[11]) for f in B)]
    print(f"level {N}: a_11 of forms:", a11[N])
for (j, s), forms in surv.items():
    N = 1728 if s == 1 else 432; d = 2**s
    t0m = int(pari(f'lift(Mod({t0[j]},121))'))
    for disc in discs[j]:
        if disc == t0m: continue
        t = disc % 11
        if s == 1: A, Z = (-t) % 11, 1
        else: A, Z = 1, (-t*pow(2,-1,11)) % 11
        if (d*Z**3 - A**3) % 11 == 0 or A*Z % 11 == 0: print(f"  j={j} s={s} disc {disc}: degenerate mod 11"); continue
        E = pari.ellinit([-3*d*A*Z % 11, d*(d*Z**3+A**3) % 11], 11)
        ae = int(pari.ellap(E))
        compat = [k for k in forms if (a11[N][k] - ae) % 11 == 0 or (a11[N][k] + ae) % 11 == 0]
        print(f"  j={j} s={s} disc {disc}: a_11(Frey)={ae}; compatible forms {compat}")
