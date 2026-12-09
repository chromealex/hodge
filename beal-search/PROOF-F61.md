# PROOF-F61 — radical growth versus all exponent and valuation parameters

## Scope and status

Continue F60's uniform height direction. No further signature sieve is used. We derive a uniform necessary growth condition for all primitive perfect-power triples, using a very recent external abc estimate, and a separate valuation-concentration restriction from published work. Neither is the polynomial discriminant upper bound needed in F60. No new complete Beal signature is solved.

The strongest growth conclusion in this note is conditional on the correctness of Hector Pasten's newly posted preprint, A bound related to the abc conjecture, arXiv:2612.02284v1 (1 December 2026), Theorem 1.1. The source statement and proof outline were inspected at https://arxiv.org/html/2612.02284v1 . The analytic proof is not independently certified here. The preprint presents its bound unconditionally, but we do not represent a new preprint as independently established by this repository. A separate published result used below is Pasten, Shimura curves and the abc conjecture, J. Number Theory 254 (2024), 214–335, DOI 10.1016/j.jnt.2023.07.002, Theorem 16.7.

## 1. Maximum valuation dominates every meaningful exponent

Let X=a^p, Y=b^q, Z=c^r be positive pairwise coprime integers with X+Y=Z, and p,q,r>=3. Set

 R=rad(XYZ), H=max_{ell|XYZ} v_ell(XYZ), P=max{ell:ell|XYZ}.

Let M be the maximum exponent among the terms whose base is >=2. An exponent assigned to the base 1 is immaterial and can be replaced by 3. Because the bases are pairwise coprime, each ell divides only one term, and its valuation is the relevant exponent multiplied by the valuation of that base. Thus H>=M.

For each ell dividing XYZ, ell^v_ell(XYZ) divides exactly one of X,Y,Z, and each term is at most Z. Consequently

 2^H <= Z,
 M log 2 <= H log 2 <= log Z.

These statements include normalized signatures, arbitrary exponents, repeated exponents, and exponent 4.

## 2. Transfer the new abc estimate to exponents

Pasten's Theorem 1.1 states that for coprime positive X+Y=Z, with an absolute constant kappa>0 and outside finitely many triples,

 log Z <= R^(kappa/log log R).

Equivalently, writing T=log R and taking R sufficiently large,

 log log Z <= kappa*T/log T.

The constants are not calculated in this stage. We may restrict attention to T>=e. The omitted bounded-R regime has only finitely many primitive additive triples by the standard S-unit finiteness theorem. We do not enumerate these triples.

Together with section 1 this yields

 log(H log 2) <= kappa*T/log T,
 H <= (1/log 2)*R^(kappa/log log R).

The same upper bound holds for M. In particular for every fixed epsilon>0, H=O_epsilon(R^epsilon), and the ratio H/R^epsilon tends to zero as R tends to infinity. This is subpolynomial growth in R; it is not an absolute bound on H.

We can invert the inequality without any asymptotic guess. Put L=log(H log 2)/kappa. For H sufficiently large L>1. Since T>=e and T/log T>=L,

 T>=L log T>=L,

so log T>=log L and then

 T>=L log L.

As H increases, L>=(log H)/(2*kappa) and log L>=(log log H)/2 eventually. Therefore, for some positive absolute constant c0 (for example 1/(4*kappa) with a sufficiently large threshold),

 log R >= c0*log H*log log H,

or equivalently

 R >= H^(c0 log log H).

The deduction is valid for H sufficiently large among the stated primitive triples, subject to the external theorem. Since H>=M, the same eventual lower bound holds with M in place of H when M tends to infinity.

## 3. Exclude entire asymptotic regimes, not individual signatures

For every fixed C>0 and A>0 there cannot be a sequence of primitive perfect-power triples with H tending to infinity and R<=C*H^A. Indeed the inequality in section 2 gives c0 log log H<=A+log C/log H, a contradiction eventually. Replacing H by M also gives the analogous exclusion when M tends to infinity. The resulting cutoff is not explicit because kappa, the exceptional set and the starting thresholds have not been made explicit here.

We can sharpen this into a support restriction. For an integer P>=2 let theta(P)=sum_{ell<=P, ell prime} log ell. The elementary dyadic Chebyshev argument gives theta(P)<=4*P*log 2: for n=2^k every prime n/2<ell<=n divides binom(n,n/2), which is at most 2^n; summing the logarithms over dyadic intervals up to the smallest power of two >=P proves the bound.

Since R is a squarefree product of primes at most P,

 log R <= theta(P) <= 4*P*log 2.

Thus for large H,

 P >= (c0/(4 log 2))*log H*log log H.

The analogous necessary inequality holds for large M. In particular a hypothetical family with growing M cannot have all prime factors of abc bounded by a fixed constant times log M.

