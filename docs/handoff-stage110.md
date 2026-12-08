# HODGE — stages 109–110: the third infinitesimal neighborhood determines de Rham descent

Base: dc1963cbb47eee0b0caf870e9ed68a8c1ee34d16.

Scope. We investigate the full sextic deformation approach to absoluteness. The direct application of Voisin's criterion fails, but a different, precise local field-of-definition criterion follows from the earlier character-fixed slice. We prove that the field of definition of the third jet of the natural Hodge scheme already determines the invariant de Rham line. This works even for the actual real Hodge line without assuming rationality. It does NOT prove descent or weak absoluteness of that line at either test parameter.

## 1. Why the standard infinitesimal criterion does not apply

Reference: C. Voisin, Hodge loci and absolute Hodge classes, Compositio Math. 143 (2007), 945–958, DOI 10.1112/S0010437X07002837. We checked the primary PDF, Theorem 3.1 on printed p.955 (PDF page index 10, text and page image), https://webusers.imj-prg.fr/~claire.voisin/Articlesweb/com143.4%20945-958.pdf. The theorem requires surjectivity of the infinitesimal Hodge map, then the stated injectivity and one-dimensional kernel conditions along its kernel.

For a hypothetical nonzero invariant primitive rational (2,2) class on a smooth nonzero sextic Dwork fourfold, stage 42 computes the map as multiplication by P^2 from R_6 to R_18. Both spaces have dimension 426 and its rank is 306. Its kernel K has dimension 120. The simultaneous-annihilator conditions for K are promising, but the surjectivity hypothesis fails. Adding projective coordinate directions or a smooth redundant parameterization cannot repair this: the extra directions have zero Kodaira-Spencer map. Restricting to a smaller deformation family likewise cannot increase its rank in the same Hodge target.

The full natural Hodge scheme has earlier upper dimension bounds 91 and (on the two test fibers, subject to the quartic calculation) 85. Those are upper bounds, not a proof of positive dimension or of isolation. In particular the 120-dimensional scheme tangent is not the tangent space of a known smooth 120-dimensional Hodge component. No implication of weak absoluteness follows from these data. Voisin's Theorem 3.1 is not applied. The more general fixed-part criterion requires control of the actual Hodge locus and its constant subvariation; that control remains unproved here.

## 2. Stage 109: formal third-jet extraction on one five-dimensional slice

Let t be any nonzero algebraic parameter with t^6!=1. Work with the rational algebraic de Rham realization of the primitive invariant degree-four block with Tate twist (2). Let v be any nonzero vector on the real middle Hodge line in the Betti realization, transported by the comparison and then locally horizontally in the full sextic parameter space. Denote P=product x_i, eta_j=Res(P^j Omega/F_t^(j+1)), with the consistent Tate normalization, and h_j=<v,eta_j>. The five eta_j form an algebraic de Rham basis by their successive leading Hodge filtration components. Here h0=h1=0 and h2!=0. Set

    X=t h3/h2,    Y=t^2 h4/h2.

The cup pairing is nondegenerate and algebraic in the normalized realizations. Thus the projective de Rham line of v is defined over a field k containing Qbar iff X,Y belong to k. The same holds for any subfield k of C containing the algebraic coefficients of the residue basis and the pairing, including t. This assertion concerns the line, not the normalization of a transcendental period.

Use the character-fixed slice of stage 44 with coordinates (e,u,b,c,d), whose defining polynomial perturbation is e P + u m_u + b m_b + c m_c + d m_d. The four monomial exponents are

    m_u=(0,0,0,1,2,3), m_b=(0,0,0,2,4,0),
    m_c=(0,0,0,3,0,3), m_d=(0,0,0,4,2,0).

