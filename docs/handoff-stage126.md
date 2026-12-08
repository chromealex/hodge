# HODGE — stages 125–126: rational-model descent and the exact missing motivic comparison

Base: 9187078c5fc4214e6a5bffcefedeaa17f25ceb21.

Scope: sharpen the weak-absoluteness criterion of stage 88 on the rational z-model, and identify the restricted de Rham–Betti conjecture that would eliminate an invariant rational Hodge class with algebraic de Rham coordinates. This is a field-of-definition result and a conditional reduction, not a proof of absoluteness or of the two remaining ordinary Hodge ranks. We do not add another monodromy computation.

## 1. Stage 125: use the rational model, not its sixth-root parameter

Let z be a nonzero rational number different from 1. Work with the smooth rational model

    Y_z: z^(-1) x_0^6 + x_1^6 + ... + x_5^6 - 6 product_i x_i = 0.

Write M for its primitive diagonal-invariant degree-four André motive with Tate twist (2), given by the algebraic primitive projector followed by diagonal averaging. The averaging projector is defined over Q because Galois conjugation permutes the elements of the product-one diagonal group. The resulting rational Betti Hodge structure V_B has dimension five and one-dimensional Hodge components with p-indices -2,-1,0,1,2. Its weight-zero polarization q and algebraic de Rham realization V_dR over Q are compatible with comparison.

Fix a sixth root t of z in C, and use the isomorphism X_t -> Y_z given by x_0=t y_0, x_i=y_i for i>0. Put P_x=product_i x_i and let F_z be the displayed defining polynomial. The rational algebraic de Rham classes

    xi_j = Res(P_x^j Omega_x/F_z^(j+1)), j=0,...,4,

with the consistent Tate normalization, form a basis of V_dR: under the isomorphism they pull back to t^(j+1) eta_j, where eta_j=Res(P_y^j Omega_y/F_t^(j+1)). The determinant of the coordinate scaling is t, giving the factor t in the volume form, and P_x pulls back to t P_y. The eta_j basis property is the earlier invariant Jacobian-ring calculation. In particular this is a basis over Q, not merely Q(t).

Suppose 0 != v_B in V_B is a rational Hodge vector. Write v_dR for its Tate-normalized complex de Rham image, and h_j for the pairings of its pullback with eta_j on X_t. Then h0=h1=0 and h2!=0 by the Hodge filtration and the primitive polarization. Put

    X=t h3/h2, Y=t^2 h4/h2.

In the rational residue basis xi_j, the projective coordinates of the pairing functional of v_dR are

    [0:0:1:X:Y].

Indeed pairing with xi_j is pairing with t^(j+1) eta_j, and dividing by the nonzero j=2 pairing gives exactly those two ratios. Since the pairing q is nondegenerate over Q, this also describes the field of definition of the de Rham line L=C v_dR, using the dual basis and q to identify vectors and functionals. For every subfield k of C containing Q, L descends to k if and only if X,Y in k. In particular the minimal field is Q(X,Y). This rational-model calculation is independent of the choice of t: the pullback isomorphism may change, but the pairings with the xi_j on the fixed rational model do not.

## 2. The rational-model weak-absoluteness theorem

Here de Rham absoluteness means conjugation of the algebraic de Rham realization and comparison back with rational Betti Hodge classes, without imposing compatibility with every etale realization. Weak absoluteness allows a nonzero complex scalar multiple of a rational Hodge class after each conjugation, as in Voisin. We explicitly distinguish these notions from Deligne's all-realizations absolute Hodge condition.

Theorem. For the hypothetical nonzero rational Hodge vector v_B on this rational model, the following are equivalent:

1. v_B is weakly absolute in the Betti–de Rham sense.
2. v_B is absolute in the Betti–de Rham sense, without allowing scalar multiples.
3. Its de Rham line L is defined over Q.
4. X,Y in Q.

