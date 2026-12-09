# PROOF-F64 — the adjacent-pair obstruction to support cancellation

## Scope and outcome

Continue F62–F63, without enumerating Beal signatures. Reopened Hector Pasten, *A bound related to the abc conjecture*, arXiv:2612.02284v1, especially Sections 2–3 and 5.3–5.4, at https://arxiv.org/html/2612.02284v1 . The source supplies the interpolation lattice, its row independence lemma and the original Q-divisibility. We prove that the F63 common support matching divisor, even combined with an archimedean matching maximum instead of the largest-coordinate bound, cannot remove the F62 height floor. For the original degree cutoff we exhibit a choice of full-rank minor to which the same obstruction applies. This is a limitation of a particular valuation/size estimate, NOT a lower bound on the actual reduced determinant, nor an impossibility theorem for all choices of minor or all determinant methods. No new Beal signature or uniform upper bound is proved.

## 1. Definitions

Use F62 notation: m>=2, auxiliary prime ell, D=(m+1)*ell and K=D+ell. The integers v_i satisfy v_i=i mod m. The source lattice V comprises integer x and nonnegative integer multi-indices y with |y|<=K and 0<=m*ell*x+v dot y<K; S consists of V and its translate by one in the x direction. Let T be any nonempty subset of multi-indices beta of degree |beta|<D; n=|T|. Assume all other source hypotheses when invoking its row independence and Q-divisibility.

Let z=-X/Y with coprime positive integers X<=Y, and let w_i be arbitrary nonzero rational units of the source modulus Q. Let b_s be the primitive integral projective coordinates proportional to z^x*w^y, h=log max_S |b_s|. The argument below does not require the w_i to be exact monomials in X,Y; it therefore applies to the actual rounded rational prime monomials in the source.

For a column set U contained in S define an allowable matching to be an injection pi:T->U such that y(pi(beta))>=beta componentwise. Define

 H_L(U)=min_pi sum_beta v_L(b_pi(beta)),
 E_U=sum_(L in P) H_L(U)*log L,
 M_U=max_pi product_beta |b_pi(beta)|,

where P is any finite set of rational primes not dividing Q. The minima and maxima are defined when at least one such matching exists. H_L and E_U are the F63 support bounds; M_U gives a potentially tighter size proxy than exp(n*h). The different primes may choose different matchings.

## 2. A disjoint adjacent pair for every correction row

For each beta in T put y=beta and

 x_beta=ceil(-v dot beta/(m*ell)).

Then 0<=m*ell*x_beta+v dot beta<m*ell<K, and |beta|<D<K. Thus s_beta=(x_beta,beta) belongs to V, and t_beta=(x_beta+1,beta) belongs to S. Both columns are allowed for correction row beta. Distinct beta have distinct y coordinates, so all 2n columns are distinct.

The coordinate ratio is b_t/b_s=z. Since gcd(X,Y)=1 and both coordinates are nonzero integers, for some nonzero integer k_beta we have

 b_s=k_beta*Y, b_t=-k_beta*X.

The primitive-coordinate normalization of the whole vector does not affect this identity. In particular |k_beta|=gcd(|b_s|,|b_t|). Write B0=product_beta |k_beta|.

For ANY column set U containing all these pairs, including U=S, fix a prime L. In each pair choose the column of smaller L-adic valuation. This is an allowable injection because pairs are disjoint. The minimum pair valuation is v_L(k_beta), since the two coprime integers X,Y cannot both have positive L-valuation. Therefore

 H_L(U)<=v_L(B0),
 exp(E_U) divides B0.

The latter means the positive integer product of L^H_L divides B0, not a floating-point divisibility claim. Independently choose s_beta in every pair. This is an allowable matching with coordinate product B0*Y^n. Consequently

 M_U>=B0*Y^n>=exp(E_U)*Y^n.

Taking logarithms proves

 log M_U-E_U>=n*log Y,
 n*h-E_U>=n*log Y.

This holds for every finite prime set P and for any subset of correction rows T satisfying the indicated degree range. Even including every prime factor of the coordinates cannot circumvent this bound. The common support matching divisor from U=S cannot remove the original reduced-denominator contribution to the archimedean estimate.

## 3. A full-rank minor containing all the pairs

For this section assume |beta|<D-ell for every beta in T. This includes the original cutoff |beta|<D/2, since m>=2. Among the polynomial rows of the source matrix are then all 2n rows A_(0,beta), A_(1,beta).

Order the beta by nondecreasing total degree (arbitrary order within a degree), and let P be the n by n matrix with entries binom(beta_column,beta_row), the product of coordinate binomial coefficients. It is upper triangular with diagonal one: a nonzero entry requires componentwise dominance and hence nondecreasing total degree; at equal degree it requires equality. In particular det(P)=1.

Restrict those 2n polynomial rows to the 2n adjacent columns of section 2, ordering the first members before the second members of the pairs. Put L=diag(x_beta+ceil(K/2)). The resulting matrix is

 [ P     P       ]
 [ P L   P(L+I)  ].

Subtract each first column from its corresponding second column. The matrix becomes block triangular with diagonal blocks P,P and determinant 1. Therefore this specific polynomial submatrix is unimodular, so the 2n columns are linearly independent in the full matrix, even modulo every prime.

Under the original source hypotheses, row independence (Pasten Lemmas 2.1 and 3.1, extended as in F62) gives full rank N0+n, where N0 is the number of polynomial rows. Extend the independent 2n columns to a basis of N0+n columns over Q. This yields a nonzero full-row minor J containing the pairs. Section 2 applies to U=J and proves the same residual height inequality for that choice.