It is the fixed tangent slice of the kernel of the order-six character of m_u, with residual cyclic weights (0,1,2,3,4) respectively. The slice representatives are algebraic. Use the character-stable complete polynomial deformation slice established in stages 42–44. The scalar period f=<v_flat,Res(Omega/F_deformed)>/(t^2 h2) and all first derivatives define the natural Hodge scheme; rationality of v is needed to call it an ordinary rational Hodge locus, but not for these complex analytic equations. Invariance of v and the residue period under the product-one diagonal group implies that nonfixed derivative equations vanish on this slice. Its restricted scheme is therefore defined by f and its five derivatives in the slice coordinates.

The quadratic term of f is

    f2 = t^(-2) e^2 + 2 b d + c^2.

The four normal derivatives in e,b,c,d have an invertible linearization in those four variables. Consequently in the completed local power series ring they eliminate the normals as unique series of u, and the same is true analytically by the implicit function theorem. Equivariance and absence of constant terms imply

    e(u)=O(u^6),
    b(u)=B2 u^2+O(u^8),
    c(u)=C3 u^3+O(u^9),
    d(u)=O(u^4).

Here O(u^m) means divisibility by u^m; the scalar normal equations have been solved, not artificially set to zero. The residual scalar period g(u)=f(e(u),u,b(u),c(u),d(u)) is invariant under u->zeta u and vanishes at u=0. Thus g is divisible by u^6 and g' by u^5. The restricted Hodge ideal after elimination is (g,g'), by the chain rule. This establishes that all the third-order jets of the scheme are the jets of the normal graph, without needing the numerical nonvanishing of the sixth-order coefficient from stage 44. If that coefficient is nonzero the full slice scheme has length five, but this extra assertion is not needed here.

Only five Taylor coefficients of f determine B2,C3. The new independent exact replay of the residue recursion gives the following normalized coefficients:

| monomial | coefficient |
|---|---|
| bd | 2 |
| c^2 | 1 |
| u^2 d | -(3X+1) |
| u b c | -(6X+2) |
| u^3 c | 8X/3+4Y+61/108 |

For completeness, the coefficient of a monomial of total ordinary degree n with multiplicities n_i in the deformation variables is (-1)^n n!/prod(n_i!) times its residue pairing divided by t^2 h2. For an invariant exponent vector m of degree 6n, the exact Griffiths recurrence is R(m,n)=t R(m+1-6e_i,n)+(m_i-5)/(6n) R(m-6e_i,n-1), whenever m_i>=6. Reduce to the eta_j, use h0=h1=0, h3/h2=X/t, h4/h2=Y/t^2. The script audit/stage110-jet-coefficients.mjs independently derives these five coefficients using exact rational Laurent arithmetic, without importing or approximating period values.

From the normal equation partial_d f at order two one gets 2 B2-(3X+1)=0. From partial_c f at order three one gets 2 C3-(6X+2)B2+8X/3+4Y+61/108=0. These are all the terms of the indicated weights: by cyclic invariance a derivative has its complementary weight modulo six; inserting e of order at least six and d of order at least four cannot give any other term at these orders. Thus

    B2=(3X+1)/2,
    C3=9X^2/2+5X/3-2Y+47/216.

The inverse formulas are

    X=(2 B2-1)/3,
    Y=9X^2/4+5X/6+47/432-C3/2.

No denominators depending on a period ratio occur. This is a polynomial reconstruction over Q. In particular it works for every nonzero smooth t covered by the slice construction, not only the two arithmetic test points.

## 3. Stage 110: field of definition of the natural Hodge scheme

We define the third jet intrinsically in the specified algebraic slice coordinates: if I is the ideal generated by f and the five derivatives, and m=(e,u,b,c,d) is the maximal ideal at the base point, let J_3 be the ideal (I+m^4)/m^4 in the finite-dimensional truncated polynomial algebra. Its being defined over k means that this subspace/ideal is obtained by scalar extension from an ideal in k[e,u,b,c,d]/m^4. This is a statement about the embedded NONREDUCED scheme, not just its reduced analytic zero set.

By the elimination in section 2 the quotient by J_3 is C[u]/(u^4); the images of the coordinates e,d are zero, b=B2 u^2, c=C3 u^3. Equivalently

    J_3 = (e, d, b-B2*u^2, c-C3*u^3) modulo m^4.

