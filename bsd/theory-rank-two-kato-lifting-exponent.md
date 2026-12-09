# BSD — the cyclotomic lifting exponent at every prime

Continuation of theory-rank-two-signed-pole-quantitative-obstruction.md at feb2bda4. We return to the actual arithmetic p-converse, rather than extend signed-zero estimates. We localize the proved rational CM main conjecture of Kato at its central arithmetic specialization and derive a precise filtration measuring the missing higher-order specialization information. In particular the statement applies at p=2 and at good supersingular primes, without an ordinary p-adic height. It is not a rank-two complex converse.

## 1. Source scope

Ashay A. Burungale and Ye Tian, A rank zero p-converse to a theorem of Gross–Zagier, Kolyvagin and Rubin, Annals of Mathematics 203 (2026), 1–13, DOI 10.4007/annals.2026.203.1.1, https://annals.math.princeton.edu/2026/203-1/p01 . The publisher abstract was checked. The actual preprint HTML at https://arxiv.org/html/2506.03465v1 was inspected at Theorems 2.3, 2.4, 2.6 and 3.1 and the proof of 3.1. Theorem 2.6 establishes the equality of characteristic ideals of rational Iwasawa H^2 and the quotient of rational Iwasawa H^1 by the Beilinson–Kato submodule for CM newforms, for any prime p. Theorem 3.1 concerns vanishing of the Bloch–Kato group, not rank two. Its proof uses disappearance of H^2 at the central specialization. No integral main conjecture at p=2 or at nonsplit primes is imported.

The actual abstract of F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608, was also checked: it relates generalized Kato classes to Selmer dimension and nonzero localization under its stated ordinary hypotheses. It is not a complex rank-two converse. The abstract of Calonge Fabregat, https://arxiv.org/abs/2611.09192, still describes the real/p-adic quotient comparison as conjectural. We do not apply that preprint's auxiliary-field theorem here. No PDF was analyzed, and no full independent proof audit or priority claim is made.

## 2. Rational local/global cohomology

Let E/Q be a rational CM elliptic curve with rank E(Q)>0, p ANY prime, and V=V_p E in the self-dual Tate-module convention. Put S_p=Sel(Q,V), the rational compact classical Selmer group (the usual Bloch–Kato group for an elliptic curve); write c=dim_Qp S_p. Its dimension equals the corank of the discrete primary Selmer group. No assumption on the complex rank or full Sha is made.

Let S be a finite set containing p, all bad primes and the real place. Write C_0=R Gamma(G_(Q,S),V) and W=H^1(C_0). The rational local cohomology H^i(Q_l,V) vanishes for l!=p and i=0,1,2. Indeed the local torsion subgroup of the elliptic point group is finite, so H^0(Q_l,V)=0. The Weil pairing identifies V with V^*(1), giving H^2=0 by Tate local duality. The local Euler characteristic away from p is zero, giving H^1=0. At the real place higher rational cohomology vanishes by averaging, including when p=2 since 2 is invertible in Q_2.

At p the same torsion and duality facts give H^0=H^2=0, and the local Euler characteristic gives dim H^1(Q_p,V)=2. The rational Kummer image U=E(Q_p) completed at p and tensored with Q_p has dimension 1, by the local formal logarithm on a sufficiently small open subgroup. It is its own annihilator for the local Tate pairing (the standard self-duality of the local Kummer condition for an elliptic curve).

The localization image of W is isotropic for that pairing, by global reciprocity for the cup product and Weil pairing: all the other local terms vanish, including the archimedean one. As E(Q) has a nontorsion rational point, the localization image contains a nonzero vector in U. To justify nonvanishing, the map to the local group tensored with Q_p is injective on each nontorsion cyclic subgroup: the local point group has an open formal subgroup with injective logarithm and finite quotient, and its rationalized logarithm has torsion kernel. Thus a nontorsion rational point cannot map to zero. Since U is its own annihilator, the full image of W is exactly U. The finite local conditions away from p impose no rational restriction and the condition at p is now automatic. Consequently
    W = S_p,
    image(loc_p:W -> H^1(Q_p,V))=U,
    dim ker(loc_p)=c-1.
This argument uses no good-reduction assumption at p. The rational Poitou–Tate sequence also identifies H^2(C_0) with the Q_p-linear dual of ker(loc_p), since V is self-dual, the local H^2 groups vanish, and the dual of localization has cokernel the dual of its kernel. Thus dim H^2(C_0)=c-1. Equivalently the global Euler characteristic is -1. We use only the standard global reciprocity, local/global Tate duality and Kummer exact sequences, not a new local Selmer theorem.

## 3. Central DVR and the exact Kato order

