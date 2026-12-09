# BSD-STRING-07 — explicit Chow correspondences and the elliptic height determinant

Base d6207fe8896fd49d5d80a551ee549285bf4d9369. The branch already contained STRING-06 when checked, with a saved certificate of a simple central zero of the cubic Hecke factor (negative root number and derivative in [9.89,10.21]). We read its note and JSON but did not independently replay its interval script in this turn. We advance to its stated next task: construct regulator-bearing cycles in the six-dimensional complement of the rank-two CM attractor. The new result is an exact rational Chow-motive decomposition with explicit mutually orthogonal height correspondences, not simply a cohomological or Euler-factor splitting. No proof of the BSD leading term, rationality of the leading quotient, or new Sha vanishing.

## 1. Setting and sources

E=E34:y^2=x^3-1156x over Q with its origin O. A=E^3. Use rational Chow correspondences; the tensor motive U=h^1(E)^{tensor 3} is the image of the self-transpose projector pi_1^{tensor 3}, where pi_1=Delta-E times O-O times E on the pointed curve. We use the cohomological convention in which the Lefschetz motive L has realization of weight two with good Frobenius eigenvalue ell. Thus h^1(E) tensor L has realization the weight-three elliptic constituent, and its codimension-two Chow group is identified with CH^1(h^1(E))=Pic^0(E) tensor Q. We work on the abelian threefold, not all cohomology or Chow groups of a chosen crepant resolution.

Inputs actually retrieved in this turn: 
- K. Künnemann, Height pairings for algebraic cycles on abelian varieties, Ann. Sci. ENS 34 (2001), 503–523, DOI 10.1016/S0012-9593(01)01068-0, publisher abstract and indexed introduction at https://www.numdam.org/item/10.1016/s0012-9593%2801%2901068-0.pdf#page=2, unconditional abelian height pairing. The published article Ceresa cycles of bielliptic Picard curves, DOI 10.1515/crelle-2024-0102, actual HTML Theorem 5.20 and proof, explicitly uses this unconditional construction (Künnemann Cor. 1.7), compatibility with correspondences and its Neron–Tate curve normalization. We use precisely those properties, not a general conjecture of existence of height pairings on arbitrary threefolds.
- Motives of moduli spaces of bundles on curves via variation of stability and flips, DOI 10.1112/jlms.12739, actual HTML Proposition 2.2–2.3, Kimura finite-dimensionality for abelian motives and conservativity modulo numerical equivalence. H. Diaz, indexed Theorem 4.1 in https://comptes-rendus.academie-sciences.fr/mathematique/item/10.1016/j.crma.2016.07.003.pdf#page=5, finite-dimensionality of products of curves. C. Vial, Remarks on motives of abelian type, retrieved excerpt explicitly states the nilpotence theorem for numerically trivial endomorphisms. Use only its consequence that a homologically zero idempotent of such a motive is zero.
- Standard pointed product Picard decomposition and h^1 endomorphisms of a curve (the same Picard/correspondence formalism used earlier in STRING-03 and 04). Bars, J. Algebra 319 (2008), 1954–1970, indexed introduction https://ddd.uab.cat/pub/artpub/2008/240657/WLHecke.pdf#page=2 gives CM endomorphisms and tensor powers of h^1. No PDF document was opened for analysis in this turn; these PDF-linked items are indexed excerpts only.

We do not claim new general theorems about finite-dimensional motives or height pairings. The explicit diagonal correspondences and their normalized determinant for this construction are specialized deductions; no comprehensive priority audit.

## 2. Rational Chow projectors, not just linear algebra

Over K=Q(i) let J_i be the pullback of [i] on factor i, restricted to U. On h^1(E), [−1]^*=−id and J_i^2=−id. This is an actual identity of rational Chow correspondences on h^1: the endomorphisms of that motive are the rational endomorphisms of the Jacobian, identified through the cross Hom component of Pic(E times E), with faithful realization in H^1. The J_i commute, and transpose sends J_i to its inverse −J_i, since [i] is an automorphism and pi_1 is self-transpose.

Complex conjugation changes each J_i into −J_i, so the two products J_1 J_2, J_1 J_3 descend as rational correspondences to Q. To justify descent in Chow groups with Q coefficients, for K/Q restriction followed by corestriction is multiplication by two, and restriction of corestriction is the sum of conjugates. Hence the invariant class descends by half corestriction, and every checked relation over K descends by injectivity of restriction. In particular these products are commuting self-transpose involutions on U.

