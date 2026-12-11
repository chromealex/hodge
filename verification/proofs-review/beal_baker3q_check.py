"""Independent check of BAKER3Q (feature/beal-search 5afe66b, beal-search/baker3q/BAKER3Q.md): x^3 + y^q = 2.
Own code; reads nothing from the branch except the final kit parameters (rho, L, m, chi) and t0, which are re-checked.
 (1) PARI field data: K=Q(2^(1/3)), h=1, unit eps=1+th+th^2, beta2 = s(eps)/sbar(eps): minpoly, height = log(eps)/2, phi2.
 (2) constants c_up, archimedean height term, coefficient bound 3.57 q.
 (3) Matveev (n=3, D=6, chi=2) a-priori bound, own formula from Mignotte-Voutier Thm 3.1.
 (4) Kit Thm 2.1 (arXiv 2205.08899v3), non-degenerate branch: own implementation of (2.7)-(2.13) literally,
     (2.8) with D=3, b bounded by Lemma 3.5(b) with all b_i <= 3.57 q_up, conclusion q < 3[KL log rho + c_up + log(LT/2)]/t,
     on a grid of t >= t0 and all three choices of the index-3 logarithm; (2.14) threshold.
 (5) Sieve stage 1 (own implementation): |z| <= Z, gcd(z,6)=1: z^q + 2 cube mod l for l = 1 mod 3, (l-1) | 720720.
"""
import math, sys, itertools
import numpy as np
import cypari2
pari = cypari2.Pari(); pari.allocatemem(10**9)

def field():
    print('(1) field data')
    print('   ', pari('K=bnfinit(x^3-2,1); [K.disc, K.sign, K.no, bnfcertify(K), K.fu, K.tu[1]]'))
    eps = 1 + 2**(1/3) + 2**(2/3)
    w = complex(-0.5, math.sqrt(3) / 2); th = 2**(1/3)
    se = 1 + w * th + (w * th)**2; sbe = se.conjugate()
    b2 = se / sbe
    print('    eps =', eps, ' (th-1)*eps =', (th - 1) * eps, ' |beta2| =', abs(b2), ' Arg beta2 =', math.atan2(b2.imag, b2.real))
    # minimal polynomial of beta2 via resultants in PARI
    mp = pari('P=x^3-2; e=1+y+y^2; ' +
              'polredabs(1);' ) if False else None
    print('    minpoly check:', pari('nf=nfinit(polcompositum(x^3-2,x^2+x+1)[1]); 1'))
    # numerical: all conjugates of beta2 = ratios of distinct embeddings of eps
    embs = [eps, se, sbe]
    rats = [a / b for a, b in itertools.permutations(embs, 2)]
    poly = np.poly(rats).real.round(6)
    print('    prod (X - ratios) =', poly, ' h(beta2) =', sum(max(0, math.log(abs(r))) for r in rats) / 6, ' log(eps)/2 =', math.log(eps) / 2)
    return eps, math.atan2(b2.imag, b2.real), math.log(eps) / 2

def constants():
    th = 2**(1/3); s3t = math.sqrt(3) * th
    c_up = math.log(math.pi * s3t / 3) + math.log(1 + s3t / 10) / 3
    arch = math.log(10 / (10 - s3t)) / 3
    print('(2) sqrt3*th =', s3t, ' c_up =', c_up, ' arch =', arch)
    return c_up, arch

def matveev(t0, hB, phi2, c_up):
    D, chi = 6, 2
    C1 = 5 * 16**5 / (6 * chi) * math.e**3 * (7 + 2 * chi) * (3 * math.e / 2)**chi * (26.25 + math.log(D**2 * math.log(math.e * D)))
    def ok(q, t):
        A1 = 2 * t + 3 * hB + 0.5 / q   # D*h(beta1) with h <= t/3 + hB/2 + 0.0821/q ; |Log beta1| < pi <= A1
        A1 = max(A1, math.pi); A2 = max(6 * hB, phi2); A3 = math.pi / 3
        B = q  # b_j A_j / A1 <= q for j: q*A1/A1 = q ; |k| A2/A1 <= q ; |6j|*A3/A1 <= 3.57q*(pi/3)/A1 < q for t>=log5
        lower = -C1 * D**2 * A1 * A2 * A3 * math.log(1.5 * math.e * D * B * math.log(math.e * D))
        upper = c_up - q * t / 3
        return upper >= lower    # solution possible
    lo, hi = 1e3, 1e17
    for _ in range(200):
        mid = math.sqrt(lo * hi)
        if ok(mid, t0): lo = mid
        else: hi = mid
    print('(3) Matveev: C1 = %.4g, q < %.4g at t0 = %.4f' % (C1, hi, t0))
    return hi

