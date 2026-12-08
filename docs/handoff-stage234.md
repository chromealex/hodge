# HODGE — stages 231–234: boundary endomorphism algebra, minimal spin arithmetic, and exact correspondence defects

Base: 06162debb46ca2bee7d3bf9ce13011cf364b7869 (stage 230).

Scope. Return to the geometric spin threefold of stages 58,64,169–170. Classify its two explicit boundary elliptic factors at both marked parameters, derive the arithmetic restriction on genuine algebraic correspondences using only the two-prime invariant obstruction and a quadratic-twist comparison, and identify the remaining ordinary self-adjoint Hodge endomorphism defect of H^3. The classification of the boundary factors is an exact new computation. All claims involving the geometric spin and Dwork comparison are conditional on that comparison and the earlier explicitly stated geometric and arithmetic inputs. No ordinary-to-etale theorem, Hodge rank determination, or general Hodge conjecture proof is obtained.

## 1. Stage 231: CM and non-CM boundary factors at the two fibers

Use the specified smooth projective threefold Y from stage 169: the blowup of the four nodes of the fiber product of relatively minimal elliptic surfaces over P^1_v with

    E1(q): y^2=u^3-3u+2-4q,
    E2(q): y^2=u^3+(u+q/27)^2/4,
    q1=v/(v-1), q2=r/(r-v).

The parameter satisfies x=1/z=-4r/(1-r)^2; r is one of the reciprocal roots at either marked x. The two boundary elliptic factors in stage 170 are E2(q*) at v=1 and E1(q*) at v=r, with q*=r/(r-1). In particular

    q*(1-q*)=x/4,    q*=(1 +/- sqrt(1-x))/2.

The fields of definition of q* are Q(sqrt(33)) and Q(sqrt(10)), respectively. These are parameter fields, not proposed fields of real multiplication on the interior spin object.

Using the Weierstrass invariants in stage 169 gives the following exact formulas (the Weierstrass discriminant is sixteen times the cubic discriminant):

    j(E1)=432/[q*(1-q)]=1728/x,
    j(E2)=27*(9-8q)^3/[q^3*(1-q)].

Thus j(E1)=287496 at x=8/1331 and j(E1)=8000 at x=27/125. By the classical CM j-invariant classification these are the invariants of the orders of discriminants -16 and -8, so the geometric rational endomorphism fields K_CM are Q(i) and Q(sqrt(-2)). The standard table was checked in the official Sage reference page, Complex multiplication for elliptic curves, cm_j_invariants_and_orders, https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/cm.html. This is an application of an established CM classification, not a new proof of that classification.

The second j-invariant is nonrational on both parameter sheets. Its trace and norm in the quadratic parameter field, evaluated by exact arithmetic modulo q^2-q+x/4, are

| x | trace j(E2) | norm j(E2) |
|---|---:|---:|
| 8/1331 | 46086457667877/8 | 1721928883951033857/16 |
| 27/125 | 94972000 | 165686944000 |

Nonrationality of j alone does not exclude CM. Instead the new audit counts E2 at the following split primes, checking both reciprocal parameter roots. It enumerates every affine (u,y) pair satisfying the reduced equation and adds the point at infinity. All these primes are >3, the parameter polynomial is integral with distinct roots, and q is neither 0 nor 1; therefore the displayed elliptic models have good reduction.

| x | p | q mod p | #E2(F_p) | trace t | t^2-4p | squarefree class |
|---|---:|---:|---:|---:|---:|---:|
| 8/1331 | 17 | 5 | 24 | -6 | -32 | -2 |
| 8/1331 | 17 | 13 | 12 | 6 | -32 | -2 |
| 8/1331 | 29 | 5 | 36 | -6 | -80 | -5 |
| 8/1331 | 29 | 25 | 24 | 6 | -80 | -5 |
| 27/125 | 13 | 2 | 18 | -4 | -36 | -1 |
| 27/125 | 13 | 12 | 18 | -4 | -36 | -1 |
| 27/125 | 31 | 13 | 24 | 8 | -60 | -15 |
| 27/125 | 31 | 19 | 24 | 8 | -60 | -15 |

