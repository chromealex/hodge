# BSD — minimal abelian splitting requires the regular representation; metabelian splitting does not help

Follow-up to theory-stage30-abelian-height-audit.md at 058bb4ed. The objective remains exclusion of a copy of Q/Z in Sha(E/Q), without assuming Sha finiteness. We derive a uniform rank-growth requirement for abelian splitting fields of minimal possible degree, and show why the obvious metabelian splitting construction cannot be combined with the abelian height gap. These are necessary restrictions, not a proof of the required Sha exclusion. No arithmetic experiment or formal proof-assistant verification was performed; no mathematical priority is asserted.

## 1. Check the actual abelian-point question

Pete L. Clark, Abelian points on algebraic curves (published as Abelian points on algebraic varieties, Math. Res. Lett. 14 (2007), 731–743), arXiv:math/0604263v1, https://arxiv.org/pdf/math/0604263 . Visually inspected original page 8 (PDF index 7), section 4.4, Question 15 in that version. It asks whether every locally trivial genus-one curve of prescribed index over a number field has a point over an abelian extension. Clark proves absence of abelian points for some genus-one curves, but the stated local obstructions in that paper do not apply to the everywhere locally soluble case. We did not find a theorem in this targeted search establishing abelian splitting for the particular hypothetical divisible Sha towers studied here. This is not a claim that the literature was exhaustively searched or that Clark's question remains open in every special case.

M. Baker, Lower bounds for the canonical height on elliptic curves over abelian extensions, IMRN 2003, no.29, 1571–1589, DOI 10.1155/S1073792803212083, https://academic.oup.com/imrn/article-abstract/2003/29/1571/764194 . The abstract confirms the positive canonical-height gap for CM elliptic curves over maximal abelian extensions. This theorem concerns abelian extensions, not general solvable or metabelian extensions.

We use neither an unproved assertion about existence of abelian points nor a conjectural bound on the Mordell-Weil ranks of arbitrary abelian extensions.

## 2. A rank obstruction for all finite abelian p-group splitting fields

Let K be a number field, E/K an elliptic curve, p a prime, and L/K a finite abelian Galois extension of degree p^m, m>=1. Assume E(L) has no p-primary torsion. Let C/K be an E-torsor of exact period p^m with a point x in C(L). Local solubility is not needed for this implication; for locally soluble torsors, period equals index, so the degree p^m is the smallest possible splitting degree.

Write G=Gal(L/K), B=E(L)_tors and V=E(L) tensor_Z Q. The class xi of C is represented by the cocycle d(g)=gx-x in H^1(G,E(L)), by inflation-restriction (up to a fixed sign). It has exact order p^m. Its image in H^1(G,E(L)/B) has the same order: H^1(G,B)=0 since the finite group B has order prime to |G|. Moreover H^1(G,E(L)) is killed by |G|.

For any integral group-ring operator A in Z[G] let epsilon(A) denote its augmentation (sum of coefficients). Since G is abelian, applying A to the values of a cocycle defines an endomorphism of its cohomology. On H^1 this acts by epsilon(A). Indeed, for h in G, the cocycle identity and commutativity give

    h d(g)-d(g) = g d(h)-d(h),

a coboundary as a function of g. Linearity gives the assertion for A.

Because H^1(G,V)=0 in characteristic zero (average a cocycle), the rationalized cocycle is a coboundary d(g)=(g-1)v for some v in V. It has zero projection to V^G. Suppose A annihilates every nontrivial character space of V over C. Then A d(g)=0 in V for every g, so the projected cocycle in E(L)/B is killed by A (the free group embeds in V). Consequently epsilon(A) kills xi. Thus a necessary condition on such an integral operator is

    p^m divides epsilon(A).

This argument concerns the original cohomology class rather than a guessed character value.

## 3. Exact consequence: every nontrivial rational irreducible representation occurs

Suppose some nontrivial complex character chi of G does not occur in V tensor C. Let its exact order be p^s, s>=1, and H=ker(chi). Since V is rational, none of the Galois conjugates of chi occur either. They are exactly the faithful characters of the cyclic quotient G/H of order p^s.

Choose gamma in G lifting a generator of G/H. Define the actual integral operator

    A = (sum_{h in H} h) * product_{i=1}^{s-1} Phi_{p^i}(gamma),

where Phi denotes the ordinary cyclotomic polynomial; use the empty product for s=1. The H-norm kills every character nontrivial on H. Among characters factoring through G/H, the displayed product kills all of orders p,...,p^(s-1). The faithful quotient characters, the only other nontrivial ones, are absent by hypothesis. Thus A annihilates every nontrivial character occurring in V. However,

    epsilon(A)=|H|*p^(s-1)=p^(m-1),

because Phi_{p^i}(1)=p. This contradicts section 2. Hence every nontrivial complex character of G occurs.

Equivalently V contains the augmentation subrepresentation of the rational regular representation Q[G], by rational semisimplicity. In particular

    rank E(L)-rank E(K) >= p^m-1.

