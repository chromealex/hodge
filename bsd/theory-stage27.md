# BSD theory stage 27 — coefficient-specialization obstruction and exact finite-congruence budget

## Research decision and scope

Continue theory-stage26.md at 1706a554. No point search, Katz evaluation or conductor factorization. The question is whether the geometric diagonal cycles at classical weights can be transported directly to the fixed elliptic-curve representation at weight one. We prove a precise obstruction to such a direct rational correspondence, determine all finite-level coefficient homomorphisms and their exact precision/field-degree tradeoff, and identify the integral lifting obstruction of those homomorphisms. These are structural deductions, not a rank-two converse. No new rational point, global Kummer identity or proof of BSD is claimed.

Work with the CM curves E_n and K=Q(i) as before, p>=5 split and good ordinary. Let O be the ring of integers of a finite p-adic coefficient extension, T=T_{psi_E} the chosen free rank-one O CM lattice (after extending coefficients if needed), V=T[1/p]. Fix admissible auxiliary ray class characters from Castella's construction. Assume the hypotheses of stage26 only when identifying the bottom class kappa with a nonzero fine Selmer class. The coefficient obstructions themselves do not assume rank or Sha finiteness.

## 1. Check the actual geometry and the weight parameter

Primary sources used in this stage:

- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://web.math.ucsb.edu/~castella/Kato-Schoen.pdf, revision dated February 13, 2026 on its first page, also https://arxiv.org/abs/2204.09608. Read Section 3.1 (3.1)-(3.2), Section 3.2 and Sections 5.1, 6.1 and 6.3. Visually inspected PDF pages 19, 22 and 24 (zero-based indices 18,21,23), including Definition 6.1.2 and Theorem 6.3.1. The theorem numbering differs between revisions; these numbers refer to the author's February version. No reliance on a later unverified version.
- M. Bertolini, M. A. Seveso, R. Venerucci, Reciprocity laws for balanced diagonal classes, Astérisque 434 (2022), 77–174, DOI 10.24033/ast.1176, https://air.unimi.it/handle/2434/946453. Checked the published abstract: balanced geometric Abel–Jacobi classes are interpolated in varying representations, including limits at unbalanced weights. Castella §5.1 explicitly identifies BSV §8.1 as the source of the big diagonal class and test-vector map. The full BSV motivic construction was not independently reconstructed in this stage.
- H. Darmon and V. Rotger, p-adic families of diagonal cycles, arXiv:2207.01314, https://arxiv.org/abs/2207.01314; Elliptic curves of rank two and generalised Kato classes, Res. Math. Sci. 3 (2016), 27, https://doi.org/10.1186/s40687-016-0074-9. Their construction and rational-point conjecture motivate the question but do not prove the missing rational-origin statement for the twisted variant in Castella.
- Castella–Hsieh, On the nonvanishing of generalised Kato classes for elliptic curves of rank 2, Forum Math. Sigma 10 (2022), (article accessible at https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-nonvanishing-of-generalised-kato-classes-for-elliptic-curves-of-rank-2/72ED842AB428A7ED619B1B84287A6864). In particular (1.5) and §3.4 distinguish the interpolation of classes from the maps on Galois representations. This is a related construction, not a substitute for Castella's CM projection.

Castella's (5.1) comes from the big diagonal class in the triple tensor representation after specialization of the first factor and the test-vector projection. Definition 6.1.2 then restricts the two remaining weights to the diagonal and selects the second CM summand. In this summand the coefficient lattice is, in a parameter centered at weight one,

    T_A = T tensor O[[U]](Theta_U),   A=O[[U]],

where Theta_U is the varying anticyclotomic character given by Psi^{c-1}. At U=0 it is trivial. The bottom cohomology class is the specialization of a class with reversed local conditions, not a Chow class on E already known to be a divisor. The fine condition at the bottom follows from Lemma 6.1.3 and the zero local condition already in the reversed group; Theorem 6.3.1 gives nonvanishing under the assumptions in stage26.

