# HODGE — stages 129–130: Bombieri's globality requirement and a local resultant obstruction

Base: 4be2856f290de1bb5a5c1c05c435cab3308fa5ef (stage 128).

Scope. Test the proposed global-relations approach to the actual degree-at-most-eight gamma-free resultant of stage 128. We establish explicit sufficient conditions for its nonvanishing at the relevant finite places, and exact necessary conditions for three-term support. We do not infer nonvanishing at the chosen complex embedding from nonvanishing at a finite place. No ordinary invariant Hodge rank is resolved.

## 1. Stage 129: the missing hypothesis in Bombieri's principle

We checked the published survey of Yves André, G-functions, motives, and unlikely intersections — old and new, DOI 10.4171/RLM/1075, section 3.1, printed p.385 (PDF index 4, page image inspected), at https://ems.press/content/serial-article-files/52560 . The corresponding author preprint is arXiv:2501.09867v1, https://arxiv.org/html/2501.09867v1 . Sections 2.3 and 3.2–3.3 explain the construction of global relations from additional motivic symmetries.

For a vector of G-series, a homogeneous relation at an algebraic argument is global in the sense relevant to this theorem only when it holds at every place satisfying the indicated strict radius condition |t|_v < min(1,R_v). It must also be exceptional, i.e. not a specialization of a functional relation of the same degree. The theorem supplies a height bound for such exceptional parameters; it is not a statement that every exceptional complex relation is global or that no exceptional parameters exist. The construction of suitable relations at finite places in the geometric applications is a separate step. In particular multiplying individually established exceptional local relations can help produce a global relation, but an archimedean relation alone does not furnish them.

The ten functions (G_j,theta G_j), j=0,...,4, used at stage 128 are entries of a direct sum of companion systems (complete each solution by its higher jets), so the linear differential-system framework is available. The stage-128 resultant is homogeneous of degree 2d in those entries for d>0. Its complex vanishing is a necessary consequence of a hypothetical rational Betti Hodge vector. Its nontriviality relative to geometric monodromy was established there subject to the previous rational-cycle and monodromy inputs. There is no proof that this complex vanishing is a global relation. The complex values at the test parameters t=sqrt(5/3), sqrt(11/2) are continued from the origin along the selected path; their absolute values are >1, so the original complex convergence disk does not contain them. The strict radius condition in the stated principle does not select those archimedean evaluations at all.

In the t-coordinate, the only rational prime with |t|_v<1 at either test parameter is respectively 5 or 11: t^2=p/d with d=3 or 2. Every place over that prime in Q(zeta_6,t) has v_p(t)=1/2. The origin G-series and their first derivatives converge there, as checked below. Thus globality at these arguments would require at least the finite-place vanishing of the same resultant there. It is not justified to transfer the complex relation by conjugating its algebraic coefficients or by using the common formal Picard-Fuchs equation. The gamma constant eliminated at stage 128 was an archimedean normalization constant; there is no given p-adic replacement satisfying the same Hodge equations for a hypothetical ordinary rational Betti class.

## 2. Stage 130: exact reduction of the local resultant

Use the stage-128 notation. Write z=t^6, G_j(t)=t^j A_j(z), theta G_j(t)=t^j B_j(z), where B_j(z)=j A_j(z)+6z A'_j(z). At the local argument, put U_j=A_j((p/d)^3), V_j=B_j((p/d)^3). They are elements of Q_p and

    U_j = 1 mod p,    V_j = j mod p.

