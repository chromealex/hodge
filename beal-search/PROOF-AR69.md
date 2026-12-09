# PROOF-AR69 — Joint cubic-unit / Frey trace obstruction at 67

> **AR81 correction:** The four-zero target in this historical stage is impossible for this signed good-prime sieve. Four rational eigenforms of level 10800 satisfy every j=4 constraint, by the exact imprimitive projective class (X-2)^3=-3 epsilon. See [PROOF-AR81.md](PROOF-AR81.md). A zero result in that case would indicate an error, not a valid exclusion.

## Scope and dependencies

Retain AR65–68 for the positive primitive family A^3+B^11=(5c^3)^r, r>=5 prime, r!=11. Write r=3k+s, s=1 or 2, d=5^s and Z=5^k c^r. Then A^3+B^11=d Z^3, gcd(A,Z)=1, and 5 does not divide A or B. In E=Q(X), X^3=5, the integral unit epsilon=1-4X+2X^2 of norm 1 represents a generator of O_E^*/O_E^{*11} by AR65. The global descent of AR66 gives
 alpha=Z X^s-A=epsilon^j beta^11, beta integral, j in {4,10},
 conditional on AR63/64 (which excludes j=0, and, with AR65–66, 11|ABC). The unit class j is one fixed class for the entire hypothetical solution, not a prime-dependent choice. No new BNF is needed. Retain the Frey curve and level-lowering result of AR67. This stage excludes BOTH CM residual candidates of AR68 for every allowed r and strengthens the remaining newform sieve. Actual modular-form computations are still missing.

## 1. Why the CM branch cannot occur

At l=67 the cubic polynomial X^3-5 has roots 32,45,57. Its discriminant is prime to 67, so these identify all three residue components of the maximal order. Write chi(v)=v^6 for the order-eleven multiplicative character of F67^*. The character values of epsilon at these roots are (25,22,24), distinct. Since chi has prime order 11, their jth powers are distinct for every nonzero j mod11.

Suppose the mod11 representation of the signed Frey curve agrees with that of either CM curve y²=x³-5 or y²=x³-25. At 67 their traces are -16 and +16, respectively, hence the permitted signed trace residues are 5,6 mod11. If 67|B then the Frey representation is unramified with trace ±(67+1)=±68, giving residues 2,9, impossible. Otherwise it has good reduction and its trace agrees modulo11, up to the sign of the fixed quadratic twist.

Enumerate the 68 projective pairs (A:Z) over F67 as (t:1), t=0,...,66, and (1:0). Scaling by a nonzero scalar changes the short Frey model by the corresponding quadratic twist, so we allow both signs of the trace. Compute exact good traces using
 -sum_(x in F67) legendre(x^3-3d*t*x+d(d+t^3))
 in the finite chart (or the same coefficients at infinity). For singular pairs use ±68. For BOTH d=5 and d=25, the only projective pairs whose signed traces can be 5 or6 mod11 are t=0 and infinity. This is verified by exhaustive exact arithmetic (136 projective trace tests), with all cases included.

At t=0, alpha=Z X^s is a unit in every residue component. The ratios of the three evaluations of X^s are cube roots of unity; chi kills these because its order is 11, prime to3. Hence all three characters of alpha are equal. At infinity (67|Z), alpha=-A is a nonzero rational scalar and again all three characters are equal. In either case reducing the global factorization alpha=epsilon^j beta^11 forces all three characters of epsilon^j to be equal, since beta is a unit in each component and its eleventh power has trivial character. Distinct unit characters imply j=0 mod11, contrary to AR64. Thus neither CM residual candidate is possible for any of the stated prime exponents r.

This proves an obstruction conditional on residual CM and the earlier global descent, not that every remaining modular form is CM. In particular a finite sieve survivor is not evidence that the actual representation is CM. The argument does not require the stronger local-at-11 supersingularity restriction, nor the prime-support consequence on B in AR68.

## 2. Stronger joint sieve, retaining the same unit class

The preceding argument can be built directly into the newform sieve rather than handled afterward. For a split auxiliary prime l=1 mod33 not dividing 2*3*5*11, let x_1,x_2,x_3 be the three distinct roots of X^3-5 in F_l. In the following use l=67,199,1123. Put chi_l(v)=v^((l-1)/11) for v nonzero and e_i=chi_l(epsilon(x_i)). Let (a:z) be a projective pair and v_i=z*x_i^s-a. If the actual pair (A,Z) reduces to h*(a,z), h nonzero, then in every nonzero component of alpha we must have
 chi_l(h) chi_l(v_i)=e_i^j.
If v_i=0 impose no character condition there. This is valid even when l divides B, since beta may then vanish at that component. We enumerate ALL eleven possible values of chi_l(h), and allow both signs of the Frey trace. The common-scalar character is essential: independent h_i per component would not represent a rational scale. There is always at least one nonzero component because x_i^s are distinct. Including the infinity row handles l|Z; t=0 handles l|A. This filter is necessary, not a liftability or global-existence test.

