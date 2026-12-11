/* Independent multi-run Terras prefix scanner (clean-room, no GMP).
 *
 * For a row (r,B,M) and a fixed q (2 <= q <= 4), finds every parity vector
 * of length M starting with an odd run and having 2q or 2q+1 runs whose
 * residue x0 (mod 2^M) satisfies x0 < 2^B.  Own derivation:
 *   x0 + 1 == sum_{j=1..q} (2^{S_{j-1}} - 2^{S_j}) P_{K_j}   (mod 2^M)
 *   P_K = 2^K 3^-K,  0=S_0<S_1<..<S_q<=M-K_q,  0<K_1<..<K_q.
 * Approximations A[K][s] = bits [B-g-s, M-s) of P_K  (N = W+g bits),
 * so sum A (mod 2^N) must lie in [-q, 2^g+q].  Meet in the middle at
 * S_h, h = q/2 (ordering K_h < K_{h+1} relaxed: superset).  Candidates are
 * printed and verified exactly in Python (verify_mitm.py).
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <omp.h>

typedef unsigned __int128 u128;
static long M, B, W, L, N, G = 8, Q, H;
static uint64_t MASKTOP, NM;
static uint64_t *A;   /* A[K*(M+1)+s] */
static uint64_t *PALL; /* P_K limbs, K=0..M */

