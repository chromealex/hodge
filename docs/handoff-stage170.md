# HODGE — stages 169–170: Betti numbers, boundary correspondences and an algebraic cohomological spin projector

Base: 25f5dc980b6886775b59718ad2351796e24f73b4 (stage 168).

Scope. Work on a specified smooth projective resolution of the actual elliptic fiber product of stage 58. Determine its full Betti numbers and the boundary contribution in degree three. Construct a rational algebraic correspondence acting as the projector to the four-dimensional interior cohomology. This replaces the need for an abstract motivated projector onto that geometric summand in the coniveau argument. It does NOT prove that its hypothetical level-one Hodge subspace is geometrically supported. The spin/Dwork Hodge and arithmetic comparison remain earlier dependencies; neither Dwork invariant Hodge rank is determined.

## 1. Stage 169: Kodaira fibers and the generic Picard group

Let r be a complex parameter outside 0,1,-1,infinity (the following fixed-fiber geometry in fact only needs r outside 0,1,infinity). Take the relatively minimal smooth elliptic surfaces with section associated to the two equations of docs/spin-operator.md:

    E1(q): y^2=u^3-3u+2-4q,
    E2(q): y^2=u^3+(u+q/27)^2/4.

Pull them back by the automorphisms of the projective base q1=v/(v-1), q2=r/(r-v). Denote the resulting surfaces by S1,S2, their elliptic fibrations by f_i, and the product over P^1_v by Z.

For the minimal Weierstrass invariants c4,c6,Delta (Delta=16 times the cubic discriminant), the exact valuations at q=0,1,infinity are:

| curve | q=0 | q=1 | infinity |
|---|---|---|---|
| E1 | (0,0,1) | (0,0,1) | (4,5,10) |
| E2 | (0,0,3) | (0,0,1) | (3,4,8) |

For infinity write s=1/q, rescale u=s^(-2)u', y=s^(-3)y'; c4,c6,Delta are multiplied by s^4,s^6,s^12 respectively. The resulting models are minimal since the discriminant valuation is less than 12; at the two finite bad points c4 is a unit. The discriminant polynomials have no other finite zeros. Kodaira's classification in characteristic zero gives E1 fibers I1,I1,II*, and E2 fibers I3,I1,IV*. The component graphs at the additive fibers are affine E8 and affine E6. The line bundles of the minimal Weierstrass models have degree one (the discriminant divisor has degree 12), equivalently R^1(f_i)_* O=O(-1), while (f_i)_* O=O. These facts use the standard elliptic surface formula for the fundamental line bundle, also see the HTML exposition Moduli of elliptic surfaces of Kodaira dimension one fibered over rational curves, DOI 10.1016/j.aim.2026.110942, section 3.

For each surface Leray gives h^1(O)=h^2(O)=0; the Euler number is 12 by the sum of the Kodaira fiber Euler numbers. Hence b2=10 and all H^2 is of type (1,1). The canonical bundle formula gives K_S=f^*O(-1) and the standard Castelnuovo criterion also identifies these as rational surfaces. Shioda-Tate now gives Mordell-Weil ranks zero: the root ranks are 8 for E1 (E8), and 2+6=8 for E2 (A2 plus E6). This remains true after the indicated base automorphisms, with function field K=C(v). For the formula see the accessible HTML article Rational surfaces with a non-arithmetic automorphism group, DOI 10.1112/blms.13175, Theorem 3.6. We need only the ranks, not torsion classifications.

