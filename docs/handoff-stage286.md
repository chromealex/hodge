# HODGE — stages 285–286: explicit torus de Rham representatives and complement cohomology

Base: 7b81a43c3e33c4baad679ccb9f331a6177788a29. Scope: continue the open quotient of stage 284 by computing explicit algebraic differential forms and an all-pole-order exact reduction. No numerical special-value theorem or ordinary Hodge-rank improvement.

## 285. Sign summand and explicit residue basis

Set c=z^(-1), c!=0,1, T={prod_(i=0)^5 y_i=c} and f=sum_(i=0)^5 y_i-6. Let U={f=0} in T and W=T minus U. These are smooth affine varieties over Q for rational z. Use coordinates y0,...,y4 on T, with y5 determined by the product, and Omega=dlog(y0) wedge ... wedge dlog(y4). The permutation action of S6 on T preserves f and acts on Omega by the sign character: its action on the five-dimensional logarithmic lattice over Q is the permutation representation modulo the diagonal, with determinant sign.

Recheck stage 284. The boundary cohomology rows give weight zero rank five in H^3(D), weight two rank ten and weight four rank one in H^4(D), weight four rank ten in H^5(D) and rank six in H^6(D). The long exact sequence and linking-torus pullbacks give H^k(U)=H^k(T) for 0<=k<4, H^4(U)=V direct sum H^4(T), and zero for higher degrees. We use these earlier geometric arguments as dependencies; no new full independent verification of mixed Hodge theory is claimed.

The S6 action on V is exactly five copies of sign, in Betti and de Rham realizations. Indeed over the algebraic closure, rescaling the first original coordinate by a sixth root gives the symmetric t-model; permutations lift to it. The primitive invariant residue basis consists of the five classes Res(P^j Omega_P/F^(j+1)), j=0..4, where P is the product of the six homogeneous coordinates and Omega_P is the homogeneous projective volume form. P and F are symmetric, while Omega_P acquires the determinant of the permutation. By the invariant Jacobian-ring calculation and the Griffiths residue theorem these five classes are a basis. For the rational z-model the permutation action on the actual quotient is defined over Q, so this identification of its scalar sign action descends. On the other hand H^k(T)=wedge^k of the standard permutation-quotient representation (with the Tate structure) has no sign constituent for k<5. An elementary justification is that wedge^k of the six-dimensional permutation representation, for k<=4, is induced from sign on S_k and trivial on S_(6-k); restriction of the full sign to S_(6-k) is nontrivial, so sign does not occur. The exterior power of the standard representation is a direct summand. In degree five of the standard representation the determinant is sign. Thus on H^4(U) the rational group-algebra projector
    e_sign=(1/720) sum_(sigma in S6) sign(sigma) sigma^*
has image exactly V. It does not isolate a rational middle Hodge line in V.

The five cohomological residues
    omega_m=Res_U[Omega/f^m], m=1,...,5,
are an explicit algebraic de Rham basis for V. To check this with all normalizations, in the affine chart x5=1 of the original rational X let P=x0 x1 x2 x3 x4 and F=c x0^6+x1^6+...+x4^6+1-6P. On the ambient coordinate torus the finite map sends y_i=a_i x_i^6/P, with a0=c, other a_i=1 (including x5=1). Then f pulls back to F/P, and Omega pulls back to 6^4 dx0 wedge ... wedge dx4 / P, because the five-by-five exponent matrix is 6I-J. Consequently
    pi^*(Omega/f^m)=6^4 P^(m-1) dx0 wedge ... wedge dx4 / F^m.
These are exactly the projective Griffiths forms in the chosen affine chart (up to one fixed sign if a different volume convention is used). The residue map is natural under the etale pullback, and the primitive invariant classes restrict injectively by stage 284. Thus the five classes are independent and span the rank-five sign space. This uses the cohomological residue for higher-order poles, not a naive coefficient-of-1/f rule.

Background checked in this pass: the indexed statement of the Carlson–Griffiths residue theorem in Villaflor Loyola, Periods of linear algebraic cycles, Pure Appl. Math. Q., and the logarithmic residue complex in Poonen, Algebraic de Rham cohomology of an elliptic curve, https://math.mit.edu/~poonen/papers/deRham_for_curve.pdf ; the standard smooth-divisor residue sequence in Movasati's notes. Only retrieved text snippets were used, not a full PDF proof or an independent review of the theorems.

### All degrees of the complement

The Gysin/residue long exact sequence of the smooth divisor U in the smooth T gives
    H^(k-2)(U)(-1) -> H^k(T) -> H^k(W) -> H^(k-1)(U)(-1) -> H^(k+1)(T).
Both outer arrows vanish for 1<=k<=5: the first source, when nonzero, is pure weight 2k-2 and target pure weight 2k; for k<5 the last source is pure weight 2k and target weight 2k+2, and for k=5 the target is zero. This uses strictness/functoriality, not a conjecture. Thus there are short exact sequences. The closed form dlog f on W has residue one, and dlog f wedge any pullback torus class has residue that class with the corresponding Tate twist. This supplies a splitting for k<=4, and splits off the entire torus part of the residue in degree five. In degree five the five actual meromorphic forms Omega/f^m lift the remaining primitive residue basis. They are restrictions, after etale pullback to the ambient original coordinate torus complement, of projective Griffiths forms on P^5 minus X. Their source cohomology H^5(P^5 minus X) is pure weight six by the projective Gysin sequence, identified with primitive H^4(X)(-1). Transfer under the finite etale map of ambient torus complements identifies the invariant part and is a morphism of mixed Hodge structures. Hence these five lifts span a pure weight-six summand on W (one may also use weight strictness and the residue exact sequence). We obtain
    H^k(W,Q)=Q(-k)^(binom(6,k)), 0<=k<=4,
    H^5(W,Q)=V(-1) direct sum Q(-5)^6,
