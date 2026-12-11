#!/usr/bin/env python3
"""
baker3q.py -- explicit Baker-method bound for  x^3 + y^q = 2,  q prime.

Reproduces every field invariant and every numerical constant used in
BAKER3Q.md.  Field arithmetic via PARI (cypari2); bound bookkeeping in
Python floats with explicit safety margins (all comparisons that matter
have relative slack >> 1e-12).

Usage:  python3 baker3q.py [--t0 T0] [--quick]
  --t0 T0  : assume log|y| >= T0 (default log 5, which is unconditional).
"""
import math, sys, itertools, argparse
import cypari2

pari = cypari2.Pari()
pari.set_real_precision(60)

ap = argparse.ArgumentParser()
ap.add_argument("--t0", type=float, default=None)
ap.add_argument("--quick", action="store_true")
args = ap.parse_args()

PI = math.pi
E_ = math.e

def hdr(s):
    print("\n" + "=" * 78 + "\n" + s + "\n" + "=" * 78)

# ---------------------------------------------------------------------------
# 1. Field data
# ---------------------------------------------------------------------------
hdr("1. Field data for K = Q(theta), theta^3 = 2, and L = K(omega)")
pari("K = bnfinit(x^3-2, 1)")
print("class number h_K           =", pari("K.no"))
print("disc K                     =", pari("K.disc"))
print("signature                  =", pari("K.sign"))
print("fundamental unit (PARI)    =", pari("K.fu"), "  (= 1 - theta = -1/eps)")
print("torsion units              =", pari("K.tu"))
print("bnfcertify(K)              =", pari("bnfcertify(K)"), " (1 = class group/units certified)")
print("N(1+theta+theta^2)         =", pari("norm(Mod(1+x+x^2, x^3-2))"))
print("(theta-1)(1+theta+theta^2) =", pari("lift(Mod((x-1)*(1+x+x^2), x^3-2))"))
print("2O_K = ", pari("idealfactor(K,2)"))
print("3O_K = ", pari("idealfactor(K,3)"))
print("(1+theta)^3 / 3            =", pari("lift(Mod((1+x)^3, x^3-2))/3"), " = eps, so 3 = eps^-1 (1+theta)^3")
print("different-type gcd: f'(theta) = 3 theta^2, norm =", pari("norm(Mod(3*x^2, x^3-2))"))

pari("th = 2^(1/3); w = exp(2*Pi*I/3); e1 = 1+th+th^2; e2 = 1+w*th+w^2*th^2; e3 = conj(e2); b2 = e2/e3")
eps_R = float(pari("e1"))
h2 = float(pari("log(e1)/2"))
phi2 = float(pari("abs(arg(b2))"))
pari("Ev=[e1,e2,e3]; P2 = round(real(prod(a=1,3,prod(b=1,3,if(a!=b,(x-Ev[a]/Ev[b]),1)))))")
print("eps = 1+theta+theta^2 (real) =", pari("e1"))
print("beta2 = eps'/conj(eps')     : |beta2| =", pari("abs(b2)"), " Arg =", pari("arg(b2)"))
print("min poly of beta2           =", pari("P2"), " irreducible:", pari("polisirreducible(P2)"))
print("h(beta2) from min poly      =", pari("sum(i=1,6,log(max(1,abs(polroots(P2)[i]))))/6"))
print("h(beta2) = (1/2) log eps    =", pari("log(e1)/2"))
print("roots of unity in L: L = Q(theta,omega) =", pari("polcompositum(x^3-2,x^2+x+1)[1]"),
      ", nfrootsof1 order =", pari("nfrootsof1(nfinit(polcompositum(x^3-2,x^2+x+1)[1]))[1]"))
# local facts used in Lemma 1
print("cubes mod 9 =", sorted(set((a**3) % 9 for a in range(9))),
      " ; x^3-2 mod 9 for x = 2 mod 3:", sorted(set((a**3 - 2) % 9 for a in range(9) if a % 3 == 2)))