Proof. The model Y_z and the invariant projector are defined over Q, so every automorphism sigma of C over Q acts on the complexification of this very same rational de Rham realization; the conjugate variety is canonically the same rational model. If weak absoluteness holds, comparison back to Betti sends sigma(L) to a line spanned by a rational Hodge vector in V_B. There is only one possible such complex line because the (0,0) component of V_B,C has dimension one. It is the original line. Thus sigma(L)=L for every sigma. In the rational residue-functional chart above this implies sigma(X)=X and sigma(Y)=Y. The fixed field of Aut(C/Q) is Q: nonrational algebraic elements have a distinct conjugate, and a transcendental element can be included in a transcendence basis over Qbar and moved by an automorphism extended from the rational function field. Hence X,Y belong to Q, proving (1)->(4). The equivalence (3)<->(4) follows from the basis calculation.

Conversely, if L descends to Q, take a nonzero rational de Rham generator w. Write v_dR=c w. Its norm q(v_dR,v_dR)=q(v_B,v_B) is a nonzero rational number, by compatibility of the Tate-normalized pairing. Also q(w,w) is rational and nonzero. Therefore

    c^2 = q(v_B,v_B)/q(w,w) in Q^*.

For every sigma, sigma(c) is either c or -c, so sigma(v_dR)=+/- v_dR. Its Betti image is therefore +/- v_B, a rational Hodge vector. This proves (3)->(2); (2)->(1) is immediate. The proof does not assume c is rational or the de Rham generator is integral.

There is a useful exact refinement when X,Y are algebraic. Let K_line=Q(X,Y). Its distinct embeddings into C give distinct conjugate lines in the rational chart. Only the identity embedding can give the original complex Hodge line: if the conjugate line is of Hodge type (0,0), even without a rationality hypothesis, uniqueness of that Hodge component forces equality and fixes both X,Y. Thus exactly one of the [K_line:Q] conjugate projective lines is the (0,0) line. If [K_line:Q]>1, weak absoluteness already fails. If K_line=Q, the actual normalized class is defined over a field of degree at most two and is Betti–de Rham absolute. This does not imply any comparison with p-adic periods or Galois stability of v_et.

This sharpens stage 88 for our two rational parameters: the many-embedding condition collapses to rationality of the two normalized de Rham coordinates. It does not show that they are rational, algebraic, or transcendental at either specified value. It is not a finite-height criterion.

## 3. Stage 126: restricted motivic fullness and the precise dichotomy

Use the previously verified global connected arithmetic SO(5) certificate, or the stage-122 local absence of potentially fixed vectors conditional on its crystalline/Taylor inputs. Either suffices for the following consequence:

    Hom_And(1,M_Qbar)=0.

Indeed a motivated class over Qbar descends to a finite number field and has an etale realization compatible with Betti comparison, fixed by the Galois group of that number field. The global or local arithmetic exclusion makes its realization zero, and faithfulness of the Betti realization makes the class zero. No identification of all ordinary Hodge classes with motivated classes has been made. Similarly the stage-124 absolute local irreducibility implies End_And(M_Qbar)=Q by comparison and faithfulness (scalar after extension implies the original rational Betti endomorphism is scalar). These are consequences of the earlier arithmetic hypotheses, not a new verification of them.

Now suppose the hypothetical rational Hodge vector has X,Y in Qbar. The same norm argument over Qbar shows that its actual normalized de Rham vector descends to Qbar, not merely the projective line. The pair (v_B,v_dR) is then a rational de Rham–Betti class on M_Qbar. Thus the following SINGLE Hom-space fullness assertion is sufficient to exclude such a vector:

    Hom_And(1,M_Qbar) -> Hom_dRB(1,rho_dRB(M_Qbar)) is surjective.

It would force v_B to be motivated, hence zero. Fullness of the entire tensor category, equality of all motivic period torsors, and the general Hodge conjecture are stronger than necessary here. Nevertheless this restricted Hom-space assertion is itself not proved.

