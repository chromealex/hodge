# PROOF-F65 — local Smith saturation and a perfect-power local obstruction

## Scope and status

Continue F62–F64 using the explicit lattice and correction-row architecture recorded in the repository. We establish a local Smith-normal-form criterion for a specialization with correction units congruent to 1. We then give a finite-field certificate that this criterion can be sharp even when all three perfect-power conditions hold over Q_7, with arbitrarily large precision in primitive positive integer approximations. This is not a theorem about the particular globally rounded units or parameter choices in Pasten's actual analytic construction. The source preprint was not independently reopened or replayed in F65; the matrix definitions used here are explicitly stated below. No new complete Beal signature, uniform height bound, or proof of Beal.

## 1. Local row reduction (general parameters)

Let L be a rational prime, Q=L^k with k>=1, ell>=2, m>=2, D=(m+1)*ell. Work over the DVR Z_L. For a finite column set S of integer x and nonnegative integer multi-indices y, take polynomial rows

 A_(s,nu)(x,y)=binom(x,s)*prod_i binom(y_i,nu_i), ell*s+|nu|<D.

Use generalized integer binomial coefficients for negative x. Replacing x by x plus an integer constant changes these polynomial rows by a triangular integral basis change with diagonal one.

Let z,w_1,...,w_m be L-adic units with z=1 mod Q^ell and w_i=1 mod Q. Consider correction rows for beta in T, |beta|<D,

 C_beta(x,y)=z^x*prod_i w_i^y_i * prod_i binom(y_i,beta_i).

This is the correction-unit specialization rho_*=rho_i=1 of the previous matrix; any common scalar which is an L-adic unit has no effect on the local Smith form. In particular for primitive rational projective coordinates b_s proportional to z^x*w^y, the normalization scalar is an L-adic unit because all raw coordinates are L-adic units. This specialization does not impose a rounded-unit construction or any particular global height bounds.

For each beta, first multiply its correction row by prod_i w_i^(-beta_i), an invertible operation over Z_L. This step matters: without it a factor prod_i w_i^beta_i is missing from the expansion. By the binomial theorem and the identity binom(y,beta)*binom(y-beta,j)=binom(y,beta+j)*binom(beta+j,beta), the rescaled row is

 sum_(s>=0,alpha>=0) (z-1)^s * prod_i (w_i-1)^alpha_i * prod_i binom(beta_i+alpha_i,beta_i) * A_(s,beta+alpha).

The series converges L-adically even for negative x because z-1 has positive L-valuation; the y expansion is finite, and entries with y_i<beta_i are zero. Define g_beta=D-|beta|. Every term with ell*s+|alpha|<g_beta is an integral coefficient times an existing polynomial row. Subtract the finite sum of these terms by elementary row operations. The residual row R_beta is divisible entrywise by Q^g_beta, since every remaining term has L-valuation at least k*(ell*s+|alpha|).

Write t=(z-1)/Q^ell mod L and u_i=(w_i-1)/Q mod L. The quotient row R_beta/Q^g_beta modulo L is exactly

 B_beta = sum_(ell*s+|alpha|=g_beta) t^s * prod_i u_i^alpha_i * prod_i binom(beta_i+alpha_i,beta_i) * A_(s,beta+alpha) mod L.

Terms of larger weight vanish after division and reduction. This derives the leading row formula independently of finite numerical tests. In the case of negative x the binomial series argument is sufficient; the independent direct-expansion tests below use nonnegative x. The unshifted and shifted polynomial bases agree by the triangular basis change, and multiplying the correction block by the common unit z^shift does not change local Smith invariants.

## 2. Exact Smith saturation criterion

Let N0 be the number of polynomial rows and n=|T|. Assume the matrix consisting of polynomial rows and quotient residual rows has full row rank N0+n over F_L. After the invertible row operations of section 1 the original matrix factors as

 M'= diag(1 repeated N0 times, Q^g_beta for beta in T) * M_tilde,

where M_tilde has a square maximal minor which is a unit of Z_L. Thus by permuting columns, applying the inverse of that unit minor as a column operation, and clearing the remaining columns, M_tilde is right-equivalent over Z_L to [I | 0]. It follows that M' is right-equivalent to [diag(1,...,1,Q^g_beta) | 0]. After sorting the exponents this gives the exact nonzero Smith elementary divisors over Z_L:

 L^0 repeated N0 times, and L^(k*g_beta) for beta in T.

Equivalently the greatest common divisor of maximal minors has exact L-valuation k*sum_beta g_beta. At least one maximal minor attains that valuation. Particular other minors may have larger valuation.

If the normalized rank is less than N0+n, all maximal minors have at least one further factor L beyond this row-factor product; finer Smith invariants require further calculation. This criterion does not bound the archimedean size or determinant height. It is local and does not determine invariant factors at other primes.

## 3. Finite-field rank certificate for a fixed interpolation specialization

Take m=2, ell=2, D=6, K=8, L=7. Use lattice S=V union (V+e_x), where

 V={(x,y1,y2): y_i>=0, y1+y2<=8, 0<=4x+v1*y1+v2*y2<8}.

Here v is one of (0,1),(2,1),(0,-1),(-2,1). These give 135 columns. The polynomial row set ell*s+i+j<6 gives 34 rows and T={(b,c): b+c<3} gives six correction rows. Thus g_beta runs through 6,5,5,4,4,4.

verifyF65.mjs enumerates every (t,u1,u2) in F_7^3 for each of the four v choices, builds the leading rows of section 1 by exact generalized binomial coefficients, and uses modular Gaussian elimination. The polynomial rows have rank 34 for all four lattices. In all 1152 cases with t nonzero and (u1,u2) nonzero the combined leading matrix has rank 40. The entire grid has 1372 cases and exactly 1152 full-rank cases. These are exhaustive computations in this finite residue space, not extrapolation to other primes, larger m, other ell, or other lattices.