Since the trace is not divisible by p, each reduction is ordinary. Standard good-reduction specialization injects the geometric characteristic-zero endomorphism algebra into that of the geometric reduction (first extend the field so the particular endomorphisms are defined). For an ordinary elliptic curve over a finite field the latter rational endomorphism algebra is the imaginary quadratic field of Frobenius, Q(sqrt(t^2-4p)); it does not change under finite extension of the residue field. For the standard finite-field theorem see Andrew Sutherland, MIT 18.783 lecture 13, Theorem 13.6 and Corollary 13.7; the indexed theorem statement was checked at https://ocw.mit.edu/courses/18-783-elliptic-curves-spring-2021/6b139f926bbbe94db322ea23300b0246_MIT18_783S21_notes13.pdf . No external point count or full proof of the theorem is asserted. The injection can be seen by the faithful prime-to-p Tate-module action and smooth proper comparison at good reduction.

If E2 in characteristic zero had CM by some imaginary quadratic field, that field would have to be isomorphic to both ordinary Frobenius fields. The two square classes -2 and -5 at the first parameter, and -1 and -15 at the second, are incompatible. This excludes CM for E2 at both roots of each parameter. In particular E1 and E2 are not isogenous over C at either marked parameter: an isogeny identifies their rational endomorphism algebras. Thus this conclusion is about the specific boundary elliptic curves, not just the previously proved generic nonisogeny over C(v).

## 2. Stage 232: arithmetic comparison up to sign is sufficient

Recall from stage 170 the cohomological (not asserted Chow-idempotent) algebraic projectors and decomposition

    H^3(Y,Q) = K_bd orthogonal direct sum W,
    K_bd = H^1(E2)(-1)^8 direct sum H^1(E1)(-1)^6.

The boundary part has rank 28, the interior W has rank four with one-dimensional Hodge components (3,0),(2,1),(1,2),(0,3), and H^1(Y)=0. Thus the middle-degree cup pairing is a polarization up to the fixed Hodge sign convention. We retain the geometry and relative realization of stages 64,169–170 as dependencies. The boundary projector is given by the Gysin correspondences and inverse E8/E6 Cartan matrices; subtract it from the algebraic degree-three Kunneth projector to obtain P_W. Both Y and these correspondences are defined over an algebraic number field after finite extension at the marked r. The relative version on a suitable smooth algebraic parameter curve follows using the same node resolution and boundary components, after finite etale labeling if needed. These relative constructions were not independently rebuilt in this pass.

Assume the stage-58 geometric rational local-system isomorphism on the common parameter cover between normalized Dwork V and the primitive exterior square P=(Lambda^2 W)_prim(3), both of weight zero. This assumption includes the full geometric identification of periods (not just one scalar solution) and the parabolic geometric realization. The underlying rational Hodge comparison then follows by the one-dimensional fixed part argument, as in stage 58. The present step does not claim to prove the period-to-geometric comparison anew.

For the minimal arithmetic consequences we need only one l-adic realization, l=193, and do not need the additional motivated comparison of stage 62, its Fermat determinant argument, or the absence of the quadratic orientation twist proved in stage 60. Indeed by Betti-etale comparison the geometric Hom space between P_l and V_l is one-dimensional and generated by the comparison T_l; geometric absolute irreducibility comes from the earlier SO5 result for the varying system. The arithmetic fundamental group normalizes its geometric subgroup, so it acts on this Hom line by a continuous character chi_l. The adjoint of T_l with respect to the normalized flat orthogonal forms satisfies T_l^dagger T_l=lambda I with lambda!=0 by irreducibility. Hence the invariant trace pairing on the Hom line is nonzero, and chi_l^2=1. This is the sign part of the proof already recorded in stage 60. It follows that after a finite extension of the parameter number field the specialized comparison is an isomorphism of l-adic Galois representations. A quadratic twist never affects the property of being fixed by an open subgroup. Thus the two-prime obstruction of stages 34 and 230 transfers to the normalized primitive exterior square without the stronger motivic comparison or the orientation calculation.

In dimension four with a nondegenerate alternating form, the normalized primitive exterior square is naturally the space of trace-free self-adjoint endomorphisms for the symplectic adjoint, with the conjugation action of GSp4. This identification is algebraic and works over Q_l as well as over Q. It follows from the transferred two-prime obstruction that

    no nonzero trace-free self-adjoint endomorphism of W_l
    can be fixed by an open Galois subgroup.

