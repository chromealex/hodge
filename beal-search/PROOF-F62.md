# PROOF-F62 — arbitrary-row interpolation tradeoff and a height floor

## Scope

Continue F61's uniform research direction. We inspect Sections 2–5 of Hector Pasten, *A bound related to the abc conjecture*, arXiv:2612.02284v1 (submitted 1 December 2026), https://arxiv.org/html/2612.02284v1 . The HTML source was reopened for this stage; we use its Lemma 2.1 as an external input for the determinant adaptation. We do not independently certify the full new analytic theorem. This note proves elementary projective-height and combinatorial inequalities and applies them to a narrowly specified proof architecture. It does NOT prove a new upper bound on the Frey discriminant, an impossibility theorem for all determinant methods, or any new Beal signature.

## 1. The projective-height floor

For a finite set S of integer pairs (x,y), with y a multi-index, consider the nonzero rational coordinates

 psi(x,y)=z^x product_i w_i^(y_i),

with nonzero rational z,w_i. Suppose S contains a pair s=(x,y), s'=(x+1,y). Let B_s denote a primitive integer vector proportional to psi. Its projective logarithmic height is h=log max_s |B_s|. Write z=u/v in lowest terms, v>0. Since B_s'/B_s=u/v, coprimality implies B_s=k*v and B_s'=k*u for a nonzero integer k. Thus

 h >= log max(|u|,v).

This is exact and independent of all choices of w_i, rounding corrections and global normalization of the vector. In Pasten's setup S=V union (V+e'), with V nonempty, and z=-X/Y where X,Y are coprime positive integers, X<=Y, X+Y=Z. Hence

 h >= log Y >= H-log 2, H=log Z.

In a Beal candidate X and Y are perfect powers, but this lower bound is unchanged. For example, prime-power divisibility of individual valuations does not permit cancellation of the reduced denominator Y in the ratio of these two coordinates. This statement concerns the height of the whole projective coordinate vector; it does not lower-bound every individual entry or every nonzero minor of a determinant.

## 2. Extend the row selection in the interpolation lemma

Use the notation of Pasten Sections 2–3, renaming the auxiliary prime ell (to distinguish it from a Beal exponent). Let m>=2, D=(m+1)*ell and K=D+ell. Assume the lattice set S and rational-unit data satisfy all hypotheses of Lemmas 2.1 and 3.1 in the cited preprint. In particular ell is prime, Q>=2 is a modulus, z!=1, z=1 mod Q^ell, |v_i|<=m*ell/2, and the positive correction integers rho_*,rho_i are Q-units bounded by exp(t) with rho_i*w_i=rho_* mod Q. Write G=log Q-t, and only consider G>0. Let N0 count the polynomial rows of weight ell*r+|nu|<D.

Instead of selecting all correction rows indexed by |beta|<D/2, choose any nonempty subset T of multi-indices beta>=0 with |beta|<D. Set n=|T| and

 g=(1/n) sum_(beta in T) (D-|beta|).

The same nonvanishing argument applies to these rows: a linear dependence has a polynomial part P of weighted degree <D and an exponential times a polynomial part in y of total degree <D. Comparing adjacent x columns eliminates the latter and the injectivity lemma forces P(x+1,y)-z*P(x,y)=0 identically. Since z!=1, the leading weighted-degree part forces P=0. The polynomial in y then vanishes by the same injectivity lemma. The binomial polynomials indexed by the chosen distinct beta are linearly independent. Thus the enlarged choice of correction indices remains valid, and a nonzero minor using all N0+n rows exists.

The binomial expansion used in Lemma 3.1 has the same divisibility for each chosen row, namely Q^(D-|beta|) after eliminating the polynomial rows; all coefficients used in the subtraction are Q-integral rationals. A nonzero integer minor is consequently divisible by Q^(n*g). The size estimate of each correction row depends on beta via h+(K-|beta|)*t; the polynomial rows have entries of size exp(O(D)). Hadamard's inequality, with log(N0+n)=O(D), therefore gives

 n*g*log Q <= n*h + sum_(beta in T)(K-|beta|)*t + C*D*(N0+n)

for an absolute positive constant C. The dimension estimate follows, e.g., from N0<=(m+1)*binom(D+m-1,m), n<=binom(D+m-1,m) and m<=D/2. All constants here are upper-bound constants, not lower bounds on actual minor size. Rearranging yields

 G <= (h+ell*t+C*D*(1+N0/n))/g.                     (A)

This derivation uses the preprint's injectivity lemma and row-expansion construction as stated. It generalizes the particular degree cutoff, not the underlying interpolation lattice. It is not a new verification of the full preprint proof.

For a simple cutoff T={beta:|beta|<B} with 1<=B<=D, the exact number and average gap are

 n=binom(B+m-1,m),
 g=D-m*(B-1)/(m+1).

Indeed the count at degree k is binom(k+m-1,m-1), and summing k times this count gives m*binom(B+m-1,m+1). For B=D the average gap is (D+m)/(m+1), on the order of ell, whereas the much smaller cutoff B approximately D/2 used in the source gives a gap comparable to D. Increasing n reduces the dimension ratio but also reduces the average divisibility gain.

## 3. Uniform combinatorial bound for ANY chosen subset

The following part is independent of the analytic preprint. Let U={beta>=0:|beta|<D}, Nfull=|U|=binom(D+m-1,m), and R0=Nfull/n>=1. For a uniformly random beta in U define J=D-|beta|, a positive integer. For integer k between 1 and D,

 Pr_U(J>=k)=binom(D-k+m,m)/binom(D-1+m,m)
 = product_(i=1)^m ((D-k+i)/(D-1+i))
 <= exp(-m*(k-1)/(D+m-1)).