The two generic elliptic curves are not isogenous over an algebraic closure of K. At v=1 the first curve has II* reduction, whose monodromy is finite and nontrivial, whereas the second is smooth. Finite monodromy alone is not enough to rule out an isogeny over an algebraic extension. Instead argue by the j-invariants or the monodromy at all places plus the following finite-monodromy distinction over K: an isogeny over K would identify the two rational local systems at v=1, impossible. To exclude an isogeny over an algebraic extension, both curves have nonconstant j (poles at the two common multiplicative places), and the K-rational monodromies around v=1 and r give a sharper argument. The rational H^1 local systems of the factors are absolutely irreducible (their Gauss systems, stage 58) and Zariski dense in SL2; their connected monodromy stays SL2 on every finite cover. If an isogeny existed over a finite extension, it would give a nonzero intertwiner between their rational H^1 systems on the corresponding finite cover of the common smooth open. Pass to a normal finite cover. Its space of intertwiners has dimension one by irreducibility; the full group acts on this line by a finite character. Thus the original two representations differ by a scalar character (choose an invertible intertwiner). Both determinants are one, so this character has square one. At v=1 the first monodromy has eigenvalues exp(+/- pi i/3), while the second is identity. These are not the eigenvalues of +/- identity. Contradiction. The finite monodromy at r would give the analogous contradiction with the order-three eigenvalues. The connected SL2 assertion can also be proved directly: the elliptic Gauss representation is irreducible, contains a nontrivial unipotent, and is contained in SL2; a proper algebraic subgroup with such a unipotent has identity component fixing a line, and its normalizer fixes that line, contradicting irreducibility. All uses here are geometric local-system statements, not arithmetic special-fiber assertions about W.

Consequently Hom(E1,E2) over an algebraic closure of K is zero. For the generic product abelian surface A=E1 times E2 over K, every line bundle decomposes into pullbacks from its two elliptic factors: restrict to the two axes and subtract the pullbacks; the remaining rigidified bundle corresponds by the Picard functor and the theorem of the square to a homomorphism E1 -> Pic^0(E2)=E2. Since this Hom is zero, the rigidified bundle is trivial. This argument works over K with the two rational zero sections (or first over its algebraic closure and descend the trivial bundle by Hilbert 90). For either factor Pic(E_i)(K), in the sense of actual line bundles on the K-curve, is the direct sum of the degree and the K-rational points of its Jacobian, using the zero section. The Mordell-Weil rank zero result therefore implies

    Pic(A) tensor Q = Q^2,

generated by the classes of the two axes. This is a result over the function field; it does not assert that every closed smooth fiber has Neron-Severi rank two.

## 2. A specified projective resolution and full Betti numbers

Choose Y to be the blowup of Z at its four ordinary double points, without any further blowups. At v=0 the two fibers are I1 and I1, and at v=infinity they are I1 and I3. There are respectively one and three pairs of nodes. These are exactly the singularities of Z, with local analytic equation xy=ab (semistable local equations on each surface). Over v=1 and r only one factor is singular, and the fiber product is smooth because the other morphism is smooth there. Blowing up an ordinary double point in a threefold replaces it by a smooth quadric P1 times P1 and is smooth, as checked by the four charts in stage 64. This is the projective blowup, NOT a small resolution; its Betti numbers need not equal those of a small resolution or another compactification.

The resulting reduced special fibers have the following numbers of irreducible surface components:

| base point | original product | exceptional quadrics | total |
|---|---|---:|---:|
| 0 | I1 x I1 | 1 | 2 |
| infinity | I1 x I3 | 3 | 6 |
| 1 | II* x smooth elliptic | 0 | 9 |
| r | smooth elliptic x IV* | 0 | 7 |

The strict transforms retain all original irreducible components. Multiplicities do not enter these component counts. All other fibers are smooth abelian surfaces and irreducible.

We compute H^i(O_Y) without assuming a Calabi-Yau identification for the blowup. Flat base change and the projection formula for Z -> S1 -> P1 give

    R^0 f_* O_Z=O,
    R^1 f_* O_Z=O(-1) direct sum O(-1),
    R^2 f_* O_Z=O(-2),

where f:Z->P1. Indeed for p:Z->S1 the derived direct images are O and f1^*O(-1) in degrees zero and one. The relative dimension-one Leray spectral sequence for f1 and p has no nonzero differentials, and the possible extension in R^1 splits since Ext^1(O(-1),O(-1))=H^1(O)=0. The ordinary double points are rational singularities: the blowup exceptional quadric has normal O(-1,-1), so its successive ideal quotients O(k,k), k>=0, have no higher cohomology, and formal functions gives the vanishing of the higher direct images of O under the blowup. The degree-zero direct image is O_Z by normality. Thus H^i(Y,O)=H^i(Z,O), and the base Leray sequence gives h^1(O_Y)=h^2(O_Y)=0, h^3(O_Y)=1. In particular b1=0, and all H^2 is of type (1,1).