theta = 2 ** (1 / 3)
s3t = math.sqrt(3) * theta                     # |theta - omega theta|
c_up = math.log(PI * s3t / 3) + math.log(1 + s3t / 10) / 3
arch_u = math.log(10 / (10 - s3t)) / 3          # archimedean part of h(u)
hdr("2. Elementary constants")
print(f"h2 = h(beta2)         = {h2:.15f}")
print(f"phi2 = |Arg beta2|    = {phi2:.15f}")
print(f"sqrt3*theta           = {s3t:.15f}")
print(f"c_up (log|Lam| <= c_up - q t/3) = {c_up:.15f}")
print(f"archimedean part of h(u) <= {arch_u:.15f}")
assert 10**3 + s3t * 10**2 < 5**5     # => |x - omega theta| > 10

T0 = args.t0 if args.t0 is not None else math.log(5)
print(f"t0 = lower bound for t = log|y| : {T0:.6f}  (|y| >= {math.exp(T0):.3f})")
QLO = 1.0e6     # we assume q > QLO throughout; final Q0 = max(QLO, bounds)

# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------
def largest_root(f, lo=10.0, hi=1e40):
    """largest x with x < f(x), f concave-ish increasing slowly; returns upper bound X
    such that x >= X implies x >= f(x)."""
    # find hi with f(hi) < hi
    assert f(hi) < hi
    if f(lo) < lo:
        return lo
    for _ in range(400):
        mid = math.sqrt(lo * hi)
        if f(mid) < mid:
            hi = mid
        else:
            lo = mid
    # make sure monotone beyond hi (check a few points)
    for s in (1.0, 1.5, 3, 10, 1e3, 1e9):
        assert f(hi * s) < hi * s
    return hi * (1 + 1e-9)

def hbeta1_slope_int(k_zero, q):
    """h(beta1) <= t/3 + c ; returns c"""
    return (0.0 if k_zero else h2 / 2) + arch_u / q

def twoj_max(q, k_zero):
    """upper bound for |2j|"""
    if k_zero:
        return q + 0.03
    return q + phi2 * (q - 1) / (2 * PI) + 0.03

# torsion generator: zeta = exp(i pi/3) in L, log zeta = i pi/3, 2 pi i j = (6j) log zeta
LZ = PI / 3          # |log zeta|
NZ = 6               # order of zeta
def bz_max(q, k_zero):
    """upper bound for the coefficient |6j| of log zeta"""
    return 3 * twoj_max(q, k_zero)

# ---------------------------------------------------------------------------
# 3. Matveev, three logarithms (all cases), baseline
# ---------------------------------------------------------------------------
hdr("3. Matveev (Theorem 2.1 of Matveev 2000, n=3, as in Mignotte-Voutier Thm 3.1)")
def matveev_C(n, chi, D):
    C = 16 / (math.factorial(n) * chi) * E_**n * (2 * n + 1 + 2 * chi) * (n + 2) * (4 * n + 4) ** (n + 1) * (E_ * n / 2) ** chi
    C0 = math.log(E_ ** (4.4 * n + 7) * n ** 5.5 * D**2 * math.log(E_ * D))
    return C, C0
D6 = 6
C3, C03 = matveev_C(3, 2, D6)
C1kit = 5 * 16**5 / (6 * 2) * E_**3 * (7 + 4) * (3 * E_ / 2) ** 2 * (26.25 + math.log(D6**2 * math.log(E_ * D6)))
print(f"C(3,2)*C0 (Bennett-Siksek form) = {C3*C03:.6e};  kit form C1 = {C1kit:.6e}")
CM3 = max(C3 * C03, C1kit)
A2 = 6 * h2; A3 = LZ
def matveev3_bound(t0):
    def f(q):
        A1slope = 2.0; A1int = 6 * hbeta1_slope_int(False, QLO)
        W = math.log(1.5 * E_ * D6 * math.log(E_ * D6) * q)
        return 3 * (c_up / t0 + CM3 * D6**2 * A2 * A3 * (A1slope + A1int / t0) * W)
    return largest_root(f)
# check A1 >= |log beta1| (<= pi) and B = q
assert 2 * T0 + 6 * hbeta1_slope_int(False, QLO) > PI
assert twoj_max(1e30, False) / 1e30 * PI / (2 * T0 + 3 * h2) < 1
QM3 = matveev3_bound(T0)
print(f"A2 = 6 h2 = {A2:.6f}, A3 = pi/3 (zeta6), A1 = 2t + 3h2 + 0.5/q")
print(f"Matveev 3-log bound (valid for every k, j): q < {QM3:.4e}")