Care is required about coordinates: §3.1 uses raw Hida family variables with classical weight k at S_i=u^k-1, u=1+p. The exponent in (5.1) is parametrized by W_1=u^(-1)((1+S_1)(1+S_2))^(1/2)-1. Along the diagonal S_1=S_2=u^k-1 this is u^(k-1)-1. We denote the shifted augmentation parameter by U, to avoid treating the unshifted Hida weight-one point as S_i=0. Section 6 specializes the centered anticyclotomic coefficient. Our argument uses only this explicitly centered character, and is insensitive to replacing a generator by a unit power or inverting it.

Let Gamma=Gal(K_ac/K)~=Z_p. From §3.1 and the ray class description for K=Q(i), the principal local units at the two split primes give the two Z_p factors, and conjugation swaps them. Their difference is a surjection to the anticyclotomic direction; the possible factor 2 under a different choice of anticyclotomic generator is a p-unit. Accordingly write

    Theta_a(g) = u^(a*t(g)), a=k-1,

with t:G_K->Z_p a continuous surjective homomorphism, after incorporating the c-1 sign and unit in t. The exponent is taken in the p-adic principal unit group. For every equal classical weight k>1 the selected summand is V_a=V tensor Theta_a. This applies to the actual selected CM summand, not necessarily every other direct summand of the triple tensor. We do not assert that every k>1 is a permitted classical weight of the Hida branch; the formula applies to the permitted ones.

## 2. No direct characteristic-zero transfer of the selected summand

**Proposition 1.** If a is a nonzero integer (more generally a nonzero element of Z_p), then for every finite number field L/K,

    Hom_{G_L}(V tensor Theta_a,V)=0.

This is also true after any finite coefficient extension.

Proof. The image t(G_L) is an open subgroup p^e Z_p of Z_p; the index is finite because G_L is an open subgroup of G_K. Choose g in G_L with t(g)=p^e. A homomorphism of rank-one coefficient vector spaces is multiplication by a scalar c. Equivariance for g implies (Theta_a(g)-1)c=0 after cancelling the nonzero action of T. The principal unit u^(a p^e) is not one: the p-adic logarithm is injective on 1+pZ_p and a p^e log(u) is nonzero. Hence c=0. The coefficient extension does not alter this reasoning.

Consequently any algebraic correspondence whose realization would transfer the chosen higher-weight summand directly to the same fixed CM component of E induces the zero map there, even after a finite base change. This uses only Galois equivariance of étale realization. It does NOT prove that every possible correspondence using other motives, changing representations, torsion coefficients or a nontrivial family is zero. In particular it does not exclude taking limits of cohomology classes along a family, as the original construction does. It excludes the direct rational correspondence proposed as one possible route at the end of stage26.

## 3. Exact finite-coefficient homomorphism theorem

Set T_a=T tensor Theta_a. Write e=e_L for the index exponent of t(G_L), and r=1+v_p(a)+e. For a!=0, elementary p-adic logarithm/exponential valuations give

    min_{g in G_L} v_p(Theta_a(g)-1)=r.

The lower bound holds for every g since t(g) is divisible by p^e; equality is attained at t(g)=p^e. The equality uses p odd and v_p(log(1+p))=1. The result remains valid if t is changed by a p-adic unit.

**Proposition 2.** For every integer m>=1, the set of coefficient homomorphisms

    Hom_{G_L}(T_a/p^m T_a,T/p^m T)

is, after identifying both free rank-one O/p^m modules by their bases, exactly the ideal

    p^max(0,m-r) O / p^m O.

Proof. A scalar c gives an equivariant homomorphism if and only if (Theta_a(g)-1)c is zero mod p^m for all g. The ideal generated by all Theta_a(g)-1 is precisely p^r O by the valuation equality. The displayed annihilator ideal in O/p^m follows. No assumption of O being unramified is needed: the generators of this particular character-difference ideal have integer p-adic valuations. In particular a unit scalar, and hence an isomorphism of the two rank-one modules, exists if and only if m<=r. If m>r, every possible image is killed by p^r; no better scalar map is possible.