Reference checked in this turn: Tobias Kreutz, Mingmin Shen, Charles Vial, De Rham-Betti classes with coefficients, arXiv:2206.08618v3, arXiv revision dated 21 January 2026; https://arxiv.org/abs/2206.08618 and https://arxiv.org/html/2206.08618v3 . Read the abstract/introduction, section 4.1 (motivated realizations), Conjecture 4.1 (fullness), Conjecture 4.7 and Proposition 4.8 (torsor equality and fullness with reductivity), and Theorems 5.4 and 5.10. The results on products of elliptic curves and hyper-Kahler varieties do not automatically apply to the weight-four invariant summand of a sextic Calabi–Yau fourfold. The weight-three parabolic spin realization from varying elliptic families is not a product of fixed elliptic curves. Nor is the proposed spin realization an ordinary Kuga–Satake construction for a Hodge structure of K3 type. The earlier conditional adjoint Hodge grading obstruction to abelian-type realization is documented in stage 54. We use only the cited statements and do not claim a complete audit of their proofs.

For clarity, conditional on the arithmetic exclusion, a hypothetical nonzero rational invariant Hodge vector would fall into exactly one of three cases:

- At least one of X,Y is transcendental: the vector does not descend in algebraic de Rham cohomology, so Betti–de Rham absoluteness fails. It is not a de Rham–Betti class over Qbar, and this alone is not a counterexample to the de Rham–Betti fullness conjecture.
- X,Y are algebraic but not both rational: the vector is a nonzero de Rham–Betti class over Qbar with no motivated realization, and its weak absoluteness fails by section 2. It would contradict restricted motivic fullness and weak absoluteness.
- X,Y are rational: the vector is Betti–de Rham absolute by section 2, but remains a nonzero de Rham–Betti class over Qbar with no motivated realization. It would contradict restricted motivic fullness; it would also fail all-realizations absoluteness by the arithmetic obstruction.

In particular the conjunction of Betti–de Rham weak absoluteness for this vector and restricted de Rham–Betti fullness would settle the specific invariant-block problem. More generally, de Rham descent to Qbar plus that fullness is enough. Neither of the two missing inputs has been established. This is a precise split of the open problem, not an invocation of either conjecture as a theorem.

For the all-realizations absolute Hodge condition there is an even sharper elementary necessity on a rational model. If v_B were absolute in Deligne's adelic sense, the de Rham conjugates would be +/-v_dR by section 2, with sign chi(sigma)=sigma(c)/c for c^2 in Q^*. Compatibility with the etale components in the definition would imply that each Galois conjugate of v_et is the SAME sign times v_et, since the comparison on the same rational model is injective. Every automorphism of Qbar over Q extends to one of C over Q. Consequently v_et would carry the quadratic character of Q(c)/Q (trivial when c is rational) and be fixed over Q(c). The arithmetic exclusion already rules this out. This last assertion is about the stronger absolute Hodge condition only; no sign action on the etale realization follows from Betti–de Rham absoluteness alone.

## 4. Decision and research limits

The main missing bridge remains genuinely open. The isolated-locus argument of stage 116 explains why global invariant cycles of a nonconstant deformation cannot provide it at the two test fibers. Urbanik, Absolute Hodge and l-adic monodromy, Compositio Math. 158 (2022), 568–584, DOI 10.1112/S0010437X2200745X, treats criteria using a suitable subvariety and its monodromy fixing the class. The abstract and introduction were checked (https://arxiv.org/abs/2011.10703 and publisher abstract); no applicable pointwise statement was found. Kreutz, Absolutely special subvarieties and absolute Hodge cycles, arXiv:2111.00216 (abstract checked), explicitly reduces the general problem to special points; the reduction is not their solution. These sources do not eliminate our isolated points merely by arithmetic irreducibility.

We have not proved the needed rationality-specific comparison, a special-value irrationality theorem, or the restricted motivic fullness assertion. Repeating finite computations, enlarging the arithmetic monodromy group, or rephrasing the same missing statement in another tensor category cannot on its own establish a pointwise Hodge-rank result. The ordinary invariant rank on each fiber is still 0 or 1. The conditional noninvariant ranks are unchanged. No general Hodge conjecture proof, counterexample, novelty or independent referee claim.

Verification: new rational-model and field-descent arguments are written out above. We checked current source statements as identified in sections 3–4. No new executable file, numerical period computation, historical regression or CI run was performed. Earlier arithmetic, residue and comparison inputs remain dependencies. The cited external proofs were not independently audited. Files: this handoff and README summary.
