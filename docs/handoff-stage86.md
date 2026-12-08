# HODGE — stages 85–86: tensor algebraicity and a fourth-power Hodge-group criterion

Base: afffcb4b1588b3ed8a7f0907ac53b27bd970b275.

Proof-first. The following gives a conditional classification of projected algebraic tensors in every tensor power of the invariant block, and a finite tensor-degree criterion for the remaining ordinary Betti Hodge-group question. The hypothesis is the connected arithmetic SO(5) certificate from stages 37–40. We do not reverify that certificate, and do not assume the Hodge conjecture or the equality of arithmetic and Betti Hodge groups.

## 1. Setup and the algebraic pairing

Let X be a smooth sextic Dwork fourfold at a fixed algebraic parameter t. Let V be the rank-five primitive invariant summand of H^4(X,Q)(2), of weight zero and Hodge types (p,-p) for p=-2,-1,0,1,2, each of dimension one. Write q for its nondegenerate rational symmetric cup form (with Tate normalization). The algebraic self-adjoint correspondence P selecting V can be realized on all cohomology: average the diagonal group graphs and subtract the ambient projectors (h^(4-i) x h^i)/6, i=0,...,4, where h is the hyperplane class. Weak Lefschetz and duality identify the nonmiddle cohomology with the ambient classes; the remaining middle part is projected onto its diagonal invariants. The sum of ambient projectors is fixed by the diagonal group and removes precisely the ambient part. P is a projector in cohomology; Chow idempotence is not needed.

For r>=1, write A_r for the rational subspace of V^(tensor r) given by projecting classes of codimension 2r cycles on X^r, and H_r for its rational (0,0) tensors. The notation incorporates the weight-normalizing Tate twist, with no change in codimension. Since P selects only degree four in each factor, these subspaces concern a particular Kunneth summand, not all Hodge classes on X^r. Products, factor permutations and contraction by q preserve projected algebraicity: use exterior product, permutation isomorphisms, intersection with the diagonal on a contracted pair, and proper projection. The inverse pairing tensor Q in V tensor V is itself algebraic: it is the cohomology class of the self-adjoint projected diagonal P, using Kunneth and Poincare duality. Evaluation and coevaluation are therefore both available from algebraic operations.

## 2. Stage 85: all projected algebraic tensors

Hypothesis (A): for some prime l, the connected Zariski closure of arithmetic Galois on V_l is SO(q_l) in its standard representation. Work over a number field containing the parameter and the coefficients of P. As usual finite extension does not alter this connected group. This is a fixed-fiber arithmetic hypothesis, not a claim about the geometric monodromy of the parameter family. The prior stages assert (A) for the two arithmetic test fibers.

First show that every complex algebraic cycle class on X^r is represented cohomologically by a cycle defined over Qbar. For an irreducible cycle, spread its defining equations over an integral finite-type Qbar-algebra contained in C. Take an open of the base on which the resulting closed subscheme of the constant projective family is flat, with the original dimension; generic flatness permits this and the original C-point lies over the generic point. Shrink to a smooth irreducible base. After base extension to C it is analytically connected. The fiber classes of the flat projective cycle are locally constant in the constant cohomology local system (equivalently, relative cycle class compatibility or algebraic equivalence). A Qbar-point in the open exists, and specialization there gives the same rational Betti class. Apply to each of the finitely many components and extend linearly. Thus any projected cycle class descends cohomologically to some number field, even when the cycle originally uses transcendental coefficients.

Betti-etale comparison, compatible with cycle classes and P, now shows that A_r tensor Q_l is contained in the SO(q_l)-invariant tensors. The statement descends to Q: the SO(q) invariant subspace is the solution of rational linear equations (or use the Lie algebra since SO is connected in characteristic zero), and commutes with field extension. Hence

    A_r subset (V^(tensor r))^SO(q) subset H_r.

The second inclusion holds without the arithmetic hypothesis: the weight-zero Hodge circle preserves q and lies in the connected special orthogonal group over R.

Use the classical orthogonal and special orthogonal first fundamental theorems (FFT). For rank five, all even tensors invariant under SO(q) are spanned by pairing tensors Q placed on perfect matchings of the factors. For odd r<5 there are no invariants. For odd r>=5 they are spanned by permutations of epsilon tensor Q^(tensor (r-5)/2), where epsilon is any fixed nonzero rational generator of the alternating determinant line wedge^5 V in V^(tensor 5). One way to see the parity distinction from the FFT is that an O-invariant uses only pairings and a special-orthogonal extra generator uses one volume; products of two volumes reduce to the determinant of pairings. The statement over Q follows from the complex FFT by field extension, since all displayed generators are rational.

Since all pairing tensors are algebraic, we have the exact answer for every m>=1:

    A_(2m) = (V^(tensor 2m))^SO(q)
           = span_Q { Q placed on a perfect matching of 2m slots }.

For 1<=m<=5 these matchings are linearly independent. Over C take an orthonormal basis, and for a fixed matching choose a tensor component using one distinct basis index for each pair. A different matching contributes zero to that component, whereas the fixed matching contributes one. Thus the dimensions for r=2,4,6,8,10 are 1,3,15,105,945 respectively; no independence is asserted once m>5. These are exact combinatorial consequences of the theorem, not experimental rank calculations.

