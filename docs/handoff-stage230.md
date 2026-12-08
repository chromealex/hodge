# HODGE — stages 227–230: minimal proof dependency graph and a single-realization Galois obstruction

Base: f1f1778c133cdecdd25150b9417ef4e098875e84 (stage 226).

Research decision. Stop increasing Padé degrees or localization orders as the default mainline. The work through stage 226 has not given an unrestricted special-value theorem. Reconstruct the short geometric/arithmetic proof chain which would suffice for the two marked fourfolds. Separate the precise logical gap from optional rank calculations and period descriptions. Give a weaker, single-realization rational-orbit condition sufficient to finish the two fibers. This is an internal mathematical audit, not an external referee report. No new ordinary Hodge rank determination or general Hodge conjecture proof.

## 1. Stage 227: minimal geometric target

Work on the rational model

    X_z: z^(-1) x_0^6 + x_1^6+...+x_5^6 = 6 product_i x_i,

for z=1331/8 and 125/27. The smooth complex fibers are isomorphic to the corresponding sextic Dwork fourfolds X_t with t^6=z, via scaling the first coordinate by t. Let G be the product-one diagonal group modulo scalar phases. Its average is a rational algebraic projector; it is defined over Q on the rational model since Galois conjugation permutes its group elements. Use primitive degree-four cohomology and the Tate twist (2). The ambient class h^2 is algebraic. Let V_B be the primitive G-invariant Betti part, and V_B^nt the complementary primitive noninvariant part. Both are rational Hodge substructures, because algebraic automorphisms preserve the polarization and Hodge filtration. The Jacobian-residue calculation of docs/invariant-block.md gives

    dim V_B=5, hodge indices (-2,2),(-1,1),(0,0),(1,-1),(2,-2),

each of dimension one. In particular Hodge(V_B):=V_B intersect V_B,C^(0,0) has dimension at most one over Q. A nonzero vector in it has nonzero polarization norm by Hodge–Riemann.

Audit the geometric reduction independently of the precise mixed-block rank census. The two quotient constructions to retain are:

- Parity-Hesse (docs/parity-hesse.md, sections 1–4): degree-four finite etale torus quotient to the good locus of a relative smooth plane cubic. The residual order-three action is fixed-point-free fiberwise, hence a torsion translation. The degree-three etale base cover supplies a flex origin; tangent forms give principal divisors three times the translated origin minus the origin. Pull back by the relative difference morphism and descend by finite-flat push-pull. This is equality of translation graphs with the diagonal in rational Chow on the relative product, not an inference from pointwise cohomology. The coordinate torus quotient and the closed embedding of the relative product into the absolute product preserve the required graph identities.
- Triple-K3 (docs/chow-k3.md, sections 1–3): degree-36 quotient of the coordinate torus to a dense open in a double-plane K3 family over a two-dimensional torus open. Completing the square gives Q^2=9t^2 a^2 b^2 c^2-A(a^6+b^6+c^6), smooth branch when A(A^3-27t^6)!=0. The sign involution (-a,-b,c,Q) is symplectic by the differential da wedge db/Q. The external input is Voisin's theorem that symplectic involutions of projective complex K3 surfaces act identically on CH0. The publisher abstract was checked in this turn: https://ems.press/journals/dm/articles/8965315 , DOI 10.4171/DM/383. This theorem concerns zero-cycles; one must not conclude equality of the graphs on the whole projective product. The countable-field generic-point argument in that document is essential: descend to countable algebraically closed k contained in C, embed k(Y) into C over k, apply the theorem to the generic point, descend rational equivalence by rational Chow injectivity under extension (spread to a finite-type model and use a closed-point refined pullback and finite push-pull), then use localization to obtain graph equality on a dense open. Restrict to a common stable open before pulling back the quotient. This provides a boundary-supported correspondence.