For s,t in {+1,−1} put

    P_(s,t) = (1−s J_1 J_2)(1−t J_1 J_3)/4.

They are four orthogonal self-transpose idempotents summing to id_U. Let W=P_(+,+)U and B=(1−P_(+,+))U. As in STRING-05, the Hodge realization of W is (3,0)+(0,3), and B has three rank-two mixed-type planes. We now construct an explicit Chow isomorphism for B. There is no assumption of a general Hodge conjecture or full faithfulness of realization on arbitrary motives.

## 3. Diagonal cycles and exact adjoints

On E times E let

    D=Delta_E−E times {O}−{O} times E.

Its class lies in H^1 tensor H^1, with self-intersection −2. The latter follows either by intersecting the three divisors (the diagonal and axes have self-intersection zero, pairwise intersections one), or by the oriented Betti pairing below. For i in {1,2,3}, with j,k the other factors in increasing order, define the map on Chow groups

    T_i(z)=pr_i^* z . pr_jk^* D

from CH^1(E) to CH^2(A). It is a correspondence of codimension two on E times A (graph imposing equality of input and output coordinate i, times D on j,k); its transpose acts by intersecting with D and pushing to factor i. Restrict its source to h^1(E) tensor L and its target by the tensor projector pi_1^{tensor 3} to U. Write T_i for the resulting morphism as well. This projector ensures that the following identities are statements on the indicated Chow motives even if one does not separately prove invariance of every cycle representative under the full tensor projector.

Choose three morphisms

    F_1=P_(+,−) T_1,
    F_2=P_(−,+) T_1,
    F_3=P_(−,−) T_2.

All are over Q, and each sends a degree-zero divisor class z to a homologically trivial codimension-two cycle. Such cycles are algebraically trivial because z is algebraically trivial, and exterior products, proper pushforward, pullback on smooth varieties and Chow correspondences preserve algebraic equivalence. The transpose is the usual cycle correspondence transpose with compatible Tate shifts; the self-transpose projectors ensure the adjoint lands back in h^1(E) tensor L.

Exact Betti calculation: choose oriented e,f in H^1(E,Z) with integral e wedge f=1, and J(e)=−f, J(f)=e (either global sign choice of J gives the same pair products). On the ordered tensor basis indexed by the subset of f coordinates, the cup pairing is

    <w_S,w_T> = 0 unless T=S^c,
    <w_S,w_(S^c)> = −(−1)^|S|.

The minus is from the three crossings when interleaving factors in a wedge product of two classes of degree three. The cross diagonal class on a pair j,k is f_j e_k−e_j f_k. Multiplying it by the free H^1 vector on coordinate i and reordering gives the columns of T_i (extra minus for i=2). Each unprojected pair of columns has pairing −2; its projection on the attractor plane vanishes. The two active mixed planes for each T_i are seen directly from these columns. For the three choices above, the integral vectors 4F_a(e),4F_a(f) have respective pairings −16, and cross pairings vanish. Consequently

    F_a^t F_b = −delta_ab id_(h^1(E) tensor L)          (1)

on Betti realization, where adjoint is with respect to the actual curve and threefold cup pairings. The diagonal equality also checks the normalization factor exactly, not up to a nonzero scalar. The script reproduces the eight-coordinate matrices and all pairings without numerical approximation. An initial exploratory script had a reversed overall sign in its tensor cup form; checking against the independently known D^2=−2 corrected this before the saved test.

Equation (1) holds in rational Chow motives as well: for a=b the difference is an endomorphism of h^1(E) tensor L and realization is faithful on that endomorphism ring, by the Picard decomposition/End^0(E) description. For a!=b it also follows directly from the orthogonal Chow idempotents. This is the only faithfulness assertion used.

## 4. Full complement identity at the rational Chow level

Define R_a=−F_a F_a^t. Equation (1) makes R_a an idempotent, and P_a R_a=R_a P_a=R_a for the corresponding P_a. Its realization is the full rank-two image of P_a by the nondegenerate pairing computation. Thus P_a−R_a is an idempotent with zero Betti realization. A homologically zero correspondence is numerically trivial. The motive U is Kimura finite-dimensional because it is a direct summand of a product of curves. Kimura nilpotence kills a power of this numerically trivial endomorphism; an idempotent equal to each positive power of itself must therefore be zero. Thus P_a=R_a as rational Chow correspondences. We have proved the explicit identities

    B projector = −sum_a F_a F_a^t,
    U ~= W direct sum (h^1(E) tensor L)^{direct sum 3}, 
    inverse to (F_1,F_2,F_3) on B = column (−F_1^t,−F_2^t,−F_3^t).

