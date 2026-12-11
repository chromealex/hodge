/*
 * kforce.c -- "k-forcing sieve" for x^3 + y^q = 2 (BAKER3Q.md, Section 12.1).
 *
 * Setting: z = -y, x^3 - 2 = z^q, theta = 2^{1/3}, K = Q(theta), O_K = Z[theta],
 * eps = 1 + theta + theta^2, x - theta = eps^k alpha^q with alpha in O_K, |k| <= (q-1)/2
 * (BAKER3Q.md Lemma 2).  The trivial solution x = 1, z = -1 has 1 - theta = -eps^{-1}
 * = eps^{-1} (-1)^q, i.e. k = -1.
 *
 * For a prime q and an auxiliary prime l = 1 + 6 q m in which 2 is a cube, there are three
 * degree-1 primes L_i = (l, theta - t_i) (t_i^3 = 2 in F_l).  Reducing mod L_i:
 *     x - t_i = eps(t_i)^k alpha(t_i)^q   in F_l.
 * Let chi : F_l^* -> Z/q be chi(a) = dlog_w(a^((l-1)/q)) for a fixed primitive q-th root of
 * unity w (a homomorphism with kernel H = (F_l^*)^q).  Put e_i = chi(eps(t_i)).
 *   * If x != t_i (mod l), then alpha(t_i) != 0 and  chi(x - t_i) = k e_i  (mod q).
 *   * If x == t_i (mod l) (only possible when l | z), there is no condition at i.
 * Also x^3 - 2 = z^q is in H u {0}.  So the admissible k mod q are
 *     S_l = { k : exists x in F_l with x^3-2 in H u {0}, chi(x - t_i) = k e_i for all i with x != t_i }.
 * Any solution has k mod q in the intersection of the S_l.  We add primes l until the
 * intersection is {-1 mod q}; since |k| <= (q-1)/2 this forces k = -1 exactly.
 *
 * Everything is exact arithmetic in F_l (l < 2^32, products in 64 bits); primality of q and l
 * by trial division.  Output, one line per q:
 *     q  n_l  l_1 ... l_n   (the primes l that were used; l_j contributed a strict shrink of S)
 *
 * Usage: ./kforce QLO QHI [MMAX] > kforce_cert.txt
 */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

typedef uint64_t u64;
typedef uint32_t u32;

static int isprime_u64(u64 n) {
    if (n < 2) return 0;
    if (n % 2 == 0) return n == 2;
    for (u64 d = 3; d * d <= n; d += 2)
        if (n % d == 0) return 0;
    return 1;
}

static u64 pw(u64 a, u64 e, u64 m) {
    u64 r = 1 % m;
    a %= m;
    while (e) {
        if (e & 1) r = r * a % m;
        a = a * a % m;
        e >>= 1;
    }
    return r;
}

/* primitive root mod prime l, given the distinct prime factors of l-1 */
static u64 primroot(u64 l) {
    u64 f[64]; int nf = 0; u64 n = l - 1;
    for (u64 d = 2; d * d <= n; d++)
        if (n % d == 0) { f[nf++] = d; while (n % d == 0) n /= d; }
    if (n > 1) f[nf++] = n;
    for (u64 g = 2; g < l; g++) {
        int ok = 1;
        for (int i = 0; i < nf; i++)
            if (pw(g, (l - 1) / f[i], l) == 1) { ok = 0; break; }
        if (ok) return g;
    }
    return 0;
}

static u32 *dlogtab = NULL;   /* dlogtab[a] = j+1 if a = w^j, else 0 */
static uint8_t *inH = NULL;   /* inH[a] = 1 iff a in (F_l^*)^q */
static u64 tabsize = 0;

static void ensure(u64 l) {
    if (l <= tabsize) return;
    free(dlogtab); free(inH);
    tabsize = l + 1;
    dlogtab = calloc(tabsize, sizeof(u32));
    inH = calloc(tabsize, 1);
    if (!dlogtab || !inH) { fprintf(stderr, "oom\n"); exit(1); }
}

/* chi(a) for a != 0 */
static inline u32 chi(u64 a, u64 l, u64 ex) {
    u64 b = pw(a, ex, l);
    u32 v = dlogtab[b];
    if (v == 0) { fprintf(stderr, "chi failure\n"); exit(2); }
    return v - 1;
}

/* compute S_l as a bitmap over Z/q; return 0 if l useless (all e_i = 0), 1 otherwise.
   ncand returns the number of x with x^3-2 in H u {0}. */