For the Dwork equation the good Hesse base is nonempty since the discriminant Laurent polynomial has constant term one, and the good K3 base is nonempty since A=r+s+1/(rs) is nonconstant. Both arguments are valid on each smooth fixed fiber, not merely the generic family. This pass reread the actual relative graph and field-descent arguments; the earlier stage-97 proof of character coverage can be checked without any period computation: a character is a six-tuple modulo common shifts with sum zero mod six. If the Hesse condition fails, any parity class of size at least four consists of equal residues by comparing two equal-parity pairings with the other pair unchanged. If all six have that parity, the tuple is constant. Otherwise there are four identical residues and two of opposite parity; a triple of the identical residues leaves an opposite-parity pair in its complement, so the K3 condition holds. Thus every nontrivial character is covered by one of the rational subgroup-average differences. The identity 1-e_G=1-product(1-p_i) holds in Q[G] by character evaluation. The stage-76 common stable open and graph composition argument applies; it does not compose arbitrary nonproper correspondences.

For clarity the dimension-specific algebraicity step requires no Hodge conjecture in dimension four. Chow localization places the noninvariant projector on D x X or X x D. Resolve divisor components by smooth projective threefolds T and lift cycles rationally via a generically finite multisection over each support component's generic point. For source support the degree-four Hodge class restricts to H^4(T); for target support the intermediate class lies in H^2(T)(-1). Both are algebraic by hard Lefschetz and Lefschetz (1,1), and the algebraic correspondences send these algebraic representatives to algebraic classes. Since the projector fixes the noninvariant classes, Hodge(V_B^nt) is algebraic under the two geometric inputs. This is a review of the historical proof structure, not a reconstruction of every Chow identity in a formal proof assistant or an independent referee verification.

Consequently, using this geometric reduction, the cokernel of the degree-four cycle-class map on either marked fiber is isomorphic to

    Hodge(V_B)/Alg(V_B),

where Alg denotes the rational span of projected algebraic classes. This implication does not need the precise values 1200 and 1290, the rank-90 CM identification, the explicit type-C surface equations, any scalar spin realization, any numerical period continuation, or any result on Pade approximation. These are independent research branches, not necessary steps of the minimal proof.

## 2. Stage 228: exact arithmetic replay and the projective strengthening

Use the stage-34/98 Frobenius traces for the invariant primitive part. The new script takes the three trace pairs as inputs; it DOES NOT recount finite-field points. In the unnormalized cohomology n=p^2, T1=trace F, T2=trace F^2. The Tate-normalized form is orthogonal of odd dimension. The determinant sign eps is an eigenvalue in the normalized representation, so write the unnormalized characteristic polynomial as

    (X-eps*n) Q(X),
    Q(X)=X^4+a X^3+b X^2+a n^2 X+n^4,
    a=eps*n-T1,
    b=(T1^2-T2)/2+eps*n*a.

Purity requires both roots of w^2+a w+b-2n^2 to lie in [-2n,2n]. Exact discriminant, vertex and endpoint inequalities retain exactly one candidate at every witness. The script divides the normalized quartic (with denominators cleared) by all nine cyclotomic polynomials of degree at most four, proving there are no other root-of-unity eigenvalues. In particular the distinguished root eps is simple. The exact square witnesses below certify Q(n)Q(-n)=squareClass*squareWitness^2.

| p | eps | a | b | Square class | Square witness | Q_193 (valuation parity, unit Legendre sign) |
|---:|---:|---:|---:|---:|---:|---|
| 13 | 1 | 90 | -9854 | 166 | 80199288 | 0, 1 |
| 31 | 1 | -126 | -258695 | 193 | 104353255395 | 1, 1 |
| 43 | -1 | -196 | -5945610 | 282 | 105846078960 | 0, -1 |

At 1331/8 use p=31,43; at 125/27 use p=13,31. All are good reductions and distinct from l=193. Review the proof in docs/invariant-block.md: the unique potentially fixed line L_p is nondegenerate, since primary components at nonreciprocal eigenvalues are mutually orthogonal and its simple eigenvalue is self-reciprocal. For the four-dimensional orthogonal complement W_p, write U for the normalized restriction and B for its form. The matrix B(U-U^-1) is skew-symmetric, invertible, and has square determinant. Hence

    [det B|W_p]=[det(U-I)det(U+I)]=[Q(n)Q(-n)]