In particular any self-adjoint endomorphism of W induced by an algebraic correspondence is scalar. The argument applies even to a correspondence over C: spread a representative of its cycle class on Y x Y to a connected finite-type base over Qbar, and specialize at an algebraic point where its cohomological class is the same. Projective cycle-class constancy in a flat family, after shrinking, follows from the usual relative cycle class in the constant cohomology local system. All finitely many defining data then descend to a number field, where the compatible etale action is potentially invariant. We only need invariance of the actual correspondence, not of an arbitrary ordinary Hodge endomorphism.

There is a further consequence using only this self-adjoint obstruction rather than full connected arithmetic GSp4. Let A be a smooth projective curve over C and consider any algebraic correspondence inducing a map H^1(A)(-1) -> W, using P_W on the target. Its image is a rational Hodge substructure of level one, hence if nonzero a proper subspace of W (which has a (3,0) component). The polarization restricts nondegenerately to the image by Hodge theory. Spread the curve and correspondence over a connected smooth finite-type Qbar base, with Y and P_W fixed. The induced map of cohomology local systems has locally constant image rank, so its specialization at an algebraic point has the same rank, and is still a Hodge morphism. At that point its l-adic image is stable under the Galois group after finite extension. Nondegeneracy of the pairing on that image follows by Betti-etale comparison. The orthogonal projector onto this l-adic image then commutes with the finite-index Galois group. Its trace-free part is nonzero because the image is proper and nonzero. This contradicts the preceding obstruction. Therefore every such map is zero. This proof does not assume the image projector is an algebraic cycle or that arbitrary Hodge morphisms out of H^1 are algebraic. The same proof applies to H^1 of a smooth projective surface, by spreading the source and morphism of cohomologies; it is not restricted to curves.

Consequently geometric coniveau-one of W is zero under these weaker comparison hypotheses: the support Gysin description in degree three expresses it by images of H^1 of smooth projective resolutions of divisors, and their projections to W vanish. The previously identified K_bd is itself supported on divisors, so N^1 H^3(Y)=K_bd. This recovers the conditional coniveau conclusion of stages 168,170 without invoking full connected arithmetic GSp4 or the stronger motivated comparison. No implication about ordinary Hodge-coniveau one follows.

For the full algebra of algebraic correspondence actions (including skew-adjoint maps) we will additionally use the earlier connected arithmetic SO5 certificate at l=53, as in stages 37–40 and 60. The same sign-only comparison suffices. The identity component of the group on W lies in GSp4 and its image in the primitive normalized wedge is SO5. The derived Lie algebra maps onto so5 through the central isogeny Sp4->SO5, hence is sp4; therefore the connected group contains Sp4. Its standard representation is absolutely irreducible and has scalar commutant. This gives scalar-only potentially invariant endomorphisms of W without a claim about ordinary Hodge endomorphisms. The full arithmetic group hypothesis is used only where explicitly stated.

## 3. Stage 233: exact algebraic endomorphism algebra on H^3(Y)

Write AlgEnd(H^3(Y)) for the image of rational codimension-three algebraic correspondences on Y x Y acting on H^3. This is an algebra over Q; it is not the Chow ring or an assertion about Chow-level idempotence. The boundary factors in section 1 give

    End_HS(K_bd) = M_8(Q) direct sum M_6(K_CM),

since the two weight-one Hodge structures are nonisogenous, one has geometric End^0=Q and the other End^0=K_CM. Here a rational Hodge morphism of H^1 of elliptic curves is induced by a rational algebraic homomorphism of their complex elliptic curves (multiply by an integer to make it integral on lattices; its complex-linear torus map is algebraic). Thus every boundary endomorphism is realized by algebraic correspondences: compose these elliptic homomorphisms and the matrix units between copies with the explicit Gysin and dual correspondences of stage 170. The inverse Cartan matrices supply the left inverses on the boundary. All other degrees can be removed with the existing cohomological projectors.

Any algebraic off-diagonal map K_bd->W is zero by section 2, using its composition with each of the boundary inclusions. The reverse maps are zero by taking the correspondence adjoint with respect to the middle-degree cup pairing: transposition of a degree-preserving correspondence realizes this adjoint, and both projectors are orthogonal. Under the additional connected arithmetic SO5 hypothesis at l=53 the endomorphism block on W is scalar, by section 2. The scalar projector P_W is algebraic. Hence the exact conditional algebra of correspondence actions is

    AlgEnd(H^3(Y)) = M_8(Q) direct sum M_6(K_CM) direct sum Q,
    dim_Q AlgEnd(H^3(Y)) = 64+72+1 = 137.

