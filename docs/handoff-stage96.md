# HODGE — stages 95–96: density-one Hodge algebraicity in the rational Dwork family

Base: 484595c19c7f77c03d11cc2b0cfb1de06c7a13d7.

Proof-first. The specific irrationality problem of stage 94 remains open. Rather than replace it with a height search or claim a special-value theorem that does not apply, we use an actual recent density theorem to obtain a stronger family-level conclusion than the earlier very-general-fiber and analytic-density statements. The argument does not use the candidate spin comparison. It is an application of an external preprint, not a new proof of its theorem.

## 1. Stage 95: check the geometric hypotheses of the density theorem

External input: G. Baldi, G. Binyamini and D. Urbanik, Algebraic Hodge generic points are dense, arXiv:2606.08882, v1, 7 June 2026. Theorem 6.6 applies to a K-geometric integral variation of Hodge structures on an open subvariety of P^1 over a number field K: Hodge-generic integer parameters have natural density one. Definition 6.3 includes the cohomology variations of smooth proper families defined over K. Theorem 6.4 gives analytic density of Hodge-generic algebraic points with bounded degree over K. Corollary 6.7 gives effective finite arithmetic progressions with a prescribed fraction of Hodge-generic points, not a certificate for any one of those points.

Access and limitations: the arXiv abstract and the author-paper text of v1 reproduced at https://www.researchgate.net/publication/406464440_Algebraic_Hodge_generic_points_are_dense were inspected, including Definition 6.3, Theorems 6.4 and 6.6 and Corollary 6.7. The arXiv PDF and HTML could not be opened here; later version numbering and the complete proof were not independently checked. The application is conditional on the cited preprint theorem.

Use the rational z-family of earlier stages, with z=t^6:

    Y_z: x0^6 + z*(x1^6+...+x5^6) = 6z*x0*x1*...*x5.

This is a smooth projective family over S=P^1_Q minus {0,1,infinity}. Indeed after the finite etale base change t^6=z, x0=t*y0 and xi=yi for i>=1 identify it with the original Dwork family X_t. Smoothness of X_t is exactly t^6!=1. The morphism is projective, and smoothness descends under the etale cover. The family is defined over Q, not merely C. In particular its degree-four integral cohomology modulo torsion is a geometric polarized variation in the sense required by the external theorem. If a polarization convention requires it, take the primitive integral cohomology using the relative hyperplane class. Equivalently one can work with the full polarized degree-four variation via its Lefschetz decomposition. All statements about Hodge tensors below are rational.

The primitive diagonal-invariant projector P selects the rank-five summand V, of weight zero after Tate twist (2). The group action is defined after adjoining sixth roots of unity and the averaging projector is invariant under their permutations. Its Betti action is a flat rational Hodge endomorphism. The relative hyperplane and primitive projector are also flat. Thus P is a Hodge tensor on the full variation at every point, and the invariant summand is preserved by the generic Hodge group. We can apply the density theorem to the full degree-four geometric variation, without making any assertion about integral direct-summand splittings of the rational projector.

Lemma. The invariant summand has no nonzero Hodge vector at a Hodge-generic point of the full variation.

Proof. The Hodge group at a Hodge-generic point, transported to the chosen local rational fiber, is the generic Hodge group; equivalently the Hodge tensors there have no extra rational tensors beyond the generic ones. A rational (0,0) vector in V would be an invariant tensor of this generic group, using the globally Hodge Tate normalization. It would therefore be a Hodge vector on a very general point, and along a simply connected neighborhood its flat transport would satisfy the Hodge condition throughout that neighborhood (the Hodge filtration condition is closed and analytic). But the five successive Gauss-Manin derivatives of the holomorphic residue span V at every smooth point, as established in stage 82: their successive leading filtration terms are the nonzero invariant Jacobian-ring classes of P0^j, 0<=j<=4. A flat weight-zero Hodge vector pairs to zero with the top holomorphic form. Differentiating gives zero pairing with all five derivatives; nondegeneracy forces the vector to vanish. The argument may be carried out after the etale t-cover, so also applies to the z-family. This proves the lemma without the candidate spin comparison or the fixed-fiber arithmetic monodromy certificate.

Consequently, conditional on the external Theorem 6.6 and the residue calculation, the following holds for the rational z-family:

    lim_(H->infty) #{n in Z : 2<=n<=H, Hdg(V_n)=0}/H = 1.

There is no bound claimed for each individual exceptional n, and natural density one does not mean that every sufficiently large integer works.

