# HODGE — stages 283–284: compact boundary and split mixed cohomology of the invariant torus quotient

Base: e609b63d0e3013961063214a7b6d7baf6fc27546. Scope: compute the ordinary and compact-support rational mixed Hodge structures of the actual open diagonal quotient, and isolate the remaining primitive invariant block without using the spin comparison or numerical periods. We use standard finite-quotient cohomology, functorial mixed Hodge structures and duality, the previously identified rank-five primitive invariant block, and (only for the last arithmetic corollary) stage 34. This is not a proof of absence of its ordinary rational Hodge vector.

## 283. Boundary computation on the projective quotient

Fix a rational z!=0,1, including both marked values, and write X_z for the smooth sextic rational model of stage 34. To avoid a collision of notation use Y for the projective quotient and Z for its homogeneous product coordinate:
    Y: sum_(i=0)^5 Y_i=6 Z, prod_(i=0)^5 Y_i=z^(-1) Z^6 in P^6.
This is the actual finite diagonal quotient, as verified in docs/invariant-block.md via the homogeneous invariant ring. The projective quotient can be singular. Its rational cohomology is the G-invariant cohomology of X_z: pullback identifies it with the invariant part, by the finite proper map, vanishing of higher direct images of the rational constant sheaf on finite fibers, and exactness of finite-group averaging. Pullback is a morphism of mixed Hodge structures, so the resulting identification preserves those structures. In particular H^k(Y) is pure, with ambient one-dimensional Tate classes in degrees 0,2,4,6,8, the additional rank-five primitive invariant structure V in degree 4, and zero odd cohomology. Here V is UNTWISTED of weight four, not the weight-zero convention of several arithmetic handoffs.

Put D=Y intersect {Z=0} with its reduced structure. Then D is the union of the six coordinate hyperplanes in the linear P^4 given by Z=0,sum Y_i=0. They are in general position: the intersection of k specified components is P^(4-k) for 1<=k<=4, and any five have empty intersection. In particular D itself is a proper simple normal crossing variety, even though its ambient Y need not be smooth. Put U=Y minus D. With y_i=Y_i/Z it is the smooth affine hypersurface sum y_i=6 in the five-dimensional torus T: prod y_i=z^(-1). Smoothness follows either from the free diagonal quotient of the coordinate-torus part of X, or by the Lagrange multiplier equations (a critical point must have all y_i equal, hence all equal to one, forcing z=1).

For D use the cohomological descent spectral sequence of the proper cover by its components and their intersections:
    E_1^(p,q)=direct sum_(|J|=p+1) H^q(D_J,Q) => H^(p+q)(D,Q),
with alternating restrictions. The row q=2j consists of copies of Q(-j) on subsets of cardinality p+1<=4-j, and every restriction between surviving terms sends the chosen hyperplane generator to the same generator. Odd rows vanish. The ordinary augmented cochain complex of the full simplex on six vertices is exact, so its truncation at p=m=3-j has H^0=Q and top reduced cohomology of dimension binom(5,m+1) when m>0; when m=0 there are six copies in H^0. For clarity the top rank follows either from the alternating dimension sum or exactness of the full simplex. Purity of each row makes all higher differentials zero, since they change the weights. This is standard proper SNC mixed Hodge theory (Deligne); the indexed theorem statements in Peters–Steenbrink style notes at https://www.mat.uc.cl/~urzua/hodge4.pdf and the normal-crossing discussion at https://mathweb.tifr.res.in/Documents/Publications/Studies/SM_07.pdf were retrieved. Only the indexed text was used, not a full PDF analysis.

Consequently the nonzero groups or weight-graded pieces of H^*(D) are:
    H^0 = Q,
    H^2 = Q(-1),
    H^3 = Q^5,
    Gr_2^W H^4 = Q(-1)^10, Gr_4^W H^4 = Q(-2),
    H^5 = Q(-2)^10,
    H^6 = Q(-3)^6.
