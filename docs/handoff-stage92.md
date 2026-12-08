# HODGE — stages 91–92: projective spin periods and a three-period linear-independence criterion

Base: a12ec2224a1d17c4e1344f67bf6f4f68a8ed0961.

Proof-first. The aim is to replace the previous sufficient transcendence-degree threshold by a more targeted sufficient linear-independence statement. No new special-value transcendence or linear-independence lower bound is asserted. The spin comparison from stages 58, 62 and 64 is a prior candidate and is used explicitly as a hypothesis where needed.

## 1. Stage 91: equality of projective period fields

Let k=Qbar inside C. Fix an algebraic smooth parameter of the Dwork pencil and a good parameter of the candidate spin model above it. Let W be the polarized weight-three rank-four spin object, with Hodge types (3,0),(2,1),(1,2),(0,3), and V the weight-zero normalized rank-five Dwork invariant block. The following comparison theorem is conditional on the existence of an isomorphism

    V = (wedge^2_0 W)(3)

in the category of objects with compatible rational Betti and algebraic de Rham realizations. Here the primitive exterior square is the kernel of the alternating pairing wedge^2 W -> Q(-3), and (3) denotes the Tate normalization. A motivated isomorphism over k of the indicated objects, compatible with the polarizations up to nonzero rational constants, would suffice. The previous stages propose such an isomorphism; this note does not upgrade a Betti VHS comparison or a comparison of l-adic traces to a de Rham comparison. In particular this assertion does not depend on assuming that arbitrary ordinary Hodge tensors are motivated.

Choose rational Betti and k-de Rham bases of W and choose bases of the corresponding pairing target Tate lines. By algebraic changes of basis one can put the two nondegenerate alternating forms into standard symplectic form. Write M for the resulting complex invertible spin comparison matrix from Betti to de Rham. The matrix is a symplectic similitude,

    M^T J M = lambda J,

where lambda is the nonzero comparison scalar of Q(-3) in the chosen bases. Up to nonzero algebraic factors and the convention for the comparison direction it is (2*pi*i)^3 or its inverse. In particular lambda is a nonzero complex number and lies in k(M_ij). The analogous normalized comparison for V, written P as in stage 90, becomes in compatible bases the restriction of lambda^(-1) wedge^2 M to the primitive exterior square. The factor lambda^(-1) is precisely the comparison of the inverse Tate line. All changes to the chosen V bases use algebraic entries and do not affect its period field.

Define the projective period field

    K_proj(W) = k(M_ij/M_ab for all i,j),

where M_ab is any fixed nonzero entry. This does not depend on the choice of entry or of rational/algebraic bases. The primitive exterior-square representation normalized by the similitude defines the algebraic homomorphism

    rho : GSp4 -> SO5,  M -> lambda(M)^(-1) wedge^2_0 M.

The image preserves the quadratic wedge pairing after normalization and has determinant one by connectedness. Its kernel is exactly the central scalar torus: the derived group Sp4 has simple Lie algebra and acts nontrivially on the primitive exterior square, so the differential is injective there; the kernel in the derived group is central, and the two central elements act trivially on the exterior square. Equivalently, on passing to PGSp4 the differential is an isomorphism of the two dimension-ten simple Lie algebras and the kernel is trivial (a finite normal subgroup of a connected adjoint group is central). The image is all SO5 by equality of dimensions and connectedness. In characteristic zero this gives the usual isomorphism of algebraic groups PGSp4 = SO5 over k. The same proof applies to the isometry torsors with the chosen trivializations.

Because rho is invariant under scaling M, each entry of rho(M) lies in K_proj(W). Conversely the inverse algebraic group isomorphism recovers the projective class [M] from rho(M); in the chart M_ab != 0 the coordinate ratios are regular functions there. Over k those functions have values in the field of the entries of rho(M). This is an equality of actual subfields of C, not merely an equality of dimensions. Thus

    K_per(V) = K_proj(W).

