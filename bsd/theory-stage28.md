# BSD theory stage 28 — finite motivic correspondences and the universal Brauer obstruction

## Scope and decision

Continue theory-stage27.md at 348a1753. In accordance with the user's decision in stage26, do not resume the numerical Katz census, large division-field construction or point search. Work with arbitrary number fields L of characteristic zero, elliptic curves E/L with origin O, and odd p; specialize to the selected CM component and the fine generalized Kato class of stages26–27 only when needed. This stage establishes exact limitations on two candidate geometric routes and gives an explicit generic-point cup-product formulation of the missing arithmetic comparison. It is not a proof of rational origin or of rank two. No arithmetic tests, point enumeration or proof-assistant verification were run.

Sources actually consulted:
- L. Fu and C. Vial, Cubic fourfolds, Kuznetsov components, and Chow motives, Doc. Math. 28 (2023), 827–856, DOI 10.4171/DM/925, https://irma.math.unistra.fr/~lfu/articles/KuznetsovCubic4fold.pdf . Section 2.1, printed p.830 (PDF index 3), visually checked. Used only for the definition of Chow correspondences with coefficients in a commutative ring, including idempotent projectors.
- C. Mazza, V. Voevodsky, C. Weibel, Notes on Motivic Cohomology, https://sites.math.rutgers.edu/~weibel/MVWnotes/third.pdf . Corollaries 4.8 and 4.9, printed p.42 (PDF index 41), visually checked: weight-one finite motivic cohomology and its etale comparison. The following arguments use their standard weight-one results, not an unrestricted motivic-to-etale surjectivity assertion.
- Stacks Project, Kummer theory, https://stacks.math.columbia.edu/tag/03PK , Lemma 59.28.1 and the associated long exact sequence, checked directly.
- The elliptic sieve and Brauer groups, https://doi.org/10.1112/plms.12520 , section 4.1 checked in indexed HTML text for the purity and evaluation statements. Use the usual injectivity of Br(E) into Br(L(E)) for a regular integral curve. Global Brauer injectivity is the Albert–Brauer–Hasse–Noether theorem, also stated at https://encyclopediaofmath.org/wiki/Brauer_group (checked).
- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608 , abstract checked: nonvanishing gives Selmer dimension two; the converse in that dimension uses nonzero localization. The actual CM coefficient decomposition is inherited from stage27 and is not independently reconstructed here.

No claim of mathematical priority in these deductions is made.

## 1. Ordinary finite-coefficient correspondences do not remove the fixed-summand obstruction

Let O_p denote the ring of integers of a finite p-adic coefficient extension. Write N=p^m. A Chow motive with O_p-coefficients is a triple (X,e,r) with X smooth projective, e an idempotent in the appropriate Chow correspondence group with O_p coefficients, and r a Tate twist. Assume both the source and target projectors are defined with these integral coefficients and that the relevant geometric etale lattices are free, with reduction modulo N identifying them with the relevant finite-coefficient realizations (in particular no adjacent-cohomology torsion correction). These are hypotheses of the following lemma, not assertions about arbitrary Hida projectors.

**Lemma 1 (lift of ordinary correspondences).** For two such motives A and B the natural reduction
    Hom_Chow(O_p)(A,B) -> Hom_Chow(O_p/N)(A mod N,B mod N)
is surjective. More precisely its target is the quotient of the integral Hom group by N.

Proof. The underlying group G of correspondences of the required codimension is the integral Chow group tensored with O_p. With coefficients O_p/N it is G/NG by right exactness of tensor product. The map g -> e_B g e_A is an O_p-linear idempotent on G: its image is the desired integral Hom group and it splits G as image plus kernel. Reduce this direct-sum decomposition modulo N. Equivalently, lift a finite correspondence gamma arbitrarily to G and apply the two integral projectors to the lift. The resulting correspondence reduces to gamma if gamma was projected. This proves both assertions. The same calculation follows from Bloch's cycle complex in degree zero: CH^r(X,0;O_p/N)=CH^r(X) tensor O_p/N, since the cycle complex is concentrated in nonnegative homological degrees and H_{-1}=0.

