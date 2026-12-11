/*
 * xsieve_est.c -- how far can the "x = 1 (mod M)" sieve go?  (BAKER3Q.md Section 12.4 (ii))
 *
 * With k = -1 forced, at an auxiliary prime l = 1 + 6qm with 2 a cube mod l, the admissible
 * residues are
 *     X_l = { x in F_l : chi(x - t_i) = -chi(eps(t_i)) for every i with x != t_i }
 * (notation of kforce.c).  x = 1 is always in X_l.  If X_l = {1} then x = 1 (mod l).  Let M_q be
 * the product of all such l below LMAX.  Then a nontrivial solution has x = 1 (mod M_q), x != 1,
 * so |x| >= M_q - 1 and t = log|z| >= (3 log(M_q - 1) - tiny)/q.
 * We also report the heuristic information sum_l log(l/|X_l|) over all l < LMAX (what an ideal
 * CRT sieve could extract).
 * Usage: ./xsieve_est q LMAX
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
typedef uint64_t u64;
static int isprime(u64 n) {
    if (n < 2) return 0;
    if (n % 2 == 0) return n == 2;
    for (u64 d = 3; d * d <= n; d += 2) if (n % d == 0) return 0;
    return 1;
}
static u64 pw(u64 a, u64 e, u64 m) {
    u64 r = 1 % m; a %= m;
    while (e) { if (e & 1) r = r * a % m; a = a * a % m; e >>= 1; }
    return r;
}
static u64 primroot(u64 l) {
    u64 f[64]; int nf = 0; u64 n = l - 1;
    for (u64 d = 2; d * d <= n; d++) if (n % d == 0) { f[nf++] = d; while (n % d == 0) n /= d; }
    if (n > 1) f[nf++] = n;
    for (u64 g = 2;; g++) {
        int ok = 1;
        for (int i = 0; i < nf; i++) if (pw(g, (l - 1) / f[i], l) == 1) { ok = 0; break; }
        if (ok) return g;
    }
}
/* cube roots of 2 mod l (l = 1 mod 3, 2 a cube): Tonelli-Shanks type.
   l-1 = 3^s u, 3 not | u.  r0 = 2^e with 3e = 1 (mod u) gives r0^3 = 2 b, b in the 3-Sylow S = <zg>,
   zg = g^u.  b = zg^j (dlog in S by enumeration, |S| = 3^s), 3 | j, r = r0 zg^(-j/3). */
static void cuberoots2(u64 l, u64 g, u64 t[3]) {
    u64 u = l - 1, S = 1; while (u % 3 == 0) { u /= 3; S *= 3; }
    u64 e = (u % 3 == 1) ? (2 * u + 1) / 3 : (u + 1) / 3;   /* 3e = 1 mod u */
    u64 r0 = pw(2, e, l);
    u64 b = pw(r0, 3, l) * pw(2, l - 2, l) % l;           /* r0^3 / 2 in S */
    u64 zg = pw(g, u, l), c = 1, j = 0;
    while (c != b) { c = c * zg % l; j++; if (j > S) { fprintf(stderr, "dlog fail\n"); exit(1); } }
    if (j % 3) { fprintf(stderr, "2 not a cube\n"); exit(1); }
    u64 r = r0 * pw(pw(zg, j / 3, l), l - 2, l) % l;
    if (r * r % l * r % l != 2) { fprintf(stderr, "cube root fail\n"); exit(1); }
    u64 w = pw(g, (l - 1) / 3, l);
    t[0] = r; t[1] = r * w % l; t[2] = t[1] * w % l;
}
int main(int argc, char **argv) {
    u64 q = strtoull(argv[1], 0, 10);
    u64 LMAX = (u64)strtod(argv[2], 0);
    double logM = 0, info = 0; u64 nl = 0, nsing = 0; u64 maxs = 0;
    for (u64 m = 1;; m++) {
        u64 l = 1 + 6 * q * m;
        if (l >= LMAX) break;
        if (!isprime(l) || pw(2, (l - 1) / 3, l) != 1) continue;
        u64 g = primroot(l), ex = (l - 1) / q;
        u64 t[3]; cuberoots2(l, g, t);
        u64 E[3];  /* eps(t_i)^{-ex} */
        int useless = 1;
        for (int i = 0; i < 3; i++) {
            u64 e = (1 + t[i] + t[i] * t[i]) % l;
            u64 ee = pw(e, ex, l);
            if (ee != 1) useless = 0;
            E[i] = pw(ee, q - 1, l);           /* inverse in mu_q */
        }
        if (useless) continue;
        nl++;
        u64 s = 0;
        u64 inv1 = pw((1 + t[0] + t[0] * t[0]) % l, l - 2, l);   /* eps(t1)^{-1} */
        u64 gq = pw(g, q, l), h = 1;
        for (u64 j = 0; j < ex; j++, h = h * gq % l) {
            u64 x = (t[0] + inv1 * h) % l;               /* x - t1 in eps(t1)^{-1} H, x != t1 */
            int ok = 1;
            for (int i = 1; i < 3 && ok; i++) if (x != t[i]) ok = pw((x + l - t[i]) % l, ex, l) == E[i];
            s += ok;
        }
        /* x = t1 */
        { int ok = 1; for (int i = 1; i < 3 && ok; i++) ok = pw((t[0] + l - t[i]) % l, ex, l) == E[i]; s += ok; }
        if (s > maxs) maxs = s;
        info += log((double)l / s);
        if (s == 1) { nsing++; logM += log((double)l); }
    }
    printf("q=%llu LMAX=%.3g: usable l: %llu, with X_l={1}: %llu, log M_q = %.1f, "
           "=> t >= 3 log M_q / q = %.3f;  ideal-CRT info sum log(l/|X_l|) = %.1f (=> t <~ %.3f); max |X_l| = %llu\n",
           (unsigned long long)q, (double)LMAX, (unsigned long long)nl, (unsigned long long)nsing, logM,
           3 * logM / q, info, 3 * info / q, (unsigned long long)maxs);
    return 0;
}