The following elementary descent argument makes the field conclusion independent of a choice of basis for equations. Suppose J_3 descends to an ideal over k. In its k-quotient the four elements 1,u,u^2,u^3 are linearly independent and span, because that holds after extension to C. Thus the coordinate images b,c have expansions in this very basis with coefficients in k. Uniqueness of the expansions after extension to C forces B2,C3 in k. Conversely if these two scalars are in k the displayed generators are defined over k.

Together with the inverse formulas this proves:

    J_3 is defined over k
         iff X,Y belong to k
         iff the de Rham line of v is defined over k.

In particular the field generated by the coefficients of the ideal in a fixed algebraic monomial basis (e.g. the canonical reduced row-echelon basis) over k is exactly k(X,Y). The third jet already detects the full line, whereas its first jet is independent of X,Y and the second jet depends only on X. The claim that the second jet depends only on X refers to this five-dimensional slice; it follows from the same normal graph formulas. It does not assert that the reduced underlying point detects anything.

There is also a full-slice implication. The third embedded jet of the full 426-dimensional Hodge scheme, if defined over k, restricts to the five-dimensional slice over k, so it forces de Rham line descent. Conversely if the initial projective de Rham line is defined over k, normalize the horizontal vector by h2 at the base point. Its formal Taylor series is then over k: solve the algebraic Gauss-Manin connection coefficient by coefficient in characteristic zero (the connection is regular at the smooth base point). Equivalently every Taylor derivative of the period can be evaluated algebraically in the initial vector and the algebraic derivatives of the residue section. The analytic Hodge equations, up to the common nonzero normalization, consequently have formal coefficients in k. All truncated full-slice ideals descend to k. This establishes the equivalence between de Rham line descent and descent of the full third embedded jet, or of all full formal jets, in the chosen algebraic coordinates.

For a rational v, if X,Y are algebraic, the actual Tate-normalized de Rham vector is also algebraic, not just its line: its nonzero norm q(v,v) is rational by the Betti structure. For an algebraic generator of the descended line, the square of the proportionality scalar is the ratio of these two nonzero algebraic norms. This is the norm argument of stage 88. No rationality of other Galois conjugate Betti classes follows from this alone.

## 4. What this does and does not achieve

The new criterion transforms de Rham descent into a concrete field-of-definition question about only a finite embedded infinitesimal neighborhood of a hypothetical Hodge locus. The needed coefficients are explicitly reconstructible, and the exact reconstruction does not require the arithmetic monodromy certificate, numerical periods, full tangent-cone classification, or the spin comparison.

However CDK algebraicity of Hodge loci over C does not imply that this third jet is defined over Qbar, even at an algebraic base point. The reduced slice could be an isolated algebraic point while the nilpotent thickening encodes transcendental coefficients. Voisin's Lemma 1.5 gives scheme field-of-definition consequences under weak absoluteness, not weak absoluteness merely from algebraicity of the base point. We have not proved the needed descent of the third jet independently. Nor would its descent alone supply rational Betti conjugates or a potentially Tate l-adic realization. These are distinct missing assertions. No conclusion that the two test fibers have zero ordinary invariant Hodge rank is justified.

The next concrete mathematical task is to investigate descent of this nonreduced jet by an independent geometric or arithmetic theorem; one should not merely assume a scheme-theoretic form of the Hodge-locus field-of-definition conjecture. If no such theorem is available, this criterion identifies a precise obstacle, not a resolution.

## Verification

The new exact coefficient function was run in the JavaScript tool runtime and returned PASS for all five coefficients. Its source is committed in audit/stage110-jet-coefficients.mjs; reproduce with node audit/stage110-jet-coefficients.mjs. The analytic elimination and field-descent arguments are mathematical proofs given above, conditional on the stage-42/44 slice and residue identifications, not software test outcomes. We did not independently rerun those historical full certificates or numerical continuation, or a full repository regression/CI. No priority claim or external referee review. The previous ordinary Hodge rank problem and general Hodge conjecture remain open.