Apply this to the specific source component T_a=T tensor Theta_a and target T of stage27, over any fixed finite L/K and at any permitted nonzero weight difference a=k-1. Suppose the selected components admit projectors and lattices satisfying the preceding integral hypotheses. Every ordinary finite-coefficient projected correspondence lifts to an integral projected correspondence. Its rational realization on the two rank-one Galois representations vanishes by stage27's Proposition 1. Its integral realization on these free lattices is consequently zero, and so is its finite-coefficient realization. Thus
    image(Hom_Chow(O_p/N)(A mod N,B mod N) -> Hom_G_L(T_a/N,T/N))=0.
This conclusion holds even when the target Hom group on Galois representations contains isomorphisms by stage27's finite congruence criterion.

In particular varying the classical weight to approach weight one does not by itself solve the problem by ordinary projected Chow correspondences. At each nonzero weight every such map is zero. This also applies if the integral projection of the Galois lattices is supplied externally rather than by a Chow projector, provided the actual projected finite map is the reduction of the projected integral realization. For a cycle with a first Hochschild–Serre filtration class, naturality of the first edge map then gives zero on the selected first Galois cohomology class. This statement concerns the selected component, not every effect of a correspondence on the entire arithmetic cohomology of X.

Important qualifications. We have NOT proved that all projectors in the diagonal-cycle construction lift integrally; the actual higher-weight summands may have denominators or torsion, and a finite projector can exist without lifting to the particular characteristic-zero summand. A genuinely nonliftable finite motive, a comparison through other summands with congruences, or a shifted construction in a derived motivic category is not covered. The lemma rules out an ordinary correspondence with the stated lifting hypotheses, not all finite-coefficient motivic geometry. There is also no general implication from a finite Galois-module isomorphism to a correspondence realizing it. Stage27 gives a concrete counterexample to that implication at the level of these integral summands.

For perspective, in homological degree j>0 the coefficient exact sequence for Bloch's cycle complex has the additional term CH^r(X,j-1)[N]:
    0 -> CH^r(X,j)/N -> CH^r(X,j;Z/N) -> CH^r(X,j-1)[N] -> 0.
It follows directly by applying the long exact sequence to multiplication by N on the free cycle complex. This extra term can permit a finite class not obtained by reducing an integral class. It is absent for ordinary degree-zero correspondences. We have not constructed such a higher class realizing the needed map, and its existence in an arbitrary group would not establish a map to the motivic target below.

## 2. Identify exactly the motivic target in weight one

For any field L as above, put Ebar=E over an algebraic closure, and write q for the structural morphism E->Spec L. Use minus superscripts for the (-1)-eigensummands of pullback by the elliptic involution [-1] on groups killed by N; the idempotent is (1-[-1]^*)/2, since N is odd.

The etale Kummer sequence gives
    0 -> Pic(E)/N -> H^2_et(E,mu_N) -> Br(E)[N] -> 0.       (1)

The rational origin O splits the degree map Pic(E)->Z, identifying Pic^0(E) with E(L) via the principal polarization (fix the sign of that identification). Pullback by [-1] acts by -1 on Pic^0(E) and fixes the degree-one class of O. Thus the minus part of the left term is E(L)/N E(L).

Hochschild–Serre for mu_N has E_2^{i,j}=H^i(L,H^j_et(Ebar,mu_N)). Over an algebraic closure the geometric degrees j=0 and j=2 have involution +1, whereas j=1 is Pic^0(Ebar)[N]=E[N] with involution -1. All other geometric degrees vanish. Taking the minus projector is exact on N-torsion modules and commutes with the differentials. Hence the minus spectral sequence has exactly one row and its total degree two is canonically
    H^2_et(E,mu_N)^- ~= H^1(L,E[N]).                         (2)
There are no higher-filtration ambiguities in this summand.

Under (2) the cycle class of a degree-zero line bundle corresponds to its point Kummer class. One can see this by taking an Nth root of the line bundle over Ebar in Pic^0(Ebar); its Galois translates differ by N-torsion line bundles, giving the usual connecting cocycle gQ-Q with NQ=P. This is the first edge map in the Kummer/Hochschild–Serre comparison. A simultaneous sign convention change in the polarization changes both descriptions by the same sign. Equivalently, the Kummer triangle on the minus part of the relative Picard complex gives this connecting morphism. Thus (1) on its minus part is the standard elliptic Kummer sequence and identifies
    Br(E)[N]^- ~= H^1(L,E)[N].                               (3)
These identifications are natural under restriction to extensions, including completions.

For Zariski motivic cohomology the weight-one calculation (MVW Corollary 4.9) is
    H^2_M(E,Z/N(1)) = Pic(E)/N.