Let Gamma be the Z_p part of the cyclotomic Galois group and select the component at the arithmetic specialization for V, after the appropriate Tate twist. In the notation of Burungale–Tian this is the specialization in the proof of Theorem 3.1, for weight k=2, with character sigma_u -> u^(-1) in the untwisted modular-form representation convention. After twisting and taking that component, write Lambda_Q=Z_p[[Gamma]][1/p], t=gamma-1, and R=(Lambda_Q)_(t). This is a DVR with residue field Q_p. At p=2 take the appropriate component of the order-two finite character group AFTER inverting p; no integral projection by 1/2 is asserted.

Let C be the localized rational Iwasawa cohomology complex in that component, and C_n=C derived-tensor_R R/(t^n), n>=1. We use the usual derived specialization of Iwasawa cohomology (Shapiro with the cyclotomic coefficient module, then its quotient by t^n). In particular C_1 computes C_0 in Section 2; to avoid ambiguity, the subscript 0 there names the BASE cohomology, while n>=1 denotes the thickening parameter here. The exact sequences used below can equally be obtained from the multiplication-by-t^n short exact sequences of cyclotomic coefficient modules. The localization and rationalization are exact. Kato's formulation uses etale cohomology with the Galois sheaf at primes away from p; replacing it locally at (t) by the cohomology with the finite bad primes removed does not change this argument. The local rational correction at a bad prime l!=p is acyclic at the specialization, by the local vanishing in Section 2 (or the localization triangle for the unramified condition). It remains acyclic in all t^n thickenings by the successive quotient filtration with graded pieces V. The derived comparison at (t) follows from this specialization and Nakayama for the finitely generated localized cohomology modules. Thus no extra rational bad-prime summands are silently counted. These are standard rational cohomological specialization facts, not an integral control assertion. The exact specialization used at n=1 is also the one used in the proof of Burungale–Tian Theorem 3.1.

By their Theorem 2.3, M=H^1(C) is free of rank one and A=H^2(C) is a finitely generated torsion R-module. By their Theorem 2.6, the localized submodule Z generated by the Beilinson–Kato elements satisfies
    length_R(M/Z)=length_R(A).
Here the right-hand side is the length at the central prime only. This is precisely the localized statement of the characteristic ideal equality, not a comparison of absolute leading coefficients.

From the multiplication triangle at n=1,
    0 -> M/tM -> H^1(C_1) -> A[t] -> 0.
The middle term is S_p of dimension c by Section 2. Hence dim_Qp A[t]=c-1. Write the elementary divisor decomposition over the DVR
    A ~= direct sum_{j=1}^{c-1} R/(t^(e_j)),   e_j>=1.
The number of summands is exactly c-1 because each contributes one dimension to A[t]. For c=1 this is the zero module and the empty sum is zero. Therefore
    e := ord_t(Z in M) = length_R A = sum_j e_j >= c-1.
In particular for c=2,
    A ~= R/(t^e),   e>=1,   Z=t^e M.
Every Beilinson–Kato element vanishes at the central specialization before division by t. At least one of the generating elements has exact order e, since the nonzero ideal in a DVR generated by all of them has order equal to the minimum of their orders. After dividing such an element by t^e, its specialization in the one-dimensional image M/tM in S_p is nonzero. We make no assertion that an arbitrary choice of a particular normalized zeta element attains the minimum, or that its scalar in this line has been evaluated.

This extends the arithmetic divisibility deduction to the arbitrary-prime CM setting of the cited rational theorem; at ordinary primes related divisibility and derived-class statements already exist. No novelty claim relative to that literature. The proof does not identify this cyclotomic derivative with Castella's generalized Kato class or require them to span the same line.

## 4. Recover every elementary divisor from infinitesimal lifting

For each n>=1 put
    L_n=im[H^1(C_n) -> H^1(C_1)]
under coefficient reduction R/(t^n)->R/(t). These are vector subspaces of S_p, not finite-layer Selmer groups at a finite number field. Their meaning is lifting through infinitesimal cyclotomic deformations, rather than restriction to a deeper field.

The multiplication-by-t^n triangle gives
    0 -> M/t^n M -> H^1(C_n) --delta_n--> A[t^n] -> 0.
The reduction map from C_n to C_1 is induced by the morphism of triangles whose left multiplication map on the original C is t^(n-1) and whose middle map is the identity:
    C --t^n--> C
    |t^(n-1)  |id
    C --t----> C.
