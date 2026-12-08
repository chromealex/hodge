# BSD theory stage 30 — direct Gross–Zagier feasibility audit and trace-zero approximation obstruction

## Decision and scope

Continue theory-stage29.md at a8e7e9d0. The user's goal is a universal proof, not another curve census or sequence of equivalent reformulations. This stage audits the proposed direct analytic-geometric route. It proves an exact obstruction to using trace-zero Heegner-point combinations to approximate a nonzero fixed integral cohomology class with subcritical descent loss. It also distinguishes a Galois-invariant exterior tensor from an exterior tensor of invariant points. These are elementary structural limitations, not a proof of a rank-two Gross–Zagier formula, not a new rank equality, and not a claim of mathematical priority. No arithmetic experiment or code tests were performed.

The audit did not identify a viable independent construction of the second global rational point. Accordingly the present proof attempt is blocked. Do not start another sequence of stages merely to rename the missing assertion.

## 1. What the actual literature provides

The following sources were checked in their accessible HTML text or abstracts in this session. No claim is made to have reconstructed their full proofs.

- H. Darmon and V. Rotger, Elliptic curves of rank two and generalised Kato classes, Research in the Mathematical Sciences 3 (2016), 27, https://doi.org/10.1186/s40687-016-0074-9 . Read the abstract, introduction, and Conjecture 3.12 and its surrounding discussion. The classical Heegner construction encounters torsion traces at analytic rank greater than one. The refined rational-point expression for the generalized Kato class is conjectural; Conjecture 3.12 explicitly assumes r(E,V_gh)=2, the prescribed Mordell–Weil multiplicity. It is not a proof that this multiplicity equals two.
- F. Castella and M.-L. Hsieh, On the nonvanishing of generalised Kato classes for elliptic curves of rank 2, Forum Math. Sigma 10 (2022), https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-nonvanishing-of-generalised-kato-classes-for-elliptic-curves-of-rank-2/72ED842AB428A7ED619B1B84287A6864 . Abstract and introduction, including the discussion of the p-adic shadow of an exterior product and Theorem B. Their criterion concerns Selmer classes and anticyclotomic derived heights. A nonzero class is not a proof that it is the Kummer class of a global point combination.
- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608 . The abstract states the rank-two Selmer nonvanishing implication and the converse with nonzero localization. This does not assert an analytic-to-Mordell–Weil rank-two theorem.
- Z. Yun and W. Zhang, Shtukas and the Taylor expansion of L-functions, Ann. Math. 186 (2017), 767–911, https://annals.math.princeton.edu/2017/186-3/p02 ; sequel, Ann. Math. 189 (2019), 393–526, https://annals.math.princeton.edu/2019/189-2/p02 . The published abstracts establish higher-derivative intersection formulas for Heegner–Drinfeld cycles over global function fields. These are genuine higher Gross–Zagier analogues. They are not formulas over the number field Q and do not produce two global rational points of an elliptic curve over Q. P. Bieker, A higher Gross-Zagier type formula for moduli of shtukas at deeper level, https://arxiv.org/abs/2607.07531 (July 8, 2026 abstract checked), extends the function-field setting, not the required characteristic-zero theorem.
- D. Burns, M. Kurihara and T. Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, https://doi.org/10.2969/jmsj/90699069 ; abstract at https://www.jstage.jst.go.jp/article/jmath/76/3/76_855/_article/-char/en . It proves an order-of-vanishing part of a generalized Perrin-Riou conjecture under hypotheses and relates higher derivatives and Iwasawa/BSD formulas. The full higher-rank comparison is stated conjecturally. The abstract does not supply an unconditional rank-two rational-point construction. A further argument would have to establish that comparison without assuming the desired rank or finite Sha; no such argument is supplied here.
- Official open-problem status: https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/ (page checked).

The classical analytic rank-one implication is well established. The higher-derivative literature checked above does not close the gap for analytic rank two over Q. This is a feasibility assessment of these routes, not an exhaustive theorem that no possible proof exists.

## 2. Classical Heegner traces cannot produce the desired invariant points

Let E/Q be an elliptic curve with analytic rank exactly two. In particular L(E,1)=L'(E,1)=0. For an imaginary quadratic field K and its associated quadratic character chi, modularity and quadratic base change give
    L(E/K,s) = L(E,s) L(E^chi,s).