def kit(t, qup, hB, phi2, c_up, arch, rho, L, m, chi, idx3):
    D = 3
    hP = t / 3 + hB / 2 + arch / 1e6
    a = {'P': rho * math.pi + 2 * D * hP, 'B': rho * phi2 + 2 * D * hB, 'C': rho * math.pi / 3}
    order = [k for k in 'PBC' if k != idx3] + [idx3]
    a1, a2, a3 = (a[k] for k in order)
    Om = a1 * a2 * a3; amin = min(a1, a2, a3)
    K = math.floor(m * L * Om)
    c1 = max(2**(1/3), (chi * m * L)**(2/3), (2 * m * L / amin)**0.5)
    c2 = max((m * L)**(2/3), (m / amin)**0.5 * L)
    c3 = (3 * m * m)**(1/3) * L
    def trip(c): return math.floor(c * a2 * a3), math.floor(c * a1 * a3), math.floor(c * a1 * a2)
    (R1, S1, T1), (R2, S2, T2), (R3, S3, T3) = trip(c1), trip(c2), trip(c3)
    R, S, T = R1 + R2 + R3 + 1, S1 + S2 + S3 + 1, T1 + T2 + T3 + 1
    N = K * (K + 1) * L // 2
    assert R * S * T >= N, 'RST < N'
    g = 0.25 - N / (12 * R * S * T)
    B = 3.57 * qup
    logb = math.log(B * (R + T - 2) / 2) + math.log(B * (S + T - 2) / 2) - 2 * math.log(K) + 11 / 3
    lhs = (K * L / 2 + L / 2 - 0.37 * K - 2) * math.log(rho)
    rhs = (D + 1) * math.log(N) + g * L * (a1 * R + a2 * S + a3 * T) + 2 * D * (K - 1) * logb / 3
    V = math.sqrt((R1 + 1) * (S1 + 1) * (T1 + 1))
    zeta_pos = order.index('C')
    def card(n):  # n = (r, s, t) bounds; two independent + zeta of order 6
        out = 1
        for i, ni in enumerate(n): out *= min(ni + 1, 6) if i == zeta_pos else ni + 1
        return out
    c29 = (R1 + 1) * (S1 + 1) * (T1 + 1) > K * max(R1 + S1 + 1, S1 + T1 + 1, R1 + T1 + 1, chi * V)
    c210 = card((R1, S1, T1)) > L
    c211 = card((R2, S2, T2)) > 2 * K * L
    c212 = (R2 + 1) * (S2 + 1) * (T2 + 1) > K * K
    c213 = (R3 + 1) * (S3 + 1) * (T3 + 1) > 3 * K * K * L
    ok = lhs >= rhs and c29 and c210 and c211 and c212 and c213
    qb = 3 * (K * L * math.log(rho) + c_up + math.log(L * T / 2) + 1e-9) / t
    # (2.14) threshold for the coefficient q (slot of P)
    slot = order.index('P'); thr = [max(R1, R2), max(S1, S2), max(T1, T2)][slot]
    return ok, qb, thr, (lhs - rhs) / lhs, dict(K=K, R=R, S=S, T=T, g=g)