The divisor restriction sequence for Y -> P1 gives a surjection Pic(Y) -> Pic(A): a divisor on the regular generic fiber extends by closure to a Weil divisor on the smooth Y and hence a Cartier divisor. The kernel consists of classes of vertical divisors, because a principal restriction can be subtracted using the same function in the function field of Y. Relations among vertical divisors arise precisely from rational functions in K*: a rational function with zero divisor on the geometrically integral proper generic fiber belongs to K*. Thus the vertical divisor group modulo principal relations has rank 1+sum_v(m_v-1), where m_v is the number of irreducible fiber components. To see the rank, the relation at each v is given by the full fiber with its multiplicities, and all full fibers are equivalent modulo principal divisors of the base. Their classes give one additional independent rank (a nonzero multiple of one fiber is not principal, by degree on the base). Smooth fibers only contribute to that one rank. Combining with the generic Picard calculation gives

    rank Pic(Y)=2+1+(2-1)+(6-1)+(9-1)+(7-1)=23.

Since h^1(O_Y)=h^2(O_Y)=0, the exponential sequence identifies Pic(Y) tensor Q with H^2(Y,Q). Hence b2=23. This is not an estimate obtained from a guessed Picard number.

The Euler characteristic of Z is obtained by integration over the base using the Euler characteristics of the fibers. Smooth abelian surfaces have Euler number zero; products with a smooth elliptic curve also have Euler number zero. At the two common multiplicative fibers the Euler numbers are 1 and 3. Each point blowup replaces a point (Euler 1) by a quadric (Euler 4). Hence e(Y)=1+3+4*(4-1)=16. Poincare duality with b1=0 and b2=23 now gives

    (b0,b1,b2,b3,b4,b5,b6)=(1,0,23,32,23,0,1),
    h^(1,1)=23, h^(3,0)=1, h^(2,1)=15.

These formulas use only the explicit model and standard elliptic-surface, cohomological and resolution facts. They hold for every r in the specified configuration locus.

## 3. Stage 170: the full rank-28 boundary subspace

Let M be the smooth fiber-product open above the four-punctured base and let K_bd=ker[H^3(Y,Q)->H^3(M,Q)]. By the support Gysin description discussed in stage 64, K_bd is spanned by the images of H^1 of the smooth projective normalizations/resolutions of the reduced boundary components, Tate-twisted by (-1). This follows from localization, purity on the smooth divisor loci and the weight filtration in degree three. At the two common multiplicative fibers all normalized strict transforms are rational surfaces (birational to products of rational normalizations of the nodal or cycle-of-rational-curves components); the exceptional quadrics are rational. They have H^1=0.

At v=1 the nine surfaces are D_i=C_i times E, where C_i are the smooth rational components of II* and E is the smooth fiber of S2. At v=r the seven surfaces are D'_j=E' times C'_j with C'_j the IV* components and E' the smooth fiber of S1. Both smooth elliptic fibers have q=r/(r-1) in the respective original equations. The two sets of surfaces are disjoint from one another. Each contributes a Gysin map from H^1(E)(-1), respectively H^1(E')(-1), by pullback under the projection followed by divisor inclusion.

For each additive fiber omit the component meeting the zero section. The intersection matrices of the remaining components in their respective elliptic surfaces are the negative Cartan matrices of E8 and E6. For distinct components the cup pairing on the corresponding Gysin images is given by the intersection number C_i.C_j times the alternating pairing on H^1(E), by the transverse intersection formula. For a component paired with itself the self-intersection formula uses the degree of its normal line bundle, C_i^2=-2. The same holds for the other additive fiber. These local products really are unchanged by the blowups, which occur over different base points. Thus the pairing on the images of the selected 8 and 6 copies of H^1 is the direct sum of two tensor products of nondegenerate pairings, up to the common cup-sign convention. The Cartan determinants are 1 and 3. Nondegeneracy proves injectivity of the combined map and nondegeneracy of its image K0, which has rank 2*(8+6)=28.