Both factors are holomorphic at s=1. Hence L'(E/K,1)=0, without any assumption about the analytic rank of the twist. For every admissible classical Heegner construction for which the trivial-character Gross–Zagier formula applies, the canonical height of the traced Heegner point over K is a multiple of this zero derivative (with the specified local factors in the applicable formula). The traced point is therefore torsion, by positive definiteness of the canonical height on the rational Mordell–Weil space.

For clarity this statement applies to the actual Heegner points and traces satisfying the hypotheses of the relevant formula; it is not an assertion about every CM point on every Shimura variety without checking that formula. No rank conclusion on E(Q) is used.

Let H/K be a finite Galois field supporting such a point R, and suppose Tr_(H/K) R is torsion. For a finite extension L containing H, Tr_(L/K) R=[L:H] Tr_(H/K) R is torsion. The same holds for all its Galois conjugates over K. In the rational point space W_L=E(L) tensor Q, every Q-linear combination of these conjugates, and every image by an endomorphism defined over K, has zero trace to K. In particular its trace to Q vanishes by transitivity when E is defined over Q. For points coming from different admissible auxiliary K and H, pass to a common finite extension and apply transitivity separately. The resulting subspace of combinations still has zero trace to Q. It cannot contain a nonzero point of E(Q) tensor Q because trace on that invariant subspace is multiplication by the nonzero field degree.

This also describes why constructing many nontrivial ring-class-character components cannot help by ordinary trace: a nontrivial character isotypic component is killed by the sum of all automorphisms. Independent points in those components can be valuable arithmetic information about the extension, but they are not independent points over Q. A trace of a point in a rank-one quadratic twist similarly belongs to the anti-invariant component before trace and gives zero after it.

## 3. Stronger obstruction for approximations modulo p^m

**Proposition.** Let E/k be an elliptic curve over a number field and let z=(z_m) be an integral compatible family of finite Selmer classes z_m in Sel_(p^m)(E/k), with nonzero rational p-adic class. Suppose for an unbounded sequence of m there are finite extensions L_m/k, points R_m in E(L_m), and integers b_m>=0 satisfying
    delta_(p^m)(R_m) = p^b_m res_(L_m/k)(z_m)
in full H^1(L_m,E[p^m]). Assume every Tr_(L_m/k) R_m is torsion in E(k). Then there is a constant C, independent of m, such that
    m - v_p([L_m:k]) - b_m <= C.

Proof. Compatibility uses multiplication by p on torsion coefficients. We first prove the needed growing order bound without assuming that maps induced by inclusions of finite torsion modules are injective on cohomology.

Let S_Z denote the inverse limit of H^1(k,E[p^m]) with these coefficient transitions. The rational class of z is nonzero, so in particular z is not p-power torsion in S_Z. A direct proof of the linear bound uses the continuous Tate-module cohomology sequence: H^1(k,T_p E) maps to H^1(k,E[p^m]) with kernel p^m H^1(k,T_p E). Since E(k)[p^infinity] is finite, the inverse-limit H^0 obstruction is zero (finite groups satisfy Mittag–Leffler), and H^1(k,T_p E) identifies with S_Z. For the Selmer lattice S_Z^sel, saturation in H^1(k,T_p E) follows from its inverse-image definition under H^1(k,T_p E)->H^1(k,V_p E). This inverse-image description is the usual integral Bloch–Kato Selmer condition: the kernel of H^1(k_v,T_p E)->T_p H^1(k_v,E) is the local Kummer image, with torsion-free quotient, by inverse-limit Kummer exactness. Hence it agrees with the inverse limit of finite Selmer conditions. It is finitely generated by the usual finite Selmer group and cofinitely generated p-primary Selmer theory. Thus write z in S_Z^sel modulo torsion as p^h times a primitive vector, for a fixed h>=0. If p^r z_m=0, then p^r z lies in p^m H^1(k,T_p E), hence its image in the rational Selmer lattice is in p^m times that lattice by saturation. Therefore r+h>=m. This proves ord(z_m)>=p^(m-h). This uses the finite generation of the integral Selmer lattice, not finite generation of unrestricted global cohomology.

Let p^t kill the p-primary torsion of E(k), for fixed t (by Mordell–Weil). The trace point is torsion; its prime-to-p torsion maps to zero under the finite Kummer map and its remaining part is killed by p^t. Compatibility of the Kummer map with corestriction therefore gives
    p^(t+b_m) [L_m:k] z_m = 0.
The prime-to-p part of the degree acts invertibly on H^1(k,E[p^m]). The growing order bound implies t+b_m+v_p([L_m:k])>=m-h, or
    m-v_p([L_m:k])-b_m <= h+t.