No choice of a square root of the Tate comparison or of a spin lift of a complex matrix is necessary for this projective equality. It is also invariant under changes of the primitive exterior-square bases. The compatibility hypothesis on the comparison, not just the group isomorphism, is essential.

For the full spin period field K_spin=k(M_ij), put delta_spin=trdeg_k K_spin. If s=M_ab, then K_spin=K_proj(W)(s). The multiplier is homogeneous of degree two in the entries of M, so lambda=s^2 lambda(M/s), with the latter factor nonzero and in K_proj(W). Consequently K_spin is at most quadratic over K_per(V)(lambda), and

    delta_spin = trdeg_k K_per(V)(lambda),
    delta(V) <= delta_spin <= delta(V)+1 <= 11.

In particular, under the comparison hypothesis, delta_spin>=10 implies delta(V)>=9, and the stage-90 fixed-fiber criterion rules out every nonzero rational invariant Hodge vector. Conversely a nonzero rational invariant Hodge vector forces delta_spin<=9. A nonzero rational vector whose normalized de Rham realization is algebraic forces delta_spin<=7. These are sufficient thresholds, not lower bounds proved for the specific spin model. They respect the extra Tate period in the weight-three normalization.

## 2. Stage 92: a weaker sufficient condition involving only the holomorphic spin periods

This result requires only a rational polarized Hodge isomorphism between V and the primitive exterior square of W, not its algebraic de Rham or motivated compatibility. Thus it can be used independently of the stronger hypothesis of section 1.

Let W_B be the rational weight-three Hodge structure with the four distinct Hodge types above and alternating pairing psi. Choose a nonzero vector Omega in H^(3,0), and a rational basis of W_B. Let z=(z1,z2,z3,z4) be the coordinates of Omega in W_B tensor C. Define

    r_hol = dim_k span_k {z1,z2,z3,z4}.

This number is invariant under rational basis changes and under multiplication of Omega by any nonzero complex scalar, since scalar multiplication is an isomorphism of k-vector spaces. If W is realized geometrically and Omega is compared from a de Rham generator of F^3, these coordinates are the integrals of a holomorphic cohomology class against a dual rational homology basis, up to the common normalization and choice of comparison direction. For a subquotient realization, the same statement applies after the compatible rational Betti splitting. The definition itself only uses the Hodge line in the rational structure.

Theorem. If V has a nonzero rational Hodge vector, then r_hol<=2. Consequently r_hol>=3 suffices to prove that V has no nonzero rational Hodge vector. It suffices to exhibit three k-linearly independent coordinates in one rational basis. This is a linear-independence criterion, not a transcendence-degree criterion.

Proof. Using psi and the Tate normalization, identify the primitive exterior square with the space of trace-free symplectically self-adjoint endomorphisms of W_B. Explicitly psi identifies a bivector after division by the pairing target line with an endomorphism; alternation of the bivector means self-adjointness relative to the alternating form. Contraction of the bivector by psi corresponds up to a nonzero constant to trace. This is a rational Hodge isomorphism, so a nonzero rational invariant Hodge vector gives a nonzero rational endomorphism T which is trace-free, self-adjoint and a Hodge endomorphism.

Because each Hodge line of W has dimension one, T acts by scalars a,b,c,d in Hodge order (3,0),(2,1),(1,2),(0,3). The pairing pairs exactly the first line with the fourth and the second with the third, nondegenerately. Self-adjointness forces a=d and b=c; rationality and complex conjugation then force a and b to be real. Trace zero gives b=-a, and nonzero T gives a!=0. Thus T^2=a^2 I, with a^2=tr(T^2)/4 in Q_{>0}. In particular a belongs to k, and

    A_k=ker(T-a I : W_B tensor k -> W_B tensor k)

