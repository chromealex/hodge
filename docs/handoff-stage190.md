# HODGE — stages 189–190: the local period ideal and simultaneous Betti/de Rham line coordinates

Base: 053f4a4ea5551b8c4d4de87ecf89b20f4364d266 (stage 188).

Scope. Deduce maximal transcendence degree for the normalized local p-adic comparison matrix from the full connected local group, and identify exactly which algebraic polynomial identities can hold for that matrix. Prove simultaneous dominance of the Betti kernel and its de Rham image, giving four algebraically independent projective coordinates in the p-adic realization. These are deductions conditional on the arithmetic and crystalline comparison inputs of stages 121–124 and 187–188. They do NOT identify the complex period matrix or the principal real Hodge line with the p-adic one. Neither ordinary invariant rank changes.

## 1. Stage 189: maximal local period field

Take p=5 at z=125/27 and p=11 at z=1331/8, and a finite local field K defining the marked smooth fourfold, its invariant projector and the indicated good reduction comparison. Let V_p be the rank-five normalized weight-zero etale representation. Let D_dR be its algebraic de Rham realization over K with filtration. Use tensor-compatible de Rham comparison, with the Tate twist included, in the direction

    P_p: V_p tensor B_dR -> D_dR tensor B_dR.

Here B_dR is Fontaine's de Rham period FIELD, not its residue field C_p, and we take coefficients in the algebraic closure Qpbar of Q_p inside B_dR (the canonical algebraic lift of finite local fields, with the usual Galois action). Fix a Q_p basis of V_p and a K-basis of D_dR. The comparison preserves the nondegenerate symmetric pairing, so its matrix satisfies

    P_p^t Q_dR P_p=Q_pform.

The subscript on Q_pform denotes the pairing matrix, not a prime-indexed scalar field. All coefficients of the forms are algebraic over Q_p; the determinant of P_p is one of the two algebraic roots of det(Q_pform)/det(Q_dR).

Use the full connected local monodromy result of stage 188 as input. For every finite extension of K the etale Galois action rho has connected Zariski closure SO(Q_pform). Galois equivariance of P_p, in the fixed bases, gives g(P_p)=P_p rho(g)^(-1) for g fixing the de Rham basis. The alternative inverse comparison convention gives the same conclusion with a left action. If an algebraic-coefficient polynomial H in the entries vanishes at P_p, choose a finite extension L containing its finitely many coefficients, and if necessary kill the finite components of the image. For all g in G_L we obtain

    H(P_p rho(g)^(-1))=0.

The polynomial function h -> H(P_p h) on SO now has coefficients in B_dR. Zariski density of rho(G_L) still holds for these coefficients: express their finitely many values in a basis of their finite-dimensional Q_p-linear span in B_dR and apply density separately to the Q_p-coordinate polynomials. Thus H vanishes on the whole right translate P_p SO over B_dR. This translate is exactly the component of the isometry torsor with determinant det(P_p). This component is defined over Qpbar, geometrically irreducible of dimension 10, and is a torsor under SO5 over that field. Its ideal consists of the isometry relations together with the chosen determinant equation, interpreted as the vanishing ideal of that component. Conversely all relations in that ideal hold at P_p. We have proved equality of vanishing ideals over Qpbar, or equivalently that P_p is a generic point over Qpbar of its component.

In particular

    trdeg_(Qpbar) Qpbar((P_p)_ij) = 10.

This argument uses density of the actual arithmetic action and equivariance of a period comparison, not density of analytic monodromy branches. No complex special-value transcendence theorem is used. It is an unconditional implication of the full local group and standard de Rham comparison; the proof of that group here remains conditional on the explicit earlier inputs. No field identification C_p=B_dR is made.

A useful vector-level consequence. Fix a nonzero v in V_p over Q_p, or in its scalar extension over Qpbar with coefficients fixed by a suitable finite extension. Its comparison coordinates P_p v are generic over Qpbar on the quadric q_dR(w)=q_p(v), of dimension four. Indeed SO5 is transitive over an algebraically closed characteristic-zero field on the nonzero vectors of any fixed norm, including the nonzero isotropic vectors (Witt extension and correction of the determinant). The orbit map from the isometry component has dense image in that quadric; for an isotropic v the omitted vertex does not affect density. Thus the vanishing ideal of P_p v is exactly the quadric ideal and the coordinate field has transcendence degree four. In particular any nonzero algebraic linear functional applied to P_p v is transcendental over Qpbar. For clarity, a nonzero linear functional is nonconstant on the quadric: otherwise the quadric, an irreducible degree-two hypersurface with nondegenerate rank-five quadratic part, would lie in an affine hyperplane. Genericity then prevents the value from being any algebraic constant. The same holds for pairing with any nonzero algebraic de Rham vector by nondegeneracy. This is stronger than absence of a potentially fixed vector with fully algebraic de Rham coordinates.

