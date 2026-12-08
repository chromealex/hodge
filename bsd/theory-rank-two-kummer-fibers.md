# BSD — ordinary Kummer fibers and an unconditional exact-rank-two square

Continuation of theory-rank-two-brauer-cubes.md at cd214490. We reduce the inductive rational-cube extension problem to ordinary antipodal Kummer varieties, and exhibit an actual rational square of four exact-rank-two congruent-number curves based at E_210. The finite example does not satisfy all earlier local constraints and gives no arbitrary-dimensional theorem or complex rank-two converse.

## 1. The inductive fiber is an ordinary Kummer variety

Use G_b=H x J, H=F_2^(b-1), J=F_2. Index the old pairs by (u,0) for nonzero u in H and the new pairs by (u,1) for every u in H. Write A_b=A_old x A_new, where A_old=A_(b-1) and A_new=product_{u in H} E^2. The J-action on A_old is trivial and its action on A_new is simultaneous negation. H acts on each new pair by chi_u(h). Projection descends to a morphism X_b -> X_(b-1). For b=1 the old base is a point and the old torsor trivial.

Let x be rational on the old free chart. The fiber of A_old -> X_(b-1) over x is an H-torsor T, with squareclass tuple (d_1,...,d_(b-1)); it is finite etale, not necessarily connected for an arbitrary base point. Quotient first by J. The fiber over x is (T x (A_new/{+/-1}))/H, with diagonal action, by finite etale descent on the old free chart. Descending A_new by the torsor gives the abelian variety
    B_x = product_{u in H} (E^(d_u))^2,
where d_u=product d_i^(u_i), d_0=1. The identity chi_(u,1)(h,j)=chi_u(h)*(-1)^j gives exactly this twist, with J acting by simultaneous negation. Thus the fiber is isomorphic over Q to B_x/{+/-1}. On free coordinate charts this restricts to the corresponding open subset of that Kummer variety.

Its abelian dimension is 2^b. If the old squareclasses are independent, their multiquadratic field L has degree 2^(b-1); B_x is Q-isogenous to (Res_(L/Q) E_L)^2 by the character projectors, since after base change to L the restriction of scalars has the regular permutation action. Isogeny does not identify rational points on the quotients or imply density there.

## 2. Exactly what the inductive step requires

For a fixed old rank-at-least-two cube, extension by e independent of its squareclasses is equivalent to rank E^(d_u*e)(Q)>=2 for EVERY u in H. This is a simultaneous twist problem for a fixed list of 2^(b-1) elliptic curves, not a rank bound over L. A large total rank over L need not be distributed across the characters: the individual inequalities are indispensable. The rank decomposition yields the total lower bound, but its converse fails as an implication about nonnegative summands.

On the free chart of B_x/{+/-1}, a rational point corresponds to a common quadratic squareclass e and rational points on the common twists of the individual factors, with choices identified under diagonal sign: lift the point to its degree-two torsor, then descend its coordinates under the sign action. Conversely a pair of rational points on each E^(d_u*e) with finite nonzero y gives a rational point of the Kummer quotient. Rank >=2 ensures independent pairs can be chosen. The old base coordinates may be kept fixed.

Sufficient conditional extension: assume weak approximation modulo Brauer-Manin on a smooth projective resolution of B_x/{+/-1} for each old cube encountered. Its Brauer group modulo constants is finite by cd214490's argument, which applies unchanged to any abelian variety of dimension >=2 with antipodal action (use -1 for every lattice vector, quotient singularities are klt, and pullback along the degree-two map bounds the transcendental kernel). The old rank lower bounds guarantee a split rational Kummer point with all coordinates finite and nonzero y.

Choose p outside the finite Brauer exceptional set, splitting in Q(E[13],sqrt(d_1),...,sqrt(d_(b-1))). Chebotarev permits this outside any additional finite set. All old curves have the same good reduction as E and a two-dimensional quotient by 13. Prescribe e locally square and independent reductions of the two points in each pair in the quotient by 13. At a different odd prime q outside the exceptional set and supports of the old squareclasses prescribe e to have odd valuation. As in 4a427491, arbitrary local twisting classes on a Kummer free chart are possible by taking local points on the twisted abelian factors near their origins. Both conditions define nonempty local open sets. Retain the split rational point at any fixed real or finite places where e must be a square. Modifying the rational adelic point only at p,q is Brauer-Manin compatible by cd214490. The assumed approximation gives a rational Kummer point in this cylinder. Its e is outside the old span by its odd q-valuation, and all new curves have rank >=2 by the reduction criterion. By avoiding the supports of any finite list of squareclasses at q, the new coset avoids that list, giving infinitely many conditional choices. Repeating yields arbitrary-dimensional rational rank-at-least-two cubes.