This is a full characterization, not just an upper bound or a finite numerical check. It applies uniformly to every permitted higher weight and every finite extension of K. It says nothing about whether an allowed coefficient map carries a geometric cycle to a global Kummer class.

At the base K, e=0. Thus a primitive comparison mod p^m at a classical weight k requires v_p(k-1)>=m-1. Such weights can indeed be chosen in the appropriate arithmetic progression, with no growing field extension. This is an allowed cohomological route: the theorem does NOT obstruct Hida interpolation itself. It is the geometric/Kummer compatibility of those finite comparisons that remains to be constructed.

## 4. Exact tradeoff with corestriction descent

For arbitrary finite L/K, the index [Z_p:t(G_L)]=p^e divides [L:K]. Indeed t^{-1}(t(G_L)) is an intermediate open subgroup containing G_L, and its index in G_K is p^e. Equivalently L contains the degree-p^e layer of K_ac. Thus e<=v_p([L:K]).

Combine this with Proposition 2: if a fixed nonzero weight difference a is to admit a primitive coefficient comparison mod p^m by base change alone, the necessary inequality is

    v_p([L:K]) >= e >= m-1-v_p(a).

Stage02's degree/defect criterion for proving global Kummer origin requires m-v_p([L:K])-b_m to be unbounded, where b_m>=0 is the permitted defect in the Sha image. But for a fixed a the left side is at most 1+v_p(a). It cannot satisfy that criterion by using a primitive coefficient identification at that fixed weight. This closes a specific shortcut: untwisting a fixed higher weight by moving to larger fields and then simply using the degree estimate of restriction/corestriction.

This is a limitation of that degree criterion, not a proof that no sharper descent argument could work in a particular field tower. Stage19's possible improved capitulation bound, if its actual hypotheses are verified, is not replaced by this calculation. Nor do we equate existence of an equivariant coefficient map with the required Kummer comparison. The conclusion also does not rule out using weights a_m with v_p(a_m) growing with m. For those weights the coefficient budget can be adequate already over K.

## 5. Finite-order specializations are not a dense sequence approaching augmentation

There is a second tempting route: take nontrivial finite characters chi of the same anticyclotomic direction at weight one, use the field over which chi becomes trivial, and try to recover the base class from their point classes.

For chi of exact order p^s, s>=1, and a generator gamma, the p-adic valuation of chi(gamma)-1 is 1/((p-1)p^(s-1)), by the Eisenstein property of the cyclotomic polynomial after translation. It is strictly less than one for p>=5, and decreases with s. Therefore nontrivial finite p-power characters do not converge to the trivial character in the p-adic topology of the open weight disk, even though they are useful for determining a bounded Iwasawa series by separate arguments. Over a coefficient field containing their values, the ideal of differences is generated by chi(gamma)-1, and the same scalar-homomorphism proof shows that there is no primitive coefficient identification with T modulo p^m at the base for any integer m>=1. Every such mod-p^m homomorphism has image killed by p. This uses divisibility in the coefficient DVR rather than the integer r of Proposition 2.

One can trivialize chi on the finite cyclic extension L/K cut out by chi. But a characteristic-zero trace of an untwisted chi-specialized class cannot give the base class. Explicitly, let z_chi belong to H^1(K,V tensor chi). After restriction to L and choosing a nonzero basis for the trivialized character, obtain w in H^1(L,V). Because restriction of z_chi is Galois invariant with its original twisted action, the action of Gal(L/K) on w is the inverse chi character. Hence

    res_{L/K} cor_{L/K}(w) = sum_g g w = (sum_g chi(g)^(-1)) w = 0.

Restriction over a finite extension is injective on rational cohomology, since cor res=[L:K] is invertible in Q_p. Therefore cor(w)=0. The conclusion holds even if w is a genuine Kummer class over L. A nontrivial character component cannot be used in place of the trivial specialization by ordinary tracing. This does not exclude derived identities involving several components or finite-precision cancellation; such an identity must be demonstrated, not assumed.

## 6. What a finite-level comparison would have to add: its lifting obstruction

