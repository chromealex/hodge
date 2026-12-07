# BSD theory stage 02 — geometric realization, fine-line obstruction, and quantitative descent

## Scope

Continue theory-stage01.md rather than expanding the numerical census. We read Castella's February 13, 2026 revision of *Generalised Kato classes on CM elliptic curves of rank 2* (28 pages), especially §5.1, Definition 6.1.2, Lemma 6.1.3, Proposition 6.2.1, Lemma 6.2.2, and Theorem 6.3.1. Source: https://web.math.ucsb.edu/~castella/Kato-Schoen.pdf (also https://arxiv.org/abs/2204.09608). The deductions below use standard cohomological functoriality and the p-adic analytic subgroup theorem. They are proved implications and obstructions, not a proof of rational origin or a claim of research priority. No new point search or numerical rank computation was run. Prior Stage 50 numerical work may coexist on the branch; this note makes no claim about its completeness.

## 1. Locate the missing geometric arrow

Let E/Q be CM, K its CM field, p>=5 a split prime of good ordinary reduction, V=V_p E, S=Sel(Q,V), and W=E(Q) tensor Q_p, embedded by Kummer. Let L=loc_p:S -> E(Q_p) completed tensor Q_p and F=ker L.

In Castella's construction the weight-two form is twisted by auxiliary finite-order characters; the other two forms are CM Hida families. The big diagonal class in the triple-product representation is specialized in the first variable (§5.1), restricted to the diagonal in the other two variables, projected to the psi_E anticyclotomic summand, and specialized at its augmentation (Definition 6.1.2). This yields kappa_p. In the central-vanishing case it lies in the fine Selmer kernel: one strict CM local condition comes from the balanced group, and the other restriction vanishes by the reciprocity law in Lemma 6.1.3. Under the CM identification this gives L(kappa_p)=0.

For the auxiliary characters satisfying the hypotheses of Theorem B (including nonvanishings and regularity conditions, not arbitrary triples), Theorem 6.3.1 proves:

* kappa_p != 0 implies dim S=2;
* when dim S=2, kappa_p != 0 if and only if L is nonzero.

If P in E(Q) has infinite order, L(P) is nonzero, because the local elliptic logarithm has torsion kernel. Thus if dim S=2 and P is known, F is a line and kappa_p spans it. The exact Kummer sequence identifies S/W with (T_p Sha(E/Q)) tensor Q_p. The missing arrow is not the cohomological projection or the nonvanishing of kappa_p; it is membership kappa_p in W.

Geometric interpolation does not itself provide this arrow: classical specializations involve varying triple-product representations, whereas the weight-(2,1,1) class is obtained by specialization of a p-adic family. A map of Galois representations is not automatically an algebraic correspondence taking a cycle to a divisor on the fixed elliptic curve. Likewise, taking a p-adic limit of cycle classes in varying representations does not show convergence of global point classes in the fixed representation V. One must construct that comparison, not assume it. Compare Darmon–Rotger's stronger rational-structure prediction in *Elliptic curves of rank two and generalised Kato classes*, https://doi.org/10.1186/s40687-016-0074-9.

## 2. Fine-line obstruction to an algebraic-coefficient realization

**Proposition.** Let E/Q be any elliptic curve and P_1,...,P_r in E(Q) linearly independent modulo torsion. Fix an embedding of the algebraic numbers into C_p. With a nonzero invariant differential defined over Q, their p-adic elliptic logarithms l_i are linearly independent over the algebraic numbers (inside C_p).

**Proof.** First the P_i are independent over End^0(E_overlineQ), modulo torsion. For a non-CM curve this is just the assumed Q-independence. For CM, write a putative endomorphism relation with coefficients in the imaginary quadratic endomorphism field. Complex conjugation fixes the P_i and acts on the coefficients by the nontrivial automorphism. Adding and subtracting the conjugate relation separates its rational and imaginary components. Multiplication by a nonzero CM endomorphism is invertible up to isogeny, so both resulting rational relations vanish, forcing every original coefficient to be zero.

Suppose sum a_i l_i=0 for algebraic a_i not all zero. In the Lie algebra of A=E^r this gives a proper hyperplane defined over the algebraic numbers containing the logarithm of the algebraic point (P_1,...,P_r). Apply the p-adic analytic subgroup theorem. It supplies a proper algebraic subgroup B of A containing the point (or a positive multiple in its identity component). The connected component B^0 is a proper abelian subvariety; by Poincare reducibility there is a nonzero homomorphism A -> E annihilating B^0. Indeed a complementary nonzero abelian subvariety of a power of E has E as a simple isogeny factor. This homomorphism gives a nontrivial endomorphism relation among the P_i modulo torsion, a contradiction. This proves linear, not algebraic, independence.