It follows either from Z(1) quasi-isomorphic to G_m[-1] in the Zariski topology and the vanishing of H^2_Zar(E,G_m), or from the ordinary divisor cycle complex. The finite etale comparison is the left map of (1). In particular
    image(H^2_M(E,Z/N(1))^- -> H^2_et(E,mu_N)^-)
        = delta(E(L)/N E(L)).
Its cokernel is exactly (3), NOT an error term removed by using mod-N coefficients. The standard low-degree comparison theorem cannot be invoked to claim surjectivity here: total degree 2 exceeds weight 1.

Consequently any valid operation that transfers the actual diagonal class to this motivic target, with the correct realization and sufficient precision, would already supply the Kummer representative sought in stage26. An etale-cohomology operation alone may instead land in a nonzero Brauer class. This is an exact characterization, not an existence proof for the operation.

## 3. An explicit universal cup-product formula, with no known point basis

We can now specify the obstruction using only the actual finite Galois class and the multiplication morphism on E.

For z in H^1(L,E[N]), let tau_N in H^1_et(E,q^*E[N]) be the torsor given by [N]:E->E, with translations by E[N]. The etale cover exists over L because N is invertible. Define
    alpha(z)= e_N( q^*z cup tau_N ) in H^2_et(E,mu_N),
where e_N is the Weil pairing and the cup product uses the two pulled-back E[N] factors. Its pullback under [-1] is -alpha(z), since [-1]^*tau_N=-tau_N. Its value at O is zero, because the torsor of N-division points of O has a rational section O.

The restriction of tau_N to Ebar is the class whose homomorphism from the geometric etale fundamental group to E[N] is the canonical quotient for the multiplication-by-N cover. Pairing this universal homomorphism with E[N] via the perfect Weil pairing identifies E[N] with H^1_et(Ebar,mu_N). This is the usual identification of the N-torsion of the dual elliptic curve with that cohomology, transported by the polarization. Multiplicativity and naturality of Hochschild–Serre show that the (1,1) edge of alpha(z) is z under this identification, up to the single sign fixed by the order of the Weil pairing and the chosen polarization. Replace e_N by its inverse if required to make the conventions agree. There is no ambiguity in the order or vanishing of the resulting class.

Let beta(z) be the image of alpha(z) in Br(E)[N]. By sections 2 and 3, beta(z) corresponds precisely (with the same convention) to the image xi of z in H^1(L,E)[N]. In particular
    beta(z)=0 iff z lies in delta(E(L)/N E(L)).
This explicitly constructs the class in terms of a cup product, without first identifying a Mordell–Weil basis. No individual Galois cocycle for the actual generalized Kato class has been computed in this stage; the formula is universal and would apply to it.

Let F=L(E), and eta in E(F) be the generic point. Pullback of tau_N along eta is the Kummer class delta_N(eta) over F. Therefore the restriction of beta(z) to Br(F) is the explicit Weil-pairing cup product
    B(z) = e_N( res_{F/L} z cup delta_N(eta) ) in H^2(F,mu_N)=Br(F)[N].
Purity/injectivity Br(E)->Br(F) for the smooth integral curve proves that B(z) has exactly the same order as xi. This is an actual generic-point formula, not a finite residue evaluation. A proof that B(z) vanishes at the generic point would be sufficient to obtain a rational Kummer representative, with no rank assumption. We have not proved that it vanishes for Kato's class.

## 4. Why even all closed-point evaluations cannot solve this Brauer problem

