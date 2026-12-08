# HODGE — stages 87–88: cubic Hodge tensors and the rank-one projector's field of definition

Base: 6edb4ac4a6697635a44abf988320b32e4a25895a.

Proof-first. The first theorem strengthens the fourth-power criterion of stage 86 by a purely representation-theoretic argument. The second isolates the exact Betti–de Rham absoluteness condition on the hypothetical rank-one projector. Neither establishes the existence or absence of the ordinary rational invariant Hodge vector at the arithmetic test fibers.

## 1. Stage 87: a third-power criterion

Let V be any five-dimensional polarizable rational Hodge structure of weight zero with a nondegenerate symmetric Hodge pairing q, as for the normalized invariant block of the sextic Dwork fourfold. Let H=Hg(V) be its connected Hodge group, a connected reductive subgroup of SO(q). Write H_r=(V^tensor r)^H for rational Hodge tensors.

Theorem. H=SO(q) if and only if H_3=0.

We prove the stronger group-theoretic statement that every proper connected reductive subgroup of SO(5,C) fixes a nonzero tensor in the cube of the standard representation. Invariant spaces commute with scalar extension for rational algebraic groups (they are kernels of the defining coaction equations). Thus a nonzero complex invariant proves a nonzero rational invariant for a subgroup defined over Q. No rational choice of an irreducible complex summand is required.