In deriving the invariant dimension, use V^G=E(K) tensor Q: a rational vector fixed modulo torsion is represented after multiplying by an integer killing the finite torsion differences by an actual invariant point.

This is an exact necessary condition for a period-sized abelian p-group splitting extension. It does NOT assert existence of such an extension or that occurrence of the regular representation is sufficient for splitting. In particular an extension of larger degree need not satisfy this precise regular-representation requirement.

## 4. Strengthening for the congruent-number CM family

Take K=Q(i), E=E_n:y^2=x^3-n^2*x, and a good split prime p>=5. In this case the torsion hypothesis in section 2 holds for every Galois p-extension of K. Over K the two residual CM characters on E[p] have values in F_p^*. Each is nontrivial on the inertia group at the appropriate split connected prime: the ordinary other constituent is unramified there, the determinant is the mod-p cyclotomic character, and the local base is Q_p. A finite extension of p-power degree cannot trivialize a nontrivial character of prime-to-p order. Hence E(L)[p]=0.

Moreover all CM endomorphisms are defined over K and commute with G. The Q-vector space V is therefore a K-vector space with K-linear G-action. Every rational nontrivial irreducible constituent of Q[G] has endomorphism field Q(zeta_(p^s)) for some s>=1. This cyclotomic field does not contain Q(i): it is unramified at 2 whereas Q(i) is ramified there. Consequently K tensor_Q Q(zeta_(p^s)) is a field of degree two over Q(zeta_(p^s)). Each nonzero corresponding rational isotypic component of V has dimension at least twice the degree of the rational irreducible constituent. Summing over the distinct nontrivial rational irreducibles, whose degrees sum to |G|-1, proves

    rank E(L)-rank E(K) >= 2*(p^m-1).                     (1)

Here both ranks are ordinary Z-ranks, not CM ranks. For period p even the minimal abelian extension of degree p would need rank growth at least 2(p-1). For period p^m the required growth is exponential in m. The proof is uniform in n and m subject to the stated good split hypotheses, not a finite-prime test.

A conditional application is now precise: if a collection of abelian p-extensions has rank-growth bounds strictly below (1), no member of degree p^m can split a torsor of period p^m. But we have not shown that the hypothetical Sha torsors split over any member of such a collection. In particular the bounded-rank result in one fixed anticyclotomic tower does not cover arbitrary abelian splitting fields with varying ramification. No new rank-growth upper bound is proved here.

## 5. Why metabelian points are not a solution to the height obstruction

The elementary finite-coefficient construction actually supplies metabelian points for every torsor under E with CM defined over K. Here metabelian means the commutator subgroup of the finite Galois group is abelian; define K^meta as the compositum in a fixed algebraic closure of all finite Galois metabelian extensions of K. Finite composita still have metabelian Galois groups because they embed in products of such groups.

Let C/K have period N, and f:C->E be a K-map equivariant for [N]. Its fiber above any K-rational point is a finite etale torsor under E[N]. On its geometric points the Galois action is by affine maps of the form t -> rho(g)t+c(g), after choosing a geometric origin in the fiber. Its splitting field therefore has Galois group contained in

    E[N] semidirect im(rho).

Here both E[N] and im(rho) are abelian: the latter follows from the rank-one CM torsion-module structure over O_K/(N), in the family considered. Thus this group and every subgroup of it are metabelian. Every point in the fiber is defined over K^meta. In particular C has a K^meta-point, without any local solubility condition.

For the coherent tower C_j and f_j from the previous height audit, fix the rational origin O in E. The finite nonempty geometric fibers f_j^(-1)(O) are compatible under the tower maps u_j, which are surjective on these fibers over the algebraic closure. Their inverse limit is nonempty by finite-set compactness, and every element at every level belongs to K^meta. Thus one can ALWAYS choose compatible K^meta-points in such a tower, even if its first torsor is nontrivial. Their image on E is the fixed origin.

But the same affine-group argument applies to the division fibers [N]^(-1)(P) for any rational point P of infinite order. They are contained in K^meta, and their points have positive canonical heights hhat(P)/N^2 tending to zero. Consequently the Baker height gap over K^ab cannot be extended to K^meta. Enlarging the abelian field just enough to obtain this automatic splitting construction destroys the independent arithmetic inequality that was to yield a contradiction.

This identifies the precise mismatch between two available results: abelian height gap without a general abelian-point theorem, and automatic metabelian splitting without the height gap. No assertion is made that every smaller intermediate field has no height gap.

## 6. Disposition

We have obtained a proved necessary condition, (1), for minimal abelian splitting. It is not an upper bound on rank, nor a construction of compatible abelian points. Automatic metabelian splitting cannot be substituted into the previous argument. Neither of these deductions distinguishes a hypothetical nonzero divisible Sha summand from the known possibilities in a way that proves its absence.

The restricted rank-two problem and BSD remain open in this investigation. No new arithmetic rank certificate is claimed. Preserve the stop rule of theory-stage30.md: reopen the proof attempt only with a genuinely independent arithmetic input, not another equivalent criterion or finite census.