**Proposition 2.** Suppose z belongs to the finite N-Selmer group over the number field L. For every finite extension L'/L and every P in E(L'), the evaluation P^*beta(z) in Br(L') is zero, regardless of whether xi is zero. Thus vanishing on all closed points of E, even after allowing arbitrary finite residue extensions, is automatic for this normalized Brauer class.

Proof. By the local Selmer condition and the Kummer sequence, xi restricts to zero over every completion L_v. Naturality of (3) then gives beta(z)|E_{L_v}=0. For each place w of L' over v, restriction further to L'_w is still zero, so the value at P over L'_w is zero. The Albert–Brauer–Hasse–Noether injectivity of Br(L')->direct sum_w Br(L'_w) implies P^*beta(z)=0. This argument uses no global point representation of z and no finiteness of Sha.

In particular replacing eta by arbitrarily many algebraic points in the cup-product formula cannot establish its generic vanishing. All these specialized Brauer values vanish before any calculation. Since Br(E) injects into Br(F), a nonzero Sha obstruction (if it exists) would instead give a nonzero generic class even though every closed-point evaluation is zero. This does not claim existence of such a nonzero compatible Tate-module class for an actual elliptic curve; it proves an unconditional limitation of this method for distinguishing it.

## 5. Exact period/index budget for the generic class

Let z_m be a compatible integral Selmer system for a fixed rational p-adic class (one common integral scaling), and xi_m its compatible Sha images. Let beta_m and B_m be the classes constructed above. By (3) and injectivity into Br(F), ord(B_m)=ord(xi_m) at each depth. If the Tate-module obstruction is nonzero and j is the first index at which xi_j !=0, the compatibility gives exact order p^(m-j+1) for m>=j, as proved in stage02.

In fact the generic Brauer class associated to each locally soluble genus-one torsor has period equal to index. Here the index of a Brauer class is the degree of the central division algebra representing it, or equivalently the greatest common divisor of finite splitting degrees. To prove this assertion in the present case, write d=ord(xi_m). The torsor C_m representing xi_m has a Galois-invariant degree-d divisor class by the definition of the torsor period (Pic^d(C_m) has torsor class d*xi_m). Its obstruction to being an actual line bundle lies in Br(L), from the Picard/Hochschild–Serre sequence. Since C_m has a point over every L_v, each local obstruction vanishes. Brauer–Hasse–Noether kills the global obstruction. Riemann–Roch in genus one produces an effective rational divisor of degree d. Every closed point degree on C_m is a multiple of d, by restriction/corestriction applied to xi_m. The divisor therefore consists of a single closed point of degree d and multiplicity one (also for d=1). Let L'/L be its residue field. Then xi_m becomes zero over L', and so does beta_m by naturality. Because E is geometrically integral, the constant-field extension L'(E)/L(E) has degree d, and B_m splits there. The index of B_m divides d; the period always divides the index, and its period is d. Thus index(B_m)=d.

This gives a quantitative target entirely on the generic curve, potentially useful for a geometric construction:
- If B_m admits a central simple algebra representative of degree D_m, then index(B_m) divides D_m. A uniform bound on v_p(D_m), or merely unbounded m-v_p(D_m) along a subsequence, would force the coherent obstruction to be zero.
- More generally let F_m/F be any finite extension (not necessarily a constant-field extension) over which p^b_m B_m vanishes. Restriction/corestriction gives p^b_m [F_m:F] B_m=0. Thus the same subcritical budget m-v_p([F_m:F])-b_m unbounded above suffices. This allows geometrically constructed covers of the generic elliptic curve; no rational point on the cover is required. The degree bound is necessary for a nonzero obstruction, not automatically supplied by constructing any cover.
- The evident pullback by [N] kills tau_N and hence B_m, but its degree N^2 has valuation 2m. It offers no subcritical bound. A fixed p-prime-degree cover could split B_m only if B_m was already zero.

No bounded-degree algebra, cover or splitting operation for the actual Kato classes has been supplied. In particular the existence of an Azumaya representative alone says nothing about a bound on its degree as m grows. The equality period=index is a statement about these generic Brauer classes associated to locally soluble genus-one torsors, not a general period-index theorem over arbitrary function fields.

## 6. Handoff and next research decision

The proof audit yields two concrete no-go results: ordinary finite Chow correspondences under integral lifting hypotheses cannot realize the nonzero selected comparison map; all closed-point Brauer evaluations of a finite Selmer obstruction vanish automatically. It also constructs a universal generic cup-product invariant and proves its exact period/index budget. This is a geometric reformulation that permits splitting over function-field extensions, not just finite number fields.

Next investigate whether the actual diagonal-cycle geometry or elliptic-unit system supplies a bounded-degree central simple algebra model or an explicit generic splitting for the displayed cup product. A general theorem on Bloch–Kato or a conjectural cycle surjectivity cannot be assumed if it already includes the missing Kummer origin. If this path produces only equivalent reformulations, stop and compare a fundamentally different proof strategy rather than adding milestones. Continue to require actual evidence for any proposed correspondence, new arithmetic input or universal implication.

No full motive transfer, generic splitting, new rank equality, or proof of general BSD has been obtained. All arguments here are written proofs under their stated hypotheses, not machine-verified proofs. No numerical experiment was performed.
