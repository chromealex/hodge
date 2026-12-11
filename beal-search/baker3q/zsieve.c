/*
 * zsieve.c -- per-q lower bound for |y| in x^3 + y^q = 2 (BAKER3Q.md Section 12.3).
 *
 * For each prime q in [QLO, QHI] show: no integer z with 5 <= |z| <= Z, gcd(z,6) = 1, has
 * z^q + 2 a perfect cube.  (z = -y; gcd(z,6) = 1 and |z| >= 5 by BAKER3Q Lemma 1.)
 * Method: for primes l = 1 (mod 3), T_l[r] := [ (r^q + 2) mod l is a cube or 0 ], r in F_l.
 * A solution needs T_l[z mod l] = 1 for every l.  The first primes (and the condition
 * z = +-1 mod 6) are combined into a wheel of period P; only admissible residues mod P are visited,
 * the remaining primes are tested one by one.  Any z passing all tables is printed as SURVIVOR
 * (it would then have to be checked exactly; none occurs).  Exact integer arithmetic only.
 *
 * Usage: ./zsieve QLO QHI Z
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

typedef int64_t i64;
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

#define NW 5          /* wheel primes: 7 13 19 31 37 */
#define NL 60         /* further primes */

int main(int argc, char **argv) {
    if (argc < 4) { fprintf(stderr, "usage: zsieve QLO QHI Z\n"); return 1; }
    u64 qlo = strtoull(argv[1], 0, 10), qhi = strtoull(argv[2], 0, 10);
    i64 Z = (i64)strtod(argv[3], 0);
    u64 lw[NW], ll[NL]; int nw = 0, nl = 0;
    for (u64 l = 7; nw < NW || nl < NL; l += 6) {
        if (!isprime(l)) continue;
        if (nw < NW) lw[nw++] = l; else ll[nl++] = l;
    }
    u64 P = 6; for (int i = 0; i < NW; i++) P *= lw[i];
    uint8_t *T[NL]; for (int i = 0; i < NL; i++) T[i] = malloc(ll[i]);
    uint8_t *Tw[NW]; for (int i = 0; i < NW; i++) Tw[i] = malloc(lw[i]);
    i64 *res = malloc(sizeof(i64) * P);
    u64 nq = 0, tot_surv = 0;
    for (u64 q = qlo; q <= qhi; q++) {
        if (!isprime(q)) continue;
        nq++;
        for (int i = 0; i < NW; i++) {
            u64 l = lw[i];
            for (u64 r = 0; r < l; r++) { u64 v = (pw(r, q, l) + 2) % l; Tw[i][r] = (v == 0) || pw(v, (l - 1) / 3, l) == 1; }
        }
        for (int i = 0; i < NL; i++) {
            u64 l = ll[i];
            for (u64 r = 0; r < l; r++) { u64 v = (pw(r, q, l) + 2) % l; T[i][r] = (v == 0) || pw(v, (l - 1) / 3, l) == 1; }
        }
        u64 nr = 0;
        for (u64 r = 0; r < P; r++) {
            if (r % 6 != 1 && r % 6 != 5) continue;
            int ok = 1;
            for (int i = 0; i < NW && ok; i++) ok = Tw[i][r % lw[i]];
            if (ok) res[nr++] = (i64)r;
        }
        u64 visited = 0, surv = 0;
        i64 b0 = -((Z / (i64)P) + 1) * (i64)P;
        for (i64 base = b0; base <= Z; base += (i64)P) {
            for (u64 j = 0; j < nr; j++) {
                i64 z = base + res[j];
                if (z < -Z || z > Z) continue;
                if (z > -5 && z < 5) continue;
                visited++;
                int ok = 1;
                for (int i = 0; i < NL && ok; i++) {
                    i64 m = z % (i64)ll[i]; if (m < 0) m += ll[i];
                    ok = T[i][m];
                }
                if (ok) { surv++; printf("SURVIVOR q=%llu z=%lld\n", (unsigned long long)q, (long long)z); }
            }
        }
        tot_surv += surv;
        printf("q=%llu wheel P=%llu admissible residues %llu, z visited %llu, survivors %llu\n",
               (unsigned long long)q, (unsigned long long)P, (unsigned long long)nr,
               (unsigned long long)visited, (unsigned long long)surv);
        fflush(stdout);
    }
    printf("# primes q in [%llu,%llu]: %llu; Z = %lld; total survivors %llu\n", (unsigned long long)qlo,
           (unsigned long long)qhi, (unsigned long long)nq, (long long)Z, (unsigned long long)tot_surv);
    return 0;
}