Consequently delta_1(reduction(x))=t^(n-1) delta_n(x). The reduction of M/t^n M surjects onto M/tM. The exact image in the quotient S_p/(M/tM)=A[t] is therefore t^(n-1) A[t^n]. For a cyclic summand R/(t^j), this subspace of its t-torsion has dimension one if n<=j and zero if n>j: A[t^n] is t^max(j-n,0) times the summand. It follows that
    dim_Qp L_n = 1 + #{j: e_j>=n},
    L_1=S_p,  L_(n+1) subset L_n,  intersection_n L_n=M/tM.
In particular
    e= sum_{n>=1}(dim L_n-1).
This exact equality also follows by counting the boxes of the elementary-divisor diagram. The sum is finite because A is torsion over a DVR. It identifies exactly the arithmetic information lost by merely knowing the base Selmer dimension. The finite-dimensional ranks at all thickening levels determine every e_j, not only their sum.

In the desired c=2 case there is a single exponent:
    dim L_n=2 for 1<=n<=e,
    dim L_n=1 for n>=e+1.
Hence e is exactly the largest n at which every rational Selmer vector lifts through C_n. In particular the first divided Beilinson–Kato element can be nonzero at the base precisely when e=1 (choose an element attaining the minimal order), or equivalently not every vector in S_p lifts to C_2.

The first Bockstein map beta:H^1(C_1)->H^2(C_1), defined by the exact coefficient sequence with middle module R/(t^2), is red composed with delta_1. Indeed lift a cocycle to C, apply its differential and divide by t, then reduce modulo t. The map A/tA->H^2(C_1) is injective by the same multiplication triangle. Thus for c=2 beta has rank one exactly when e=1, and is zero if e>1, because A[t] is generated by t^(e-1) in R/(t^e). Its kernel equals L_2, either the specialization line or all S_p. This is a precise first-order obstruction criterion without ordinary-reduction assumptions. No comparison of this Bockstein map to a real height is asserted.

## 5. Application and the remaining p-converse input

The previously certified algebraic-rank-two congruent-number fixtures with trivial 2-primary Sha (for example E34 and E210, and the four-vertex square in ab18c634 as audited in the preceding work) have c=2 at p=2 by the compact Kummer sequence. For each such fixture, including the dyadic case of additive reduction, the localized rational module in Section 3 is cyclic and all the filtration identities in Section 4 apply. At any good supersingular prime with c=2 and positive algebraic rank they apply as well, but we have not certified c=2 at a new supersingular prime in this turn. No actual dyadic exponent e or higher-level infinitesimal cohomology was calculated. This is an application of an unconditional rational CM main-conjecture theorem, not an application of ordinary interpolation at a bad prime or of the recent anticyclotomic preprint.

The proof of Burungale–Tian Theorem 3.1 in rank zero uses A=0 and the fact that its specialized zeta element has localization OUTSIDE the finite local condition. Kato's explicit reciprocity then gives a nonzero central complex L-value. In the present positive-rank situation, the rational localization image of the entire global H^1 is the finite local condition U. Therefore even the leading divided Kato element, which is an actual nonzero Selmer vector for a minimal-order choice, lies in the finite condition at p. Its dual exponential vanishes. Simply applying the same rank-zero reciprocity map to the divided class cannot recover a nonzero complex second derivative. A genuinely derived reciprocity statement, or a different argument, is needed.

The strongest result obtained here for c=2 is the exact arithmetic description of the cyclic obstruction module and its lifting threshold. Even if e=1 were proved for all relevant primes and curves, the result would concern the first derived Kato class and the rational Iwasawa module; no known step here relates it to L''(E,1). In particular the order e of the Kato submodule is NOT the analytic order r_an, and this note does not prove r_an=c. The main open problem remains an order-sensitive complex comparison.

## 6. Handoff

- Checked actual publisher and arXiv HTML of Burungale–Tian, including Theorems 2.3, 2.6, 3.1 and the proof of the rank-zero result, plus the actual abstracts of Castella and Calonge Fabregat. Standard local/global Tate duality and rational cyclotomic specialization are used; no integral main conjecture at arbitrary primes or full independent source proof audit claimed.
- Proved the positive-rank localization identity and exact number of elementary divisors at the central DVR. Deduced the divisibility of the Kato submodule and its full infinitesimal lifting filtration, with an exact Bockstein criterion for c=2. No ordinary height or rank-equality hypothesis used.
- Applies to the earlier rank-two fixtures at p=2 using the earlier primary vanishing certificates. No new numerical experiment, explicit dyadic Kato elements, actual exponent computation, full repository suite, CAS or formal proof checker.
- This is a theoretical reduction, not a proof of the needed complex reciprocity formula, rank-defect equality, general rank-two converse, or BSD. No originality claim. Next: to progress beyond the reduction, one needs an independently justified way to calculate the higher Bockstein or its complex analogue, and a theorem connecting that to the actual central derivative; the former alone is not sufficient.