static int S_of_l(u64 q, u64 l, uint8_t *S, u64 *ncand, int *badtrivial) {
    u64 ex = (l - 1) / q;            /* chi via a^ex */
    u64 g = primroot(l);
    u64 w = pw(g, ex, l);            /* primitive q-th root of unity */
    ensure(l);
    /* dlog table for mu_q */
    u64 a = 1;
    for (u64 j = 0; j < q; j++) { dlogtab[a] = (u32)(j + 1); a = a * w % l; }
    if (a != 1) { fprintf(stderr, "w order\n"); exit(3); }
    /* H = <g^q>, order ex */
    u64 gq = pw(g, q, l); a = 1;
    for (u64 j = 0; j < ex; j++) { inH[a] = 1; a = a * gq % l; }
    if (a != 1) { fprintf(stderr, "H order\n"); exit(3); }
    /* cube roots of 2 */
    u64 t[3]; int nt = 0;
    for (u64 x = 1; x < l && nt < 3; x++) if (x * x % l * x % l == 2) t[nt++] = x;
    /* linear scan, O(l), same order as the main loop */
    if (nt != 3) { fprintf(stderr, "cube roots of 2: %d (l=%llu)\n", nt, (unsigned long long)l); exit(4); }
    u32 e[3];
    for (int i = 0; i < 3; i++) e[i] = chi((1 + t[i] + t[i] * t[i]) % l, l, ex);
    int useless = (e[0] == 0 && e[1] == 0 && e[2] == 0);
    memset(S, 0, q);
    *ncand = 0; *badtrivial = !useless;   /* reset to 0 when x = 1 is found consistent with k = -1 */
    if (!useless) {
        for (u64 x = 0; x < l; x++) {
            u64 c = (x * x % l * x % l + l - 2) % l;
            if (c != 0 && !inH[c]) continue;
            (*ncand)++;
            /* conditions chi(x - t_i) = k e_i for x != t_i */
            int have = 0; u64 kk = 0; int ok = 1; int freek = 1;
            u32 d[3]; int valid[3];
            for (int i = 0; i < 3; i++) {
                valid[i] = (x != t[i]);
                if (valid[i]) d[i] = chi((x + l - t[i]) % l, l, ex);
            }
            for (int i = 0; i < 3 && ok; i++) {
                if (!valid[i]) continue;
                if (e[i] == 0) { if (d[i] != 0) ok = 0; continue; }
                /* k = d_i / e_i mod q */
                u64 inv = pw(e[i], q - 2, q);
                u64 ki = (u64)d[i] * inv % q;
                if (!have) { have = 1; kk = ki; freek = 0; }
                else if (ki != kk) ok = 0;
            }
            if (!ok) continue;
            if (freek) { memset(S, 1, q); }     /* no constraint on k from this x */
            else S[kk] = 1;
            if (x == 1) *badtrivial = !(have && kk == q - 1);
        }
    }
    /* clean tables */
    a = 1;
    for (u64 j = 0; j < q; j++) { dlogtab[a] = 0; a = a * w % l; }
    a = 1;
    for (u64 j = 0; j < ex; j++) { inH[a] = 0; a = a * gq % l; }
    return !useless;
}

int main(int argc, char **argv) {
    if (argc < 3) { fprintf(stderr, "usage: kforce QLO QHI [MMAX]\n"); return 1; }
    u64 qlo = strtoull(argv[1], 0, 10), qhi = strtoull(argv[2], 0, 10);
    u64 mmax = argc > 3 ? strtoull(argv[3], 0, 10) : 2000;
    uint8_t *S = malloc(qhi + 1), *Sl = malloc(qhi + 1);
    u64 nq = 0, nfail = 0, totl = 0, maxl = 0, maxnl = 0;
    for (u64 q = qlo; q <= qhi; q++) {
        if (!isprime_u64(q)) continue;
        nq++;
        memset(S, 1, q);
        u64 size = q;
        u64 used[200]; int nu = 0;
        u64 tried = 0;
        for (u64 m = 1; m <= mmax && size > 1; m++) {
            u64 l = 1 + 6 * q * m;
            if (l >= (1ULL << 32)) break;
            if (!isprime_u64(l)) continue;
            if (pw(2, (l - 1) / 3, l) != 1) continue;   /* 2 must be a cube mod l */
            tried++;
            u64 nc; int bt;
            if (!S_of_l(q, l, Sl, &nc, &bt)) continue;
            if (bt) { fprintf(stderr, "trivial solution not consistent with k=-1 at q=%llu l=%llu\n",
                              (unsigned long long)q, (unsigned long long)l); return 5; }
            u64 ns = 0;
            for (u64 k = 0; k < q; k++) { S[k] &= Sl[k]; ns += S[k]; }
            if (ns < size) { size = ns; if (nu < 200) used[nu++] = l; }
        }
        if (size == 1 && S[q - 1]) {
            printf("%llu %d", (unsigned long long)q, nu);
            for (int i = 0; i < nu; i++) printf(" %llu", (unsigned long long)used[i]);
            printf("\n");
            totl += nu; if ((u64)nu > maxnl) maxnl = nu;
            if (used[nu - 1] > maxl) maxl = used[nu - 1];
        } else {
            nfail++;
            printf("# FAIL q=%llu |S|=%llu after %llu primes l\n", (unsigned long long)q,
                   (unsigned long long)size, (unsigned long long)tried);
        }
        fflush(stdout);
    }
    printf("# primes q in [%llu,%llu]: %llu, failures: %llu, total l used: %llu, max #l per q: %llu, max l: %llu\n",
           (unsigned long long)qlo, (unsigned long long)qhi, (unsigned long long)nq, (unsigned long long)nfail,
           (unsigned long long)totl, (unsigned long long)maxnl, (unsigned long long)maxl);
    return 0;
}