For odd r, A_1=A_3=0. The whole odd-degree sector has just one remaining algebraicity question: the determinant generator epsilon. If epsilon is algebraic on X^5 after projection, every odd invariant is algebraic by exterior products and permutations. Conversely if any odd A_r is nonzero, then epsilon is algebraic. To prove this, the pairing induced by q on V^(tensor r) is nondegenerate on the SO-invariant subspace: by complete reducibility, the complement is a sum of nontrivial representations and is orthogonal to the trivial summand. Hence a nonzero invariant tensor T pairs nontrivially with at least one of the spanning tensors epsilon tensor Q^((r-5)/2), after permuting factors. Contract T on the matched pairs with q and alternate the remaining five slots. Its pairing with epsilon is nonzero, so the resulting tensor is a nonzero multiple of epsilon. Every contraction, permutation and alternation is an algebraic operation described in section 1. This proves the equivalence. There are no intermediate possibilities for the projected odd algebraic subspaces under (A).

The determinant is unconditionally a rational Hodge tensor: its Hodge weight index is the sum -2-1+0+1+2=0. Its square is algebraic by the even pairing theorem (in fact by the FFT determinant identity without any arithmetic assumption), but this does not prove that the determinant itself is algebraic. Do not extract an algebraic square root of an algebraic cycle class. Earlier motivated determinant arguments are not algebraic-cycle constructions.

## 3. Stage 86: detecting the ordinary Hodge group in tensor degree four

Let H=Hg(V) be the connected rational Hodge group of this weight-zero polarizable Hodge structure, equivalently the smallest rational algebraic subgroup containing the Hodge circle. It is contained in SO(q), is reductive, and is nontrivial because the Hodge circle acts with nonzero weights on V. These assertions concern ordinary Betti Hodge theory only.

Theorem. Under (A), H=SO(q) if and only if every rational Hodge tensor in V^(tensor 4) is algebraic (as a projected codimension-eight class on X^4). In that event every even-degree projected Hodge tensor is algebraic; algebraicity of all projected Hodge tensors in every degree is then equivalent to algebraicity of epsilon.

Proof. If H=SO(q), H_r equals the special orthogonal invariants, by the definition of the Hodge group. Section 2 proves the even statement and the odd criterion.

Conversely, suppose H is a proper subgroup. Its Lie algebra h_H is a nonzero proper rational subspace of so(q); connected closed subgroups of equal dimension in a connected group coincide. The adjoint action of the Hodge circle preserves h_H, so it is a rational weight-zero Hodge substructure of so(q). Using q, identify so(q) with wedge^2 V, equivariantly. This is a polarizable rational Hodge structure, as a direct summand of V tensor V. Semisimplicity of polarizable rational Hodge structures gives a Hodge complement and hence a rational Hodge endomorphism e of wedge^2 V which is a projector onto h_H. Extend it by zero on Sym^2 V to an endomorphism of V tensor V. The pairing identifies this endomorphism with a rational Hodge tensor in V^(tensor 4).

If this tensor were algebraic, section 2 would make it SO(q)-invariant, so the projector would commute with SO(q) and its nonzero proper image would be stable under SO(q). But wedge^2 V is the adjoint representation of the absolutely simple Lie algebra so(5); it is irreducible. Contradiction. Thus a proper ordinary Hodge group forces a nonalgebraic rational Hodge tensor already in tensor degree four. This proof does not invoke a conjecture equating Hodge and arithmetic groups. It uses standard semisimplicity and the adjoint simplicity of type B2.

Corollary for the original rank-five problem. If there is a nonzero rational Hodge vector v in V, its orthogonal projector

    e_v(w) = q(v,w) v / q(v,v)

is a rank-one rational Hodge endomorphism, since q(v,v)>0 by Hodge-Riemann on the primitive middle Hodge line in the cup form convention. Its associated tensor is v tensor v / q(v,v) in H_2. It cannot be algebraic under (A), because A_2 is the line of Q, corresponding to scalar endomorphisms. This supplies a precise necessary correspondence obstruction even if one tries to construct the Hodge line by algebraic correspondences on X^2 rather than directly by cycles on X. Conversely, algebraicity of all projected degree-two Hodge tensors would already rule out v, although it would not in general force H=SO(q). In particular a proper irreducible Hodge group need not be excluded by scalar endomorphisms alone. The degree-four criterion handles that possibility.

This is a finite tensor-degree reduction, not a proof of the required algebraicity on X^2 or X^4. There is no inference from the known noninvariant Chow-support result on X to algebraicity of Hodge tensors involving its invariant block in these products. Nor is the existence of v or of a proper Hodge group established by the arithmetic argument.

## 4. Status and next proof obligation

Conditional on (A), we now know all even projected algebraic tensor spaces, the exact odd-sector dichotomy, and the equivalence between full ordinary Hodge group and Hodge algebraicity in the fourth tensor power. The original rational Hodge vector would create a specific nonalgebraic projector already in degree two. This isolates the missing theorem: show directly that a rank-one rational Hodge projector in this family must be algebraic, or exclude it by an independent Betti-Hodge argument. The Lie-algebra projector gives a second, stronger finite-degree target for the full Hodge-group problem. Neither target is established here. No new Hodge rank or general conjecture proof is claimed.

Dependencies: earlier rank-five invariant identification, explicit algebraic P, and arithmetic connected SO(5) certificates (not independently rechecked); standard Betti-etale comparison, cycle spreading, polarizable Hodge semisimplicity and classical invariant theory. For invariant theory see G. I. Lehrer and R. B. Zhang, Invariants of the special orthogonal group and an enhanced Brauer category, Enseign. Math. 63 (2017), 181–200, DOI 10.4171/LEM/63-1/2-6 (https://ems.press/journals/lem/articles/15344); The Brauer category and invariant theory, JEMS 17 (2015), 2311–2351, DOI 10.4171/JEMS/558 (https://ems.press/journals/jems/articles/12579). Publisher abstracts checked; the FFT is used in its standard tensor form, not a claim of a new invariant theory result. Independent expert review remains necessary.

Only documentation changed. No executable code, numerical period searches, or regression runs; no CI result claimed.