Let k=omega(R), the number of distinct rational primes in the three bases. Since R<=P^k, for any fixed A>0, if P<=H^A then

 k>= (c0/A)*log log H.

If instead k is bounded by a fixed k0, we obtain P>=H^((c0/k0) log log H). Thus an unbounded-valuation family either has increasingly large primes or, in the polynomially bounded prime regime, an unbounded number of distinct primes. Replace H by M for the corresponding exponent formulation. This is an asymptotic restriction on a hypothetical family, not a proof that a single candidate violates it.

## 4. Independently published restriction: valuation concentration

Theorem 16.7 of Pasten's 2024 paper gives, for any epsilon>0,

 d(XYZ)=product_{ell|XYZ}(v_ell(XYZ)+1) <= K_epsilon R^(8/3+epsilon),

with a constant depending on epsilon. The external result is used as stated; we do not compute the constant or assert effectivity here. It follows directly that for any real B>=1, the count n_B of prime valuations at least B satisfies

 (B+1)^n_B <= d(XYZ),

 hence n_B <= ((8/3+epsilon) log R+log K_epsilon)/log(B+1).

In particular, writing omega(a) for the number of distinct primes dividing a base, coprimality yields the combined bound

 (p+1)^omega(a) (q+1)^omega(b) (r+1)^omega(c)
 <= K_epsilon R^(8/3+epsilon).

This applies to all exponents at once, and is stronger than treating the three separate legs as unrelated divisor products. If along a sequence log M >= lambda*log R/log log R for a fixed lambda>0, the base carrying M has at most O_{epsilon,lambda}(log log R) distinct primes. This describes the regime near the new preprint's exponent ceiling. The divisor result alone does not establish that the ceiling is attained or that an infinite family exists. No numerical constant was inferred from the finite checks.

## 5. Why this does not prove F60's missing upper bound

The new preprint improves earlier exponential estimates for general abc triples to a subexponential estimate for log Z relative to R. The elliptic discriminant of the integral Frey model satisfies |Delta_min|<=16 (XYZ)^2<=16 Z^6. Therefore, using the preprint,

 log |Delta_min| <= log 16 + 6 exp(kappa*T/log T).

F60 proved |Delta_min|>=2^(-10) R^(32/5) and N<=2^7 R. To close F60 by a polynomial upper bound, one would need, for example,

 log |Delta_min| <= log K + (31/5) log N.

The preprint upper estimate grows much faster than T, so it cannot establish that inequality. A separate September 2026 Pasten preprint, Improved bounds for Szpiro's conjecture, arXiv:2609.17390, gives log Delta << N log log N in general and log Delta <<_S N for curves semistable outside a fixed finite set S; these also do not imply the polynomial discriminant target. See https://arxiv.org/abs/2609.17390 . They are external research results, not independently verified here.

In particular, the fact that a lower bound exceeds a fixed power of R does not contradict a subexponential bound on log Z. No contradiction has been obtained.

## 6. Next uniform research target

The new abc argument constructs rational-unit interpolation determinants. It is worthwhile to inspect whether the simultaneous exponent divisibilities on the three legs can genuinely improve that determinant argument beyond its present log R/log log R exponent. The needed improvement is severe: a bound log Z<=k*log R is still insufficient unless the constant is small enough, or one obtains the restricted Szpiro estimate of F60 by a different argument.

The published valuation-product constraint in section 4 and the prime-support tradeoff in section 3 are admissible additional necessary conditions. Neither gives a uniform absolute upper bound on the exponents. We will not substitute new finite signature sieves for this missing step.

## 7. Executed checks and limitations

verifyF61.mjs was executed in the JS tool runtime: 1023 exact primorial envelope checks, 10 dyadic binomial divisibility checks, 1522 primitive additive triples, 6756 valuation-height checks, 9132 high-valuation count checks, and 72 integer base-2 surrogate inversion fixtures. All passed. These checks audit elementary consequences only, not the preprint or the published theorem's analytic arguments. The real-log inversion is proved algebraically in section 2; the base-2 fixtures do not approximate or validate the natural-log constants. No standalone Node run, no analytic theorem re-proof, no new signature, no explicit uniform cutoff, no Mac BNF action.

Reproduce: node beal-search/verifyF61.mjs

References:
- H. Pasten, A bound related to the abc conjecture, arXiv:2612.02284v1, Theorem 1.1, 2026-12-01.
- H. Pasten, Shimura curves and the abc conjecture, J. Number Theory 254 (2024), 214–335, Theorem 16.7, DOI 10.1016/j.jnt.2023.07.002.
- H. Pasten, Improved bounds for Szpiro's conjecture, arXiv:2609.17390, 2026-09-15.
- F60 for the uniform lower bound on the Frey discriminant.