# ---------------------------------------------------------------------------
# Laurent 2008, Corollary 1 (general complex case; Table 1 constants C1(m)); +0.38 used where
# the published Cor. 1 has +0.21 (weaker, hence valid). Printed as "Cor. 2" below for historical reasons.
# ---------------------------------------------------------------------------
LAURENT_C1 = {10: 32.3, 12: 29.9, 14: 28.2, 16: 26.9, 18: 26.0, 20: 25.2, 22: 24.5,
              24: 24.0, 26: 23.5, 28: 23.1, 30: 22.8}
def laurent_cor2(D, logA1, logA2, bprime):
    """lower bound for -log|Lambda|"""
    best = 1e300
    for m, C in LAURENT_C1.items():
        hh = max(math.log(bprime) + 0.38, m / D, 1.0)
        best = min(best, C * D**4 * hh * hh * logA1 * logA2)
    return best

# ---------------------------------------------------------------------------
# 4. Case k != 0, j = 0 : two logs beta1, beta2 (Laurent)
# ---------------------------------------------------------------------------
def bound_j0(t0, qup):
    D = 3
    c1 = hbeta1_slope_int(False, QLO)
    logA2 = max(h2, phi2 / D, 1 / D)
    def logA1(t): return max(t / 3 + c1, PI / D, 1 / D)
    bp = qup / (D * logA2) + qup / (2 * D * logA1(t0))
    lb = laurent_cor2(D, 1.0, logA2, bp)   # times logA1(t)
    # q < 3/t * (c_up + lb*logA1(t)); logA1(t)/t decreasing
    return 3 * (c_up + lb * logA1(t0)) / t0

# ---------------------------------------------------------------------------
# 5. Case k != 0, j != 0 : Mignotte-Voutier kit (three logs) + degenerate case
# ---------------------------------------------------------------------------
class KitResult:
    pass

def kit_nondeg(t0, qup, rho, L, m, chi, idx3):
    """idx3 in 'P','B','C': which alpha carries index 3. Returns (bound, data) or None.
    a_P = A t (valid for all t >= t0), a_B, a_C constants."""
    D = 3
    A = 2 + (rho * PI + 6 * hbeta1_slope_int(False, QLO)) / t0
    aB = rho * phi2 + 6 * h2
    aC = rho * LZ
    if A * t0 < max(aB, aC):
        return None
    a = min(aB, aC)
    om0 = A * aB * aC              # Omega = om0 * t
    if om0 * t0 < 2 or m < 1 or L < 5 or rho < 2:
        return None
    kap = m * L * om0              # K = floor(kap t)
    if kap * t0 - 1 < 3:
        return None
    c1 = max(2 ** (1 / 3), (chi * m * L) ** (2 / 3), (2 * m * L / a) ** 0.5)
    c2 = max((m * L) ** (2 / 3), (m / a) ** 0.5 * L)
    c3 = (3 * m * m) ** (1 / 3) * L
    sc = c1 + c2 + c3
    # family sums F = X1+X2+X3+1
    FP = sum(math.floor(c * aB * aC) for c in (c1, c2, c3)) + 1          # constant
    # F_B in [sc*A*aC*t - 2, sc*A*aC*t + 1], F_C in [sc*A*aB*t - 2, sc*A*aB*t + 1]
    beta = sc * A * aC; gam = sc * A * aB
    Bm = bz_max(qup, False)        # all b_i <= Bm
    # (2.14): q <= max of first two members of P-family (constants)
    P12 = max(math.floor(c1 * aB * aC), math.floor(c2 * aB * aC))
    if P12 >= QLO:
        return None
    # RST >= N check (ratio decreasing in t -> check at t0)
    N_hi0 = kap * t0 * (kap * t0 + 1) * L / 2
    if N_hi0 > FP * (beta * t0 - 2) * (gam * t0 - 2):
        return None
    # g upper bound
    r0 = (kap * t0 - 1) * (kap * t0) / ((beta * t0 + 1) * (gam * t0 + 1))
    g_hi = 0.25 - r0 * L / (24 * FP)
    gg = max(g_hi, 0.0)
    # log b bound (Lemma 3.5(b)), evaluated at t0 (decreasing in t)
    Fhi = {'P': (0.0, FP), 'B': (beta, 1.0), 'C': (gam, 1.0)}   # slope, intercept upper
    others = [x for x in 'PBC' if x != idx3]
    s3, i3 = Fhi[idx3]
    lam_b = 2 * math.log(Bm / 2) + 11 / 3
    for o in others:
        so, io = Fhi[o]
        num_s = so + s3; num_i = io + i3 - 2
        if num_s + kap * num_i < 0:   # need ratio decreasing
            return None
        lam_b += math.log((num_s * t0 + num_i) / (kap * t0 - 1))
    lr = math.log(rho)
    # LHS >= ((kap t - 1)(L/2-0.37) + L/2 - 2) lr
    LHS_s = kap * (L / 2 - 0.37) * lr
    LHS_i = (-(L / 2 - 0.37) + L / 2 - 2) * lr
    # RHS
    psi0 = math.log(kap * t0 * (kap * t0 + 1) * L / 2)
    RHS_s = 4 * 2 / t0
    RHS_i = 4 * psi0 - 4 * 2
    sigma_s = A * FP + 2 * sc * A * aB * aC     # sum a_i F_i <= sigma_s t + (aB + aC)
    sigma_i = aB + aC
    RHS_s += gg * L * sigma_s; RHS_i += gg * L * sigma_i
    if lam_b >= 0:
        RHS_s += 2 * kap * lam_b
    else:
        RHS_s += 2 * kap * lam_b; RHS_i += -2 * lam_b * 2   # (K-1) >= kap t - 2
    if LHS_s < RHS_s * (1 + 1e-12):
        return None
    if LHS_s * t0 + LHS_i <= (RHS_s * t0 + RHS_i) * (1 + 1e-12) + 1e-9:
        return None
    # conclusion: q < 3 [ kap L lr + (c_up + 1 + log(L F3_hi(t)))/t ]
    F3 = s3 * t0 + i3
    bnd = 3 * (kap * L * lr + (c_up + 1 + math.log(L * F3)) / t0)
    d = KitResult()
    d.__dict__.update(dict(A=A, aB=aB, aC=aC, c1=c1, c2=c2, c3=c3, kap=kap, FP=FP, beta=beta,
                           gam=gam, rho=rho, L=L, m=m, chi=chi, idx3=idx3, bound=bnd,
                           lam_b=lam_b, g_hi=g_hi, P12=P12, margin=(LHS_s - RHS_s) / LHS_s))
    return d