Reference for the precise analytic subgroup theorem: Theorem 3.1 in *A refined non-vanishing of the p-adic logarithm of a rational point on an abelian variety*, https://doi.org/10.1007/s40316-026-00278-x; also Fuchs–Pham, https://doi.org/10.3336/gm.51.2.04.

**Corollaries.**

1. A nonzero fine class cannot be the Kummer class of a single global point, even multiplied by an arbitrary nonzero p-adic scalar.
2. After scalar extension to C_p and Kummer embedding, the fine kernel intersects the algebraic-coefficient Mordell–Weil space trivially. A nonzero fine class of global-point origin is not even proportional to a vector with algebraic coordinates in a rational Mordell–Weil basis.
3. When P,Q are independent rational points and dim S=2, the fine line is exactly Q_p (l_Q P - l_P Q). Its projective coefficient ratio -l_P/l_Q is transcendental over Q by the proposition. This formula is conditional on the existence of the two points; it cannot manufacture Q from P.
4. The same obstruction applies after restriction to a finite number field H if the restricted class is a p-adic scalar times a finite sum of Kummer classes of H-rational points with algebraic coefficients. Corestriction traces the points into E(Q), and cor res = [H:Q] times identity. Dividing by the nonzero scalar and degree gives an algebraic-coefficient vector over Q in the fine line, hence zero. A general finite Q_p-linear combination need not have algebraic coefficients and is NOT excluded.

In particular, an attempted single divisor trace with a single scalar normalization, or an algebraic-coefficient combination of finitely many such traces, cannot yield the nonzero fine Kato class. Several independent p-adic periods or a genuine p-adic limit are not excluded. This is consistent with the known refined rank-two predictions involving p-adic logarithms, and does not rule out geometric origin in general.

## 3. Quantitative descent from varying extensions

The finite-extension lemma in stage 01 concerned a fixed class over a fixed extension, with rational p-adic coefficients. The following criterion applies even to different fields at different precisions.

Let k be a number field, E/k an elliptic curve, and p any prime. Put S_Z = inverse limit over m of Sel_{p^m}(E/k), with transition maps induced by multiplication by p on torsion. Choose an integral lift z=(z_m) of a rational p-adic Selmer class after multiplying by a power of p if necessary. The compatible images xi_m of z_m in Sha(E/k)[p^m] define tau in T_p Sha(E/k). The exact inverse-limit Kummer sequence is

0 -> E(k) completed at p -> S_Z -> T_p Sha(E/k) -> 0.

Surjectivity at the inverse limit follows from the surjective transition maps on E(k)/p^m E(k) (the Mittag–Leffler condition); finite-level Kummer sequences are exact. The Tate module is torsion-free, so the rational class has global point origin precisely when tau=0.

**Proposition (degree/defect criterion).** Suppose along some unbounded sequence of positive integers m there are finite extensions H_m/k and nonnegative integers b_m such that

p^{b_m} res_{H_m/k}(xi_m)=0.

Write a_m=v_p([H_m:k]). If m-a_m-b_m is unbounded above along this sequence, then tau=0.

The case b_m=0 means the restricted finite Selmer class z_m is the Kummer image of a global point modulo p^m over H_m. The general case allows an error whose image in Sha is killed by p^{b_m}.

**Proof.** Restriction and corestriction act on locally trivial classes, and their composition is multiplication by the degree. Hence p^{b_m}[H_m:k] xi_m=0. As xi_m is p-primary and the prime-to-p part of the degree acts invertibly, p^{a_m+b_m}xi_m=0.

If tau != 0, let j be the least index with xi_j != 0. Then xi_j has exact order p. For m>=j, compatibility gives p^{m-j}xi_m=xi_j and p^{m-j+1}xi_m=0. Therefore the exact order of xi_m is p^{m-j+1}. In particular a_m+b_m >= m-j+1, or m-a_m-b_m <= j-1, a contradiction. Thus tau=0.

This is an asymptotic statement about a coherent class and the cost of realizing it. A common fixed finite extension with bounded defect suffices. So does a varying extension with a_m <= (1-epsilon)m + O(1) and bounded b_m for fixed epsilon>0. A bound a_m<=m alone does not suffice.

