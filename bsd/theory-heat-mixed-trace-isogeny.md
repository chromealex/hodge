# BSD heat — mixed trace-zero abelian varieties and exact isogeny kernel

Continuation of HEAT-011 at e982b0103dc63be446dd3dac8fc6135e7eae3d7b. This stage establishes the geometry of the mixed degree-p field factors, including an explicit geometric isogeny kernel, an arithmetic regulator identity, and a precise obstruction to comparing diagonal and off-diagonal factors by K-isogenies. It does not evaluate their Mordell-Weil ranks or analytic orders.

## 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), and two rational marked points satisfying the full split affine Kummer-image hypotheses at a fixed good split auxiliary prime p>=5. Take N=1 and M, H=Gal(M/K)=B x B, B=F_p^2 semidirect F_p^*, as in HEAT-010/011. Let L,J be projective lines in the dual of F_p^2, with corresponding index-p subgroups B_L,B_J. The degree-p fields A=A_L=M^(B_L x B), B'=B_J'=M^(B x B_J), and degree-p^2 compositum C=C_LJ=M^(B_L x B_J) are as in HEAT-011. The Galois set of K-embeddings of C into M is the Cartesian product of the two degree-p embedding sets. All geometric endomorphisms of E are defined over K and End^0(E)=Q(i): the curve has j=1728 and the CM automorphism is defined over K.

Literature audit on 2026-12-09: B. Mazur, K. Rubin, A. Silverberg, Twisting commutative algebraic groups, Journal of Algebra 314 (2007), 419–438, DOI 10.1016/j.jalgebra.2007.02.052, https://www.sciencedirect.com/science/article/pii/S0021869307001779 (publisher abstract), https://arxiv.org/abs/math/0609066 (abstract). The indexed text of the authors' preprint, Proposition 1.6 and Corollary 2.5, describes the general Hom and isogeny construction; direct PDF open failed, so no complete PDF inspection is claimed. Torsion and twists of abelian varieties, DOI 10.1112/blms.12952, https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.12952, Definition 2.1 and Example 2.2 (retrieved HTML), also describes twists and restriction of scalars. Searches additionally located the established regulator finite-index identity and normalization issues in Dokchitser–Evans–Wiersema, On a BSD-type formula for L-values of Artin twists of elliptic curves, DOI 10.1515/crelle-2020-0036 (indexed excerpt, not a full PDF inspection). General twisting, trace-zero factors, Schur's lemma and regulator index formulas are not claimed as new. Candidate contribution is the specialized tensor isogeny kernel and saturated mixed-lattice control for this Kummer family, with the precise no-isogeny obstruction. No exhaustive priority or independent proof audit.

## 2. Explicit four-factor isogeny

Write X=Res_(C/K) E, X_A=Res_(A/K) E, X_B=Res_(B'/K) E. Let T_A=ker(Tr_(A/K):X_A->E) and T_B=ker(Tr_(B'/K):X_B->E). Here trace is the morphism obtained by summing conjugate points; each kernel is connected, since over M it is the kernel of the sum E^p->E, isomorphic to E^(p-1). The natural inclusions X_A->X and X_B->X become replication of the corresponding row or column coordinate over M.

