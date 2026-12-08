# HODGE — stages 115–116: a global invariant-cycle obstruction to actual Hodge deformations

Base: d6590b23b74afd704cd11597df46d40d36310d32.

Scope. Instead of further necessary equations on the tangent cone, we obtain an isolation theorem for the ordinary rational invariant Hodge locus in the full local deformation slice, conditional on the earlier fixed-fiber arithmetic irreducibility certificate. The argument uses global invariant cycles, arithmetic irreducibility for an actual algebraic morphism, and local Torelli. It does not assume weak absoluteness of the hypothetical vector, descent of the Hodge-locus scheme, or the Hodge conjecture. It does not establish that the isolated rational Hodge vector exists or that it is absent.

## 1. Stage 115: an arithmetic obstruction to invariant cycles from a varying family

Write k=Qbar as a subfield of C. Let X_0 be a smooth projective complex fourfold defined over k, with h^(4,0)(X_0)=1. Suppose a rational algebraic correspondence P, defined over k, is a projector on H^4(X_0,Q)(2), with image V. Assume that P fixes H^(4,0)(X_0), equivalently its shifted (2,-2) component, and that V_l is irreducible under every finite extension of a number field of definition of X_0 and P, for some auxiliary prime l. The last condition holds if the identity component of its arithmetic algebraic monodromy is the standard SO(5) on the rank-five invariant summand, as in the earlier two-fiber certificates. This is a fixed-fiber arithmetic hypothesis, not a Mumford–Tate comparison assertion.

Lemma (proper-image obstruction). For any smooth projective complex variety Y and morphism i:X_0,C -> Y, the rational sub-Hodge structure

    W = image(P i^*: H^4(Y,Q)(2) -> V)

is either zero or all of V. The source Y and i need not initially be defined over k.

Proof. First consider the case Y and i are defined over k. All the varieties, morphism and the projector descend to a number field L after enlarging L by finitely many coefficients. Betti-etale comparison, compatible with pullback, cycle correspondences and Tate twists, identifies the rank of the displayed map with its l-adic rank. Its l-adic image is stable under the Galois group of L, since the maps are defined there. Irreducibility after finite extension gives rank zero or rank dim V. This concerns the image of a genuinely algebraic morphism; it does not assert Galois invariance of arbitrary ordinary Hodge tensors in V.

For arbitrary complex Y and i, spread the smooth projective variety and morphism over a finite-type integral k-algebra embedded in C, keeping X_0 and P fixed. Here is why the specialization argument keeps the needed information. Projective equations, the morphism and a relative projective embedding descend by finite presentation. Shrink the parameter model to a nonempty smooth integral k-open T on which the resulting family Y_T -> T is smooth projective and the morphism i_T:X_0 x T -> Y_T is defined; the given C-point, whose underlying algebraic point over k is the generic point of the original coefficient model, survives the shrinking. Smoothness is obtained by the standard openness/spreading of smooth proper morphisms. If desired choose all defining data in a finitely generated field first, then take such an affine model and shrink.

The cohomological pullbacks i_T^* followed by the fixed projector form a morphism from the degree-four rational local system of Y_T to the constant system V on T(C). Its rank is locally constant, hence constant because a smooth irreducible variety over the algebraically closed k stays irreducible after base change to C and is analytically connected. The rank at the original C-point equals the rank at any k-point of T. Such a point exists by the Nullstellensatz. Its smooth projective fiber and morphism are over k and hence descend to some number field. The first case applies. It follows that the original rank is zero or full. This proves the lemma.

Only the dimension of W has been transported in this proof. We do not need to transport the individual Hodge vector v, and we do not claim that a complex algebraic germ of a Hodge locus is defined over k. The use of a fixed target Hodge summand is essential.

Now let C be a smooth connected complex algebraic curve with marked point c_0, and let pi:mathcal X -> C be a smooth projective family of fourfolds having X_0 as its marked fiber. Suppose h^(4,0)=1 throughout the family, and suppose its holomorphic four-form line is not a flat sub-local-system along C. Let

    I_0 = H^4(X_0,Q)^(pi_1(C,c_0))

be the monodromy invariant subspace.

Theorem. Under the arithmetic hypothesis above,

    P(I_0(2)) = 0.

Proof. Choose a smooth projective compactification Y of mathcal X, keeping mathcal X as an open (projectivity and characteristic-zero resolution suffice). Deligne's global invariant cycle theorem identifies I_0 with the image of restriction H^4(Y,Q) -> H^4(X_0,Q), induced by the inclusion of the marked fiber. This image is a rational Hodge substructure; in particular taking a (4,0) component commutes with the image, by strictness of Hodge morphisms.

