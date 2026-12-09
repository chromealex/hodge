# PROOF-F63 — support divisors and a matching refinement of interpolation minors

## Scope and dependencies

Continue F62, seeking extra arithmetic divisibility rather than a new finite list of signatures. Reopened Hector Pasten, *A bound related to the abc conjecture*, arXiv:2612.02284v1, especially Lemma 3.1 and Sections 5.2–5.4, at https://arxiv.org/html/2612.02284v1. The source supplies its interpolation matrix and its Q-divisibility argument. We prove an additional support divisor for every minor and a refined matching lower bound on its prime valuations. This is valid for general primitive rational coordinates, not only perfect powers. The perfect-power specialization gives extra structure in suitable choices of rational units, but no uniform gain for all actual Beal candidates is established. No new signature is excluded; no polynomial height upper bound is proved.

## 1. Matrix structure

Retain the F62 notation: an auxiliary prime ell, m>=2, D=(m+1)*ell, K=D+ell, finite column set S, polynomial rows A, and n nonempty chosen correction rows indexed by beta with |beta|<D. Let b_s be the primitive integral projective coordinates of the rational monomials z^x w^y, and let C_beta(s) denote the integer correction entry.

The only feature needed for the new lemma is

 C_beta(s)=b_s M_beta(s), M_beta(s) in Z,
 M_beta(s)=0 if y(s) is not componentwise >= beta.

In the cited matrix this follows from the integer binomial coefficients and the correction factors, with rho_*^(K-|y|) a nonnegative power. Choose a set J of N0+n columns for a square minor Delta, where N0 is the number of polynomial rows. Assume Delta!=0. The source argument, as extended to arbitrary correction row selections in F62, gives

 Q^g0 | Delta, g0=sum_beta (D-|beta|).

The b_s are Q-units. In what follows take primes L not dividing Q.

## 2. A support divisor for any square minor

Write d_L(s)=v_L(b_s)>=0. Let h_L(J) be the sum of the n smallest values d_L(s) for s in J, counting columns separately. Then

 v_L(Delta)>=h_L(J).

Proof: expand the determinant by its n correction rows (Laplace expansion). Every term corresponds to an n-element column subset I of J; its correction minor has a factor product_(s in I) b_s because each of its columns contains this factor. The complementary polynomial minor is integral. Hence each summand is divisible by L^h_L(J), so their sum is divisible by it. No noncancellation assumption is required. Equivalently use the Leibniz expansion and the distinct columns assigned to correction rows.

Let h_L(S) be the sum of the n smallest such valuations among ALL columns. It is no larger than h_L(J), so it gives a common divisor of all maximal minors, without having to know which nonzero minor is selected. Although gcd_s b_s=1 implies that a zero valuation occurs for each L, it does not imply that n zeros occur. A positive h_L(S) can therefore survive primitive normalization.

## 3. Refine the divisor by correction-row support

Define a bipartite graph with correction rows beta on the left and columns s in J on the right, and an edge when y(s)>=beta componentwise. Every nonzero term in the determinant assigns distinct columns to all correction rows along edges. Since Delta!=0, at least one such injection exists. Let

 H_L(J)=min_(injective matching pi) sum_beta d_L(pi(beta)).

Then v_L(Delta)>=H_L(J)>=h_L(J)>=h_L(S).

Proof: the product associated with each nonzero Leibniz term contains b_s for every column assigned to a correction row. All its other factors are integers. The valuation is therefore at least the minimum above. Sums preserve divisibility. The same proof with J replaced by S gives a common matching-based divisor of every maximal minor.

One may further refine the weight on an edge to v_L(C_beta(s)) when the entry is nonzero, or use the valuations and supports of ALL rows and a full square assignment. This is a valid bound on determinant valuation (the nonarchimedean triangle inequality); it need not be exact because cancellation can raise valuation. The present verifier implements the simpler b_s weights and correction-row support, not a full valuation assignment or an optimization over all nonzero minors. The matching can be computed as a min-cost bipartite assignment; the small fixtures use exact subset dynamic programming.

## 4. Combine with the original modulus and height estimate

For any finite set P of primes not dividing Q put

 E_J=sum_(L in P) H_L(J)*log L.

The new divisibility is simultaneous: Q^g0 * product_(L in P) L^H_L(J) divides Delta, because the factors are pairwise coprime. In a primitive Beal candidate X=a^p,Y=b^q,Z=c^r, X+Y=Z, the source chooses Q supported on Z; thus every prime dividing ab is admissible. In particular P can consist of all primes dividing ab, regardless of whether all b_s are supported there.

Using the same Hadamard upper estimate as F62, we obtain the strengthened necessary inequality

 g0*(log Q-t) <= n*h + n*ell*t + C*D*(N0+n) - E_J,

where h=log max_(s in S)|b_s|, t is the bound on correction-factor heights and C is a positive absolute upper-bound constant. No new rows are needed for the extra divisor. The statement remains valid with E_J replaced by the corresponding common divisor expression computed on S.

If z=-X/Y and w_i are rational monomials in X,Y with integer exponents, the valuation at every L|a of each primitive coordinate b_s is a multiple of p, and at every L|b it is a multiple of q. Indeed the raw monomial valuations have those divisibilities; primitive normalization subtracts the minimum at each prime, preserving them. Thus H_L is a multiple of p or q respectively in this specialization. In the actual rounding construction of Pasten Section 5 the units w_i are prime-by-prime rounded monomials; they are not necessarily monomials in X,Y. The exponent-block divisibility cannot be assumed for them.

