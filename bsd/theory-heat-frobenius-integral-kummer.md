# BSD heat — Lang-fiber Frobenius diffusion and integral Kummer resonance

Continuation of 6a46d773, in the alternative heat/spectral program. We construct an actual cohomological operator containing the marked-point return and the two elliptic Frobenius eigenvalues. We then prove the exact separation of these pieces over characteristic zero, and retain the information which would be lost by rationalization in a lattice extension. The result gives a concrete integral target for subsequent work, but not a complex rank converse.

## 1. Scope and sources

For the Lang torsor and character-sheaf construction see SGA 4 1/2, Expose VI, appendix 1.22--1.23, retrieved HTML https://grothendiecksga.com/read/sga4.5/en/VI_1.html ; also the explanatory course https://openmaths.org/courses/GL-GLC/GL-GLC-05.html section 6.1 (retrieved). We give the relevant special-case constructions directly. The standard compact-support localization sequence, finite abelian character decomposition, and the Weil eigenvalue bound for elliptic curves are used. The étale Tate-module convention is discussed at https://openmaths.org/courses/LG-GAL/the-adic-tate-module-of-an-elliptic-curve.html (retrieved). We work with pullback by the q-power morphism on geometric cohomology, whose eigenvalues on H^1 are the roots of X^2-a_q X+q; on torsion points we use the q-power endomorphism. The use of these two compatible conventions avoids identifying the Galois action on a dual representation with the action on the original representation. No PDF was opened for analysis in this turn. No claim of novelty of Lang torsors, Kummer theory, or the standard characteristic-zero weight separation is made.

## 2. A marked Lang fiber gives an exact signed cohomological trace

Let E/F_q be an elliptic curve over a finite field, G=E(F_q), N=|G|, F the q-power endomorphism. Let lambda be a rational prime different from char F_q and take cohomology with coefficients in an algebraic closure of Q_lambda (character values then all exist). The isogeny L=F-1 is separable, since its differential is -1. It is finite and surjective and its kernel is exactly G; every geometric fiber is a free transitive G-set.

Fix P in G. The finite set S_P=L^{-1}(P) is Frobenius-invariant and invariant under translations by G. On its geometric points F(Q)=Q+P; in particular F^n(Q)=Q+nP. Set U_P=E minus S_P. The compact-support exact sequence for this open curve is
    0 -> Qbar_lambda -> H^0(S_P) -> H_c^1(U_P) -> H^1(E) -> 0,
    H_c^0(U_P)=0, H_c^2(U_P)=H^2(E).
All these maps respect Frobenius pullback and the deck translations. H^0(S_P) is the space of functions on the finite G-torsor, and constants form its trivial-character summand. Translation acts trivially on H^i(E): for example the pullback by the addition map on H^i(E x E) can be restricted to {g} x E, and Kunneth shows that the result is independent of g, since positive-degree classes of the first factor pull back to zero at a point and degree-zero classes are constant. At g=0 the result is the identity.

Consequently
    Tr(F^n | H_c^1(U_P)) = alpha_q^n+beta_q^n+N*1_{nP=0}-1.
Indeed the trace on H^0(S_P) is the number of fixed geometric points of the permutation F^n. This uses the localization sequence and does not assume a choice of splitting. The same formula with a deck translation by A in G composed with F^n has indicator nP+A=0. As a consistency check the fixed-point equation for F^n alone on E is the usual count N_n=1+q^n-alpha_q^n-beta_q^n, and deleting the stable fiber removes N or zero fixed points.

For marked generator reductions P_1,...,P_r in G define a lazy convolution operator on H_c^1(U_P):
    D = prod_i (2I+tau_{P_i}^*+tau_{-P_i}^*)/4.
It commutes with F. Let nu_m denote the lazy coordinate-walk distribution of the earlier heat notes. Trace additivity gives the exact combined formula
    Tr(F^n D^m | H_c^1(U_P))
      = alpha_q^n+beta_q^n-1
        +N * sum_{v in Z^r} nu_m(v) 1_{nP+sum_i v_i P_i=0}.
For P=0 the last summand is N times the usual return probability. This is a genuine cohomological realization of the walk with Frobenius, not a new equality of complex L-values. It also works for an arbitrary finite probability distribution on deck translations; positivity of D is not needed for the identity. The real-valued trace is obtained from the algebraic formula, not by treating Q_lambda as an ordered field.

## 3. Exact separation: why the rational combined trace is insufficient