**Sharp form in terms of actual genus-one torsors.** Let C_m represent xi_m. Its period equals its index because it is everywhere locally soluble over a number field (Cassels' period-index theorem). An effective k-rational divisor of degree equal to that index exists: take a rational divisor of the index degree using integer combinations of closed points, and use Riemann–Roch in genus one. Every closed-point degree is a multiple of the index, so the divisor must itself be one closed point of that degree. In particular the minimum degree of a finite field over which C_m has a point equals the period.

If tau is nonzero and j is as above, this minimum degree is exactly p^{m-j+1} for m>=j. If tau=0 it is 1 at every level. Thus the asymptotic p-adic slope of these minimal degrees is exactly 1 for a nonzero Tate-module obstruction and 0 for zero obstruction. The criterion has no hidden assumption of finiteness of Sha. A possible nonzero coherent Sha class would have a splitting field at every finite level, of precisely the critical degree growth. We do not exhibit such an actual elliptic curve or such a nonzero Tate-module class.

Reference: Clark–Sharif, *Period, index and potential, III*, Algebra & Number Theory 4 (2010), §3.7, https://msp.org/ant/2010/4-2/ant-v4-n2-p.pdf, citing Cassels' theorem for locally soluble genus-one torsors.

## 4. A geometric target for the particular Kato class

There are now two precise sufficient routes, neither proved by the cited construction.

**Route A (norm, not just restriction).** Over the CM field K the projected diagonal Iwasawa class belongs to cohomology for the one-dimensional CM constituent T_psi twisted by the universal anticyclotomic character. After fixing the coefficient lattice and clearing any fixed p-power denominator, use Iwasawa Shapiro to express it by a corestriction-compatible family c_i in H^1(K_i,T_psi) at finite layers of the anticyclotomic extension. The character exponent c-1 is -2 on this pro-p anticyclotomic direction, a unit for odd p; a change of generator does not affect the augmentation. The specialization at augmentation is the bottom class c_0 (up to the fixed normalization), corresponding to kappa_p under the CM identification.

Write e_psi for the CM idempotent on V restricted to G_K, extending coefficients to a finite p-adic field when needed. It acts on the Kummer image of E(K_i) tensor Q_p because the CM endomorphisms are defined over K. If for even one i the finite-layer class c_i in rational cohomology is in e_psi of this global-point space, then its corestriction c_0 lies in the corresponding global-point space over K. Corestriction commutes with the idempotent. Taking its complex-conjugate component gives the restriction of kappa_p in the full global Kummer space over K; the trace from K to Q and division by 2 then give kappa_p in W. Extending coefficients causes no issue: membership in a vector subspace descends by faithful scalar extension.

This is a norm criterion, so there is no growing loss of precision for exact norm equality. It is not the assertion that c_i is of rational origin; the balanced/reversed Selmer condition alone does not imply it. In particular replacing these c_i by classical higher-weight diagonal specializations without an explicit comparison in the same fixed Galois representation would be invalid.

**Route B (finite-level comparison).** Directly at the weight-one target, for the integral lift z of kappa_p, construct fields H_m and global-point approximations of res(z_m), with error b_m as in §3, and prove that m-v_p([H_m:Q])-b_m tends to infinity along a subsequence. It is enough to find a tower with controlled degree growth; there is no need to identify the two global generators at each precision. The hard input is an actual arithmetic-geometric construction satisfying that comparison. A field in which a diagonal cycle exists is not automatically a splitting field for xi_m; one must show the cohomological relation.

In either route, under Theorem 6.3.1's hypotheses and dim S=2 with one nontorsion rational point, the resulting nonzero fine global-point class is independent of that point. Then rank E(Q)=2. This would give the algebraic rank-two converse in that setting. The separate complex analytic assertion L''(E,1)!=0 for every member, the cases without the required localization hypothesis, and full BSD remain open.

## 5. Next stage: test the norm-realization route, not a new census

Study the finite-level diagonal cycles before specialization (references [BSV22] and [DR22] in Castella §5.1). Track the geometric cycle, CM projection, coefficient representation, and pushforward/norm maps. Look for an actual correspondence or congruence in the fixed CM component that realizes c_i in global point cohomology, or a proof that a simple comparison is obstructed. If a p-adic approximation is proposed instead, record its precision, denominators, and field degrees; §3 gives the precise inequality it must meet. Do not equate geometric origin at a varying weight with global-point origin at the target.

The new statements in this note are consequences of cited theorems, Kummer exactness, and elementary restriction/corestriction; they are not claimed as new published mathematics. The proofs are written out, not machine-verified. No new code suite or new empirical data is claimed.