Important limit: this proves EXISTENCE of a full-rank minor with this property, not that every nonzero minor contains such pairs. Choosing a different minor to exploit more support cancellation is not ruled out. For arbitrary T with degrees reaching D-ell or above, section 2 for U=S remains unconditional; the specific minor-extension argument here is not asserted in that case.

## 4. F62 barrier survives the common support improvement

Let g0=sum_(beta in T)(D-|beta|), g=g0/n. For a nonzero full-row minor J, the determinant expansion gives an upper bound using M_J instead of exp(n*h): each summand uses an allowable assignment of correction columns, and the remaining factors have the same polynomial and correction-factor bounds as in F62. The number of terms is at most (N0+n)!, whose logarithm is O(D*(N0+n)) in the source dimension regime. Thus

 log|Delta|<=log M_J + sum_beta(K-|beta|)*t + C*D*(N0+n),

with a fixed positive absolute upper-bound constant C. This is an upper-estimate expression, not an assertion that the largest product is attained in a nonzero full determinant summand.

The original modulus divisor and F63 support divisor give

 g0*(log Q-t) <= log M_J - E_J + n*ell*t + C*D*(N0+n).

For the common full-column version replace M_J by M_S and E_J by E_S; it is valid for any nonzero J. For either U=S or the paired choice U=J of section 3, the residual (log M_U-E_U)/n is at least log Y. The same holds if M_U is replaced by exp(n*h).

Now set H=log Z, W=log rad(XYZ), X+Y=Z, H>=2 log 2, W>=e, and ell<=H/(2W) as in F62. Then log Y/ell >= W. F62 proved for every T that g/ell<=3(1+log R0), R0=binom(D+m-1,m)/n, and N0>=binom(D+m-1,m). Therefore the new cost proxy

 F_support=(log M_U-E_U)/(n*g) + D*(1+N0/n)/g

satisfies F_support>=W/[3*(1+log W)] by exactly the two-case argument of F62 (R0<=W or R0>W). The second nonnegative term is at least R0 because g<=D. Multiplying the row-count term by a fixed positive upper-bound constant changes this lower bound by at most a fixed factor min(1,C).

Thus F63's common support refinement alone, even replacing the crude maximum-coordinate bound by the exact maximum product among allowable correction matchings, does not remove the earlier proxy obstruction. This calculation uses the source prime regime and unchanged correction-factor/row-count allowance. It is NOT a lower bound on G=log Q-t, nor on the absolute value of any actual determinant after extracting divisors. It does not show that the full theorem of the preprint is independently verified.

## 5. Extension to actual correction entries, and precise limits

Let C_beta(s)=b_s*M_beta(s) denote the correction entries, with the integer factor M_beta(s) from the source. When y=beta, the factor is the same at s_beta,t_beta, and is nonzero (equal to rho_*^(K-|beta|)). Thus C_beta(t_beta)/C_beta(s_beta)=z. The same pair proof applies to the integer row entries: if H'_L(U) minimizes sums of their valuations over injective matchings using nonzero correction entries, E'_U=sum H'_L log L, and M'_U maximizes the corresponding absolute products, then

 log M'_U-E'_U>=n*log Y.

This is a residual lower bound BEFORE the modulus contribution and the correction-height term are rearranged. Do NOT infer the entire G proxy inequality of section 4 with these primed quantities without accounting for the g0*t subtraction. The result also does not constrain a full assignment that jointly weights the polynomial rows: their factors can vary upon switching a pair. It does not constrain cancellation among summands, additional p-adic divisibility from actual row relations, or a more favorable non-paired minor. All these are distinct potential improvements. The proof uses no Beal-specific exponent restrictions, so it cannot produce a Beal-specific contradiction by itself.

## 6. Executed independent finite checks

verifyF64.mjs was executed in the JS tool runtime. It performs exact tests:
- 52920 geometric pairs in valid source lattices for m=2..4 and ell=2,3,5, for two choices of residues v;
- 16 unimodular polynomial pair submatrices of dimension 12;
- 16 full nonzero 40x40 minors from 135 columns, extending the prescribed adjacent pairs by modular rank selection and computing the determinant by exact BigInt Bareiss elimination;
- 64 matching audits (whole S and paired J, using coordinate weights and actual correction-entry weights), with exact subset dynamic programming for all 6 rows, integer minima at 2,3,5,11,13, maximum absolute products, pair gcd products and the combined divisor including the original 7^28.

All passed. The fixtures use X=9^3, Y=20^5 and Q=7 with Q^2 dividing X+Y; four choices of v and four rational-unit pairs, including nontrivial rational monomials. They are NOT solutions to Beal, and are not examples of the entire analytic parameter selection of Section 5 of the source. The general identities follow from the algebraic proof above, not from extrapolation of numerical results. The exact results are in results/fermatF64.json. No separate Node or CAS process was run. No prior Beal proof chain or analytic preprint proof independently replayed.

## 7. Next target

Do not continue optimizing the F63 common support divisor in isolation. Seek actual determinant cancellation, coupled polynomial/correction-row valuations, or a new arithmetic divisibility using the THIRD perfect-power condition and a different modulus. A particularly concrete question is whether the quotient of the row lattice by the original Q divisibility has a stronger integral Smith invariant forced by all three power conditions, beyond support matching. No such invariant or uniform gain is established here. An alternative is to abandon this interpolation architecture for the restricted Frey upper bound of F60. No new signature, no uniform cutoff, no Beal proof. Mac BNF untouched.

Reproduce: node beal-search/verifyF64.mjs
