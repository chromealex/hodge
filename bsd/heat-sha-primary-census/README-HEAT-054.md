# HEAT-054. Sha(E34/Q)[p^∞] = 0 for all good 5 ≤ p ≤ 10000 (unconditional)

Extension of HEAT-038/041 (p ≤ 2000) by the same criterion; no new theory.

**Criterion (unchanged, HEAT-038).** If the cyclotomic p-adic L-function of E34 (ordinary L_p for
p ≡ 1 mod 4; Pollack L^+ for supersingular p ≡ 3 mod 4) satisfies L = T²·unit, i.e. c0 ≡ c1 ≡ 0,
c2 ≢ 0 (mod p), then Sha(E34/Q)[p^∞] = 0 (CM main conjecture Rubin / Pollack–Rubin Thm 7.3,
no finite submodules, rank 2). Anomalous primes cannot occur for p > 3 (a_p even, |a_p| < 2√p).

**What is new: speed.** `cert.c` evaluated the E34 symbol at a/p² as a χ₁₃₆-twisted sum of 136
level-32 symbols (136 continued fractions per a; p = 4001 took >2 min). `fast18496.c` builds ONCE
the full Manin-symbol table of E34 on Γ0(18496) (29376 = 96·306 classes, P¹(Z/64)×P¹(Z/289))
from those same twisted values, F(b/d) − F(a/c), and then needs one continued fraction per a.
It also uses φ⁺(−r) = φ⁺(r) and ⟨−a⟩ = ⟨a⟩ to sum over a < p²/2 only. Speed-up ≈ 270×.
The twist is exact as a modular symbol for Γ0(18496): f ⊗ χ₁₃₆ = f_{E34} (a_2 = a_17 = 0 for E34).

**Checks.**
1. `./fast18496 t`: symN(x/M) = B(x,M) for 20000 random x/M (all M, not only gcd(M,136)=1): 0
   mismatches; evenness φ(x/M) = φ(−x/M): 0 failures.
2. Full replay of p ≤ 2000 (300 primes): output identical byte-for-byte to res1000.txt + res2000.txt
   (including the two NO rows p = 19, 61 that were closed separately).
3. Old slow `cert.c` re-run at p = 2003, 2011, 2999: identical rows.

**Result.** res10000.txt: all 926 primes 2000 < p ≤ 10000 give CERT (c0 = c1 = 0, c2 ≠ 0 mod p).
No exceptional prime in this range. Together with HEAT-028/029 (p = 2, 3), HEAT-038/041
(5 ≤ p ≤ 2000, p = 19 via L^−, p = 61 via regulator) and BSD-STRING-125 / BAD17-IR (p = 17):

    Sha(E34/Q)[p^∞] = 0 for every prime p ≤ 10000, unconditionally.

Caveat inherited from HEAT-038: Rubin's descent from the main conjecture to Sha is cited, not
written out line by line (same as the p ≤ 2000 claim). Value: low; finiteness of Sha for all p
remains open (λ = 2 is expected to fail for a density-zero set of p, e.g. p | Reg_p).

Build/run: `gcc -O3 -march=native -o fast18496 fast18496.c && ./fast18496 t && ./fast18496 p1 p2 ...`
(needs tab32.txt and ms.h in the current directory). Table build ≈ 20 s; p = 10007 ≈ 30 s.

**Addendum (2026-12-11).** Run 10000 < p ≤ 15000 stopped by user decision after 258 primes;
the contiguous part 10000 < p ≤ 12433 (255 primes) is in res12433.txt, all CERT. Hence
Sha(E34/Q)[p^∞] = 0 for every prime p ≤ 12433 (next prime 12437 not computed).