The trivial-character part of H_c^1(U_P) maps isomorphically to H^1(E). The nontrivial-character part is exactly the quotient H^0(S_P)/constants. This follows by applying the character idempotents of the finite deck group to the localization sequence; division by N is legitimate in characteristic zero, even when lambda divides N. In a nontrivial character chi the quotient is one-dimensional, with F acting by chi(P) and D by prod_i (2+chi(P_i)+chi(P_i)^(-1))/4. We take the action on functions by pullback, so the character convention f(Q+g)=chi(g) f(Q) gives the displayed sign; inverting all characters is equivalent.

This also gives the canonical splitting for the two operators:
    H_c^1(U_P) = H^1(E) (trivial-character sector)
                  direct sum all chi!=1 of Qbar_lambda(chi).
On H^1(E) the walk is identity and the Frobenius eigenvalues are alpha_q,beta_q, of complex absolute value sqrt(q). On the other summands Frobenius is a root of unity and the walk eigenvalues, in a complex embedding, are in [0,1]. These are distinct weights even without using the deck idempotents. In particular every polynomial in F,D preserves both sectors and its trace separates into their contributions. Products over finitely many primes and tensor products of these already split representations preserve this separation; they do not supply a new off-diagonal map between the sectors. This is a precise obstruction to the proposed coupling by ordinary character-zero cohomological trace alone, not a theorem ruling out all motivic or spectral methods.

For example subtracting the trace of the proper curve removes precisely the elliptic contribution; the remainder is the augmented permutation trace. Inserting a fixed positive scalar or using the determinant of F-D does not change the block structure. Thus the exact identity in Section 2 does not by itself give any estimate of the central Euler product or of the low-frequency analytic heat energy. A stronger invariant must use more than the semisimplified characteristic-zero spectrum.

## 4. Integral marked-point Frobenius extension

Instead of ignoring the information lost under rationalization, retain a different, explicit integral object. Fix marked points P_i in G and define T=T_lambda E, V=T tensor Q_lambda. Choose compatible lambda^j-division points Q_(i,j) of P_i in E(Fbar_q), satisfying [lambda]Q_(i,j+1)=Q_(i,j). Then c_i=(F(Q_(i,j))-Q_(i,j))_j belongs to T. Put C=(c_1,...,c_r) and M=T direct sum Z_lambda^r as a module, with
    F_M = [[F_T,C],[0,I_r]].
This is the Tate-module extension of the marked 1-motive, here defined by explicit division points. Changing the compatible divisions by a Tate vector changes C by (F_T-I) times the corresponding column, i.e. conjugates the block matrix by an integral triangular change of splitting.

Since 1 is not an eigenvalue of F_T by the Weil bound, F_T-I is invertible over Q_lambda. Thus the extension splits after inverting lambda, regardless of the P_i, and its rational characteristic polynomial is always
    (x-1)^r (x^2-a_q*x+q).
But an integral extension need not split. There is a canonical isomorphism
    T/(F_T-I)T -> G[lambda^infinity],
    t -> (F_T-I)^(-1)t mod T.
Here V/T identifies with E[lambda^infinity](Fbar_q), and its F-fixed subgroup is precisely G[lambda^infinity]. Under this isomorphism the column c_i maps to the lambda-primary part of P_i: decompose P_i into primary and prime-to-lambda parts, use its unique prime-to-lambda division in G, and choose a representative v_i in V for the primary part. Taking divisions of the latter represented by v_i/lambda^j gives c_i=(F_T-I)v_i in T. The computation is invariant modulo (F_T-I)T under a different choice.

Let H be the subgroup generated by the marked points in G and H_lambda its lambda-primary part. The exact projection of invariant integral lifts is
    0 -> M^(F_M=1) -> Z_lambda^r -> H_lambda -> 0.
Indeed a vector n has a fixed lift precisely if (F_T-I)t=-C n has a solution in T; such a lift is unique. The last map is n -> sum n_i P_i in G[lambda^infinity]. This gives an integral index |H_lambda|, in contrast to the rank r of the invariant rational subspace, which is independent of the points.

The cokernel of F_M-I has torsion precisely
    Coker(F_M-I)_tors = T/((F_T-I)T+C Z_lambda^r)
                       ~= G[lambda^infinity]/H_lambda,
and free quotient Z_lambda^r. This follows by the block matrix and the invertibility of F_T-I over Q_lambda. The Smith normal form gives, for every j>=1, the exact finite-level formula
    |ker(F_M-I on M/lambda^j M)|
       = lambda^(jr) * |(G[lambda^infinity]/H_lambda)[lambda^j]|.