def kit_degenerate(t0, qup, d, full=False):
    """u_P q + u_B |k| + u_C |2j| = 0 with |u_X| <= U_X. Returns bound on q."""
    D = 3
    A, aB, aC, c1, chi = d.A, d.aB, d.aC, d.c1, d.chi
    p = math.floor(c1 * aB * aC)
    s = math.sqrt((p + 1) * aB * aC)
    def Ubound(a_other):
        # U <= (p+1)(c1 A a_other t + 1)/(c1 A t (chi s - a_other) - p), decreasing in t
        den = c1 * A * t0 * (chi * s - a_other) - p
        if den <= 0:
            return None
        return (p + 1) * (c1 * A * a_other * t0 + 1) / den
    UB = Ubound(aB)   # |u_B| : (R1+1)(T1+1)-type with the C-family first member ~ c1 A aB t
    UC = Ubound(aC)
    if UB is None or UC is None or UB >= QLO or UC >= QLO:
        return None, None, None
    nB, nC = int(math.floor(UB)), int(math.floor(UC))
    cP = hbeta1_slope_int(False, QLO)
    rat = 3 * (1 + phi2 / (2 * PI)) + 1e-6
    Bj = bz_max(qup, False)
    def pair_bound(uB, uC):
        upm = math.floor(uB / 2 + uC * rat + 1e-9)
        # elimination of C (the zeta term):  gamma_P = beta1^{+-uC} zeta^{..uP}, gamma_B = beta2^{+-uC} zeta^{..uB}
        lA_P = max(uC * (t0 / 3 + cP), (uC * PI + upm * LZ) / D, 1 / D)
        lA_B = max(uC * h2, (uC * phi2 + uB * LZ) / D, 1 / D)
        bp = qup / (D * lA_B) + qup / (2 * D * lA_P)
        assert math.log(bp) > 2.5
        bC = 3 * ((math.log(UC) + c_up) / t0 + laurent_cor2(D, lA_P, lA_B, bp) / t0)
        # elimination of B (the beta2 term): gamma_P = beta1^{uB} beta2^{-uP}, gamma_C = zeta^{uB} beta2^{-uC}
        lA_P2 = max(uB * (t0 / 3 + cP) + upm * h2, (uB * PI + upm * phi2) / D, 1 / D)
        lA_C2 = max(uC * h2, (uB * LZ + uC * phi2) / D, 1 / D)
        bp2 = qup / (D * lA_C2) + Bj / (D * lA_P2)
        assert math.log(bp2) > 2.5
        bB = 3 * ((math.log(UB) + c_up) / t0 + laurent_cor2(D, lA_P2, lA_C2, bp2) / t0)
        return min(bC, bB)
    # both eliminations are nondecreasing in uB, uC (log b' > 2), so the worst case is the corner
    worst = pair_bound(nB, nC)
    if full:
        w2 = max(pair_bound(i, j) for i in range(1, nB + 1) for j in range(1, nC + 1))
        assert w2 <= worst * (1 + 1e-12), (w2, worst)
    return worst, UB, UC