Even WITHOUT the connected arithmetic SO5 hypothesis, retaining only the two-prime obstruction and the comparison up to sign, the self-adjoint subspace has exactly dimension

    dim_Q AlgEnd(H^3(Y))^+ = 36+36+1 = 73.

Indeed on M_8(Q) the adjoint is transpose relative to the nondegenerate symmetric Cartan form; its fixed subspace has dimension 8*9/2. On M_6(K_CM) it is conjugate transpose relative to the rational symmetric Cartan form: the elliptic polarization induces complex conjugation on the imaginary quadratic endomorphism field. The fixed subspace therefore has dimension 6^2 (multiplication by the symmetric Gram matrix identifies it with Hermitian matrices). These computations of dimensions are independent of choices of bases. On W the self-adjoint algebraic actions are scalar by the minimal two-prime argument. No other algebraic self-adjoint actions exist because the off-diagonal maps vanish. This weaker statement is the one needed for the Dwork Hodge problem.

## 4. Stage 234: distinguish the remaining ordinary Hodge alternatives

Retain the rational polarized Hodge isomorphism V ~= (Lambda^2 W)_prim(3), and the previous square-class-compatible identification of stage 167. Every rational Hodge endomorphism of W acts diagonally on its four one-dimensional complex Hodge components. Self-adjointness forces equality of the eigenvalues on each conjugate pair, so the dimension of the self-adjoint Hodge endomorphism space is one plus the dimension of the invariant rational Hodge space of the Dwork fourfold, either one or two. In the nonzero case a trace-free self-adjoint endomorphism T satisfies T^2=d I with d a positive rational. We recall the two cases with their exact consequences, without assuming T is algebraic.

- If d is nonsquare, W is rationally simple. Indeed a proper rational sub-Hodge structure would have to be one of the two conjugate-pair planes, and T acts on it by the scalar +/-sqrt(d), impossible for a rational endomorphism of that plane. In particular W has no level-one rational substructure. Its ordinary self-adjoint endomorphisms nevertheless include the real quadratic field Q(sqrt(d)); this is precisely a nonalgebraic self-adjoint defect of dimension one under section 2. The nonsquare case does not yield an elliptic curve sub-Hodge structure of W.
- If d is square, W splits into rank-two Hodge structures A of types (3,0),(0,3) and B of types (2,1),(1,2). The latter, after Tate twist (1), is the H^1 of a complex elliptic curve E_B up to a rational polarized Hodge isomorphism (choose a lattice and an integral positive polarization). This is an abstract Hodge identification, NOT an algebraic correspondence to Y. Its isogeny class is not known to equal either boundary elliptic curve.
- If there is no nonzero invariant ordinary Hodge vector, W is simple: otherwise a polarized rational Hodge subspace would give a nontrivial self-adjoint projector and hence a nonzero trace-free self-adjoint endomorphism. Consequently there are no ordinary off-diagonal Hodge maps between W and the rank-two boundary factors. This statement does not assert End_HS(W)=Q, because a skew-adjoint Hodge endomorphism could exist.

These observations give an exact conditional dimension test for all self-adjoint correspondences on H^3(Y). Define

    delta^+(Y)=dim End_HS(H^3(Y))^+ - dim AlgEnd(H^3(Y))^+.

The superscript refers to the cup adjoint, equivalently correspondence transposition on the endomorphism action; it is not a statement that an ordinary product cohomology tensor is symmetric without the odd-degree sign. The self-adjoint algebraic dimension is 73 by section 3 under the minimal two-prime arithmetic hypothesis. The self-adjoint Hodge endomorphisms consist of their two diagonal self-adjoint blocks and one independent off-diagonal Hodge morphism K_bd->W, whose reverse block is its adjoint. Hence

    delta^+(Y)=dim Hodge(V_B)+dim Hom_HS(K_bd,W).

The latter dimension is zero except possibly in the split case. In the split case the only boundary Hodge maps land in B, since A has incompatible Hodge types. Either E_B is isogenous to E2, giving dimension 8 (End^0(E2)=Q), or to E1, giving dimension 12 (six copies, each with a two-dimensional rational CM field), or to neither, giving zero. It cannot be isogenous to both. Thus the full list of possible defects is

