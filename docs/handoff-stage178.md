# HODGE — stages 177–178: a two-branch quadratic obstruction and convergent G-function reformulation

Base: 6adfd349c314769fab2391057c0f4c2c17c6cbaa (stage 176).

Scope. Reduce the earlier gamma-free single-branch resultant obstruction of degree at most eight (stage 128) to a quadratic relation in a different, two-branch set of values. Prove that for each of the two algebraic endpoints this relation can be formulated as a constant-coefficient linear relation between three linearly independent G-functions evaluated strictly inside their common disk of convergence. The construction of the pullback polynomials is existential, not an explicit computed approximant or a numerical specialization bound. This is a new bounded-complexity sufficient special-value target, not a proof of independence of the three values. The previous geometric monodromy, rational-cycle period identification, conifold and Barnes connections, and the real candidate-space criterion are explicit dependencies. Neither ordinary invariant Hodge rank is determined.

## 1. Stage 177: cancel gamma factors in quadratic cross products

Use T>1, x=T^(-6), and the five normalized G-series of stage 128,

    G_j(T)=T^j A_j(T^6), j=0,...,4,

where A_j is the rational-parameter 5F4 specified there. Let u_j=G_j^+(T) denote continuation of the Taylor germ at T=0 past the positive conifold in the upper half-plane and v_j=G_j^-(T) its lower continuation along the conjugate path. At real T>1 the two values are conjugate, since the original Taylor coefficients are rational. Write R_j=(u_j+v_j)/2 and I_j=(u_j-v_j)/(2i). The notation R_j does not denote the gamma constant R below.

The exact conifold jump of stage 136 gives

    I_j = J(T)/pi^3 * m_j * R^(j-2),
    R=Gamma(1/3)^6/pi^3,
    m=(4/27,1/6,1/18,3/256,1/512).

Here the common J is nonzero at the marked endpoints by the earlier interval certificates, and therefore on a neighborhood of each endpoint. In complementary pairs the powers of R cancel. Exactly,

    I_0 I_4 = (3/32) I_2^2,
    I_1 I_3 = (81/128) I_2^2.

Define the three real functions on the upper/lower real sheet by

    Z0=R_0 I_4-R_4 I_0 = (i/2)(u_0 v_4-v_0 u_4),
    Z1=R_1 I_3-R_3 I_1 = (i/2)(u_1 v_3-v_1 u_3),
    Z2=I_2^2=-(u_2-v_2)^2/4.

They are restrictions of explicit homogeneous quadratic polynomials with algebraic coefficients in ten complex branch values. Write D0=R_0/I_0-R_4/I_4 and D1=R_1/I_1-R_3/I_3 as in stage 136, where the denominators are nonzero. Then

    D0=(32/3) Z0/Z2,
    D1=(128/81) Z1/Z2.

The real candidate-space criterion of stage 136 says that at either marked endpoint a nonzero rational invariant Hodge vector exists if and only if there are rational r0,r1 satisfying

    sqrt(3) r0 D0 -27 sqrt(3) r1 D1+12=0,
    sqrt(3) r0 dot(D0) -27 sqrt(3) r1 dot(D1)=0,

where dot=T*d/dT and the r's are held constant in differentiation. Multiply the first identity by (3/(32 sqrt(3))) Z2. The result is the gamma-free homogeneous quadratic relation

    Q(T)=r0 Z0-4 r1 Z1+(3 sqrt(3)/8) Z2=0.

Because Z2 is nonzero at the endpoint, the derivative identity, together with the value identity, is equivalent to dot(Q)(T)=0. Thus the original two equations are exactly equivalent to the two quadratic equations with the same rational constants at either marked endpoint. In particular linear independence of the three numbers Z0,Z1,Z2 over Q(sqrt(3)) suffices to exclude a rational Hodge vector, even without the derivative equation.

The comparison to stage 128 is a comparison of polynomial degrees in DIFFERENT value sets: the present degree two uses both upper and lower analytic branches, whereas the old resultant uses one branch and its derivative jets. We do not assert a degree-two reduction in that old single-branch set, or a relation over Q without the indicated algebraic coefficients.