## 2. Stage 190: both projective lines at once

On the chosen real complex sheet retain the rational three-space S of stages 160–166 (the real-conjugation eigenspace containing the Hodge line), whose restricted form is nondegenerate, with coordinates c4,c2,c0. Transport this fixed rational Betti subspace into the etale basis by a chosen Betti-etale comparison. For the argument its only required property is nondegeneracy; no p-adic Hodge interpretation of the real involution is assumed.

Write F=Fil^0 D_dR, with dimension three and radical R=Fil^1 of dimension two for the restricted pairing. These properties follow from the weight-zero Hodge numbers and pairing compatibility of the de Rham filtration as in stage 90. Consider the algebraic map on a nonempty open subset of either isometry component

    P -> ( [S intersect P^(-1)F], [P S intersect F] )
         in P(S) times P(F).

Brackets denote projective lines, and the domain is where the intersections have dimension one; they are images of one another. The first is computed by the minors of two linear equations obtained from F^1, the second by applying P. Both are rational maps over the algebraic base field. They do not refer to an analytic middle Hodge decomposition of a p-adic variety.

We prove dominance of the JOINT map over an algebraic closure of the coefficient field. Choose arbitrary nonisotropic lines l_B in S and l_dR in F. Choose a generator v_B of the first and scale a generator w of the second to have q(w)=q(v_B), possible over the algebraic closure. Then F=span(w) direct sum R, with R an isotropic two-plane in the nondegenerate four-space w^perp. Choose a nondegenerate two-plane B in w^perp disjoint from R. Such a plane exists: the two requirements are nonempty open conditions in the irreducible Grassmannian of two-planes (ordinary complements and nondegenerate subspaces both exist). The nondegenerate three-plane S'=span(w) direct sum B meets F exactly in span(w). Both S intersect v_B^perp and B are nondegenerate quadratic two-spaces and hence isometric over the algebraic closure. Map v_B to w and these two-spaces isometrically; extend the resulting isometry of S to the five-spaces by Witt extension, or by an isometry of their nondegenerate orthogonal complements. Either determinant component can be chosen by precomposing a reflection in S^perp, which fixes S pointwise and does not change the pair of lines. This constructs a preimage of every pair of nonisotropic lines. They form a dense open in the product of projective planes, proving dominance. This strengthens the separate moving-line dominance arguments of stages 89 and 176 in a fixed-fiber algebraic setting.

The actual P_p is generic by section 1. In particular it lies in the domain of this map and in any fixed nonempty affine product chart. In the source chart c4=1 denote the two coordinates of its kernel line by alpha_p,beta_p. In the rational residue-functional chart of stage 125, denote those of its image by X_p,Y_p (the h2 pairing is nonzero on the nonisotropic open of F). It follows from dominance that

    trdeg_(Qpbar) Qpbar(alpha_p,beta_p,X_p,Y_p)=4.

All four coordinates are algebraically independent, in particular the local kernel is not an algebraic line in the original etale coordinates. They are defined from the full comparison matrix in B_dR, not by evaluating the divergent Taylor series of stages 180–184. No specific arithmetic realization of the complex coefficients alpha,beta,X,Y has been identified with these four numbers.

For comparison, over the complex numbers consider the same joint rational map on the isometry torsor using the rational z-model residue basis of stage 125. The generic fiber dimension is 10-4=6. More explicitly, above each pair of nonisotropic lines, the isometries sending the first to the second have two choices of scale over the algebraic closure once generators are fixed; for each such choice the stabilizer of the chosen vector is O4 of dimension six (SO4 in the selected component). Requiring the intersection dimension one is an open condition in these fibers and does not increase their dimension. Thus at the actual principal complex comparison, where the middle line is nonisotropic and the intersection is unique, if delta_infty is its normalized period matrix transcendence degree over Qbar as in stage 90, then

    delta_infty <= 6 + trdeg_(Qbar) Qbar(alpha,beta,X,Y).