def kit_search(t0, qup, quick=False):
    best = {}
    rhos = [3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 8, 9, 10, 12] if not quick else [3, 4, 5, 6, 7, 8, 10, 12]
    Ls = list(range(100, 901, 20)) if not quick else list(range(100, 1201, 100))
    ms = [1, 2, 3, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 48, 64]
    chis = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 12, 16]
    for idx3 in 'PBC':
        bestd = None
        for rho in rhos:
            for L in Ls:
                for m in ms:
                    for chi in chis:
                        d = kit_nondeg(t0, qup, rho, L, m, chi, idx3)
                        if d is None or (bestd is not None and d.bound >= bestd[0]):
                            continue
                        dg, UB, UC = kit_degenerate(t0, qup, d)
                        if dg is None:
                            continue
                        tot = max(d.bound, dg)
                        if bestd is None or tot < bestd[0]:
                            bestd = (tot, d, dg, UB, UC)
        if bestd is not None and not quick:
            kit_degenerate(t0, qup, bestd[1], full=True)   # brute-force check of the corner argument
        best[idx3] = bestd
    return best

def kit_direct_check(qup, d, t):
    """Sanity check at a given t: recompute all integer parameters from the actual a_i
    and check (2.8)-(2.13) of Mignotte-Voutier Thm 2.1 literally (with log b from Lemma 3.5(b))."""
    D = 3
    a = {'P': d.A * t, 'B': d.aB, 'C': d.aC}
    order = [x for x in 'PBC' if x != d.idx3] + [d.idx3]      # indices 1,2,3
    a1, a2, a3 = (a[o] for o in order)
    m, L, rho, chi = d.m, d.L, d.rho, d.chi
    K = math.floor(m * L * a1 * a2 * a3)
    cs = (d.c1, d.c2, d.c3)
    R_ = [math.floor(c * a2 * a3) for c in cs]
    S_ = [math.floor(c * a1 * a3) for c in cs]
    T_ = [math.floor(c * a1 * a2) for c in cs]
    R, S, T = sum(R_) + 1, sum(S_) + 1, sum(T_) + 1
    N = K * (K + 1) * L // 2
    assert R * S * T >= N and K >= 3 and L >= 5
    g = 0.25 - N / (12 * R * S * T)
    Bm = bz_max(qup, False)
    logb = math.log(((R - 1) * Bm + (T - 1) * Bm) / 2) + math.log(((S - 1) * Bm + (T - 1) * Bm) / 2) - 2 * math.log(K) + 11 / 3
    lhs = (K * L / 2 + L / 2 - 0.37 * K - 2) * math.log(rho)
    rhs = (D + 1) * math.log(N) + g * L * (a1 * R + a2 * S + a3 * T) + 2 * D * (K - 1) * logb / 3
    ok8 = lhs > rhs
    V = math.sqrt((R_[0] + 1) * (S_[0] + 1) * (T_[0] + 1))
    Mx = max(R_[0] + S_[0] + 1, S_[0] + T_[0] + 1, R_[0] + T_[0] + 1, chi * V)
    ok9 = (R_[0] + 1) * (S_[0] + 1) * (T_[0] + 1) > K * Mx
    def card(r, s_, t_):
        rng = dict(zip(order, (r, s_, t_)))
        return (rng['P'] + 1) * (rng['B'] + 1) * min(rng['C'] + 1, NZ)
    ok10 = card(R_[0], S_[0], T_[0]) > L
    ok11 = card(R_[1], S_[1], T_[1]) > 2 * K * L
    ok12 = (R_[1] + 1) * (S_[1] + 1) * (T_[1] + 1) > K * K
    ok13 = (R_[2] + 1) * (S_[2] + 1) * (T_[2] + 1) > 3 * K * K * L
    return all((ok8, ok9, ok10, ok11, ok12, ok13)), (ok8, ok9, ok10, ok11, ok12, ok13, lhs, rhs)