On the simultaneous real T sheet these three functions are already linearly independent over C(T). For completeness the Barnes formulas of stage 138 express D0,D1 by an invertible constant affine transformation of U=pi^2 F2/F4 and V'=pi^4 F0/F4 (V' here is a scalar, not the Betti space). It suffices to prove F0,F2,F4 independent over C(T). At T tending to positive infinity, L=log(6^6/x) tends to infinity and the expansion in stage 138 gives F_j/C ~ L^j/j! for j=0,2,4, with fixed C!=0. A nonzero rational-coefficient relation among these functions would have terms of different growth: among its nonzero rational coefficients take the maximal leading exponent of T at infinity, then the largest logarithmic degree among those attaining that exponent. This unique leading term cannot cancel. Therefore 1,U,V' and 1,D0,D1 are linearly independent over C(T); division by the nonzero germ Z2 transfers this to Z0,Z1,Z2. This only rules out a functional identity. Values at either finite algebraic T can still satisfy extra relations.

## 2. Stage 178: two algebraic polynomial pullbacks into one convergence disk

The G_j(T) are G-functions at T=0 with rational Taylor coefficients, by the explicit hypergeometric coefficients in stage 128. Their natural convergence disk at zero does not contain T_*=sqrt(11/2) or sqrt(5/3). Merely substituting one of those values into the original Taylor series is invalid. We show that one can turn the two-branch relation into a relation at s=1 of convergent G-functions without introducing transcendental coefficients.

Fix either endpoint T_*. Put K=Q(T_*,i,sqrt(3)), a number field dense in C for the chosen embedding, since it contains Q(i). Let Sigma be the six roots of unity, the finite singularities of the original scalar equation in T (T=0 is ordinary). Choose narrow simply connected bounded plane domains D_+,D_- in C minus Sigma containing 0, T_* and the respective upper and lower continuation arcs used above. Such domains exist by taking a sufficiently small simply connected neighborhood of a simple compact arc avoiding the finite set. Every path from 0 to T_* inside the indicated domain determines the same branch. The solution G_j is holomorphic on each such domain by ordinary analytic continuation of the regular equation.

For each sign the Riemann mapping theorem gives a conformal map h from the unit disk onto D_sign with h(0)=0. After rotation of its input, h(t)=T_* for a real t in (0,1). Choose R>1 with t R<1. Then g(s)=h(t s) is holomorphic on a neighborhood of the closed disk |s|<=R, takes 0 and 1 to 0 and T_*, and its compact image on that disk lies inside D_sign. Taylor polynomials approximate g uniformly there. By approximating their coefficients by elements of K, retaining zero constant term, and adding the linear correction (T_*-p(1))*s to enforce the endpoint, we obtain a polynomial phi_sign in K[s] uniformly arbitrarily close to g on |s|<=R with exact endpoint conditions

    phi_sign(0)=0, phi_sign(1)=T_*.

The image of the disk stays in D_sign for sufficiently close approximation, since the compact g-image has positive distance from the complement. This proves existence with a common R>1 for the two signs by taking the smaller of the two radii. It is an existence argument, not an explicit computed polynomial pair or an effective estimate for R.

The polynomials can additionally be chosen with disjoint finite singular preimage sets, and with every preimage of a finite singular value simple. Here is why these conditions are compatible with the approximation. For a sufficiently large fixed degree bound N>=3 the space of polynomials satisfying the endpoints is the affine space

    phi(s)=T_* s+s(s-1) P(s), deg P<=N-2.

At each s not equal to 0 or 1, evaluation and first-derivative evaluation of phi are independent affine conditions on its coefficients (use variations in P constant and linear). Neither 0 nor 1 maps into Sigma. Thus the incidence condition of a multiple preimage of any fixed sigma in Sigma has codimension at least one in coefficient space after varying s: two independent conditions and one free s. Similarly a pair of polynomials sharing a preimage of any two given singular values imposes two independent conditions before varying s. The closures of these incidence projections are proper algebraic subsets, by the dimension bound. Avoid also vanishing leading coefficients if desired. The union over the finite Sigma pairs is proper. An arbitrarily small perturbation within the endpoint-constrained affine space avoiding these closed sets is possible over K, by its density and the fact a proper complex algebraic subset has empty interior. The uniform-image property survives sufficiently small perturbations. We may choose the maps so that both derivatives at s=1 are nonzero as an additional open condition, though that is not needed for the value relation. No singular point of the pulled-back equation lies in the disk in question.