This reduces the approximation hypothesis to ordinary Kummer varieties, but does NOT prove it. Holmes–Pannekoek, "The Brauer-Manin obstruction on Kummer varieties and ranks of twists of abelian varieties", Bull. LMS 47 (2015), 565–574, https://doi.org/10.1112/blms/bdv032, explicitly presents its rank consequence conditional on Brauer-Manin being the only obstruction to weak approximation. Harpaz, "Second descent and rational points on Kummer varieties", Proc. LMS 118 (2019), 606–648, https://doi.org/10.1112/plms.12191, states a Hasse-principle theorem under Sha finiteness and additional hypotheses, not the weak approximation statement used here. Full rational 2-torsion does not justify applying it. Work on pairs of simultaneous twists (Alaa–Sadek, JNT 174 (2017), 436–444, DOI 10.1016/j.jnt.2016.11.022) constructs certain families of pairs, not the needed assertion for every old list of j=1728 twists. Abstracts/statements checked, not full proofs. No pure-Selmer upper bound follows from the fibration.

## 3. An actual rational square with all ranks exactly two

Use E_D:y^2=x^3-D^2*x and squareclasses d_1=805=5*7*23 and d_2=165=3*5*11. Their product has squarefree representative 5313. The four squarefree representatives of 210*d_1^i*d_2^j are 210,138,154,2530 for (i,j)=(0,0),(1,0),(0,1),(1,1). Independence follows from distinct supports (23 and 11).

For positive integers m>n with m*n*(m^2-n^2)=D*s^2, the point
    P=(D*m/n, D^2*s/n^2)
is rational on E_D by direct substitution: x^3-D^2*x = D^3*m*(m^2-n^2)/n^3 = D^4*s^2/n^4. The following parameter pairs give two points per vertex:
    D      (m,n) first    (m,n) second
    210    (5,2)          (6,1)
    138    (24,1)         (25,2)
    154    (9,2)          (18,7)
    2530   (23,22)        (32,23)

The rational full-2-torsion descent map E_D(Q)/2E_D(Q) -> (Q*/Q*^2)^2 uses (x,x-D) at points not of order two. Its values at T0=(0,0) and TD=(D,0) are respectively (-1,-D) and (D,2), by the standard special-value rule taking the product of other root differences for the vanishing coordinate. For P above its image is (sf(D*m*n),sf(D*(m-n)*n)), where sf is the signed squarefree representative. For each row all 16 products of the two torsion vectors and the two point vectors are distinct; verified by factoring the representatives and checking all binary sums. Thus dim E_D(Q)/2E_D(Q)>=4, so rank>=2 by Mordell-Weil and dimension-two rational 2-torsion.

For the upper bound use the even Monsky matrix in Watkins et al., Ranks of quadratic twists of elliptic curves, Publ. Math. Besancon (2014), 63–98, section 4.1, p.69 (PDF page index 7 visually checked), https://www.numdam.org/item/10.5802/pmb.9.pdf. All four D are positive, squarefree and even. For odd primes p_i, A has off-diagonal entries [p_j/p_i] (0 for residue, 1 for nonresidue) and zero row sums, U=diag([2/p_i]), W=diag([-1/p_i]). The matrix [[U,A+U],[A^t+U,W]] has nullity equal to pure 2-Selmer dimension. The independent replay script computes Legendre symbols by enumerating nonzero squares, constructs this matrix, and performs binary row reduction. Nullity is two for all four D, so exact rank is two and Sha[2]=0 by the Kummer exact sequence. Hence Sha[2^infinity]=0 (a nonzero element of 2-power order would yield a nonzero element of order two). No parity conjecture, analytic-rank computation or BSD assumption is used.

The fixture was discovered by bounded enumeration of coprime opposite-parity m,n with m<=600 and squarefree D<=150000; among even D=2 mod 8 the scan found 471 candidates with at least one nontrivial Kummer image and 94 with two independent point images modulo torsion and Monsky nullity two. Proof of the square does not depend on completeness of the search: eight explicit points, distinct Kummer sums, four matrices, and cube identity are independently replayed. An initial transcription of the y-coordinate lacked one factor D and failed the curve check; the corrected formula above passes exact integer substitution. No minimum claim. The replay, not the exploratory search, is the committed deliverable.

This square shows mixed-character exact rank two can occur despite the failure of the specific ordered seven-prime packet ansatz. It is not a locally compatible square of the earlier kind: 805 and 165 are not both locally square at the original bad places (for instance v_5(805)=1). It does not show existence with disjoint prime packets or in arbitrary dimensions, and supplies no complex second-derivative information. It is a finite sanity check of the geometric objective, not evidence that unbounded enumeration would prove BSD.

## 4. Handoff

- Proven fiber identification over Q on the old free chart and conditional induction using only ordinary Kummer weak approximation modulo Brauer-Manin.
- Certified an unconditional four-vertex exact-rank-two square containing E_210; exact rational point identities, 64 subset checks across four independent four-element Kummer lists, four Monsky matrices, and squareclass identities.
- Regression rank-two-kummer-fibers-check.mjs executed in a JavaScript isolate before committing; checks split character formula for b=1..8 as well. Full repository suite and formal proof assistant not run.
- No proof of requisite Kummer approximation, general exact-rank cube construction, full Sha finiteness or analytic rank equality. Local compatibility of displayed square fails explicitly. No originality claim.
- Next: use the exact square to study how to enforce local triviality and pure-Selmer dimension two simultaneously in a Kummer extension, or isolate a genuinely rank-sensitive analytic interpolation coordinate. Do not equate conditional approximation with an unconditional result, or substitute larger finite searches for the missing theorem.