Indeed the nonzero elementary divisors contribute lambda^min(j,v_lambda(d_i)) and the r zero diagonal entries each contribute lambda^j. Thus the marked point data lives in integral invariant lifts and torsion cokernels even when every rational spectral invariant is blind to it. This is an alternative integral observable for the diffusion's connected components, not yet a new analytic estimate.

There is a simultaneous version. For a finite prime set S, fix lambda and use the direct sum of the T_lambda E(Fbar_p) Tate modules over p in S distinct from lambda, a block diagonal endomorphism with the individual Frobenius actions, and ONE common copy of Z_lambda^r with concatenated Kummer columns. This is a formal local product matrix, NOT a global Galois Frobenius. The same proof gives the primary component of the cokernel of the diagonal reduction subgroup in prod_(p in S,p!=lambda) E(F_p). In our congruent-number family p never divides #E(F_p) at a good prime: full rational 2-torsion gives divisibility by 4, while Hasse gives #E(F_p)<=p+1+2 sqrt(p)<4p for odd p>=3. Hence the omitted p=lambda factor has no lambda-primary part. For this family the product over all lambda of the torsion sizes equals exactly [A_S:H_S], the stationary multiplicity of the preceding diffusion. Only finitely many lambda have nontrivial primary groups for any finite S.

This identifies the previous stationary factor with explicit integral Frobenius extension data, rather than a characteristic-zero trace. It does NOT control its growth relative to prod p or bound the Euler product: the equality is an exact identification of already relevant arithmetic data. In particular no asymptotic independence of the primary components, marked points, or Frobenius traces is assumed.

## 5. Executed finite test at lambda=2

The new script heat-frobenius-kummer-check.mjs checks a genuinely integral special case for the actual marked pairs on E34 and E210. At each good odd prime full 2-torsion is rational. Every half Q of a rational point P lies in E(F_(p^2)): F(Q)-Q is rational 2-torsion, so F^2(Q)=Q. Therefore kappa(P)=F(Q)-Q is independent of the half, and its kernel is 2E(F_p); cardinalities show it induces an isomorphism E(F_p)/2E(F_p) -> E[2]. This is also the reduction modulo 2 of the Kummer columns since F_T=I mod 2. For the Lang fibers over a rational 2-torsion P, all geometric points likewise lie in the quadratic extension and F(Q)=Q+P.

The script independently constructs F_(p^2) using the first nonsquare in F_p, enumerates all curve points by a table of squares, checks every rational point has exactly four halves, computes each Frobenius difference, verifies independence, the kernel and surjectivity, and tests the homomorphism on every pair of rational points. It also enumerates the complete Lang fibers over all four rational 2-torsion points and verifies their Frobenius shifts. It tests the reductions of the same two independent rational points as the previous diffusion notes. All arithmetic is exact in the integer range used.

PASS: 12 curve-prime pairs, 832 halves, 4608 homomorphism checks, 832 Lang fiber checks. Examples of the mod-2 marked image size:
    E34 at p=3,5,7,11,13,19: all image size 2.
    E210 at p=11,13,17,19,23,29: image sizes 4,2,1,2,4,2.
The remaining mod-2 quotient sizes are respectively 4 divided by these sizes. This test is of the local marked integral extension modulo 2, not a computation of the full Tate matrix or a proof that the rational points have rank two (independence is a prior input).

## 6. Handoff and next research test

- Constructed the combined cohomological Lang-fiber trace with the marked diffusion, proved its exact block separation, and proved the integral invariant-lift and torsion-cokernel formulas (also for simultaneous reductions).
- Executed exact finite test of the Lang fibers and mod-2 Kummer columns at 12 pairs; PASS. No full repository suite, external CAS, formal proof checker, full literature priority audit, or computation of higher-lambda-adic Tate matrices.
- The apparent spectral bridge in Section 2 is not an estimate: weight/character separation prevents it from controlling the complex vanishing order in the proposed direct manner. The integral extension retains more information than the rational eigenvalues, but its connection with a complex order-sensitive quantity remains unproved.
- A genuinely different next direction is to test integral or secondary invariants of the marked Frobenius extensions that do not factor through the two separately known orders |A_S| and |H_S|. In particular one must find a cross-prime relation sensitive to the off-diagonal Kummer data, not merely reconstruct the old stationary multiplicity or Euler product. No claim of scientific priority for this construction, no proof of RH, rank equality, complex/p-adic reciprocity, or BSD.