Define

    U_j(s)=G_j(phi_+(s)), V_j(s)=G_j(phi_-(s)),

using the Taylor germs. Both sets are holomorphic on |s|<=R and their values at s=1 are the two branches at the marked endpoint, by the choice of domains. The functions are G-functions over K. Here one can verify closure under these polynomial substitutions and the products needed below directly: composition with a nonconstant polynomial with zero constant term preserves differential finiteness by pullback of a finite-dimensional rational differential system; the coefficient of degree n of the composition involves only the original coefficients through n. After clearing a fixed common denominator of the polynomial coefficients, the denominators of those degree-n coefficients are bounded by that fixed denominator to the nth power times a common denominator for the first n original coefficients. This gives the required exponential denominator bound uniformly through n. Conjugate archimedean coefficient bounds follow by convergence in some positive disk for every embedding of K and the finite number of embeddings; the original G-series has rational coefficients. Sums and products preserve these conditions by convolution and tensor products of differential systems. Derivatives preserve them as well. This supplies all G-function conditions here without asserting that arbitrary rational quotients of G-functions are themselves G-functions.

Set

    calZ0(s)=(i/2)(U_0 V_4-V_0 U_4),
    calZ1(s)=(i/2)(U_1 V_3-V_1 U_3),
    calZ2(s)=-(U_2-V_2)^2/4.

These are convergent G-functions at zero over K with radius greater than one, and their values at one are exactly Z0,Z1,Z2. If desired the derivative condition can be retained using another three G-functions obtained by replacing each product derivative by its product-rule expression in T*dG_j/dT composed with the corresponding polynomial. This yields dot(Zj) at s=1, not the ordinary s derivative of calZj (the two maps need not have equal derivatives).

## 3. Independence of the three pullback functions

The independence on the simultaneous T-sheet from section 1 does not by itself prove independence after two DIFFERENT substitutions. We give a separate joint-monodromy proof. Retain the earlier geometric SO5 monodromy and the constant nondegenerate symmetric form on the normalized G-coordinate vectors. In these coordinates the form is proportional to the anti-diagonal matrix with entries (1,-4,6,-4,1), by stage 136. The period vector G(T) is nonzero isotropic: it represents the holomorphic residue line via the period comparison of stage 128, and the Hodge bilinear relations imply its isotropy. The monodromy closure is orthogonal and has connected part SO5.

For each polynomial pullback the connected geometric monodromy is again SO5. Indeed, after removing the finite branch values of a nonconstant map of projective lines and their preimages, the map is a finite topological covering; the image of the pullback fundamental group in the original punctured base has finite index. Removing extra ordinary points from the source or target does not decrease the connected image closure (the natural maps on fundamental groups after deleting finitely many ordinary points are surjective). Both connected projections of the joint monodromy closure are therefore SO5. A connected subdirect algebraic subgroup of SO5 times SO5 either has the full product Lie algebra or the graph of an isomorphism of the two simple Lie algebras so5; this follows from the kernel ideals of the two projections (Lie algebra Goursat argument).

The graph case is impossible. A simple preimage of T=1 under phi_+ is ordinary for the minus pullback, by the disjointness construction. A loop around it has joint local monodromy (g,1) where g is conjugate to the noncentral conifold reflection (stage 136). The entire joint monodromy group normalizes the Lie algebra of its connected closure. Normalizing a graph of an isomorphism by (g,1) would require Ad(g)=identity on so5, hence g scalar on the irreducible standard representation. The conifold reflection is not scalar (its eigenspaces have dimensions one and four), a contradiction. Thus the joint connected closure contains the full product SO5 times SO5. This is geometric monodromy of two auxiliary pullbacks, not arithmetic Galois action on the marked values.