The omitted component in each additive fiber contributes no extra image. Here is the full-fiber relation. For v=1 let the multiplicities of the II* components be m_i. Pull back the Gysin map H^1(E)(-1)->H^3(S2) of the smooth elliptic fiber E along the projection to S2. Since S2 is rational, H^3(S2)=0. Its pullback is the sum of the component Gysin maps with coefficients m_i, hence zero. This pullback statement follows from the Thom-class description of the Gysin map: on a small disk of the base about v=1 the second family is smooth and topologically locally trivial, so the H^1 class on E extends there; pulling back the fiber divisor class gives the divisor with multiplicities sum m_i D_i, whose support class maps to the sum of the smooth component Gysin maps. One may equivalently use the flat pullback of the fiber divisor and compatibility of the cycle class maps. The multiplicity of the component meeting the section is one because the section intersects the full fiber with degree one. The relation expresses the omitted image through the eight selected images. The same argument for the other factor gives the IV* relation. Thus K_bd=K0, nondegenerate of rank 28, with exact rational Hodge decomposition

    K_bd ~= H^1(E)(-1)^(direct sum 8)
                  direct sum H^1(E')(-1)^(direct sum 6).

Its orthogonal complement W_geom=K_bd^perp has rank four and Hodge dimensions (1,1,1,1) in degree three. By the compact-support/ordinary image identity used at stage 64, the interior parabolic image is canonically K_bd^perp/(K_bd^perp intersect K_bd)=W_geom. The parabolic tensor subsystem W of stage 58 has rank four and is the joint negative summand of that image (the previous Leray identification); hence it equals the entire interior image. This last identification uses the earlier parabolic comparison but not the Dwork exterior-square isomorphism. The preceding calculation of H^3 and K_bd is a geometric calculation for the specified Y.

## 4. An explicit algebraic cohomological projector

The preceding nondegenerate boundary pairing also gives actual rational algebraic correspondences acting on cohomology, rather than only an existence statement in the motivated category. For each selected D_i=C_i times E let Gamma_i be the algebraic correspondence from E to Y given by the inclusion of D_i with its projection to E. Its action on H^1(E)(-1) is the Gysin map above. Precompose with the usual algebraic projector pi_1^E=diagonal minus the two degree-zero and degree-two projectors defined by a chosen point of E. This kills the other degrees. The transpose correspondence on H^3(Y) acts by restriction and integration over C_i. Composing with Gamma_j on H^1(E) gives C_i.C_j times the identity, by the intersection formulas; for i=j use the normal line bundle. With M the invertible negative E8 Cartan matrix, the correspondence sum

    P_E = sum_(i,j) Gamma_i (M^(-1))_(ij) pi_1^E Gamma_j^t

acts on H^3 as the projection to that boundary block and is zero on its cup-orthogonal complement. Here the powers of the Tate twist are implicit in the source and target degrees of the correspondences. The same construction using E' and E6 gives P_E'. Their cross compositions on cohomology vanish since the supports are disjoint. Thus P_bd=P_E+P_E' is an algebraic correspondence giving the boundary projector in degree three and zero in the other degrees. No equality of these compositions in the Chow group is required or asserted.

For completeness an algebraic Kunneth projector in degree three of this Y is also available. H^0 and H^6 have the usual projectors from a point, H^1 and H^5 are zero, and H^2 has a rational basis of divisor classes by the Picard calculation. Fix a rational ample divisor class h. By Hard Lefschetz the classes h times these divisors form a basis of H^4, and the pairing matrix between H^2 and these H^4 classes is invertible. Use its rational inverse and exterior products of the divisor and codimension-two classes to construct projectors onto H^2 and H^4. These product correspondences act on the desired degrees only, by the perfect pairing. Subtract the four even-degree projectors from the diagonal to obtain P_3, acting as the identity on H^3 and zero on other degrees. Therefore

    P_W = P_3 - P_bd

is a rational algebraic correspondence acting as the cohomological projector onto W_geom in degree three. It is an idempotent modulo homological equivalence. We do NOT assert idempotence in the Chow group. At algebraic r all the surfaces, components, correspondences and points needed for these constructions are defined over an algebraic number field after a finite extension: the components and the divisor classes in the Picard proof can be represented by the finitely many vertical components and the closures of the generic zero axes, and a rational ample divisor can be chosen over a finite extension. The Cartan inverses are rational. Hence the Betti projector has compatible etale action commuting with that finite-index Galois group. The projector is explicit up to the indicated choices of divisor basis, ample class and points, and no projective equations for all correspondences are exported here.

This makes the geometric projector assumption of stage 168 concrete for this model. It does not construct an algebraic correspondence for the exterior-square isomorphism between W and the Dwork invariant block. The ordinary Hodge splitting of W_geom, if any, is not the boundary splitting constructed here.

## 5. Consequence for the generalized Hodge conjecture, with exact dependencies

Assume the earlier stage-58/60/62/64 Hodge and arithmetic comparison of the interior rank-four system with the spin system of the Dwork block, and its full connected arithmetic GSp4 at the two marked parameters. These remain dependencies needing independent review. The arithmetic irreducibility now applies to the actual algebraic cohomological projector of section 4. By the spreading and Gysin argument of stage 168, the projected geometric coniveau-one of H^3(Y) in W_geom is zero. Since all of K_bd comes from divisor Gysin maps, this implies exactly N^1 H^3(Y,Q)=K_bd.

Every maximal rational Hodge substructure of Hodge coniveau one contains K_bd and, using the rational Hodge projectors, is K_bd plus the maximal level-one rational substructure of W_geom. By stage 168 the latter exists if and only if a nonzero invariant ordinary rational Hodge vector of square Q0-norm exists. Thus under the stated comparisons, GHC(1,3) for this particular Y is EQUIVALENT to the absence of the square-norm alternative, not merely a sufficient implication. A nonsquare-norm hypothetical invariant class does not contradict this degree-three coniveau criterion.

Without the arithmetic irreducibility input, the calculation still shows that the rank-28 boundary piece is geometrically supported and that the entire remaining question concerns a rank-four orthogonal summand; it does not exclude other horizontal divisors contributing to N^1. The fact that the generic Picard group has rank two determines divisor classes, not the H^1 of the resolutions of arbitrary divisors. In particular one cannot conclude GHC merely from Shioda-Tate, Lefschetz (1,1), the Betti numbers, or the algebraicity of the full interior projector. The hypothesized level-one Hodge inclusion into W remains an ordinary Hodge morphism for which geometric support is unproved. Neither invariant Dwork rank changes.

## 6. Verification and limits

Run node audit/stage170-spin-threefold.mjs from the repository root. The script constructs the exact Weierstrass invariants, checks the local valuations including minimal scaling at infinity and the discriminant degrees, computes the finite Cartan determinants, and checks the component, Euler, Betti and boundary-rank arithmetic. Executed in the JS tool runtime: PASS, 29 counted checks. The geometric arguments (including Picard restriction, formal functions, Gysin pairing and projectors) are mathematical derivations, not outputs of numerical tests. We checked the cited HTML Shioda-Tate and elliptic surface sources and the accessible Kodaira classification table; no new PDF analysis or full literature-proof audit. No full historical regression, CI run or independent expert review. Earlier spin comparison and arithmetic certificates were not rerun. No claim of Chow-level idempotence, algebraic correspondence for the spin/Dwork comparison, proof of GHC or general Hodge conjecture, counterexample, or priority claim.

Research decision: the full geometric projector is now accessible on this explicit model, and the 28 boundary dimensions are accounted for. The missing assertion is not how to split off the boundary but why an ordinary level-one rational substructure of the remaining four-dimensional Hodge structure must have geometric support. The exact equivalence in section 5 isolates the square-norm obstruction; it supplies no new exclusion of either marked point. Both ordinary invariant Hodge ranks remain 0 or 1.

Files: this handoff, the exact arithmetic audit and README summary.