Define Y_LJ as the intersection inside X of the two trace kernels Tr_(C/A) and Tr_(C/B'), where the target restrictions to K are implicit. Over M identify X with E^(p x p). The two trace maps are row and column sums. Their common kernel is isomorphic to E^((p-1)^2) by freely choosing the upper-left (p-1) by (p-1) block and solving the last row and column by negative sums. In particular it is connected, so the common kernel is an abelian subvariety over K, not just its identity component.

There is a K-morphism
    f:E x T_A x T_B x Y_LJ -> X
given by the sum of the four inclusions (E is replicated constantly). Over M let e_1,...,e_p denote the standard lattice of one p-element embedding set. The zero-sum sublattice has basis e_i-e_p, i=1,...,p-1, and the constant sublattice has basis 1=(1,...,1). Denote by D_p the p-by-p integer matrix with columns (e_1-e_p,...,e_(p-1)-e_p,1). The two single-row factors, constant factor and mixed factor of f have exactly the tensor-product columns of D_p tensor D_p, up to reordering. The mixed lattice is the tensor of the two zero-sum lattices, as also follows from the free upper-left block description. Thus f is an isogeny.

Add the first p-1 rows of D_p to its last row and then subtract the first p-1 columns from the last column. These integral unimodular operations give diag(1,...,1,p). Tensoring the two unimodular transformations proves that the Smith diagonal of D_p tensor D_p consists of
    1 repeated (p-1)^2 times,
    p repeated 2(p-1) times,
    p^2 repeated once.
The entries may be ordered as written by a permutation. Consequently, over M, the kernel of f as a group scheme is isomorphic to
    E[p]^(2(p-1)) x E[p^2].
This is an M-isomorphism, not an asserted decomposition of the kernel as a K-Galois module. E is an elliptic curve in characteristic zero, so deg[n]=n^2. The geometric degree is therefore exactly
    deg(f)=p^(4p).
Equivalently det(D_p tensor D_p)=p^(2p) in absolute value. No computation of E(C) or BSD is used in this argument. The geometric kernel is killed by p^2, but the exponent of an arithmetic point-lattice index must be justified separately.

## 3. Mixed trace projectors on Mordell-Weil and exact regulator identity

Let V_C=E(C) tensor_Z Q. Use the absolute canonical height on E (not the height multiplied by the number-field degree), with pairing defined by half the quadratic polarization. It is positive definite on V_C after extension to R, and Galois invariant on E(M) tensor Q because E is defined over Q. Put
    e_A=P->(1/p) Tr_(C/A) P,
    e_B=P->(1/p) Tr_(C/B') P,
viewing the target spaces inside V_C. They are the orthogonal projections onto E(A) tensor Q and E(B') tensor Q. Indeed identify V_C with the B_L x B_J invariants of E(M) tensor Q. Galois descent of invariants holds after tensoring: averaging over the subgroup sends any invariant rational vector to a rational multiple of a trace of a point. On this invariant space the trace averages are the full group averages over, respectively, the second B and the first B factor. To check the first equality, average over the second B factor, whose action on the embeddings of B' has stabilizer B_J of index p; the vector is B_J-invariant. The second equality is analogous. These two group averages commute since the two factors commute, and are self-adjoint by height invariance.

Hence the four commuting orthogonal idempotents are
    e_0=e_A e_B, e_1=e_A(1-e_B),
    e_2=(1-e_A)e_B, e_3=(1-e_A)(1-e_B).
They sum to identity and their images are pairwise orthogonal for the absolute canonical height. The first projects to E(K) tensor Q; the last image W is the common zero trace space on rational vectors. Its dimension equals
    dim_Q W=rho(C)-rho(A)-rho(B')+rho(K)=m_LJ.
It is also the rational Mordell-Weil space of Y_LJ under X(K)=E(C) and the identification by the two trace morphisms. Kernel-after-tensoring equals tensor-of-kernel by exactness of rational localization, and connectedness of Y_LJ was proved above.

For the free lattice Lambda=E(C)/E(C)_tors, inside V_C, define Lambda_i=Lambda intersect im(e_i). All four are saturated in Lambda. Write Lambda_sum=direct sum_i Lambda_i. Each p*e_A and p*e_B sends Lambda into Lambda (trace of a point is a point, torsion maps to torsion). Each p^2 e_i is therefore integral on Lambda, and
    p^2 Lambda subset Lambda_sum subset Lambda.
In particular Lambda/Lambda_sum is a finite p-primary group killed by p^2, with index I satisfying 1<=I<=p^(2 rho(C)). This bound is valid for the saturated lattices as defined, with no assumption that all invariant vectors modulo torsion have invariant point representatives. In particular do not replace Lambda_0 by the image of E(K) modulo torsion without a separate saturation calculation.

Define Reg_abs(Lambda_i) using the restricted absolute height pairing on a Z-basis of Lambda_i, and use determinant 1 in rank zero. Since the spaces are orthogonal, the Gram matrix for the concatenated bases is block diagonal. Since the change-of-basis matrix from a basis of Lambda has determinant of absolute value I, we obtain the exact identity
    Reg_abs(E/C)= product_i Reg_abs(Lambda_i) / I^2.
If a conventional regulator normalized by the degree of C is used, the determinant scales by [C:Q]^rho(C); the identity here deliberately uses a single absolute pairing on all lattices. It does not determine the mixed regulator or its rank. The geometric degree of f does not imply equality with the arithmetic index I.

## 4. No isogeny comparing different mixed factors over K

Over M the four factors are powers of E. The action of H on the geometric coordinate lattice of Y_LJ is the tensor product of the two zero-sum representations of the degree-p embedding sets. Rationally this is the absolutely irreducible representation W_LJ with character tau_L tensor tau_J, by HEAT-010/011. This assertion follows also from the explicit common-kernel embedding over M; the coordinate action permutes the two sets separately.

For any pair Y_LJ, Y_UV, every geometric rational homomorphism over M is a matrix with entries in End^0(E)=K, using their M-isomorphisms with E^((p-1)^2). All these endomorphisms of E are fixed by H. A matrix descends to K exactly when it intertwines the two coordinate actions (Galois descent of morphisms). Tensoring with Q commutes with the finite invariants; clearing denominators gives the corresponding genuine homomorphisms up to rational scaling. Thus
    Hom_K^0(Y_LJ,Y_UV)=Hom_(K[H])(W_LJ tensor_Q K,W_UV tensor_Q K).
The same description applies to geometric rational homomorphisms, since all coordinate matrices with entries in End^0(E) are already defined over M. By absolute irreducibility and inequivalence of the ordered-pair characters,
    Hom_K^0(Y_LJ,Y_UV)=0 if (L,J)!=(U,V),
    End_K^0(Y_LJ)=K.
The latter is a field; Poincare complete reducibility over K would give a nontrivial idempotent if Y_LJ had a nontrivial proper K-abelian subvariety. Hence Y_LJ is K-simple, although over M it is a power of E and is generally not geometrically simple. Different ordered pairs are not K-isogenous, even for (L,J) and (J,L) with L!=J. This last assertion is consistent with the equality of rational-norm Dirichlet series from conjugation in HEAT-011: it is not equality of labeled local Euler factors at every prime ideal of K.

For clarity, complex conjugation sends Y_LJ up to K-isomorphism to the conjugate of Y_JL by the same row-swap argument in HEAT-011; at least a K-isogeny follows from the corresponding coordinate representations. The Q-Weil restrictions Res_(K/Q) Y_LJ base-changed to K are products of Y_LJ with its K-conjugate. Therefore if the two unordered pairs {L,J} and {U,V} differ, any Q-homomorphism of their Weil restrictions would base-change to a K-homomorphism between products of disjoint ordered-pair factors. All four block Hom spaces vanish. In particular no Q-isogeny between such restrictions exists.

The L-function of Y_LJ over K, with common omitted factors, is the mixed quotient F_LJ of HEAT-011: this follows from the isogeny f and the corresponding single-row trace-zero isogenies, or directly from its coordinate representation. The rank of Y_LJ(K) is m_LJ. Thus the central-order comparison t_LJ=m_LJ is precisely a BSD rank statement for these twisted abelian varieties, not a consequence of their geometric realization.

## 5. What height positivity alone cannot show

The positive definite H-invariant height on E(M) tensor Q makes its distinct rational isotypic subspaces orthogonal. One proof uses the central rational idempotents for the absolutely irreducible real-valued W_LJ, whose adjoint under a Galois-invariant pairing is obtained by replacing h by h^(-1); their real characters give self-adjoint idempotents. For any two different such representations their idempotents multiply to zero. This supplies orthogonality, not maps between different factors.

There is no purely representation-theoretic implication p^2*sum_L m_LL >=(p-1)*sum_LJ m_LJ from positivity of a Galois-invariant height and the CM complex structure. To see the limitation, construct abstract rational H-modules by taking arbitrary direct sums of the rational W_LJ tensored with K; give each its invariant positive form by averaging a positive form over H, and use the standard Euclidean form on K in the basis (1,i) so multiplication by i is orthogonal. Use equal multiplicities for swapped pairs and let the involution swap the ordered factors and act by conjugation on K, to model the CM involution. Such modules can have only one diagonal block (plus any chosen trivial summand), or only one swapped off-diagonal pair. Their mixed multiplicity sums have opposite signs in the proposed inequality. These are abstract countermodels to a deduction from these structural constraints alone, NOT realizability claims for actual Mordell-Weil groups, and do not rule out inequalities using Selmer conditions, ramification, point geometry or analytic nonvanishing.

Thus this particular isogeny/height route gives exact lattice and regulator information but cannot on its own resolve the central-order obstacle. The distinction between an arithmetic rank inequality and its analytic analogue must also remain explicit.

## 6. Handoff and limits

- Proved the explicit four-factor K-isogeny with geometric kernel E[p]^(2(p-1)) x E[p^2] over M and degree p^(4p); no assertion on its K-Galois splitting.
- Proved four orthogonal rational trace projections, the saturated p-primary lattice index bound and regulator product identity with absolute normalization.
- Proved K-simplicity and the ordered-pair Hom obstruction, and the corresponding distinct-unordered-pair obstruction over Q after Weil restriction. These follow from standard twisting and representation theory; the specialized application is candidate only.
- Executed exact integer matrix checks in JavaScript for p=3,5,7,13: 65,104 checks, including explicit unimodular Smith transformations for the tensor matrix, Smith multiplicities and projector resolution/orthogonality on all coordinate basis vectors. p=3,7 are algebraic fixtures only. These checks are not tests of actual curve ranks, actual point-lattice indices, or L-function orders. Full Node suite and independent formal proof checking not run.
- Added HEAT-012 to ORIGINAL-PROOFS.md with priority pending. Next: use additional arithmetic beyond the isogeny/height formalism, e.g. local Selmer conditions in the mixed trace-zero factors, or abandon the fixed-level approach if that does not supply an analytic bridge. No proof of BSD or RH, no bound on the actual mixed analytic orders.