The two weight pieces in H^4(D) need not be assumed split to proceed. In fact the ambient hyperplane square restricts nontrivially to each P^3 component, hence splits off the weight-four diagonal piece. The same restriction of ambient hyperplane powers gives isomorphisms in degrees zero and two and an injection onto the diagonal one-dimensional subspace in degree six. The restriction H^4(Y)->H^4(D) has rank exactly one: purity and strictness imply its image maps isomorphically to a subspace of Gr_4^W, and the hyperplane square supplies the nonzero image. We do NOT infer from this alone that the kernel is literally the primitive summand; that follows below from the linking argument and the elementary boundary Gysin calculation on X.

The compact-support exact sequence for U=Y minus D now gives, as rational mixed Hodge structures,
    0 -> Q^5 -> H_c^4(U) -> K -> 0,
    K=ker(H^4(Y)->H^4(D)), dim K=5,
    H_c^5(U)=Q(-1)^10,
    H_c^6(U)=Q(-2)^10,
    H_c^7(U)=Q(-3)^5,
    H_c^8(U)=Q(-4),
with other groups zero. Here H_c^5 is the weight-two quotient of H^4(D) by the image of the pure weight-four line; H_c^6 and H_c^7 use the injection in degree six. Duality on the smooth fourfold U yields
    H^0(U)=Q, H^1(U)=Q(-1)^5,
    H^2(U)=Q(-2)^10, H^3(U)=Q(-3)^10,
    0 -> K^*(-4) -> H^4(U) -> Q(-4)^5 -> 0,
and all higher groups zero. No semisimplicity assumption for mixed Hodge structures is used in this computation.

## 284. The torus classes give an actual splitting, not just a weight census

On X_z let X^o be the coordinate-torus open and let D'_j be x_j=0. The boundary is SNC: any intersection of at most four distinct D'_j is a smooth diagonal Fermat hypersurface in the remaining coordinate projective space, and the coordinate functions vanish transversely on X (the differential of the defining equation is nonzero in a direction of the remaining coordinates). At a point with exactly k<=4 vanishing coordinates, small linking k-tori in X^o can thus be chosen by varying their k local transverse coordinates with fixed small positive modulus. Such points exist for every specified set of k indices, since at least two coordinates remain and nonzero sixth powers with the weighted sum zero can be chosen over C.

The torus T is isomorphic over Q to (G_m)^5 using y_0,...,y_4 (the final coordinate is determined by the product). Pull the corresponding H^1 generators back along X^o->U->T. The functions are y_i=a_i x_i^6/(prod x_j), a_0=z^(-1), a_i=1 otherwise. Their orders on D'_j are
    N_(i,j)=6 delta_(i,j)-1, i=0,...,4, j=0,...,5.
In local transverse coordinates each is a nonvanishing analytic unit times the product of those coordinates to their indicated integer orders. Therefore the evaluation of a wedge of k rational torus H^1 generators on a linking k-torus is the appropriate k-by-k minor of N, up to consistent orientation. This follows by winding numbers for each H^1 generator and the exterior algebra cohomology of the real k-torus. The first five columns of N form 6I-J (J the all-ones matrix), invertible with determinant 6^4=1296. For every k<=4, use all subsets of k of these five boundary components. Their linking tori give the exterior-power matrix of the invertible five-by-five matrix, which is invertible. Hence
    H^k(T,Q) -> H^k(U,Q)
is injective for k<=4: if the class vanishes on U, its pullback evaluates to zero on all these linking cycles. This is an actual topological injection, not a dimension comparison from point counts. The maps are algebraic pullbacks and so respect mixed Hodge structures.