For completeness this bound uses the earlier ordinary Picard-Fuchs equation

    (1-T^6) f^(5)=T*(f+31T f'+90T^2 f''+65T^3 f'''+15T^4 f'''').

In the ordinary jet frame its first-order system has integral Taylor coefficients at zero for p>=5. Initial jets of the normalized G_j are integral. Differentiating the first-order system repeatedly gives integral derivatives at zero, and hence v_p([T^n]G_j)>=-v_p(n!). The term of index r>=1 in A_j(t^6) has valuation >=3r-(j+6r)/(p-1), strictly positive for j<=4 and p=5,11, tending to infinity. The same applies after multiplication by the integer j+6r for B_j. These terms lie in Q_p, giving the asserted congruences, and the same strict convergence margin shows |t|_p is inside the convergence radius, not merely on its boundary. This argument uses the convergent formal solutions, not the stage-122 Frobenius coefficient formula or any assertion about p-adic realizations of v_B.

Let c=(c_0,...,c_4) be a nonzero rational coefficient vector of the transported Betti basis. The five coefficients b_j in Q(zeta_6) of stage 128 can be written

    b_j = k_j sum_(i=0)^4 c_i zeta_6^(i*(j+1)),
    (k_0,k_1,k_2,k_3,k_4)=(27/4,-162,1152,-2304,512).

All k_j are units at p=5,11. These constants include the rational gamma factors, the initial factorials and the rotation weights; the single common factor independent of j is immaterial. The p-adic cyclotomic coefficient field E=Q_p(zeta_6) is the unramified quadratic extension at both primes, because X^2-X+1 is irreducible modulo p. Its residue field is F_(p^2). The Fourier matrix is invertible over this residue field: its five evaluation points are distinct sixth roots, and its determinant is the Vandermonde product of unit differences. Scaling c by a common rational scalar does not affect a resultant's vanishing. In particular for primitive p-integral c, the b_j are integral and not all reduce to zero.

Write S for the exact nonzero support, a=min S, b=max S, m=b-a. For m>0 introduce the two polynomials in a new variable s,

    F(s)=sum_(j in S) b_j U_j s^(j-a),
    H(s)=sum_(j in S) b_j V_j s^(j-a).

They arise from the stage-128 polynomials by the invertible projective substitution s=t/r and removal of the common scalar and monomial factor associated with their minimal support. More explicitly P_b(G(t);r)=t^a r^(b-a) F(t/r), and similarly for Q_b. Since t!=0 and U_a,U_b are units, F has exact degree m, nonzero constant coefficient, and P has the same properties. Thus the padded resultant vanishes over an algebraic closure of E(t) if and only if F and H have a common nonzero root, even if the second polynomial has lower degree. This equality of zero conditions does not assert equality of any particular archimedean and p-adic roots r.

Normalize all b_j to be integral by scaling c, and assume b_a and b_b are units. Put F_0(s)=sum_(j in S) bar(b_j) s^(j-a) in F_(p^2)[s]. Then

    bar(F)=F_0,    bar(H)=a F_0 + s F'_0.

Since the constant and leading coefficients of F_0 are nonzero, its gcd with a F_0+s F'_0 is its gcd with F'_0. A squarefree F_0 therefore implies that the reduction of the degree-m padded resultant is nonzero (the first polynomial has full degree, so no extra common root at infinity). Equivalently it implies that the stage-128 resultant is nonzero in the local field. This is a sufficient condition for failure of globality. If F_0 has a repeated root, no local vanishing follows: the reduction test is one-sided. If an extreme coefficient is not a unit after normalization, the criterion is not applied. The actual degrees before reduction must not be inferred just from the reduced support.

For example c=(1,0,0,0,0) has full exact support and endpoint units at both places. The reductions of its polynomial F_0 in increasing degree are

| p | coefficient list | degree of gcd(F_0,F'_0) |
|---|---|---:|
| 5 | 3,3,2,1,2 | 0 |
| 11 | 4,3,8,6,6 | 0 |

The new exact finite-field audit verifies both gcd computations, and checks other example reductions. This also supplies a nonempty p-adically open congruence class of rational coefficient vectors whose associated degree-eight resultant cannot be global: perturbing c by a vector divisible by p leaves the same reduction, endpoint units and nonzero support. In this example the sufficient condition is valid for both primes independently. It is not claimed that these example c vectors are Hodge vectors, nor that any hypothetical Hodge vector belongs to those congruence classes.

## 3. Sparse support: local nonvanishing and a rational norm-ratio constraint

There are stronger support-specific statements without any endpoint-unit assumption.

If S consists of a single index j (necessarily j=2 for rational c), the stage-128 degree-one relation G_j(t)=0 is false at the local argument since t^j!=0 and U_j is a unit.

If S consists of exactly two distinct indices a,b, the matrix of the two equations after introducing w_j=b_j s^j has determinant U_a V_b-U_b V_a congruent to b-a mod p. It is a unit since 1<=b-a<=4 and p>=5. Hence a common nonzero root s is impossible for every such coefficient choice, with arbitrary valuations of the b_j. This also follows directly for the original padded polynomials with nonzero endpoints. There is no global resultant relation of this particular form with support one or two at the test parameters.

For exactly three nonzero coefficients, the symmetry of support under j->4-j implies S={a,2,b}, where a=0 or 1 and b=4-a. Let m_0=2-a. The two-by-three coefficient matrix

    [ U_a U_2 U_b ]
    [ V_a V_2 V_b ]

has rank two, with signed-minor kernel vector

    K=(U_2 V_b-U_b V_2,
       U_b V_a-U_a V_b,
       U_a V_2-U_2 V_a).

All three components are units, with reduction (m_0,-2m_0,m_0). At a common nonzero root s, (b_a s^a,b_2 s^2,b_b s^b) is a nonzero scalar multiple of K. Since a+b=4, eliminate both s and the scalar to obtain the exact local necessity

    b_a b_b / b_2^2 = K_1 K_3 / K_2^2   in Q_p.

The indexing on the right is one-based. The left side is a positive rational number: the Fourier sums at a and b are complex conjugate, their rational prefactors have the same sign, and the middle coefficient is nonzero rational. The right side has p-adic valuation zero, with reduction 1/4. Consequently even without a height bound, local vanishing in the three-term case implies the precise rational congruences

    b_a b_b / b_2^2 = 4 mod 5   at z=125/27,
    b_a b_b / b_2^2 = 3 mod 11  at z=1331/8.

These are two different parameter-specific conditions; they are not both imposed on a vector from only one fiber. The ratio criterion itself is also sufficient for a common nonzero root over the local algebraic closure: solve s^(2-a)=(K_2/K_1)(b_a/b_2); the remaining equation follows from the ratio. This uses all components nonzero and works even with nonintegral coefficients. In particular the missing arithmetic question in this sparse case is rationality and the specified norm form of an exact p-adic expression, not a finite residue computation. A mod-p agreement alone cannot establish that equality.

## 4. Decision on the global-relations approach

These deductions identify concrete necessary local conditions for the stage-128 resultant to qualify as global. They do not prove that the complex resultant must be global. A nonzero local value does not exclude a complex zero, and absence of globality is not absence of a rational Betti Hodge vector. Conversely a local zero need not give a complex zero or a common root equal to the original gamma ratio. Even if globality and exceptionality were established, Bombieri's theorem as stated gives a height bound and bounded-degree finiteness, not automatic exclusion of either prescribed point.

The two ordinary invariant Hodge ranks remain 0 or 1. The earlier conditional arithmetic exclusions are not altered. We have no theorem transferring the specific rational Hodge relation to the required local comparisons. This is the same essential missing bridge identified at stages 122–126, here exposed directly at the level of G-series. We should not continue refining finite congruences as a substitute for that bridge. A meaningful next step would be a genuine special-value theorem for the explicit hypergeometric functions, or an independent comparison theorem establishing the appropriate local relations. No such input is established here.

Verification. The finite-field function in audit/stage130-globality.mjs was executed in the JS tool runtime: PASS, including the irreducibility of the cyclotomic polynomial, unit Fourier scales, polynomial gcd examples, nonzero two-column minors and three-term congruences. Run node audit/stage130-globality.mjs from the repository root. The script does not compute infinite G-series values, test actual complex periods, establish globality or exclude a rational Hodge vector. The convergence and sparse-support arguments above are analytic and algebraic deductions, using the previously established Picard-Fuchs and rational basis inputs, not software outcomes. No historical regression or CI run, no independent expert review. The cited primary-source statement was inspected, not independently proved. No proof, counterexample or priority claim for the Hodge conjecture.

Files: this handoff, README summary and audit/stage130-globality.mjs.