# ---------------------------------------------------------------------------
# 6. Case k = 0, j != 0 : Gouillon 2006 Theorem 2.1 with alpha1 = beta1, alpha2 = -1
# ---------------------------------------------------------------------------
def gouillon_check(t0, qup, lam, L, R1, R2, R3, kap, x3, verbose=False):
    D = 3
    E = math.exp(lam)
    if E < E_ - 1e-12:
        return None
    A = 2 + (E * PI + 6 * hbeta1_slope_int(True, QLO)) / t0
    a2 = E * LZ                     # alpha2 = zeta6, |log| = pi/3
    Rsum = R1 + R2 + R3
    if max(R1, R2, R3) >= QLO:
        return None
    tau1 = kap; sig1 = kap / (R1 + 1)
    tau2 = kap * L / (3 * (R2 + 1)); sig2 = 3 * kap / L   # uses Card <alpha1,zeta> = 6(R2+1) when S2 >= 5
    tau3 = kap * x3; sig3 = 3 * kap * L / ((R3 + 1) * x3)
    sig = sig1 + sig2 + sig3; tau = tau1 + tau2 + tau3
    # integer params: K=floor(kap t), S_i=ceil(sig_i t), T_i=ceil(tau_i t)
    if kap * t0 - 1 < 1:
        return None
    # C3: (T1+1)(R1+1) min(S1+1,2) >= L+1 at t0
    if (tau1 * t0 + 1) * (R1 + 1) * min(math.ceil(sig1 * t0) + 1, 6) < L + 1:
        return None
    if sig2 * t0 <= 4:
        return None
    v = 0.25 * (1 - 1 / (L + 1) + math.sqrt(1 - 2 / (L + 1)))
    LHS_s = v * (L + 1) * lam * kap / 2
    LHS_i = v * (L + 1) * lam / 2
    # D log(N/2)
    psi0 = math.log((kap * t0 + 1) * (kap * t0 + 2) * (L + 1) / 4)
    RHS_s = D * 2 / t0; RHS_i = D * (psi0 - 2)
    # (K/3) log((R b2 + S b1)/(2K))
    lB = math.log(qup * (3.01 * Rsum + sig * t0 + 3) / (2 * (kap * t0 - 1)))
    if lB < 0:
        return None
    RHS_s += kap * lB / 3
    RHS_s += 1454 * kap / 927
    lT = math.log((tau * t0 + 3) / ((kap * t0 - 1) * L))
    if lT >= 0:
        RHS_s += kap * lT / 3
    else:
        RHS_s += kap * lT / 3; RHS_i += -lT / 3
    RHS_i += 1
    # omega = 1 ; omega0 <= 4(R+1)(sig+4/t)(tau+4/t)/(kap^2 (L+1))
    w0h = 4 * (Rsum + 1) * (sig + 4 / t0) * (tau + 4 / t0) / (kap**2 * (L + 1))
    lw = math.log(107 * (kap * t0 + 3) * L / (309 * tau * t0))
    if lw >= 0:
        RHS_s += tau * lw; RHS_i += (3 + w0h) * lw
    else:
        RHS_s += tau * lw
    RHS_s += 2 * tau; RHS_i += 6 + w0h
    RHS_s += tau * lam; RHS_i += 3 * lam
    RHS_s += kap * lam / 3
    RHS_i += math.log(2)
    g_hi = 0.25 - (kap * t0 * (kap * t0 + 1) * (L + 1) / 2) / (12 * (Rsum + 1) * (sig * t0 + 4) * (tau * t0 + 4))
    gg = max(g_hi, 0)
    RHS_s += gg * (L + 1) / 2 * ((Rsum + 1) * A + sig * a2)
    RHS_i += gg * (L + 1) / 2 * (4 * a2)
    ok = LHS_s >= RHS_s * (1 + 1e-12) and LHS_s * t0 + LHS_i > (RHS_s * t0 + RHS_i) * (1 + 1e-12) + 1e-9
    if verbose:
        return dict(LHS_s=LHS_s, RHS_s=RHS_s, LHS0=LHS_s * t0 + LHS_i, RHS0=RHS_s * t0 + RHS_i, ok=ok)
    if not ok:
        return None
    bnd = 3 * (v * (L + 1) * lam * kap + (c_up + 1 + 2 * v * (L + 1) * lam
               + math.log(L * max(Rsum, sig * t0 + 3) / 2)) / t0)
    return bnd