A nonzero homomorphism from Proposition 2 is necessarily nonliftable as an equivariant integral coefficient homomorphism at a fixed nonzero weight: Proposition 1 would force every such lift to vanish. This statement can be sharpened cohomologically.

Let C=Hom_O(T_a,T), with G_L acting by the ratio character Theta_a^(-1). It is free of rank one. The short exact sequence

    0 -> C --p^m--> C -> C/p^m C -> 0

gives

    delta: H^0(L,C/p^m C) ~= H^1(L,C)[p^m],

because H^0(L,C)=0 by Proposition 1. For a finite coefficient homomorphism represented by a scalar c mod p^m, choose an arbitrary integral lift c_tilde. The connecting cocycle is explicitly

    delta(c)(g) = (Theta_a(g)^(-1)-1)*c_tilde/p^m.

It is integral precisely because the finite map is equivariant. This identifies the obstruction to lifting it. A nonzero finite map has nonzero connecting class, even in the case where the finite map is an isomorphism. It is therefore not the reduction of an ordinary rational algebraic correspondence acting on these rank-one components. A genuine geometric finite-coefficient comparison would need additional structure, e.g. a torsion construction, a family at the target, or a mechanism that does not factor through such a lift.

There is also a necessary cohomological compatibility for comparing classes, distinct from global Kummer origin. If z_a is an integral H^1(L,T_a) class and c is the finite coefficient map, then the Bockstein of c_*(z_a mod p^m) in H^2(L,T) is the contracted cup product delta(c) cup z_a. To see it, lift c to the 0-cochain c_tilde in C and z_a to a cocycle; the cochain differential of c_tilde cup z_a equals d(c_tilde) cup z_a, since dz_a=0. Divide by p^m to obtain the displayed connecting class. Hence agreement with the reduction of a bottom integral class forces this cup product to vanish. Such vanishing, even when it follows automatically from interpolation of a common family, proves only liftability into integral cohomology, NOT membership in the global Kummer image. The latter is the smaller lattice singled out in stage26.

## 7. A precise remaining geometric construction

The balanced classical diagonal classes have an algebraic origin in varying motives. The calculation above excludes a direct fixed-weight rational transfer to the selected bottom CM lattice, and excludes unweighted traces of nontrivial finite character specializations. It leaves one concrete path with a sufficient precision budget:

1. Choose permitted equal weights k_m>1 with v_p(k_m-1)>=m-1. Use the actual big class and its integral coefficient projection, with one common fixed normalization; do not silently assume all test-vector denominators are bounded unless this is checked.
2. Use the finite equivariant identification of the selected lattices modulo p^m, available already over K.
3. Construct a geometric operation on the finite-coefficient diagonal cycle or a target-weight family giving a global point class in E(L_m)/p^m, and prove that its projected Kummer image is the finite specialization after the allowed defect. The identification in step 2 alone proves only a comparison in H^1; an étale Abel–Jacobi class is not automatically a point class.
4. Prove the degree/defect bound from stage02 or an independently justified tower substitute. This would give rational origin of the nonzero fine class, hence rank two under stage26's assumptions.

No step 3 construction is supplied by the cited interpolation theorem. The actual next research target is the finite-coefficient cycle-level comparison, or a different independent method excluding the divisible Sha direction. In particular do not continue computing elliptic-unit residues, Katz coefficients, or point counts merely to produce more evidence. If a geometric comparison requires a conjecture equivalent to BSD, flag it as an unproved assumption. No original mathematical priority is asserted.

## Handoff

New proved statements in this note: characteristic-zero Hom vanishing for the selected varying CM component over every finite extension; exact mod-p^m Hom ideal and the resulting fixed-weight degree/precision obstruction; the finite-character trace-zero statement and explicit connecting-class obstruction. These are written elementary proofs with the indicated source-based identification of the CM component, not a formal proof-assistant verification. We have not constructed a finite-coefficient motivic comparison, checked all geometric normalizations in BSV, or proved global origin of kappa. No computations or test counts are claimed. BSD remains open.