This is the desired bound. End of proof.

For the actual fine generalized Kato class of stage26, take one fixed integral scaling and the ordinary Selmer lattice. This proposition excludes a construction of finite Kummer comparisons using only trace-zero point combinations with the subcritical degree/defect budget of stage02, even if the classical weights or fields are allowed to vary. It excludes such a route even for a nonzero class of known global-point origin. In the congruent-number family E(Q)[p]=0 at the chosen good split nonanomalous primes, so the torsion allowance t can be taken zero at Q; the general formulation does not require that simplification.

The restriction is important: the comparison above is an equality in full finite cohomology. If an alleged approximation controls only the Sha image, without controlling the full cohomology difference by a known p-power, this obstruction need not apply to it. It also does not exclude other geometric cycles whose trace is not known to be torsion. The point is to rule out the proposed classical trace-zero construction, not every possible higher Gross–Zagier geometry.

## 4. A Galois-invariant exterior product is not an exterior product of rational points

Let L/k be finite Galois with group G and W=E(L) tensor Q. By descent and finite torsion, W^G=E(k) tensor Q: a rational vector fixed modulo torsion is represented, after clearing denominators and multiplying by the order of finite torsion, by a point fixed by G. Define e=(1/|G|)sum_g g on W. It is the projector onto W^G, proportional to trace.

The genuine descended wedge of two point vectors P,Q in W is
    (wedge^2 e)(P wedge Q) = e(P) wedge e(Q).
Its image is precisely wedge^2(W^G). On the other hand averaging the diagonal G-action on wedge^2 W gives
    (1/|G|)sum_g (gP wedge gQ),
which belongs to (wedge^2 W)^G, a generally larger space. For example take a two-dimensional rational representation on which a group of order two acts as minus the identity. Its invariant vectors vanish, yet its entire one-dimensional exterior square is invariant. Thus even a nonzero invariant wedge of two actual points in an extension is not enough to prove two rational points over the base.

This elementary distinction is essential in trying to generalize Gross–Zagier via intersection products of points, or via a Galois-invariant regulator. If both point inputs lie in the trace-zero subspace, wedge^2 e kills their exterior product, even if the diagonal average is nonzero. Likewise any morphism of abelian varieties E^r->E over k is a sum of endomorphisms on the factors; a general morphism of these varieties differs from a homomorphism by a constant point by the rigidity lemma. Thus no such morphism with zero origin value applied to trace-zero point inputs can manufacture a nonzero trace; a constant term is an already existing k-point and gives no new construction. These statements do not prohibit genuinely new cycles or higher operations outside this framework.

A rank-two analytic formula that would actually imply the desired lower bound must produce a nonzero vector in wedge^2(E(Q) tensor Q) (or its real/p-adic scalar extension with independently established membership), not merely in wedge^2 Sel, or in the invariant exterior square over a larger field. A nonzero Neron–Tate Gram determinant on two already constructed rational points is sufficient, by positivity. But defining a regulator on a guessed two-point basis and showing its scalar is nonzero is not a construction of that basis.

## 5. Final disposition of the proof attempt

The original rank-two goal was already restricted to CM elliptic curves, even sign, good split ordinary p, a two-dimensional rational Selmer space, and one known rational point of infinite order. In that case the still unproved statement is membership of the nonzero fine class in the global Mordell–Weil space; equivalently the absence of the one-dimensional divisible Sha obstruction. If analytic rank exactly two has also been independently established, that membership would yield equality of ranks. None of the examined analytic-geometric identities establishes it without further arithmetic input.

The direct Gross–Zagier route audited here therefore has no presently actionable proof construction in our work. The previous branches on explicit Katz coefficients, modular gluing, coefficient comparisons, and generic Brauer classes remain useful records of calculations and restrictions, but should not be described as percentages of completion of BSD. The general conjecture, including the leading coefficient, remains open. Even the restricted rank-two implication has not been proved.

Stop this chain of stages. Reopen it only if there is a genuinely new mathematical input that changes the situation (for instance a proved comparison producing actual global point classes without rank or Sha assumptions, or a specific published result whose hypotheses can be independently verified). Do not propose an infinite new census, nor add more formal equivalences merely to keep the investigation going. This is a negative feasibility conclusion about the paths studied, not a theorem that BSD is impossible to prove or a counterexample to BSD. No code/tests or new arithmetic rank certificates are claimed.
