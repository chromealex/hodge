# BSD — local rank certificates for simultaneous twist cubes

Continuation of theory-rank-two-geometric-cubes.md at e7d8e1dc. We give an explicit finite-place criterion for simultaneous rank >=2 on rational specializations of the earlier quotient. The geometric-to-arithmetic approximation step is still open; this is not BSD or an analytic nonvanishing theorem.

## 1. Quotient and local squareclass profiles

Keep G=F_2^b, A=product_{a != 0} E^2, X=A/G, and the functions d_i and sections P_{a,j} of the preceding note. Let U be the free-action chart where all coordinates are finite and all their y-coordinates are nonzero. Its image is an open subset of X, and the quotient there is a G-torsor. The standard basis coordinates ensure freeness. All d_i and sections are defined on U.

For any local field F=Q_v (including R), and any tuple c_i in F*/F*^2, put c_a=product_{i:a_i=1} c_i. Choose representatives and compatible roots s_a=product sqrt(c_i). Consider the F-variety B_c=product_{a != 0} (E^(c_a))^2, using the twist convention c_a*y^2=f(x). There is an F-morphism B_c -> X: over the extension containing the roots, send (x,y) to (x,s_a*y) in the a-pair of A and apply the quotient. Changing signs of the chosen roots acts by G, so the composite descends to F. This argument also applies if the tuple of local classes is dependent. On the chart, the evaluated d_i=c_i*y_{e_i,1}^2, hence [d_i]=[c_i]. Every twist is smooth and has its origin over F; a local neighborhood of that origin has infinitely many points, so we may choose finite coordinates with y != 0 in every factor. Therefore every local squareclass tuple occurs in U(F). The squareclass map is locally constant there since F*^2 is open.

In particular, at distinct odd primes q_i prescribe c_i=q_i and all c_j=1 (j != i). A rational point approximating these neighborhoods has v_{q_i}(d_j) mod 2 equal to delta_ij. This proves independence of the b global squareclasses, without a Hilbert irreducibility argument. If q_i avoid the support of a fixed finite set of rational squareclasses S, every nontrivial product d_a has odd valuation at at least one such q_i and is outside S. One can add the real profile with all c_i positive or arbitrary compatible profiles at other fixed places. This is a local construction, not a simultaneous global solution.

## 2. One prime detects all the rank lower bounds

Let E/Q have good reduction at p != 13 with E(F_p)[13] of order 169. The finite abelian group E(F_p)/13 E(F_p) has dimension 2 over F_13, by the elementary structure theorem for finite abelian groups. Choose two representatives Pbar,Qbar of a basis. For our explicit E_210 below these can be chosen to be nonzero points of order 13, with y != 0. For a general p, lifts to E(Q_p) exist by smooth reduction; the lifts may be perturbed in their reduction fibers to avoid O and y=0 if needed.

Prescribe c_i=1 at p. The split local twist construction gives a point in U(Q_p) with each pair of projections reducing to the chosen basis. This is a nonempty p-adic open condition on U(Q_p): squareclasses are locally constant; near the point one can continuously choose the square roots of d_i and identify each specialized twist with E. Changing the roots negates both points of a character pair, which preserves independence in the reduction quotient. More formally the G-torsor is finite etale, and at a split fiber its local analytic branches map homeomorphically to neighborhoods of the base point.

For any rational x in that neighborhood and any a != 0, the sections specialize to rational points on E^(d_a(x)). Their images in E(F_p)/13 E(F_p), after the local twist isomorphism, are independent. The resulting group homomorphism factors through E^(d_a(x))(Q)/13 E^(d_a(x))(Q). By the Mordell-Weil theorem and absence of rational 13-torsion (Mazur-Tate), that quotient has dimension equal to the rational rank. Thus every nontrivial vertex has rank at least two. This does not assume the specialization map is globally injective or saturated. The rank lower bound follows solely from independent images.

The test is sufficient, not necessary: a genuine rank-two pair need not have independent images at a given prime. Nor do these reductions give any upper bound on rank.

## 3. Explicit certificate for E_210

Use E:y^2=x^3-44100*x, p=3329. It has good reduction because p is prime and does not divide 2*210. Direct enumeration gives #E(F_p)=3380=169*20. The points Pbar=(9,1636), Qbar=(32,1087) are killed by 13, and the 169 sums k*Pbar+l*Qbar (0<=k,l<13) are all distinct. Since the group order has 13-adic valuation two, this subgroup is the full 13-primary subgroup and maps isomorphically onto E(F_p)/13 E(F_p). These are exact finite-field calculations, verified in rank-two-local-cubes-check.mjs. They prove the rank-detecting neighborhood is nonempty for every b, using the same p and pair at all nonzero characters.

For a general finite set of excluded primes, suitable p exist outside it: Chebotarev gives infinitely many good primes splitting completely in Q(E[13]), and at such primes all 13-torsion reduces injectively to rational points over F_p. If 13-primary exponent is higher, select representatives of a basis of E(F_p)/13 E(F_p) rather than assuming order-13 points suffice.

## 4. Conditional global conclusion and exact gap

Let the rational points of X be dense in the product of U(Q_v) neighborhoods at the b+1 finite places above (and any additional prescribed real/local conditions). Then some rational x satisfies them simultaneously. Its independent squareclasses give a cube of rank >=2 at every vertex, including the already rank-two base. Weak approximation on a smooth projective model of X would suffice: the specified neighborhoods are contained in the common free smooth open chart after shrinking if needed. Even weak weak approximation outside an unspecified finite set would suffice for the rank/independence conclusion alone, by choosing the rank-detecting prime and all q_i outside that set; the real or prescribed fixed-place constraints are not supplied by that weaker hypothesis. Excluding any finite set of squareclasses as above yields infinitely many such conditional cubes for fixed b.

This is a finite-place alternative to the earlier Hilbert-property criterion: one simultaneous rank-detection place plus b valuation places. It is not a proof of density or approximation on X. A locally soluble configuration does not imply a rational point meeting all neighborhoods, and density of the image of A(Q) is irrelevant since that image has trivial squareclasses. The required approximation must concern the quotient X itself, potentially including Brauer-Manin restrictions. In particular we do not infer weak approximation from Hilbert property or from geometric simple connectedness.

Related established method: Holmes and Pannekoek, "The Brauer-Manin obstruction on Kummer varieties and ranks of twists of abelian varieties", Bull. LMS 47 (2015), 565–574, DOI 10.1112/blms/bdv032, https://arxiv.org/abs/1404.3641. Their conditional rank-of-twists approach via local density is prior work; this note applies the local rank certificate to the specific multi-character quotient of the preceding stage. No originality claim or generalization of their Brauer-Manin theorem is asserted.

## 5. Handoff

- Proved local surjectivity of the squareclass profile on the free chart at each place, and the conditional global criterion using one rank-detection place and b valuation places.
- Exact finite-field certificate for E_210 at 3329: group order 3380, independent 13-torsion pair, 169 distinct sums. Regression additionally checks the binary valuation profiles for b=1..8.
- The check was executed in a JavaScript isolate before committing; the repository-wide Node suite was not run. No rational specialization, Monsky upper bound, prime-packet factorization, exact rank-two specialization, Brauer-Manin calculation, analytic rank equality or general BSD proof was obtained.
- Next: investigate whether approximation for this specific elementary-abelian quotient can be reduced to known Kummer approximation results; identify the Brauer-Manin restrictions and whether the prescribed neighborhoods intersect the adelic Brauer set. The global prime factorization and Selmer upper bounds remain separate from any finite-place rank certificate.