| Ordinary invariant Hodge status | Additional condition | delta^+(Y) |
|---|---|---:|
| no rational invariant vector | -- | 0 |
| nonsquare norm | -- | 1 |
| square norm | B not isogenous to either boundary factor | 1 |
| square norm | B isogenous to E2 | 9 |
| square norm | B isogenous to E1 | 13 |

In particular absence of the self-adjoint correspondence defect on this explicit threefold is equivalent to the required absence of the Dwork invariant rational vector, assuming the earlier Hodge comparison and the minimal arithmetic comparison. Since the known noninvariant Chow support plus the two-prime exclusion reduce the marked-fiber Hodge conjecture to that absence (stage 230), this also gives a precise correspondence reformulation of the marked-fiber problem. It is not a proof of the Hodge conjecture for Y x Y. Even if the defect is zero, a skew-adjoint nonalgebraic Hodge endomorphism could remain, so one must not replace the self-adjoint test by the full endomorphism conjecture as a logically equivalent statement.

There is a separate fourfold reformulation of the square-norm branch. For any complex elliptic curve E, the degree-four Hodge classes on Y x E decompose under the rational Kunneth formula. The even-degree pieces are algebraic: H^2(Y) consists of divisor classes by stage 169, and H^4(Y) is algebraic by hard Lefschetz. The remaining piece H^3(Y) tensor H^1(E) corresponds, with the Tate twist and the elliptic polarization, to Hom_HS(H^1(E)(-1),H^3(Y)). Its projection into K_bd is algebraic by the elliptic homomorphism and boundary correspondence argument. Its projection into W has no nonzero algebraic class, by the curve-to-W obstruction of section 2. Therefore the exact cycle-class cokernel on Y x E in degree four has dimension

    dim_Q Hom_HS(H^1(E)(-1),W).

This is zero for all E if there is no square-norm vector; if the square-norm vector exists it is zero except for E in the isogeny class of E_B, where it equals 1 or 2 according to End^0(E_B). The argument allows arbitrary complex E, using the rank-spread step; it does not require E_B to be defined over Qbar. Other Hodge degrees on this fourfold follow from Lefschetz (1,1), hard Lefschetz and degree zero/top degree. Thus under the stated inputs the square-norm alternative is exactly the obstruction to the Hodge conjecture on ALL products Y x E with E elliptic. This sharpens the geometry of the split branch and makes clear which nontrivial Hodge correspondence would need to be understood. The nonsquare branch is not excluded by this product test. The result is a logical equivalence to a different restricted family of Hodge problems, not a known theorem for those products.

## 5. Verification and limits

Run node audit/stage234-spin-boundary-endomorphisms.mjs. Executed exact BigInt/rational arithmetic in the JS tool runtime: PASS, 42 counted checks. The code computes j-values in the actual quadratic parameter rings, verifies the trace/norm, enumerates all affine points and the point at infinity at eight reductions, checks ordinary traces and squarefree Frobenius fields, and verifies the finite dimension formulas. The CM table and standard ordinary good-reduction theorem are external known inputs; the proof of non-CM is the specialization argument using the exact counts. No new proof of the standard theorems is claimed.

The boundary algebra classification, the reduced comparison hypotheses, and the defect formula are separate from the computational fixtures. The earlier uniform geometric model, parabolic period identification, relative Hodge comparison, and two-prime arithmetic certificates were not independently reconstructed here; the full 137-dimensional algebra statement further assumes the connected arithmetic SO5 proof. No ordinary Hodge-to-etale compatibility is obtained. The two invariant ranks remain 0 or 1. No exact noninvariant rank improvement, general Hodge proof or counterexample, full historical regression, CI run or independent expert review. No priority claim.

Research decision: keep square and nonsquare cases separate. For the square case a genuine algebraicity theorem for the relevant elliptic correspondences or for the restricted products Y x E would suffice; for the nonsquare case a geometric realization of the real quadratic self-adjoint action would be necessary. Neither is currently available. The next arithmetic stage should identify actual tensor realizations that can force a candidate line to be preserved by the two witness Frobenius operators, not identify an abstract Hodge splitting with an algebraic splitting by assumption.

Files: this handoff, the boundary elliptic and dimension audit, README summary.