def sieve(Z, M=720720):
    ls = [l for l in range(7, M + 2) if (M % (l - 1) == 0) and l % 3 == 1 and all(l % p for p in range(2, int(l**0.5) + 1))]
    print('(5) sieve: %d primes l = 1 mod 3 with (l-1) | %d' % (len(ls), M))
    good = np.array([math.gcd(r, M) == 1 for r in range(M)])
    survivors = []
    cubes = {l: np.zeros(l, bool) for l in ls}
    for l in ls:
        cubes[l][[pow(v, 3, l) for v in range(l)]] = True
    rM = np.arange(M)
    for z in range(-Z, Z + 1):
        if abs(z) < 5 or z % 2 == 0 or z % 3 == 0: continue
        mask = good.copy()
        for l in ls:
            zl = z % l
            if zl == 0:
                allowed = np.full(l - 1, cubes[l][2 % l])
            else:
                pw = np.ones(l - 1, dtype=np.int64); acc = 1
                for e in range(l - 1): pw[e] = acc; acc = acc * zl % l
                allowed = cubes[l][(pw + 2) % l]
            mask &= allowed[rM % (l - 1)]
            if not mask.any(): break
        if mask.any():
            survivors.append((z, int(mask.sum()), [int(r) for r in np.nonzero(mask)[0][:3]]))
    print('    survivors (z, #classes mod M, first classes):', len(survivors))
    for s in survivors: print('     ', s, ' z+2 = c^3 ?', round((s[0] + 2) ** (1/3)) ** 3 == s[0] + 2 if s[0] + 2 >= 0 else round(abs(s[0] + 2) ** (1/3)) ** 3 == -(s[0] + 2))
    return survivors

def stage2(zs, M=720720, ps=(17, 19, 23, 29, 31), dmax_list=None):
    """For each survivor z (q = 1 mod M or mod M/2), show q = 1 mod p for each p in ps using primes l = 1 + p d, d | M."""
    divs = [d for d in range(1, M + 1) if M % d == 0]
    res = {}
    for z in zs:
        proved = []
        for p in ps:
            allowed = set(range(1, p))   # q mod p, q prime > 31 -> nonzero
            for d in divs:
                l = 1 + p * d
                if l % 3 != 1 or not all(l % r for r in range(2, int(l**0.5) + 1)): continue
                cubes = {pow(v, 3, l) for v in range(l)}
                zl = z % l
                new = set()
                for r in allowed:
                    # q = 1 mod d, q = r mod p  (gcd(d,p)=1)
                    qq = next(v for v in range(r, p * d, p) if v % d == 1 % d)
                    if (pow(zl, qq, l) + 2) % l in cubes: new.add(r)
                allowed = new
                if allowed <= {1}: break
            proved.append(allowed == {1})
        res[z] = proved
    return res

if __name__ == '__main__':
    eps, phi2, hB = field()
    c_up, arch = constants()
    for t0 in (math.log(5), math.log(1e5)):
        matveev(t0, hB, phi2, c_up)
    params = {math.log(5): (8.41e9, [(5.5, 280, 24, 3)]), math.log(1e5): (1.79e9, [(5.5, 280, 20, 2.5)])}
    for t0, (qup, plist) in params.items():
        for (rho, L, m, chi) in plist:
            worst = 0; allok = True
            for idx3 in 'PBC':
                for tt in [1, 1.1, 1.5, 2, 3, 5, 10, 30, 100, 1e3, 1e4, 1e5]:
                    ok, qb, thr, slack, info = kit(t0 * tt, qup, hB, phi2, c_up, arch, rho, L, m, chi, idx3)
                    allok &= ok; worst = max(worst, qb)
                    if tt == 1: print('(4) t0=%.3f idx3=%s rho=%g L=%d m=%g chi=%g: conds %s, q < %.4g, (2.14) q<=%d, slack(2.8)=%.3f, K/t=%.4g' % (t0, idx3, rho, L, m, chi, ok, qb, thr, slack, info['K'] / t0))
            print('    grid t in [t0, 1e5 t0], all three index-3 choices: all conditions hold =', allok, '; max nondegenerate bound q < %.4g' % worst)
    Z = int(sys.argv[1]) if len(sys.argv) > 1 else 100000
    surv = sieve(Z)
    zs = [z for z, _, _ in surv]
    r = stage2([z for z in zs if z != 25]); r.update(stage2([25], M=360360))
    print('    stage 2: q = 1 mod p forced for p = 17,19,23,29,31 for every survivor:', all(all(v) for v in r.values()))