static inline uint64_t getbits(const uint64_t *z, long o, long w) {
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
static void next_P(uint64_t *z) {
    const uint64_t INV3 = 0xAAAAAAAAAAAAAAABULL;
    uint64_t c = 0;
    for (long i = 0; i < L; i++) {
        uint64_t zi = z[i], t = zi - c, b = zi < c, q = t * INV3;
        uint64_t hi = (uint64_t)(((u128)q * 3) >> 64);
        z[i] = q; c = hi + b;
    }
    uint64_t carry = 0;
    for (long i = 0; i < L; i++) { uint64_t nz = (z[i] << 1) | carry; carry = z[i] >> 63; z[i] = nz; }
    z[L - 1] &= MASKTOP;
}
#define AT(K, s) A[(long)(K) * (M + 1) + (s)]



static void addshift(uint64_t *acc, const uint64_t *z, long s, int sign) {
    /* acc += sign * (z << s) mod 2^M */
    long ls = s >> 6, bs = s & 63; uint64_t c = 0;
    if (s >= M) return;
    for (long i = 0; i < L; i++) {
        long j = i - ls; uint64_t v = 0;
        if (j >= 0) { v = z[j] << bs; if (bs && j - 1 >= 0) v |= z[j - 1] >> (64 - bs); }
        if (sign > 0) { u128 t = (u128)acc[i] + v + c; acc[i] = (uint64_t)t; c = (uint64_t)(t >> 64); }
        else { u128 t = (u128)acc[i] - v - c; acc[i] = (uint64_t)t; c = (t >> 64) ? 1 : 0; }
    }
    acc[L - 1] &= MASKTOP;
}
/* tuple decode identical to verify_mitm.py; returns 1 iff x0 = X-1 < 2^B, odd, valid ordering */
static int exact_ok(long sigma, uint32_t la, uint32_t lb, uint32_t lc, uint32_t ra, uint32_t rb, uint32_t rc) {
    long Ks[4], Ss[5]; Ss[0] = 0;
    if (Q == 2) { Ks[0] = la; Ks[1] = ra; Ss[1] = sigma; Ss[2] = rb; }
    else if (Q == 3) { Ks[0] = la; Ks[1] = lb; Ks[2] = ra; Ss[1] = lc; Ss[2] = sigma; Ss[3] = rb; }
    else { Ks[0] = la; Ks[1] = lb; Ks[2] = ra; Ks[3] = rb; Ss[1] = lc; Ss[2] = sigma; Ss[3] = rc >> 16; Ss[4] = rc & 0xffff; }
    for (int j = 0; j + 1 < Q; j++) if (Ks[j] >= Ks[j + 1] || Ss[j + 1] >= Ss[j + 2]) return 0;
    if (Ks[0] < 1 || Ss[1] < 1 || Ks[Q - 1] + Ss[Q] > M) return 0;
    uint64_t acc[L];  memset(acc, 0, sizeof acc);
    for (int j = 0; j < Q; j++) { addshift(acc, PALL + Ks[j] * L, Ss[j], 1); addshift(acc, PALL + Ks[j] * L, Ss[j + 1], -1); }
    /* x0 = acc - 1 */
    uint64_t one[L]; memset(one, 0, sizeof one); one[0] = 1; addshift(acc, one, 0, -1);
    if (!(acc[0] & 1)) return 0;
    long i0 = B >> 6;
    if (B & 63) { if (acc[i0] >> (B & 63)) return 0; i0++; }
    for (long i = i0; i < L; i++) if (acc[i]) return 0;
    return 1;
}

/* ---- generic sides via callbacks ---- */
typedef void (*cb_t)(uint64_t val, uint32_t a, uint32_t b, uint32_t c, void *ctx);
static void each_left(long sigma, cb_t f, void *ctx) {
    if (H == 1) {
        for (long K1 = 1; K1 + sigma < M; K1++)
            f(AT(K1, 0) - AT(K1, sigma), K1, 0, 0, ctx);
    } else {
        for (long S1 = 1; S1 < sigma; S1++)
            for (long K1 = 1; K1 + S1 < M; K1++) {
                uint64_t t1 = AT(K1, 0) - AT(K1, S1);
                for (long K2 = K1 + 1; K2 + sigma < M; K2++)
                    f(t1 + AT(K2, S1) - AT(K2, sigma), K1, K2, S1, ctx);
            }
    }
}
static void each_right(long sigma, cb_t f, void *ctx) {
    if (Q - H == 1) {
        for (long K = 1; K + sigma < M; K++)
            for (long S = sigma + 1; S <= M - K; S++)
                f(AT(K, sigma) - AT(K, S), K, S, 0, ctx);
    } else {
        for (long K3 = 1; K3 + sigma < M; K3++)
            for (long S3 = sigma + 1; S3 + K3 < M; S3++) {
                uint64_t t3 = AT(K3, sigma) - AT(K3, S3);
                for (long K4 = K3 + 1; K4 + S3 < M; K4++)
                    for (long S4 = S3 + 1; S4 <= M - K4; S4++)
                        f(t3 + AT(K4, S3) - AT(K4, S4), K3, K4, (uint32_t)(S3 << 16 | S4), ctx);
            }
    }
}
typedef struct { uint64_t v; uint32_t a, b, c; } E;
typedef struct { uint64_t *key; E *e; uint64_t cap, n; long sigma; int store_left; } HT;
#define EMPTY (~0ULL)
static void ht_ins(uint64_t val, uint32_t a, uint32_t b, uint32_t c, void *ctx) {
    HT *h = ctx; val &= NM;
    if (2 * (h->n + 1) > h->cap) {           /* grow */
        uint64_t oc = h->cap; uint64_t *ok = h->key; E *oe = h->e;
        h->cap = oc ? oc * 2 : 1024; h->n = 0;
        h->key = malloc(h->cap * 8); h->e = malloc(h->cap * sizeof(E));
        for (uint64_t i = 0; i < h->cap; i++) h->key[i] = EMPTY;
        for (uint64_t i = 0; i < oc; i++) if (ok[i] != EMPTY) ht_ins(oe[i].v, oe[i].a, oe[i].b, oe[i].c, h);
        free(ok); free(oe);
    }
    uint64_t k = val >> 9, i = (k * 0x9E3779B97F4A7C15ULL) & (h->cap - 1);
    while (h->key[i] != EMPTY) i = (i + 1) & (h->cap - 1);
    h->key[i] = k; h->e[i] = (E){val, a, b, c}; h->n++;
}
static long cands_total = 0, near_total = 0;
static void ht_probe(uint64_t sv, uint32_t a, uint32_t b, uint32_t c, void *ctx) {
    HT *h = ctx; sv &= NM;
    /* stored value t, streamed value sv: need (t + sv + Q) mod 2^N in [0, 2^G+2Q] */
    uint64_t V = (0 - sv - Q) & NM, KM = NM >> 9;
    for (int d = 0; d < 2; d++) {
        uint64_t k = ((V >> 9) + d) & KM, i = (k * 0x9E3779B97F4A7C15ULL) & (h->cap - 1);
        while (h->key[i] != EMPTY) {
            if (h->key[i] == k) {
                uint64_t s = (h->e[i].v + sv + Q) & NM;
                if (s <= (uint64_t)(1 << G) + 2 * Q) {
                    const E *t = &h->e[i];
                    __atomic_fetch_add(&near_total, 1, __ATOMIC_RELAXED);
                    int ok = h->store_left ? exact_ok(h->sigma, t->a, t->b, t->c, a, b, c) : exact_ok(h->sigma, a, b, c, t->a, t->b, t->c);
                    if (ok)
#pragma omp critical
                    {
                        if (h->store_left) printf("CAND q=%ld sigma=%ld L=%u,%u,%u R=%u,%u,%u\n", Q, h->sigma, t->a, t->b, t->c, a, b, c);
                        else printf("CAND q=%ld sigma=%ld L=%u,%u,%u R=%u,%u,%u\n", Q, h->sigma, a, b, c, t->a, t->b, t->c);
                        fflush(stdout);
                    }
                    if (ok) __atomic_fetch_add(&cands_total, 1, __ATOMIC_RELAXED);
                }
            }
            i = (i + 1) & (h->cap - 1);
        }
    }
}
int main(int argc, char **argv) {
    if (argc < 4) { fprintf(stderr, "usage: mitm B M q [threads]\n"); return 1; }
    B = atol(argv[1]); M = atol(argv[2]); Q = atol(argv[3]);
    int T = argc > 4 ? atoi(argv[4]) : 4;
    W = M - B; N = W + G; H = (Q + 1) / 2;
    if (N > 63 || B < G || Q < 2 || Q > 4) { fprintf(stderr, "bad params\n"); return 1; }
    NM = (1ULL << N) - 1;
    L = (M + 63) / 64;
    MASKTOP = (M % 64) ? ((1ULL << (M % 64)) - 1) : ~0ULL;
    A = calloc((size_t)(M + 1) * (M + 1), 8);
    uint64_t *z = calloc(L, 8); z[0] = 1;
    PALL = calloc((size_t)(M + 1) * L, 8);
    PALL[0] = 1;
    for (long K = 1; K <= M; K++) {
        next_P(z);
        memcpy(PALL + K * L, z, L * 8);
        for (long s = 0; s <= M; s++) AT(K, s) = getbits(z, B - G - s, N);
    }
    free(z);
    double t0 = omp_get_wtime();
int store_left = (Q != 3);
#pragma omp parallel for schedule(dynamic, 1) num_threads(T)
    for (long sigma = H; sigma < M; sigma++) {
        HT h = {0}; h.sigma = sigma; h.store_left = store_left;
        if (store_left) each_left(sigma, ht_ins, &h); else each_right(sigma, ht_ins, &h);
        if (h.n) { if (store_left) each_right(sigma, ht_probe, &h); else each_left(sigma, ht_probe, &h); }
        free(h.key); free(h.e);
    }
    printf("DONE B=%ld M=%ld q=%ld W=%ld near=%ld exact=%ld time=%.1fs\n", B, M, Q, W, near_total, cands_total, omp_get_wtime() - t0);
    return 0;
}