Therefore for these fixed interpolation parameters and those unit residues, section 2 proves the exact local Smith valuations

 0 repeated 34 times, 4k,4k,4k,5k,5k,6k,

and the exact maximal-minor gcd valuation 28k for every k>=1 and for all higher digits of the input units. The rank certificate is the same finite computation for all such k; no enumeration over k is needed. The exact Smith form follows from the rank lemma, not from a standalone integer Smith-normal-form implementation.

## 4. Compatibility with all three local perfect-power conditions

Fix distinct odd primes p,q,r, with p not dividing 42 and q!=7. Let k be any positive multiple of r, put Q=7^k, b=1+Q, d=7b-1, and c=d*7^(2k/r). These are positive integers greater than 1. We have gcd(b,c)=1 because gcd(b,d)=1 and 7 does not divide b. Put Y=b^q, Z=c^r. Then Y=1 mod 7, v_7(Z)=2k, and Z/7^(2k)=d^r=-1 mod 7 (r odd). The unit Z-Y is -1 mod 7.

The pth-power map on F_7^* is bijective because gcd(p,6)=1, and its derivative is a unit at every nonzero root since p!=7. Hensel's lemma supplies a unit a_7 in Z_7 with

 a_7^p+b^q=c^r

exactly. In this local solution let z=-a_7^p/Y=1-Z/Y and w1=w2=Y. Then z=1 mod Q^2 and w_i=1 mod Q; moreover

 (z-1)/Q^2=1 mod 7,
 (w_i-1)/Q=q mod 7 !=0.

These w_i are rational monomials supported on the base b (in fact they are the same monomial). No claim is made that the actual source rounding algorithm selects them, nor that the local solution a_7 is rational.

For each arbitrary precision N>=2k+1, choose a positive integer a congruent to a_7 modulo 7^N and congruent to 1 modulo b*d, using CRT since 7 is coprime to b*d. Increasing a in this arithmetic progression, arrange a>1 and X=a^p with X+Y!=Z. Then a,b,c are pairwise coprime, X+Y=Z mod 7^N, and the same z,w leading residues occur. This yields positive primitive global integer non-solutions with arbitrary prescribed local precision. Because the leading residues and ranks are constant as N increases, the local maximal-minor gcd valuation in this specialization remains 28k, even under arbitrarily precise local approximation to the exact three-power relation.

The four chosen exponent/precision examples in the rank verifier are (p,q,r,k)=(5,11,3,3),(11,5,7,7),(13,17,5,5),(17,19,3,6). For each of the four lattices it constructs a root by exact digit lifting and CRT, verifies pairwise coprimality and the relation modulo 7^(2k+3), excludes equality, verifies the leading residues and rank 40, and records the Smith valuations inferred by section 2. This includes r=7. The local family proof has no upper bound on p,q,r or k within its hypotheses, unlike the four illustrative examples.

## 5. What is and is not ruled out

For the specific lattice and correction-unit specialization of sections 3–4, primitive local perfect-power equality (even exact over Z_7) does not force any additional common 7-divisibility of maximal minors beyond 7^(28k). This is a genuine limitation of a proposed local forcing mechanism, not a proof of absence of stronger Smith invariants in the actual analytic construction.

The result does not cover:
- other primes L, other interpolation dimensions, or the choice of Q and ell in the global height optimization;
- constraints on w_i imposed by Pasten's prime-by-prime rounding procedure;
- actual global equality in positive integers, or constraints tying together the local data at different primes;
- primes not dividing Q, a special minor with larger valuation, or archimedean cancellation.

It would be incorrect to infer a universal failure of Smith methods, or any contradiction to Beal, from the finite-field certificate. The exact local family is deliberately constructed to test a specific implication. Its integer approximations are not Beal counterexamples.

## 6. Executed checks and corrections

The first CRT fixture shared the prime 2 between two bases; this was corrected by choosing d=7b-1 and imposing a=1 mod b*d. Two initial direct row-subtraction implementations failed because they omitted the factor prod w_i^beta_i in the binomial expansion. A small explicit counterexample (x=0,y=(0,1),beta=(0,1),w2=8) isolated this issue. The corrected unit rescaling in section 1 resolves it. Failed attempts are not included in PASS counts.

Actually executed in the JS tool runtime:
- verifyF65.mjs: 1372 leading rank cases, 1152 full-rank cases, four polynomial ranks equal to 34, 16 primitive local-congruence fixtures, PASS.
- verifyF65-expansion.mjs: 29160 exact corrected residual/row-divisibility checks and 29160 exact leading coefficient checks with k=1,3,7, four residue triples, and nonnegative x, PASS.

The direct expansion audit is independent of the rank audit; the latter does not claim to evaluate the full local Smith form by a separate integer matrix algorithm. The general row reduction and the inference of Smith invariants are proved above. No standalone CAS/Node execution, no full verification of F13–F64 or of the external analytic preprint. No new signature, no uniform height upper bound. Running Mac BNF untouched.

Reproduce:
 node beal-search/verifyF65.mjs
 node beal-search/verifyF65-expansion.mjs

## 7. Next research target

The simple support divisor (F63–F64) and the present local Smith saturation mechanism cannot by themselves be assumed to provide the required uniform height saving. A natural next step is to seek a genuinely global constraint connecting the three cyclic interpolation problems, or return to the Frey discriminant target of F60 via a different arithmetic invariant. If exploring rounded units further, explicitly derive their leading residues rather than substituting the unconstrained unit family of this stage. No indefinite signature enumeration and no claim that another finite regression table constitutes a proof.