and higher cohomology is zero since W is smooth affine of dimension five. The top Tate classes are Omega and the five dlog f wedge four-fold torus generators; the primitive part is supplied by the five Griffiths lifts. The comparison of rational Betti and algebraic de Rham normalizations includes the usual Tate factors. In particular the top sign summand has dimension six, with weight-six rank five and weight-ten rank one. It is not a new weight-one motive or a source of a special-value theorem.

## 286. Explicit global pole reduction to regular four-forms on U

Let D_i=y_i partial_(y_i)-y5 partial_(y5), i=0,...,4, on the Laurent coordinate ring of T; these are precisely the logarithmic coordinate derivations with y5=c/(prod_(i=0)^4 y_i). Put s=y5, q_i=y_i-s=D_i f. Define polynomials
    L=1+s+s^2+s^3+s^4+s^5,
    A_i=s^(5-i) prod_(j<i) y_j,
    C_i=6 A_i-L, i=0,...,4,
    d=6(c-1).
The telescoping product identity prod y_i-s^6=sum_i A_i(y_i-s) and f=6(s-1)+sum_i q_i give the following global Bezout identity, valid in the coordinate ring of T:
    d=f L+sum_i C_i D_i f.
It is an exact identity of polynomials before restriction with d replaced by 6(prod y_i-1). In particular all denominators used below are nonzero at every smooth marked parameter.

For a Laurent polynomial g and integer k>=1, the exact five-form differential on W is
    d_ext(g C_i f^(-k) i_(D_i) Omega)
      = (D_i(g C_i) f^(-k)-k g C_i q_i f^(-k-1)) Omega,
where d_ext is exterior differentiation and i_(D_i) is contraction. This follows from D_i being divergence-free for Omega, and Cartan's identity. Multiplying the Bezout identity by g/f^(k+1) and applying this exact-form formula gives the all-order reduction
    [g Omega/f^(k+1)]
      = [(k L g+sum_i D_i(C_i g)) Omega/f^k]/(k d)
in H^5_dR(W). Unlike a local division by a partial derivative, this is valid globally on W, and the only new parameter denominator is a power of c-1. It applies to arbitrary Laurent numerators; it does not assert that all simple-pole numerators are independent.

For each m=1,...,5 define integer polynomials g_(m,m)=1 and, descending k=m-1,...,1,
    g_(m,k)=k L g_(m,k+1)+sum_i D_i(C_i g_(m,k+1)).
Then
    [Omega/f^m]=[g_(m,1) Omega/f]/((m-1)! d^(m-1)).
These polynomials are independent of c when expressed in the six y variables prior to imposing the product equation. Let E=sum_i C_i D_i. The Bezout identity says df(E)=d-f L, which equals d along U. Since df wedge i_E Omega=df(E) Omega, the simple-pole residue yields the global REGULAR four-form on U
    eta_m = g_(m,1) (i_E Omega)|_U / ((m-1)! d^m).
Indeed the difference between g Omega/f and (df/f) wedge g i_E Omega/d is regular along U (it is g L Omega/d); the residue is the stated expression. The residue convention uses df/f as the first wedge factor. As U is smooth of dimension four, regular four-forms are closed. Thus eta_1,...,eta_5 are explicit regular algebraic differential representatives of a basis of V inside H^4_dR(U), with no division by any y_i-y5. They can be used along with the five exterior logarithmic torus forms as a complete ten-class de Rham basis. S6 averaging can make the representatives sign-equivariant if desired; the cohomology classes already are.

This reduction works uniformly over the rational parameter ring with c and c-1 inverted in characteristic zero. It gives explicit generators with controlled parameter denominators, not an arithmetic bound for the integrals of these forms over rational Betti cycles. In particular the exact Hodge filtration still requires the comparison: the first two Griffiths classes span F^3 V, but a rational middle class exists exactly when a nonzero rational Betti vector is orthogonal to them. The algebraic de Rham forms and pole reduction alone say nothing about that rationality.

## Verification and limits

Run node audit/stage286-torus-residues.mjs. Equivalent exact JS arithmetic executed in the tool runtime: 742 checks PASS. The script verifies the six-variable polynomial Bezout identity, the five logarithmic derivatives, each descending exact polynomial identity for poles through order five, and the sign multiplicities using all 720 permutations. The five numerator support sizes are 1, 10, 45, 140, 350. The all-order pole reduction is proved by exact exterior differentiation, not extrapolated from those tests. No actual period integration, numerical transcendence estimate, new arithmetic trace counts, full regression, CI or independent mathematical review. Both original ordinary invariant Hodge ranks remain 0 or 1. No general Hodge proof or counterexample.