Case 1: the complex representation is reducible. By reductivity decompose into isotypic components. The invariant symmetric form pairs non-self-dual irreducibles with their duals, with equal multiplicities; such blocks have even dimension. A self-dual irreducible of symplectic type also has even dimension. Since the total dimension is odd, at least one self-dual irreducible of odd dimension and odd multiplicity occurs. The invariant form on its isotypic block is the tensor product of its symmetric invariant form with a nondegenerate symmetric form on the multiplicity space (by Schur's lemma). Choose a vector of nonzero norm in the latter space. The resulting copy U is an invariant nondegenerate odd-dimensional summand. In a reducible representation of total dimension five its dimension is either one or three.

If dim U=1, connectedness implies that the action on U is trivial, because the orthogonal group of a nondegenerate line is finite. A nonzero vector u gives the invariant u tensor Q, where Q is the inverse pairing tensor. If dim U=3, connectedness implies trivial determinant on U, so a nonzero volume tensor in wedge^3 U is a nonzero invariant in V^tensor 3. This covers all reducible complex cases, including nontrivial multiplicities and representations that are rationally irreducible but split over C.

Case 2: the complex representation is irreducible. The connected center acts by scalars by Schur's lemma, and the only scalar matrices preserving a nondegenerate symmetric pairing are +/-1. Thus the connected center is trivial and the Lie algebra is semisimple. Any torus of H embeds into a torus of SO(5), so the semisimple rank is at most two. If there are two nontrivial simple factors the irreducible module is an exterior tensor product; its dimension cannot be the prime five, since faithfulness requires both factors to act nontrivially. Thus the Lie algebra is simple. The possible rank-one and rank-two types are A1, A2, B2=C2, and G2. G2 is excluded by dimension 14>dim so(5)=10. For A2 the highest weight (a,b) has dimension (a+1)(b+1)(a+b+2)/2: if a+b<=1 this is 1 or 3, otherwise at least 6. Hence there is no irreducible module of dimension five. Type B2 has dimension 10, and equality of Lie algebra dimensions forces equality with so(5), and then equality of connected groups.

The only proper irreducible case is A1 acting by its highest-weight-four module Sym^4(C^2). The Clebsch–Gordan decomposition is

    Sym^4 tensor Sym^4 = Sym^8 + Sym^6 + Sym^4 + Sym^2 + Sym^0.

Thus the invariant space in the cube is one-dimensional by self-duality and multiplicity one of Sym^4 in the square. In fact it lies in Sym^3(V): the classical cubic invariant of the binary quartic is nonzero, or use the symmetric second transvectant (order two) giving Sym^2(Sym^4)->Sym^4 and the one-dimensional space of cubic invariant tensors. A transposition of the first two factors acts as +1 on that invariant line, hence all transpositions do, being conjugate in S3. Via q this gives a nonzero symmetric cubic invariant.

Conversely SO(5) has no invariant tensor of degree three by the orthogonal FFT used in stage 85. This finishes the proof. Only standard rank-two root-system classification and elementary representation theory enter. There is no assumption concerning arithmetic or the Hodge conjecture.

Corollary under hypothesis (A) of stage 85 (connected arithmetic SO(5)): the ordinary Hodge group is SO(q) if and only if all projected rational Hodge tensors on X^3 in V^tensor 3 are algebraic. Indeed A_3=0 under (A). For every proper ordinary Hodge group a nonzero rational cubic Hodge tensor is necessarily nonalgebraic. In the irreducible proper case it is a symmetric cubic and H_1=0, so that case would not by itself contradict the Hodge conjecture on X, but would contradict it on X^3 under (A). The stage-86 fourth-power criterion remains correct but is not minimal in this setting.

### Distinguishing the original rational vector from other cubic tensors

There is a rational H-equivariant contraction C: V^tensor 3 -> V pairing the last two factors with q. Define S: V -> Sym^3 V by

    S(v) = v tensor Q + sum_i e_i tensor v tensor e^i
                         + Q tensor v,

where Q=sum_i e_i tensor e^i is independent of basis and the dual basis is taken with respect to q. Its contraction is C(S(v))=7v: the first term gives 5v and the other terms give v each. Thus S/7 is a rational equivariant section of C. Restricting to symmetric rational Hodge tensors gives a direct decomposition

    (Sym^3 V)^H = S(H_1) direct_sum ((ker C in Sym^3 V)^H).

In particular the remaining rational invariant vector exists if and only if contraction of a rational symmetric cubic Hodge tensor is nonzero. A purely trace-free cubic cannot witness the original vector. In the proper irreducible A1 case the unique cubic is trace-free, because H_1=0. Similarly an alternating volume cubic has zero contraction. Thus the existence of an arbitrary cubic Hodge tensor must not be conflated with a nonzero rational vector.

The map S/7 and the contraction C are algebraic operations on projected cycle classes, by the pairing and diagonal correspondences of stage 85. Consequently if every symmetric rational cubic Hodge tensor were algebraic, then every rational Hodge vector would be algebraic, without any arithmetic assumption. Under (A) this sufficient condition becomes vanishing of the symmetric cubic space. It is not a new unconditional proof of that vanishing.

## 2. Stage 88: exact weak-absoluteness criterion for the rank-one projector

Let X_t be defined over Qbar, and let 0!=v in V_Q be a rational Hodge vector, hypothetically at an arithmetic test fiber. Write d=q(v,v)>0, and let e=v tensor v/d be the orthogonal rank-one projector (using the pairing to identify V with its dual). Work in weight-zero Tate-normalized Betti and algebraic de Rham realizations. All comparisons, pairings and primitive invariant projectors are compatible with base change. The diagonal invariant projector is preserved on conjugate fibers; conjugation permutes the finite diagonal group elements.

We distinguish the Betti–de Rham notion of absoluteness from any definition also requiring compatibility with l-adic Galois realizations. Here an absolute de Rham Hodge tensor means that for every field automorphism sigma of C the conjugate of its de Rham realization corresponds to a rational Betti Hodge tensor on the conjugate variety. Weak absoluteness of v means that each conjugate is a nonzero complex multiple of a rational Hodge vector. This is Voisin's Definition 1.1; the algebraicity of the multiplier follows from the norm below.

Claim. The following are equivalent:
(a) v is weakly absolute in this Betti–de Rham sense;
(b) e is an absolute de Rham Hodge tensor;
(c) for every sigma, the conjugate line of the de Rham line of v, transferred back to Betti cohomology on X_sigma(t), is defined over Q.

Proof. Let v_sigma denote the complex Betti vector obtained by conjugating the de Rham realization and comparing on the conjugate fiber, with the Tate twists included. The conjugate satisfies q_sigma(v_sigma,v_sigma)=d, since d is rational. Also v_sigma belongs to F^0 and to the primitive invariant summand, since those are algebraic de Rham constructions. It need not initially be a rational vector or belong to the conjugate Hodge filtration. If v_sigma=c w with w rational, then w lies in F^0 and by its rationality in the complex conjugate filtration as well, hence has type (0,0). By Hodge-Riemann q_sigma(w,w)>0 and

    c^2 = d/q_sigma(w,w) in Q_{>0}.

Therefore e_sigma = w tensor w/q_sigma(w,w) is rational Hodge, proving (a)->(b). Conversely if e_sigma is rational, then as an endomorphism it has rank one and its image is the complexification of a rational line. That image is exactly the line of v_sigma, since the nondegenerate norm d is preserved. This proves (b)->(c). Finally a rational generator of that line lies in F^0 and is Hodge by the previous argument, proving (c)->(a). In fact rationality alone of the conjugate projector is sufficient, since F^0 is preserved by base change. This gives a precise equivalence, not an assertion that the condition holds.

### Separating algebraic de Rham descent from rational Betti descent

For an algebraic parameter t, let V_dR denote the natural Qbar-structure on the de Rham realization. The projector e_dR is defined over Qbar if and only if its image line is defined over Qbar. One direction is rational linear algebra. For the other, choose a Qbar generator w of the line; its norm is nonzero since the complex line is nonisotropic. Then e_dR=w tensor w/q(w,w) is defined over Qbar. If the line descends in this way, then the actual vector v_dR descends too: it is a scalar multiple of w with scalar square equal to d/q(w,w), which is algebraic, so the scalar belongs to Qbar.

Weak absoluteness implies this de Rham descent (Voisin, Lemma 1.5 and Remark 1.6). In the present fixed algebraic fiber it also follows by countability: if every automorphism of C fixing Qbar sent the projector to a rational Betti tensor on the same fiber, its orbit would be countable; a transcendental coordinate in a Qbar basis has uncountably many conjugates under Aut(C/Qbar), contradiction. This argument proves necessity, not sufficiency.

If de Rham descent is established independently, take a number field K over which t, the projector e_dR, and the geometric data are all defined. For every embedding K->C there is a conjugate variety and a specific conjugate projector. Every automorphism of C induces one of these finitely many embeddings, and conversely each embedding extends to an automorphism of C. Thus after establishing de Rham descent, the remaining criterion for weak absoluteness becomes the rationality of the corresponding Betti projectors at finitely many embeddings of K. We do not have a bound on K, an algebraic formula for the de Rham line, or a method proving rationality of those conjugates.

Neither algebraic de Rham coordinates alone nor the fact that the parameter is algebraic implies rational Betti coordinates at the other embeddings. The isolated Hodge point on the Dwork pencil does not prove that the line in the de Rham bundle descends. Moreover even the equivalence (a)-(c) does not identify a de Rham-absolute tensor with a motivated tensor or with an adelic absolute Hodge tensor whose l-adic realization is potentially Galois invariant. No such implication is used. If one independently proved e motivated or potentially invariant in the l-adic realization compatible with Betti comparison, the prior arithmetic SO(5) obstruction would exclude it; that stronger bridge is still missing.

## 3. Status and next obligation

The cubic criterion is unconditional for weight-zero five-dimensional polarized Hodge structures with connected Hodge group. Its application to algebraic-cycle exclusion on X^3 depends on the earlier arithmetic certificates (not rechecked here). The rank-one weak-absoluteness equivalence and the field-of-definition consequences are exact necessary and sufficient statements with the hypotheses indicated; they do not prove weak absoluteness of the remaining Hodge line. There is no new rational Hodge-rank bound for either test fiber.

A meaningful next target is to exploit the algebraic de Rham Gauss–Manin connection to show either that the actual middle line is not defined over Qbar, or that its descent would imply an independently justified potentially Tate realization. Merely computing more approximations to period ratios or more finite-height exclusions does not establish either statement. No new proof of the Hodge conjecture, priority claim, or unconditional counterexample is asserted.

References: standard classification of complex semisimple Lie algebras and Weyl dimension formula; E. Kowalski, Representation Theory lecture notes, Theorem 2.6.4 (Clebsch–Gordan decomposition, https://people.math.ethz.ch/~kowalski/representation-theory-2025.pdf); classical binary-quartic invariant theory. C. Voisin, Hodge loci and absolute Hodge classes, Compositio Math. 143 (2007), 945–958, DOI 10.1112/S0010437X07002837 (https://webusers.imj-prg.fr/~claire.voisin/Articlesweb/com143.4%20945-958.pdf), Definition 1.1, Remark 1.2, Lemma 1.5 and Remark 1.6 (pages 948 and 951 inspected as text and page images). The proofs above are given directly, rather than assuming Voisin's sufficient conditions for weak absoluteness hold on the Dwork pencil.

Files: this handoff and README summary. No executable changes, numerical experiment, or regression suite; no CI result claimed. Independent expert review remains necessary.