In fact the image I_0 has zero (4,0) part. If not, some class in H^(4,0)(Y) restricts nontrivially to X_0. Its restrictions along the smooth proper family form a global flat section of R^4 pi_* C. One can see flatness by restricting the same topological cohomology class under local differentiable trivializations of the family. Each restriction is of type (4,0), because all fiber inclusions are algebraic. A nonzero flat section remains nonzero everywhere on the connected base; since h^(4,0)=1, it spans the holomorphic four-form line. This contradicts the nonflatness assumption.

Therefore P(I_0(2)) has no shifted (2,-2) component, because P preserves the Hodge decomposition. Since V does have this component, the image is proper. The proper-image obstruction forces it to vanish. This proves the theorem.

The distinction from the earlier lower-dimensional Gysin obstruction (stages 82–84) is that Y is a compactification of a family, possibly of dimension five; its H^4 is not excluded by dimension alone. The exclusion of its top Hodge component in the image comes instead from the nonconstant variation of the holomorphic four-form line. No motivated-cycle comparison of a general special-fiber Hodge tensor has been assumed.

## 2. Stage 116: apply to the full sextic deformation space

Fix t_0 in k with t_0!=0 and t_0^6!=1. Use the algebraic transverse polynomial slice through the Dwork equation

    F_0 = sum_i x_i^6 - 6 t_0 P_0,  P_0=product x_i,

spanned by the 426 degree-six monomials with every exponent <=4, as in stage 112. Its smooth open S parametrizes a smooth projective family, with marked origin s_0. The associated primitive degree-four integral variation (modulo torsion) admits the Tate twist (2) and the cup-product polarization. At the marked fiber P is the primitive diagonal-invariant projector of the earlier stages; P is an algebraic correspondence defined over a number field after adjoining the required roots of unity. It need not extend to an endomorphism of the general fiber over S, and our argument does not assume that it does.

We check the nonflatness hypothesis for any nonconstant algebraic curve in S through s_0, after restricting to a sufficiently small Zariski open neighborhood of s_0.

At s_0 the 36 degree-six Jacobian generators x_j partial_i F_0 have distinct leading monomials x_i^5 x_j, with other terms having exponents <=2. Thus the 426 chosen monomials represent a basis of R_6. The tangent map to the variation of the top Hodge line H^(4,0) is, by Griffiths' derivative formula for the holomorphic residue, the map

    a -> -Res(a Omega/F_0^2) mod F^4

in H^(3,1)_prim. This is the degree-six Jacobian-ring identification, so the differential is injective at the marked origin (in fact an isomorphism to H^(3,1)). The same injectivity holds on a Zariski open neighborhood: the Kodaira–Spencer/residue map is an algebraic vector bundle map of constant source and target dimensions, and full rank is open. This is local Torelli in the chosen slice, not a statement about redundant ambient projective coordinates or about the coarse moduli quotient.

For a nonconstant morphism from a smooth connected complex algebraic curve C into this open S, the derivative of the curve morphism is nonzero at some point in characteristic zero (even if it is ramified at c_0). The derivative of the holomorphic four-form line is then nonzero at such a point by the injectivity just checked. Thus that line is not flat. The theorem in section 1 applies to the pullback family.

Now assume the fixed-fiber arithmetic irreducibility hypothesis holds for V_0=im P. It is the hypothesis established by the earlier connected arithmetic SO(5) certificates at l=53 for z=t_0^6=1331/8 and 125/27, and for the earlier rational congruence families; those certificates were independently replayed in stages 98 and 100. We do not rerun them here. The rational z-family is geometrically isomorphic to the t-family after adjoining a sixth root; finite extension preserves the connected arithmetic group.

Let v be a hypothetical nonzero ordinary rational Hodge vector in V_0. Multiply by a nonzero integer so that it is an integral primitive Hodge vector after the Tate twist. Let H_v be the local analytic locus at s_0 where the flat transport of this specific v remains Hodge.

Theorem (isolation). Under the stated arithmetic hypothesis, the reduced germ of H_v at s_0 is zero-dimensional in the full 426-dimensional transverse slice.

Proof by contradiction. Suppose a positive-dimensional analytic branch of H_v passes through s_0. Cattani–Deligne–Kaplan, On the locus of Hodge classes, Theorem 1.1, identifies the space of pairs consisting of a base point and an integral Hodge vector of bounded polarization norm with an algebraic variety finite over the base. Choose the norm bound to include v. In local flat trivializations the germ of this space at the marked pair (s_0,v) is the corresponding local Hodge locus of this fixed vector; the integral local-system label is locally constant. Thus a positive-dimensional local branch yields a positive-dimensional reduced algebraic component of the space of pairs through that marked pair. Work on the open of S where local Torelli holds.

Choose an irreducible algebraic curve through the marked pair in such a component, and normalize it, choosing a point c_0 above the marked pair. This is the ordinary curve-selection property for a positive-dimensional algebraic germ over C. Restrict to a smooth connected open curve through c_0 if necessary. Finiteness of the projection of the space of pairs to S ensures that this curve has nonconstant projection to S. The pullback carries a global flat section of the primitive integral local system specializing to v, by the tautological locally constant Hodge-vector label on the space of pairs. In particular v is in the monodromy invariant subspace of the pulled-back degree-four local system at c_0. All the hypotheses of the theorem in section 1 hold, because the holomorphic top-form line is not flat by local Torelli.