def gouillon_direct_check(t0, qup, prm, t):
    """Sanity check of Gouillon Thm 2.1 hypotheses at a given t (exact formulas)."""
    D = 3
    lam, L, kap, (R1, R2, R3), x3 = prm['lam'], prm['L'], prm['kap'], prm['R'], prm['x3']
    E = math.exp(lam)
    A = 2 + (E * PI + 6 * hbeta1_slope_int(True, QLO)) / t0
    a1, a2 = A * t, E * LZ
    sig = [kap / (R1 + 1), 3 * kap / L, 3 * kap * L / ((R3 + 1) * x3)]
    tau = [kap, kap * L / (3 * (R2 + 1)), kap * x3]
    K = math.floor(kap * t)
    S_ = [math.ceil(x * t) for x in sig]; T_ = [math.ceil(x * t) for x in tau]
    R_ = [R1, R2, R3]
    R, S, T = sum(R_), sum(S_), sum(T_)
    b1 = qup; b2 = 3 * qup + 0.1
    N = (K + 1) * (K + 2) * (L + 1) / 2
    g = 0.25 - N / (12 * (R + 1) * (S + 1) * (T + 1))
    om = 1.0; om0 = 2 * (R + 1) * (S + 1) * (T + 1) / N
    V = 0.25 * (1 - 1 / (L + 1) + math.sqrt(1 - 2 / (L + 1))) * (K + 2) * (L + 1) * lam
    rhs = (D * math.log(N / 2) + K / 3 * math.log((R * b2 + S * b1) / (2 * K)) + 1454 * K / 927
           + K / 3 * math.log(T / (K * L)) + 1 + (om * T + om0) * math.log(107 * (K + 3) * L / (309 * om * T))
           + 2 * om * T + om0 + T * lam + K / 3 * lam + math.log(2) + g * (L + 1) / 2 * ((R + 1) * a1 + (S + 1) * a2))
    c = [T_[0] >= K, (R_[0] + 1) * (S_[0] + 1) >= K + 1,
         (T_[0] + 1) * (R_[0] + 1) * min(S_[0] + 1, NZ) >= L + 1,
         (T_[1] + 1) * (R_[1] + 1) * min(S_[1] + 1, NZ) >= 2 * K * L + 1,
         (T_[1] + 1) * (R_[1] + 1) * (S_[1] + 1) >= K * K + 1,
         (T_[2] + 1) * (R_[2] + 1) * (S_[2] + 1) >= 3 * K * K * L + 1,
         V / 2 > rhs, max(R_) < QLO]
    return all(c), c

def gouillon_search(t0, qup, quick=False):
    best = None
    lams = [1.0, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0, 3.5, 4.0, 5.0]
    Ls = list(range(20, 801, 10)) if not quick else list(range(50, 801, 50))
    for lam in lams:
        E = math.exp(lam)
        A = 2 + (E * PI + 1e-6) / t0
        a2 = E * LZ
        for L in Ls:
            cR = A * (L + 1) / 8; cS = a2 * (L + 1) / 8; cT = lam + 3
            for x3fac in (0.25, 0.5, 1, 2, 4):
                # find minimal kappa by bisection, R's chosen by cost heuristics
                def params(kap):
                    R1 = max(0, round(math.sqrt(cS * kap / cR)) - 1)
                    R2 = max(0, round(math.sqrt(cT * kap * L / (3 * cR))) - 1)
                    R3 = max(0, round((math.sqrt(3 * cT * cS * L) * kap / cR) ** (2 / 3)) - 1)
                    x3 = math.sqrt(cS / cT * 3 * L / (R3 + 1)) * x3fac
                    return R1, R2, R3, x3
                lo, hi = 1e-3, 1e8
                if gouillon_check(t0, qup, lam, L, *params(hi)[:3], hi, params(hi)[3]) is None:
                    continue
                for _ in range(80):
                    mid = math.sqrt(lo * hi)
                    if gouillon_check(t0, qup, lam, L, *params(mid)[:3], mid, params(mid)[3]) is None:
                        lo = mid
                    else:
                        hi = mid
                b = gouillon_check(t0, qup, lam, L, *params(hi)[:3], hi, params(hi)[3])
                if b is not None and (best is None or b < best[0]):
                    best = (b, dict(lam=lam, L=L, kap=hi, R=params(hi)[:3], x3=params(hi)[3]))
    return best