This additional E_J is a real improvement over the unchanged estimate studied in F62. It does NOT contradict the F62 lower bound on that earlier nonnegative cost proxy, which did not subtract E_J. Nor does its positivity imply sufficient cancellation of n*h to reach a polynomial height bound. Indeed each valuation term used here is nonnegative, and if a particular matching pi is fixed, summing over primes gives E_J<=sum_beta log|b_pi(beta)|<=n*h. There is no lower estimate of the required uniform size from this argument. In particular the row choices, height and support must be controlled simultaneously in the actual analytic construction.

## 5. A ceiling on a narrower proposed gain from binomial factors

Consider a prime L|Q with v_L(f_i-1)=v_L(Q)=e for at least one correction unit f_i of the source. Fix a row beta and write k=D-|beta|. In the formal binomial expansion of this row, the coefficient for r=0, nu=beta+k*e_i (where e_i is a coordinate unit vector) is a Q-unit prefactor times

 binom(beta_i+k,beta_i)*(f_i-1)^k.

This term has weight D and its exact valuation is e*k+v_L(binom(beta_i+k,beta_i)). Since beta_i+k<=D, the last valuation is at most floor(log_L D). To see this, use Legendre's formula for factorial valuations: at each power L^j the difference of the three floor functions is 0 or 1, and it vanishes for L^j>D. For beta=0 the extra valuation is exactly zero in this term.

Thus, in the generic situation where at least one f_i attains the minimal precision at L, seeking a common stronger divisibility of ALL formal high-weight coefficients solely from binomial factors cannot yield more than floor(log_L D) additional powers of L for this row. If every f_i is more highly congruent to 1, this argument does not apply. This is a coefficient-level limitation only: evaluation, cancellation, column restrictions, different eliminations, or the actual determinant can create larger valuations. It does not impose an upper bound on the determinant valuation, and does not rule out new extra precision in the correction units.

## 6. Exact experiments (not candidate solutions)

The verifier first finds a=9,b=20 with X=9^3=729, Y=20^5=3200000 and 7^2|(X+Y). This is only a perfect-power pair plus a square congruence, not a Beal counterexample or a claim that X+Y is a perfect power. We choose m=2, ell=2, D=6,K=8,Q=7, rho_*=1. Four lattice choices v=(0,1),(2,1),(0,-1),(-2,1) and three unit choices w=(1,1),(X,1/Y),(1/X,Y) satisfy the interpolation setup. The corrections are chosen as integer inverses of w_i modulo 7. These are deliberately small fixtures of the lemma, not samples generated by the source's full analytic parameter selection.

For each of 12 matrices:
- construct all 135 columns and the 40 rows (34 polynomial, 6 correction);
- normalize rational monomials to primitive integral b_s;
- select a nonsingular minor by modular elimination and compute its exact integer determinant by Bareiss elimination, checking exact divisions;
- verify the original divisor 7^28;
- for L=2,3,5 calculate the whole-column minimum, chosen-column minimum, and exact matching minimum by subset dynamic programming;
- independently check these against v_L of the determinant, and check the combined integer divisor.

All 12 combined divisibility certificates pass. In 11 fixtures the simple common full-column support divisor is nontrivial. In all 12 the chosen-minor matching divisor is nontrivial. In 9 fixtures the matching improves on the chosen-minor sum of the six smallest valuations.

Example v=(0,-1),w=(1,1):
- L=2: full-column minimum 0, chosen-column minimum 50, matching 60, actual valuation 60.
- L=3: full-column minimum 0, chosen-column minimum 0, matching 18, actual valuation 18.
- L=5: full-column minimum 0, chosen-column minimum 25, matching 30, actual valuation 31.

Thus 7^28*2^60*3^18*5^30 divides this 146-digit determinant, and the matching bound is exact at 2 and 3. The improvement at 3 would be missed entirely by simply selecting the six smallest valuations of the chosen columns. Full fixture data are recorded in fermatF63.json.

Additionally 30,900 exact binomial coefficient valuations (D=1..100, 0<=b<=D, L in {2,3,5,7,11,13}) verify the ceiling of Section 5. These are regression checks; the general statement follows from the floor-function proof, not from extrapolation.

## 7. Next research target and limitations

Executed verifyF63.mjs twice in the JS tool runtime; all checks agree. No standalone Node/CAS verification was performed. No assertion that this is a novel theorem in the determinant literature. We did not independently verify the analytic theorem of the new preprint, and use its original modulus divisibility only as the stated input (separately replayed in the twelve examples).

The next step should seek a uniform lower bound on E_J (or the full-assignment refinement) for the actual near-collinear interpolation lattice, together with a compatible upper bound for h and the correction factors. In particular determine whether enough cancellation remains when w_i are the rounded prime monomials of Section 5 rather than exact block powers. If not, establish the obstruction. The goal is the uniform upper estimate of F60, not a larger set of small determinant tests. No new signature, no uniform cutoff, no Beal proof, no earlier-chain replay. Mac BNF untouched.

Reproduce: node beal-search/verifyF63.mjs