Indeed over the field of the four line coordinates the comparison matrix lies in a variety of dimension at most six. For a hypothetical rational Hodge vector the source alpha,beta are rational, giving delta_infty<=8; if its de Rham coordinates also descend to Qbar this gives delta_infty<=6. These recover stage 90 and clarify the role of the two line coordinates in each realization. No lower bound on delta_infty at these particular algebraic parameters is proved.

## 3. Exactly which transfer would suffice

Use an embedding of the global algebraic coefficient field Qbar in Qpbar, with the comparison-compatible bases and the rational-model pairing. The equality of the local vanishing ideal in section 1 shows that ANY nontrivial extra polynomial relation over that algebraic field at the complex comparison would fail for the local matrix, unless it is an identity of the selected isometry component. In comparing components, one may match their algebraic determinant signs when an oriented comparison is specified, or replace one matrix by its negative in odd dimension to align the components. This does not affect projective lines or the vanishing of the homogeneous scalar pairings under discussion. We make no claim of an unproved absolute orientation comparison.

In particular the full polynomial-relation transfer, from complex comparison to the aligned local comparison, is equivalent to maximal complex transcendence degree 10: if all complex relations hold locally, their ideals agree since every defining identity of the aligned component holds on both sides; conversely equality of both generic-point ideals gives such a transfer. In the generic case the two evaluation fields generated over the embedded global Qbar are abstractly isomorphic by matching matrix entries (using the common rational function field of the component). This is only an abstract isomorphism of those finitely generated fields, not a canonical field map C -> B_dR or a theorem that all period relations are motivic.

For the original Hodge problem much less is sufficient. Let v_B be a hypothetical nonzero rational invariant Hodge vector, and let xi_0 denote the algebraic top-residue generator in the rational model of stage 125. Then

    q_dR(P_infty v_B,xi_0)=0

in the complex comparison, because a middle vector is orthogonal to the holomorphic residue line. The corresponding Betti-etale vector v_p is nonzero. By section 1,

    q_dR(P_p v_p,xi_0) is transcendental over Qpbar,

and in particular is nonzero. Thus a transfer theorem for this ONE scalar zero would suffice for a contradiction; one does not need equality of every coordinate of the hypothetical class or an entire de Rham-Betti tensor category. This also applies to the second algebraic residue generator. It is strictly an implication conditional on the additional scalar transfer: the existence of comparison maps for both realizations does not give a homomorphism carrying the complex value to the local one. The local equality of ideals, even though proved using the full group, does not prove that single scalar transfer. Absolute Hodge classes have the necessary arithmetic compatibility, but ordinary rational Hodge classes have not been shown to possess it.

Research decision: the local transcendence side is now maximal, and more local monodromy, curvature, or Taylor cancellation computations cannot improve it under these inputs. The remaining pointwise complex obstruction is an extra homogeneous linear period relation with algebraic coefficients, or the absence of its transfer to the local realization. Proving maximal complex period degree or even the required scalar nonvanishing remains open in this work. Neither ordinary invariant Hodge rank is determined (0 or 1). No general Hodge conjecture proof, counterexample, or novelty claim.

## 4. Verification

Run node audit/stage190-joint-period-lines.mjs. The exact rational audit constructs sample isometries in the split five-space H+H+<1> with a fixed nondegenerate three-space S and a rank-three F with two-dimensional radical. Reflections within S prescribe a norm-one source line and explicit orthogonal unipotent transformations preserving F prescribe the image line. It checks all Gram entries, the image of the specified vector, nonzero affine coordinate, rank of the two restriction equations and their kernel for four fixtures. Executed in the JS tool runtime: PASS, 124 counted checks. One initial sample fell outside the chosen affine chart and was replaced before publication; the nonempty chart restriction is explicit in the proof. The actual all-pairs dominance follows from the Grassmannian/isometry argument, not the sample checks. The local period ideal equality follows from the Galois action and algebraic density, not numerical evaluation of a comparison matrix. No p-adic or complex period values were computed, no new comparison theorem was established, and the earlier local group and comparison inputs were not independently rebuilt. No full historical regression, CI run or referee review.

Files: this handoff, exact illustrative isometry audit, README summary.