The conclusion extends to every fixed rational fractional linear sequence z_n=(a*n+b)/(c*n+d), with a,b,c,d in Q and ad-bc!=0. Pull back the family by this automorphism of P^1, removing the finitely many singular or infinite parameters. The resulting family is again smooth projective over an open of P^1_Q, with the same generic invariant variation after reparameterization. Apply exactly the preceding argument to integer n. In particular every rational arithmetic progression of nonzero step has a density-one set of indices with vanishing invariant Hodge rank. Also, for each rational q in S(Q), the sequence z_n=q+1/n has density-one good indices. This strengthens the analytic-density consequence of Theorem 6.4 on the real axis to density of rational parameters in every real interval, without pretending that the limit q itself is good.

## 2. Stage 96: intersect with the arithmetic certificates

The stages 37–40 arithmetic argument asserts connected l-adic SO(5) at l=53 for the following integer classes in the rational z-family:

    C1: z=23 mod 31 and z=32 mod 43;
    C2: z=23 mod 31 and z=8 mod 13.

We do not independently recheck the Frobenius certificates in this stage. All conclusions using them are conditional on their correctness, including the normalization of the Tate twist and the choice of l. By the Chinese remainder theorem the integer union C=C1 union C2 has natural density

    d(C)=1/(31*43)+1/(31*13)-1/(31*43*13)
        =55/17329.

The set G of integer z with Hodge-generic full cohomology has density one by Theorem 6.6. For every H, the difference between the counts of C and C intersect G up to H is bounded by the count of integers outside G. Dividing by H and taking limits proves

    d(C intersect G) = 55/17329.

In particular almost every integer in C (relative density one within C) has zero ordinary invariant rational Hodge rank and the asserted full connected arithmetic group. This argument does not assume equality of ordinary and absolute Hodge classes.

For the stronger Hodge-group statement use additionally the prior geometric connected SO(5) result. The generic Hodge group of normalized V is contained in SO(q) by the rational polarization, and contains its connected geometric monodromy by the standard monodromy theorem for polarizable variations. Hence it is SO(q). At a Hodge-generic point of the full variation the induced group on the globally projected invariant block is this same generic group: tensor invariants on the summand are tensors on the full variation via the global projector. Thus on C intersect G the ordinary Hodge group of V equals SO(q), and so does the connected arithmetic group at l=53, conditional on the two monodromy inputs. This gives a density-positive collection of instances of the normalized Mumford-Tate equality for the particular invariant block, not for all cohomology of all sextic fourfolds.

If the noninvariant Chow-support argument of stages 51–52 and 75–76 is correct, all rational Hodge classes in the noninvariant summand are algebraic for every smooth Dwork fiber; the ambient middle class is algebraic. Combining this independent conditional input with the vanishing invariant Hodge rank proves the rational degree-four Hodge conjecture for a density-one set of integer z in the Dwork family and, separately, for density-one indices in each fixed rational fractional linear sequence above. The other even cohomological degrees of a smooth hypersurface fourfold are ambient by weak Lefschetz and duality, so under the same conditions the rational Hodge conjecture holds in all degrees of those fibers. This is a family-level consequence and remains conditional on the historical geometric construction and the external preprint. No novelty or priority claim.

## 3. What is not proved

Theorem 6.6 does not certify either of the original z values 1331/8 and 125/27. They are rational, but being in a rational arithmetic progression with density-one good indices cannot imply that the index corresponding to a particular value is good. Corollary 6.7 likewise guarantees a fraction of good points, not their individual identities. The earlier finite-height exclusions for those two points are not upgraded.

For the direct special-value route, the Fischler–Rivoal theorem (Linear independence of values of G-functions, JEMS 22 (2020), DOI 10.4171/JEMS/950) concerns a growing family of auxiliary G-function values; the publisher abstract was rechecked at https://doi.org/10.4171/JEMS/950. It does not imply the irrationality of either S or P from stage 94 at the two fixed parameters. No applicable theorem proving that irrationality was established in this stage. No additional equivalent criterion is presented as solving the fixed-fiber problem.

The only newly established scope here is the density-one family application and its elementary intersection with the prior congruence classes. It uses no numerical enumeration, no spin comparison, and no search for a particular exceptional parameter. The prior residue calculation, geometric/arithmetic monodromy certificates and noninvariant Chow construction were not independently reverified. The external preprint was not independently audited in full. No executable files changed, regression tests or CI runs performed. The general Hodge conjecture and the two specific unresolved invariant ranks remain open.

Next meaningful step for the specific fibers: independently audit the key historical Chow and arithmetic certificates, and pursue a genuinely pointwise theorem for the ordinary Betti Hodge structure or the spin period values. The density result supplies no substitute for such a theorem.

Files: this handoff and README summary.