For each j separately, and for each d=5,25 separately, compute the signed Frey trace residues at l among the passing projective pairs, with ±(l+1) included if the norm difference vanishes. The exact tables for the two d coincide at all three chosen primes:

| l | j=4 | j=10 |
|---|---|---|
| 67 | {4,7} | {1,10} |
| 199 | {1,2,5,6,9,10} | {2,5,6,9} |
| 1123 | {2,3,4,5,6,7,8,9} | {0,3,4,5,6,7,8} |

At 67 the complete passing pairs and their (untwisted projective-model) integer traces are:
 d=5, j=4: (t,a_l)=(2,4),(29,-4);
 d=5, j=10: (52,-12);
 d=25, j=4: (36,4),(51,4);
 d=25, j=10: (22,-12).
No singular pair passes at 67. The sets at 67 exclude the residues 5,6 of both CM candidates. The independent Python implementation explicitly enumerated all scalar characters and all projective pairs at all three primes and agreed with the JS computation. All arithmetic is finite-field/integer arithmetic; these are not newform computations.

At l=199, in particular, some allowed pairs are singular; the algorithm includes their ±200 trace constraint. It is not permissible to discard singular pairs merely because the equation demands B^11, and they have not been discarded.

## 3. Exact simultaneous Hecke zero test

The remaining possibilities are two levels (1350,10800) times two global unit classes (4,10). In addition to AR67's trace primes 7,13,17,19,23 use the stricter sets above at 67,199 and optionally1123. One must not independently choose j for each prime: the sieve runs for a fixed j across every prime. The coefficient chart d does not require a separate run because the allowed sets were checked equal for the two d.

Let T_l be the exact rational Hecke matrix on the rational newspace and P_l(U)=product_(a in S_l,j)(U-a), where S_l,j is the allowed residue set. Any matching normalized eigenform, at a fixed prime of its coefficient field above11, has P_l(a_l)=0 modulo that prime for every l. Choose a common finite splitting field over Q and a prime above the given prime of the coefficient field. Its eigenvector on the rational newspace basis can be scaled over the completion so that all entries are integral and one entry is a unit. If every rational matrix G_l=P_l(T_l) is 11-integral entrywise, reducing that vector gives a nonzero common kernel vector over a finite extension of F11. The intersection of kernels over F11 remains zero after scalar extension, so if the exact intersection computed over F11 is zero, no such eigenform exists at any prime above11. No semisimplicity of the reduced Hecke action is assumed. The dimension of a nonzero common kernel is NOT claimed to count eigenforms: this is only an exclusion test. The matrices are checked for entrywise denominator prime to11 before reduction. If that check fails, use the rational characteristic-polynomial upper bounds of AR68 instead; reduction of nonintegral matrix entries is not attempted. The zero-root multiplicity of a characteristic polynomial is a sufficient exclusion if zero, not a count of solutions.

ar69-modular.gp implements this by building the two rational newspaces, checking dimensions26 and152 and Hecke matrix commutativity, then testing the four (level,j) cases. It computes a basis K of the common kernel by starting with the identity matrix and restricting iteratively to ker(G_l K), or uses the exact characteristic polynomial fallback. Four zero results are sufficient to close the original D5 family under the AR63/66 and AR67 hypotheses. A positive result in any case leaves a gap. The previous unconditional boundary lower bound of 2 does not apply to the strengthened global-unit trace constraints; it was a property of the weaker AR68 filter only. The new target is thus zero for all four cases, not [0,2].

## 4. Status, sources, and review

The CM exclusion is a completed conditional deduction from AR63–68, requiring no new modular-form calculation. The full D5 family is NOT yet excluded because the actual remaining newforms have not been computed. GP is not available in this assistant environment (neither gp nor cypari2 nor Sage found); the new GP implementation has not been executed. Exact JS enumeration and a separate Python implementation of the split-prime filter were executed here. The GP API mfheckemat is documented in the official PARI modular forms manual https://pari.math.u-bordeaux.fr/dochtml/html-stable/Modular_forms.html (vector argument verified). Classical cubic descent, quadratic twisting, elliptic curve point counting, Hecke theory and linear algebra credited. No comprehensive literature priority audit or independent review of AR63; the specific cross-coupled trace filter and CM exclusion are PRIORITY UNRESOLVED. No full signature exclusion or Beal proof.

Reproduce: node beal-search/verifyAR69.mjs; then from repository root in GP read("beal-search/ar69-modular.gp"); ar69run();. If the four tests are not all zero, ar69run(1) adds 1123. Require the complete four AR69_CASE_COMPLETE records and AR69_COMPLETE, without errors, before drawing any conclusion.