in the square-class group of the SAME Q_193 quadratic space, with the normalization factor a square. Any nonzero vector fixed by some positive power of each witness Frobenius would span both distinguished lines; the complements would be the same, contradicting their different square classes.

There is a useful projective strengthening which makes explicit how little arithmetic compatibility would be sufficient. Let v be any hypothetical ordinary rational invariant Hodge vector, and let L_l=Q_l v_l under the fixed Betti–etale comparison. Its norm is nonzero. If each of the two witness Frobenius operators preserves L_l after taking some positive power (the powers may differ), the scalar by which it acts on that line must have square one, by orthogonality. Squaring the powers gives actual fixed vectors and the same discriminant contradiction. Thus even preservation of the unoriented line by the two Frobenius powers is impossible. No statement about conjugating ordinary Hodge vectors by Frobenius has been proved; in particular this argument cannot impose such preservation without a separate theorem.

The ordinary conclusion on algebraic classes is sound under the historical trace inputs and comparison: an algebraic cycle on the complex fourfold has a cycle class represented by a cycle over a finite number field extension, by spreading its defining cycle in a connected family and constancy of cycle classes. Its l-adic realization is therefore potentially fixed after the Tate twist. Projecting commutes with the Galois action. Thus Alg(V_B)=0. Combining the reviewed noninvariant support argument and this obstruction gives the precise remaining equivalence, for each marked fiber:

    degree-four Hodge conjecture for X_z
      <=> Hodge(V_B)=0.

If a nonzero rational invariant Hodge vector were found, then, with the arithmetic certificate verified, it would be a candidate counterexample rather than a new algebraic class to seek. No such vector has been found. For a smooth fourfold the other rational Hodge degrees are already covered by Lefschetz (1,1), hard Lefschetz and the trivial degree-zero/top-degree cases, so degree four is the only issue here.

## 3. Stage 229: a countable-orbit obstruction in ONE l-adic realization

The following elementary statement isolates a weaker sufficient bridge than full adelic absoluteness, without asserting that this bridge holds.

Let Gamma=Gal(Qbar/Q) with its normalized Haar probability measure and its profinite topology. Fix one marked model and l=193, with continuous orthogonal representation on V_l. Fix a nonzero v in V_B with nonzero norm and comparison image v_l. The stabilizer S of the line Q_l v_l is a closed subgroup: preservation of the projective line is a closed condition on the continuous representation. It cannot be open, since on S the action on the nondegenerate line is by +1 or -1. If S were open, the kernel of this continuous sign character would be open and fix v_l, contradicting section 2.

A closed subgroup of a compact group has positive Haar measure only if it has finite index: distinct cosets have the same measure and are disjoint, so arbitrarily many cosets would contradict a positive measure. A finite-index closed subgroup of a compact group is open, since its complement is a finite union of closed cosets. Therefore S has measure zero and empty interior, hence is nowhere dense.

More generally choose any countable family C of projective lines in P(V_l). The set

    A_C={g in Gamma : g(Q_l v_l) belongs to C}

is a countable union of cosets of S (omit the empty fibers of the orbit map). Each such coset is closed, Haar-null and nowhere dense. Consequently A_C is Haar-null and meagre. This applies in particular to the countable family of all rational Betti lines under the chosen comparison, or to all projective lines defined over a fixed countable coefficient subfield of Q_l in that basis. At the two marked fibers the following would therefore suffice to exclude a hypothetical rational Hodge class:

    for a positive-Haar-measure set of g (or a nonmeagre set),
    the transported l-adic line is one of the rational Betti lines.

This is weaker as a sufficient hypothesis than requiring compatible Hodge classes in all realizations under every automorphism. It does not require the transported lines even to be Hodge. For the special choice C consisting of the single ordinary middle Hodge line, the statement is simply the measure-zero stabilizer result. The actual statement that an ordinary rational Hodge vector has this positive-measure rationality property is NOT proved here. Nor does ordinary Betti rationality at the identity imply positive measure, nonmeagreness, countability of the full Galois orbit, or preservation by two Frobenius operators. The Galois orbit here is in a fixed l-adic vector space, not the set of analytic continuations of a complex period. This proof uses neither full connected SO5 nor an identification of all ordinary Hodge tensors with motivated ones.