def matveev2_k0(t0):
    C2, C02 = matveev_C(2, 2, D6)
    def f(q):
        W = math.log(1.5 * E_ * D6 * math.log(E_ * D6) * q)
        return 3 * (c_up / t0 + C2 * C02 * D6**2 * PI * (2 + 6 * arch_u / QLO / t0) * W)
    return largest_root(f), C2 * C02

def liouville_k0_j0(t0):
    # |Lambda| = q |Log beta1| >= q |beta1 - 1| >= q exp(-6 h(beta1 - 1)) ,
    # h(beta1-1) <= h(beta1) + log 2 <= t/3 + arch_u/q + log 2
    # => q t/3 - c_up <= 2 t + 6 arch_u/q + 6 log 2 - log q
    return 6 + 3 * (c_up + 6 * math.log(2) + 1) / t0

# ---------------------------------------------------------------------------
# 7. Run
# ---------------------------------------------------------------------------
hdr("4. Case k = 0")
print(f"k=0, j=0 (Liouville): q < {liouville_k0_j0(T0):.3f}")
qm2, cc2 = matveev2_k0(T0)
print(f"k=0, j!=0, Matveev n=2 (C(2,2)*C0 = {cc2:.4e}): q < {qm2:.4e}")

qup = QM3
hist = []
for it in range(4 if not args.quick else 2):
    hdr(f"5. Iteration {it+1}: a-priori bound q <= qup = {qup:.6e}")
    bj0 = bound_j0(T0, qup)
    print(f"k!=0, j=0 (Laurent Cor. 2, D=3): q < {bj0:.4e}")
    g = gouillon_search(T0, qup, quick=args.quick)
    print(f"k=0, j!=0 (Gouillon Thm 2.1): q < {g[0]:.4e}   params {g[1]}")
    for tt in (T0, 1.5 * T0, 3 * T0, 10 * T0, 100 * T0, 1e4 * T0):
        okg, info = gouillon_direct_check(T0, qup, g[1], tt)
        assert okg, (tt, info)
    print("     direct check of Gouillon hypotheses at t = t0*(1,1.5,3,10,100,1e4): OK")
    ks = kit_search(T0, qup, quick=args.quick)
    kitmax = 0
    for idx3, r in ks.items():
        if r is None:
            print(f"  kit idx3={idx3}: NO admissible parameters found"); kitmax = float('inf'); continue
        tot, d, dg, UB, UC = r
        print(f"  kit, index3 = {idx3}: nondeg q < {d.bound:.4e}, degenerate q < {dg:.4e}  "
              f"(rho={d.rho}, L={d.L}, m={d.m}, chi={d.chi}, K/t={d.kap:.1f}, "
              f"U_B<={UB:.2f}, U_C<={UC:.2f}, (2.14): q<={d.P12}, lam_b={d.lam_b:.3f}, g<={d.g_hi:.4f})")
        for tt in (T0, 1.5 * T0, 3 * T0, 10 * T0, 100 * T0, 1e4 * T0):
            okk, info = kit_direct_check(qup, d, tt)
            assert okk, (idx3, tt, info)
        print(f"     direct check of (2.8)-(2.13) at t = t0*(1,1.5,3,10,100,1e4): OK")
        kitmax = max(kitmax, tot)
    new = max(bj0, g[0], kitmax, QLO)
    print(f"==> combined bound this iteration: q < {new:.6e}")
    hist.append(new)
    if new >= qup * 0.999:
        break
    qup = new

hdr("6. Result")
print(f"t0 = {T0:.6f}  (|y| >= {math.exp(T0):.4g})")
print(f"Matveev-only bound (3 logs, all cases)        : q < {QM3:.4e}")
print(f"Final (kit + Laurent + Gouillon + Liouville)  : q < {min(hist):.6e}")