In particular, applying the codimension-two rational Chow group functor gives an unconditional exact identification

    CH^2(B)_Q ~= (E(Q) tensor Q)^{direct sum 3}.

Here CH^2(B)_Q denotes the image of the B projector on CH^2(A)_Q; it consists entirely of algebraically trivial cycles because it is generated by the F_a on degree-zero divisors. This is NOT a claim about CH^2(W), the full homologically trivial Chow group of A, or integral motivic torsion. The argument uses rational coefficients including denominators in the CM projectors and the nilpotence theorem; it does not assert an integral splitting away from 2 or a saturation result for integral cycles.

## 5. Exact height determinant on an explicit six-cycle lattice

Use the unconditional Beilinson–Bloch height pairing on abelian varieties, with the normalization in which its restriction to degree-zero divisors on E is the usual Neron–Tate bilinear pairing h_E. If another convention multiplies the curve pairing by a fixed scalar or reverses its sign, use the same consistent convention on the threefold. Correspondence adjunction yields

    h_A(F_a z,F_b z') = h_E(z,F_a^t F_b z')
                      = −delta_ab h_E(z,z').           (2)

The negative sign is the self-intersection of the projected diagonal. It is not a negative canonical height for points; on this codimension-two summand the natural signed pairing −h_A is positive definite.

Take the inherited basis of E34(Q) modulo torsion, P_1=(−16,120), P_2=(−2,48), of rank two. Let H be its canonical-height matrix in the chosen normalization, Reg_E=det H. The six actual rational cycle classes Z_(a,b)=F_a([P_b]−[O]) are independent by (1); they span CH^2(B)_Q by section 4. Their matrix is block diagonal with three copies of −H. Therefore

    det (h_A(Z_(a,b),Z_(c,d))) = (Reg_E)^3.             (3)

The determinant is positive since the total dimension is six. Equivalently use −h_A to make all three blocks positive. This compares the determinant on the EXPLICIT lattice generated by these six rational cycles. It does not identify a conjectural canonical integral motivic regulator with this number without a separate index and normalization calculation. No numerical evaluation of H or fresh certification of the Mordell-Weil basis is made in this turn. All height information here is transported from the original elliptic curve, not obtained independently from pure attractor periods.

## 6. Analytic comparison: what is and is not proved

From STRING-05 and the already saved STRING-06 result,

    L(B,s)=L(E,s−1)^3,
    ord_(s=2) L(B,s)=6,
    L^(6)(B,2)/6! = (L''(E,1)/2!)^3.

Dividing by the explicit height determinant (3) gives the exact equality of real numbers

    [L^(6)(B,2)/6!] / det h_A =
       [L''(E,1)/(2 Reg_E)]^3.

Including the pure plane W gives the inherited seventh-order Taylor identity with the extra L'(psi^3,2) factor. This is a genuine comparison with actual arithmetic cycles, rather than a heuristic comparison of entropy to a regulator, but it does not calculate the quotient on the right or prove it is rational after dividing by the elliptic period. It transfers the original analytic leading-term problem to B without solving it. In particular neither Kimura nilpotence nor the nondegenerate height determinant implies finiteness of Sha or the conjectural equality of a complex L-value with a regulator. The possible rank-one arithmetic group associated with W is not computed, and no global Beilinson–Bloch leading-term conjecture is asserted as a theorem.

## 7. Reproducibility and next step

Replay node bsd/string-elliptic-height-correspondence-check.mjs. Exact BigInt Betti checks: 74 assertions PASS, including diagonal sign, all adjoint cup matrices, complementary plane projection and reconstruction from the three correspondences. The preliminary sign mistake is documented above. The universal Chow and height statements follow from the mathematical arguments and published inputs, not from extrapolation of finite tests. No proof-assistant verification, complete repository test run, numerical height computation, computation of Chow torsion, or independent expert review. Earlier STRING-06 interval result is inherited, not rerun here.

The next independent problem is a leading-term comparison for the B motive using a regulator theorem or an arithmetic construction of a zeta element, with integral normalization and period factors. Merely reexpressing the same elliptic height in additional powers will not prove it. Also examine W separately rather than assume that its simple central zero supplies an elliptic BSD equality. No new primary Sha closure, no proof of BSD.