In Deligne's all-realizations absolute Hodge formulation the required compatibility would imply a countable rational orbit (indeed a finite orbit), so the arithmetic proof excludes such nonzero classes. The earlier stage-126 distinction is essential: de Rham-only absoluteness, algebraicity of the de Rham coordinates, and compatibility with etale conjugation are DIFFERENT assertions. On a rational model a hypothetical middle Hodge line being Q-defined on the de Rham side only implies the sign condition on its de Rham conjugates, not the same sign condition in etale cohomology. Do not equate these statements or use comparison isomorphisms as if they were equivariant under arbitrary field automorphisms on the Betti side.

## 4. Stage 230: dependency graph and decisions

The minimal proof chain is now recorded independently of the long analytic branch:

    smooth rational model and primitive diagonal projector
      + two geometric quotient/Chow support arguments
      + dimension-three Lefschetz theorem
        -> noninvariant Hodge classes algebraic

    three verified historical trace pairs
      + purity/orthogonality + exact two-prime square classes
      + Betti-etale comparison for algebraic correspondences
        -> invariant algebraic classes zero

    ordinary rational Hodge vector
      + [MISSING single-realization arithmetic bridge]
        -> impossible by projective Frobenius or orbit obstruction

    all three branches -> Hodge conjecture on the specified two fibers.

The final bracket is the only ordinary-class obstruction in this chain. This is NOT a certification that every previous result is correct, nor a proof that no other geometric gap exists. In particular the independent reviewer should still examine the relative Chow support argument, invariant residue basis and the trace derivations. The exact numerical noninvariant ranks require additional mixed-block and CM arguments, and are not needed for this minimal equivalence. The spin model and W criterion are optional sufficient routes; stages 205–226 have not supplied an applicable numerical specialization theorem.

Literature status checked against public abstracts in this turn: Voisin's publisher article above confirms the K3 zero-cycle theorem. Tobias Kreutz, Absolutely special subvarieties and absolute Hodge cycles, https://arxiv.org/abs/2111.00216, states a reduction to special points; it is not a theorem eliminating all special points. David Urbanik, Absolute Hodge and l-adic monodromy, https://arxiv.org/abs/2011.10703, gives criteria under an algebraic subvariety and group-theoretic hypotheses, not a general ordinary-to-etale bridge at an isolated fiber. Only their abstracts are relied on for this literature assessment; no assertion of an exhaustive literature review or a new theorem from those articles. The earlier geometric isolation work (stage 116) makes it especially important not to substitute a positive-dimensional locus theorem for a fixed isolated point.

Next mainline: reopen the geometric spin comparison and analyze which consequences of a hypothetical endomorphism are realized by actual algebraic correspondences. Keep the split and real-quadratic alternatives separate; a polarization norm square class is not the field of definition of the fiber. Seek an additional geometric theorem that would force the endomorphism's line to be preserved in the same arithmetic realization. Use the above projective two-prime criterion as the explicit target. If a proposed theorem only gives de Rham absoluteness or generic monodromy, record the missing comparison rather than declare the fiber solved. Do not resume a Pade sweep without a new mechanism for the arithmetic cancellations and the transcendental coefficients in the exact relation. No time-based claim about when a proof will be found.

## 5. Verification and limits

Run node audit/stage230-minimal-proof-arithmetic.mjs. Executed exact BigInt arithmetic in the JS tool runtime: PASS, 45 counted checks. Inputs are the historical T1,T2 values. The test rederives the purity-compatible quartics, cyclotomic exclusions, integer square witnesses and two-prime local incompatibilities, and checks smooth reduction conditions. The new orbit argument is a mathematical proof with explicitly stated hypotheses, not something validated by the finite arithmetic tests. No new point counts, numerical period evaluation, full historical regression, CI run or external mathematical referee review. No new exact noninvariant rank determination. The two ordinary invariant Hodge ranks remain 0 or 1. No general Hodge proof, counterexample or priority claim.

Files: this handoff, the exact minimal arithmetic replay, README summary.