To identify the weight-four part explicitly, consider H^4(X)->H^4(X^o). Its kernel is the image of the Gysin maps from the smooth boundary divisors D'_j in degree two, by the support lemma of stage 32 (or the weight spectral sequence for a smooth projective compactification with SNC boundary). Each D'_j is a smooth sextic threefold in P^4, so H^2(D'_j,Q) is generated by its hyperplane class by weak Lefschetz. Its Gysin image is a multiple of the ambient square on X. Conversely that ambient square vanishes on X^o since the hyperplane bundle is trivialized by a nonzero coordinate there. Thus the entire kernel is the ambient line. Transfer for the finite etale cover X^o->U identifies the invariant part of H^4(X^o) with H^4(U), and the pure invariant primitive V injects by restriction. Its image is contained in W_4 and dimension five; the preceding compact-support computation gives dim W_4=5, so it equals W_4. Equivalently K^*(-4) is isomorphic to V in this identification, with the original polarization available on V. We have not needed an identification of K as an orthogonal summand in the singular projective Y.

For k<4 the injected H^k(T) has the same dimension as H^k(U), so it is an isomorphism. For k=4 its image is pure weight eight of dimension five. The intersection with the pure weight-four subspace is zero by strictness (or because a morphism between pure structures of different weights is zero). Therefore the two actual pullbacks, from the primitive invariant part of X and from T, give a rational mixed-Hodge-structure isomorphism
    H^4(U,Q) = V direct sum H^4(T,Q) = V direct sum Q(-4)^5.
The splitting is furnished by the natural maps, not by choosing an abstract extension class to be zero. Duality likewise splits the compact-support group into V^*(-4) and Q^5. For rational z the construction is defined over Q on the invariant summand (the diagonal averaging projector is Galois stable); standard comparison identifies the same direct-sum maps on etale realizations at any auxiliary prime of characteristic zero. In de Rham cohomology the torus summand is explicitly generated by wedge products of dlog y_i; in Betti cohomology the rational generators have the usual 2*pi*i normalization. We assert a splitting of these cohomological realizations, not an idempotent on a smooth projective Chow motive for U.

### Exact consequence and limitation for the Hodge question

At a marked z, use the historical two-prime arithmetic exclusion from stage 34. Any codimension-two algebraic cycle on U pulls back to X^o, and the closure of that cycle in smooth projective X gives an algebraic extension of its class. Average over G and project to primitive cohomology. The primitive invariant algebraic class is zero by the arithmetic certificate; the discarded ambient square restricts to zero on X^o. Pullback on rational cohomology from U is injective by transfer, so the original cycle class was zero. In particular the entire codimension-two rational cycle-class map to ordinary H^4(U) is zero at both marked parameters, conditional on the historical arithmetic input. This is stronger than merely computing the dimensions of the mixed Hodge pieces.

On the other hand Hom_MHS(Q(-2),H^4(U)) identifies exactly with the ordinary rational Hodge classes in V, since the complementary weight-eight summand has no such morphism. Thus the open quotient still contains precisely the unresolved weight-four Hodge-line problem, in a direct summand, with all boundary-related Tate classes separated. The open formulation gives no new absence of ordinary rational classes. In particular wedge products of dlog y_i lie in the weight-eight summand and cannot realize or exclude the remaining weight-four class. A proof of its vanishing would require further information about this pure summand. Passing from the compact variety to the open quotient has not turned it into a Tate or abelian motive.

## Verification and boundary

Run node audit/stage284-open-quotient.mjs. Equivalent exact arithmetic executed in JS runtime: 25 counted checks PASS. The audit computes the alternating incidence row ranks, determinant of the valuation matrices, exterior-power ranks and the boundary point-count inclusion-exclusion polynomial. It does not prove mixed Hodge theory by sampling, execute a numerical period computation or test the actual Hodge rationality. The arguments above use standard comparison, duality, weak Lefschetz and mixed Hodge theory, and the historical invariant rank and arithmetic certificate. No full regression, CI, independent referee review or new arithmetic trace computation. The ordinary invariant rank of either marked point is still 0 or 1. No general Hodge proof or counterexample.