It follows that P(v)=0. But v is in im P and nonzero, a contradiction. This proves the isolation assertion.

We emphasize why no field-of-definition conjecture for Hodge loci is used. CDK supplies the required algebraic space over C. The curve, its family, and its compactification may have transcendental coefficients. It is the rank of the restriction image into the fixed arithmetic fiber, via the proper-image obstruction, that is spread to a number field. This avoids applying Saito–Schnell to a component that is not known to be maximal in the union of Hodge loci, and avoids requiring descent of nilpotents in the natural analytic Hodge scheme.

## 3. Consequences for the deformation strategy

The earlier rank-306 Hessian computation (stage 42) gives Zariski tangent dimension 120 for the natural analytic Hodge scheme of v in this slice. Combining with the isolation theorem, if such a nonzero rational v exists, its natural scheme is a nonreduced isolated germ. More explicitly its local analytic ring is an Artinian C-algebra: the zero set is isolated, so the defining analytic ideal has maximal-ideal radical. Its length is at least 121, because its quotient by the square of its maximal ideal has dimension 1+120. This lower bound does not determine the scheme length or its field of definition. The separate five-dimensional fixed-slice computation of length five is compatible with a much larger full scheme.

In particular no nonconstant actual analytic Hodge arc through the origin can exist for this fixed rational invariant vector at either arithmetic fiber, even a nonsymmetric arc tangent to a coordinate axis. Nor can there be a positive-dimensional reduced germ contained in its Hodge locus, whether defined over Qbar or only over C. Under the arithmetic hypothesis the algebraic-arc approach of stages 111–114 therefore cannot produce de Rham descent at these fibers, if a rational vector exists. Their conditional implications were not wrong, but their required nonconstant actual arc is now excluded. Their necessary tangent-cone equations are vacuous on the reduced point. The scheme tangent of dimension 120 still need not vanish, and cannot be identified with the reduced tangent cone.

This is a significant restriction, not a contradiction to the existence of v: an isolated rational Hodge class is logically possible. Neither CDK nor local Torelli gives a positive lower bound on the dimension of a fixed-vector Hodge locus here; its local equation count does not supply such a bound. Isolation is also not a theorem of absoluteness. In particular we cannot infer algebraicity of the third jet or potential l-adic invariance merely from the reduced germ being an isolated algebraic point. We have not proved that the natural scheme cannot have the Artinian local structure just described.

Thus the two special fibers still have unknown ordinary invariant Hodge rank zero or one, with their algebraic invariant rank excluded by the prior arithmetic certificates. If a rational vector exists, it would be an isolated candidate obstruction to the Hodge conjecture in this full local deformation slice. No such vector is exhibited. The general Hodge conjecture is not proved.

## 4. References and verification

External inputs checked at the statement level in this session:
- Cattani, Deligne, Kaplan, On the locus of Hodge classes, J. Amer. Math. Soc. 8 (1995), 483–506, DOI 10.1090/S0894-0347-1995-1273413-2; arXiv:alg-geom/9402009. The publisher/indexed abstract states the bounded-norm space-of-pairs theorem. The full article proof was not independently audited.
- Deligne's global invariant cycle theorem, as stated e.g. in Hodge Theory (Fouad El Zein and Loring Tu, eds.), Theorem 5.2.9, and the Columbia notes Hodge theory for smooth varieties II, Theorem 3, https://www.math.columbia.edu/~kyc2130/Hodge_theory_for_smooth_varieties_II.pdf. The statement identifies invariant cycles with restriction from a smooth compactification. We use the established theorem, not a proof of the degeneration of Leray.
- Standard Betti-etale comparison and spreading, and Griffiths' residue derivative identification (the latter developed in earlier project stages).

The new proper-image obstruction, application to a nonconstant curve, and isolation argument are written out above. No new executable file, finite enumeration, period integration, historical regression or CI run. The earlier arithmetic and Hessian certificates are used as explicitly identified inputs, not rerun. No claim of novelty or external mathematical review.

Next research decision: do not seek a nonconstant deformation in the fixed-vector Hodge locus at these arithmetic fibers, since the isolation theorem rules it out under the existing hypotheses. To finish the specific fiber problem one needs a genuinely pointwise theorem for an isolated ordinary Hodge class, such as a justified arithmetic comparison or special-value transcendence result. Alternatively one could prove that a rational Hodge vector of this particular type cannot have an isolated Hodge locus, which together with the present theorem would force its absence. No such lower-dimension theorem is available in this work. The proof gap remains explicit.

Files: this handoff and README summary.