is a two-dimensional k-subspace (its complexification consists of the holomorphic and antiholomorphic Hodge lines). Omega belongs to A_k tensor_k C. Choose a k-basis u1,u2 of A_k. Writing Omega=c1 u1+c2 u2 shows every coordinate z_i is a k-linear combination of the same two complex numbers c1,c2. Hence r_hol<=2, as claimed. This proof includes both the rational split and real-quadratic cases of stage 64, without having to classify the quadratic fields or search for their discriminants.

Equivalently, the projective holomorphic period point must belong to a projective line defined over k if there is such an invariant rational Hodge vector. For example algebraic independence over k of two ratios z_i/z_j and z_l/z_j would imply r_hol>=3 and would suffice, but is stronger than needed. Conversely r_hol<=2 does not by itself give a rational Hodge vector: the algebraic plane must additionally be the correct conjugation-stable symplectic plane and satisfy the rational or quadratic-conjugate complement condition of stage 64. We claim only a necessary condition on r_hol.

This is a narrower sufficient target than proving delta(V)>=9 for the full comparison matrix; no implication between the two sufficient numerical conditions is needed or asserted. In particular it asks for three linear rather than nine algebraically independent periods, and does not require the motivated de Rham comparison. It is not a finite numerical height search, and numerical approximations of three coordinates do not prove their linear independence over k.

## 3. Literature applicability and actual remaining gap

The January 21, 2026 revision (v3) of Kreutz–Shen–Vial, De Rham-Betti classes with coefficients, arXiv:2206.08618, was checked at https://arxiv.org/abs/2206.08618v3 (abstract and version history). Its results concern de Rham–Betti classes of products of elliptic curves, subject to the stated coefficient-field/CM hypotheses, and certain hyper-Kahler situations. Neither the revised abstract nor the previous version provides a theorem asserting r_hol>=3 for this weight-three parabolic variation, or delta_spin>=10 at the two arithmetic test parameters. In particular algebraicity of de Rham–Betti classes does not itself give maximal transcendence degree for a general period matrix.

The geometric spin construction uses the parabolic H^1 of a tensor product of two varying elliptic local systems on a punctured curve (equivalently a summand of degree-three cohomology of a compactified elliptic fiber product). It is not an identification with the cohomology of a product of finitely many fixed elliptic curves over k. Merely having elliptic curves as fibers cannot justify applying an analytic subgroup theorem for fixed abelian varieties to the integrated parabolic periods. The earlier stage-54 motivated abelian-type obstruction, conditional on its arithmetic group assumptions, is another reason to avoid treating such a realization as already established. No new assertion about abelian-type motives is required here.

The ordinary Hodge-vector problem therefore remains open. A concrete next target is to prove that the span of the four normalized holomorphic periods of W at either test parameter has k-dimension at least three, for example via a genuinely applicable special-value linear-independence theorem. A theorem about functional monodromy or generic values does not settle that problem. If no such theorem applies, the missing special-value statement must be recorded as open rather than replaced with more finite-height arithmetic.

## 4. Verification and limits

Both new statements are exact algebraic arguments: the group isomorphism and coordinate-field argument in section 1, and the elementary self-adjoint eigenspace argument in section 2. The former assumes the prior compatible spin comparison, the latter assumes only the prior rational Hodge comparison. Neither prior comparison was independently reverified here. The connected arithmetic SO5 certificates are not needed for these sufficient criteria. No new period lower bound, ordinary Hodge rank, counterexample or proof of the Hodge conjecture is claimed. No code or numerical data changed; no regression tests or CI runs were performed. Independent mathematical review remains necessary; no priority claim.

References: prior stages 54, 58, 62, 64, 90 for the spin representation, parabolic construction, conditional comparison and normalized period convention; standard exceptional isomorphism PGSp4 = SO5 (proved above via the primitive exterior square); T. Kreutz, M. Shen, C. Vial, De Rham-Betti classes with coefficients, arXiv:2206.08618v3, 21 January 2026, abstract and version history as specified above.

Files: docs/handoff-stage92.md and README.md only.