The last step uses 1-x<=exp(-x) on each factor. For a uniform beta in any chosen subset T, we thus have

 Pr_T(J-1>=j) <= min(1,R0*exp(-lambda*j)),
 lambda=m/(D+m-1), j>=0.

Summing the nonincreasing upper bound at integer j>=1 and bounding this sum by the integral over [0,infinity) gives

 g=E_T(J) <= 1+(1+log R0)/lambda.

As D=(m+1)*ell, ell>=2, m>=2, it follows that

 g/ell <= 1/ell+(1+1/m+(m-1)/(m*ell))*(1+log R0)
       <= 3*(1+log R0).                              (B)

This estimate holds for every subset T, whether selected by degree, a sparse multi-index pattern, or after inspecting the original power valuations. In particular it is not restricted to the finite numerical examples in the audit. It is also possible to maximize g for fixed n by selecting the n largest gaps; this follows immediately by replacing an included smaller gap by an excluded larger one.

## 4. A precise barrier for the unchanged upper-estimate architecture

Set W=log rad(XYZ). In Pasten Section 5 the auxiliary prime ell lies below d=floor(H/(2W)). Work in the regime H>=2 log 2, W>=e, ell<=H/(2W). Section 1 implies h/ell>=W. By (B),

 h/g >= W/(3*(1+log R0)).

Since the polynomial rows with r=0 include every degree <D, N0>=Nfull. Also g<=D. Define the cost proxy

 F=h/g + D*(1+N0/n)/g.

Then F>=R0. If R0<=W use the preceding height estimate; if R0>W use F>=R0. In both cases

 F >= W/(3*(1+log W)).                             (C)

For a fixed positive C in (A), replacing the coefficient of its row-count term by C rescales the lower bound by at most min(1,C), and the ell*t term is nonnegative. Thus the particular nonnegative upper-estimate expression in (A) cannot be made o(W/log W) uniformly merely by changing T, m, or the choice of ell within the stated range.

This does NOT say that G itself is bounded below by (C), or that a sharper upper estimate on the actual determinant is impossible. The expression being bounded from below is a deliberately pessimistic upper bound. Its O(D*(N0+n)) allowance may be wasteful; an improved bound on the minors, a different row architecture, new global divisibility, or a different modulus/prime regime is not ruled out. No assertion is made for estimates relying on additional information not present in (A). Likewise no proof of the preprint's analytic theorem follows from this obstruction.

For comparison, if one only assumes Q^ell|Z then ell*log Q<=H, so h/ell>=log Q/2 for H>=2 log 2. The same proof gives a barrier of order log Q/(1+log log Q) in that regime with log Q>=e; this observation does not forbid choosing much smaller moduli or changing the architecture. The choice ell<=H/(2W) is needed for the stronger W-dependent statement (C).

In the original construction, the correction gain is no larger than (log A)/4, where A is the maximum absolute valuation in X/Y, and A<=H/log 2. Near a desired polynomial-height estimate H=O(W), the gain is at most O(log W), whereas the proxy (C) grows faster than log W. Thus this strategy of changing the row cutoff alone cannot establish that polynomial-height estimate via the same Hadamard comparison. This identifies a specific missing improvement in adapting the preprint to Beal, not a proof of failure of all analytic approaches.

## 5. What perfect-power structure changes, and what it does not

If X=a^p and Y=b^q, the positive and negative valuation blocks of z are divisible by p and q respectively. This is actual extra input, but for distinct primes p and q it does not force any nontrivial common divisor of the entire valuation vector. For example, the formal coprime perfect-power pair X=2^p,Y=3^q has valuation vector (p,-q) with gcd 1. This example is not a Beal solution; it shows why the two block divisibilities alone do not provide a common radical extraction. The third perfect-power condition Z=c^r is additional and has not been exploited in a way that improves the determinant-size estimate.

A useful identity for future work is the separate bound on the modulus: Z=c^r permits Q=c and ell<=r, but choosing that modulus by itself does not produce the correction factors, interpolation injectivity geometry or a contradiction. It cannot simply be substituted for the source's modulus and prime choices without re-establishing the remaining hypotheses. The barrier in section 4 explains why a successful argument must do more than optimize the existing row count or improve only the rounding of valuations.

## 6. Next uniform target

Look for a new contribution from the simultaneous exact power conditions on X,Y,Z:
 (i) a valuation or divisibility enhancement for the determinant that is absent from the source's general abc setting;
 (ii) an upper bound on a selected minor that is substantially smaller than the absolute-entry Hadamard allowance, using the power conditions; or
 (iii) a different modulus and interpolation scheme where the height term is reduced and the requisite correction factors still exist.

These are alternative research targets, not completed proofs. In particular F60's polynomial discriminant upper estimate remains open. Do not count this limitation theorem as excluding a new signature or proving that the Beal conjecture cannot be solved by interpolation.

## 7. Executed checks

verifyF62.mjs was executed in the JS tool runtime. Exact BigInt tests: 4788 degree-count entries, 4788 cutoff identities, 4788 rational tail-product bounds, 669 maximal-gap subset checks for selected cardinalities, 3345 proxy inequalities with conservative base-2 logarithm ceilings, and 191 primitive-coordinate height-floor checks. All passed. These tests are regressions for the elementary identities, not a finite proof of the analytic statement or a verification of Pasten's full preprint. The natural-log inequalities are derived above; the discrete proxy tests use h=ell*W as a lower-bound fixture and ceiling(log2 W), not floating-point logarithm approximations. No separate Node/CAS run. No new signature, no uniform exponent cutoff, no independent re-verification of earlier Beal stages, no Mac BNF action.

Reproduce: node beal-search/verifyF62.mjs
