/* Independent r=2 Terras prefix-ceiling scanner (clean-room, no GMP).
 *
 * Claim checked for a row (2,B,M): no odd x0 < 2^B has a compressed parity
 * vector whose first M bits consist of <= 3 runs.
 *
 * Derivation (own): for runs 1^k 0^s 1^(M-k-s) (or fewer runs),
 *   x0 + 1 == (1 - 2^s) * P_k   (mod 2^M),  P_k = 2^k * 3^-k mod 2^M,
 * with 1 <= k, 1 <= s <= M-k (s = M-k: two runs; the one-run vector gives
 * x0 = 2^M - 1 >= 2^B).  x0 < 2^B  <=>  X := x0+1 in [1, 2^B].
 * Then 2^s P_k == P_k - X, so the W = M-B top bits of (2^s P_k mod 2^M),
 * i.e. bits [B-s, M-s) of P_k (zeros below bit 0), equal top_W(P_k) or
 * top_W(P_k)-1 (mod 2^W).  We flag window values within distance 2 of
 * top_W(P_k) (superset) and print (k,s) for exact verification in Python.
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>

typedef unsigned __int128 u128;
static long M, B, W, L;
static uint64_t MASKTOP;

static inline uint64_t getbits(const uint64_t *z, long o, long w) {
    /* bits [o, o+w) of z, zeros for negative positions; w <= 64 */
    if (o >= 0) {
        long i = o >> 6, sh = o & 63;
        u128 v = z[i];
        if (i + 1 < L) v |= (u128)z[i + 1] << 64;
        uint64_t r = (uint64_t)(v >> sh);
        return w == 64 ? r : (r & ((1ULL << w) - 1));
    } else {
        long neg = -o;
        if (neg >= w) return 0;
        uint64_t r = getbits(z, 0, w - neg) << neg;
        return w == 64 ? r : (r & ((1ULL << w) - 1));
    }
}


static int exact_hit(const uint64_t *z, long s, uint64_t *tmp) {
    /* X = (z - (z << s) - 1) mod 2^M ; return 1 iff X < 2^B (x0 = X) */
    long ls = s >> 6, bs = s & 63;
    for (long i = 0; i < L; i++) {
        long j = i - ls;
        uint64_t v = 0;
        if (j >= 0) {
            v = z[j] << bs;
            if (bs && j - 1 >= 0) v |= z[j - 1] >> (64 - bs);
        }
        tmp[i] = v;
    }
    uint64_t br = 1;  /* subtract y and 1 */
    for (long i = 0; i < L; i++) {
        u128 d = (u128)z[i] - tmp[i] - br;
        tmp[i] = (uint64_t)d;
        br = (d >> 64) ? 1 : 0;
    }
    tmp[L - 1] &= MASKTOP;
    if (!(tmp[0] & 1)) return 0;
    /* bits >= B must be zero */
    long i0 = B >> 6;
    if (B & 63) { if (tmp[i0] >> (B & 63)) return 0; i0++; }
    for (long i = i0; i < L; i++) if (tmp[i]) return 0;
    return 1;
}

static void next_P(uint64_t *z) {
    /* z <- 2*z/3 mod 2^M  (exact 2-adic division by 3, then shift) */
    const uint64_t INV3 = 0xAAAAAAAAAAAAAAABULL;
    uint64_t c = 0;
    for (long i = 0; i < L; i++) {
        uint64_t zi = z[i];
        uint64_t t = zi - c;
        uint64_t b = zi < c;
        uint64_t q = t * INV3;
        uint64_t hi = (uint64_t)(((u128)q * 3) >> 64);
        z[i] = q;
        c = hi + b;
    }
    uint64_t carry = 0;
    for (long i = 0; i < L; i++) {
        uint64_t nz = (z[i] << 1) | carry;
        carry = z[i] >> 63;
        z[i] = nz;
    }
    z[L - 1] &= MASKTOP;
}

int main(int argc, char **argv) {
    if (argc < 3) { fprintf(stderr, "usage: scan2 B M [threads]\n"); return 1; }
    B = atol(argv[1]); M = atol(argv[2]);
    int T = argc > 3 ? atoi(argv[3]) : 4;
    W = M - B;
    if (W < 4 || W > 64) { fprintf(stderr, "W out of range\n"); return 1; }
    L = (M + 63) / 64;
    MASKTOP = (M % 64) ? ((1ULL << (M % 64)) - 1) : ~0ULL;
    uint64_t WM = W == 64 ? ~0ULL : ((1ULL << W) - 1);
    long hits = 0;
    double t0 = omp_get_wtime();
#pragma omp parallel num_threads(T) reduction(+:hits)
    {
        int id = omp_get_thread_num(), nt = omp_get_num_threads();
        uint64_t *z = calloc(L, 8); uint64_t *tmp = calloc(L, 8); long near = 0;
        z[0] = 1;                      /* P_0 = 1 */
        for (long k = 1; k < M; k++) {
            next_P(z);                 /* z = P_k */
            if (k % nt != id) continue;
            uint64_t top = getbits(z, B, W);
            long smax = M - k;
            for (long s = 1; s <= smax; s++) {
                uint64_t w = getbits(z, B - s, W);
                uint64_t d = (top - w) & WM;   /* want d in {0,1}; accept {-2..2} */
                if (d <= 2 || d >= WM - 1) {
near++;
                    if (exact_hit(z, s, tmp)) {
#pragma omp critical
                    { printf("CAND %ld %ld\n", k, s); fflush(stdout); }
                    hits++; }
                }
            }
        }
        free(z); free(tmp);
#pragma omp critical
        fprintf(stderr, "thread %d near=%ld\n", id, near);
    }
    printf("DONE B=%ld M=%ld W=%ld cand=%ld time=%.1fs\n", B, M, W, hits, omp_get_wtime() - t0);
    return 0;
}