The group SO5 over C acts transitively on nonzero isotropic vectors, by Witt extension (the determinant can be corrected by a reflection fixing the given vector). Thus for an ordinary basepoint the orbit of the two nonzero period vectors is dense in the product of two nonzero isotropic cones. On that product consider the three quadratic polynomials defining calZj. They are linearly independent even as polynomial functions on the orbit. To see it, omit their fixed nonzero scalar multipliers and use the anti-diagonal Gram matrix above. Let e_i denote the five coordinate unit vectors with indices 0 to 4. Evaluate the three unscaled polynomials

    u0 v4-v0 u4, u1 v3-v1 u3, (u2-v2)^2

on (e0,e4), (e1,e3), (e0+e2-3e4,e0). All six vectors are nonzero isotropic (the last nontrivial norm is -6+6=0). The resulting rows are (1,0,0), (0,1,0), (3,0,1), an invertible matrix. Hence no nonzero linear combination vanishes on the product orbit.

If a linear relation over C(s) existed among calZ0,calZ1,calZ2, clear denominators and choose an ordinary s0 where its polynomial coefficients do not all vanish. Analytic continuation around loops fixes these coefficients and forces the specialized linear combination to vanish on the joint monodromy orbit. Zariski density and the preceding evaluation contradict it. This proves linear independence over C(s), and hence over K(s). The proof applies to the existentially chosen maps for each marked point separately. The finite rational examples in the audit are only verification of the quadratic signs and the isotropic evaluation matrix, not a finite numerical proof of the monodromy assertion.

## 4. Precisely what the specialization literature supplies

We checked the primary abstract of Baldi–Binyamini–Urbanik, Algebraic Hodge generic points are dense, arXiv:2606.08882, and the publisher abstracts of André, G-functions, motives, and unlikely intersections — old and new, DOI 10.4171/RLM/1075, and Fischler–Rivoal, Linear independence of values of G-functions, DOI 10.4171/JEMS/950. The first describes density and quantitative genericity results for points without extra bounded-degree period relations; the second explains height bounds for global relations; the third gives growing independence bounds for a specific auxiliary family of G-function values. We have checked the abstracts, not independently audited their full proofs or computed applicable constants for these pullbacks. None of the checked statements gives linear independence of our three particular values at s=1. In particular:

- The new functional independence does not constitute a specialization theorem for G-functions analogous to a general E-function lifting theorem.
- Density of good algebraic parameters does not certify either of the two prescribed parameters.
- The ordinary rational Betti Hodge equations do not by themselves establish the simultaneous nonarchimedean vanishings required in a global-relation height argument.
- A reparametrization that makes the endpoint numerically small would also change the G-function system and its arithmetic constants; it is not an independent small-argument estimate.

The remaining sufficient arithmetic target is now precise: prove that calZ0(1), calZ1(1), calZ2(1) are linearly independent over K for either of the two endpoint-specific triples (or merely exclude the indicated two-parameter rational relation and its derivative). No such theorem or bound has been obtained. A proof for these triples would exclude ordinary invariant Hodge vectors without assuming their absoluteness or using the candidate geometric spin comparison. The present construction is not an explicit computed polynomial pair and supplies no certified arithmetic threshold, so it cannot be used to claim such independence. The known conditional algebraic rank and ordinary Hodge rank bounds remain unchanged.

## 5. Verification

Run node audit/stage178-two-branch-quadratic.mjs from the repository root. The exact rational/complex-rational script verifies the two jump pair ratios, the two rational coefficient cancellations, three cross-product sign checks, the six isotropic norms and the three triangular evaluation identities. Executed in the JS tool runtime: PASS, 16 counted comparisons. The analytic domain construction, G-function bounds and joint-monodromy arguments are mathematical derivations above using the stated earlier inputs. No polynomial maps were numerically approximated, no new period values or Padé bounds evaluated, no historical full regression, CI run or independent expert review. Earlier period and monodromy identifications were not independently rebuilt.

Research decision: the quadratic two-branch relation avoids the previous degree-eight resultant and replaces the target by linear independence of three convergent G-function values, but the missing pointwise arithmetic theorem remains essential. Neither ordinary invariant Hodge rank is determined (0 or 1). No general Hodge conjecture proof, counterexample, novelty or priority claim.

Files: this handoff, the exact normalization/orbit audit and README summary.
