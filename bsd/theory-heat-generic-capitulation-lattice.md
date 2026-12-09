# BSD — exact generic Mordell–Weil lattice of a minimal splitting family

Continuation of ff45ad6cb6582683a53ca9a95b29b46bf7a6e9d5, integrated on ff45ad6cb6582683a53ca9a95b29b46bf7a6e9d5. The objective remains a uniform annihilator of Sha(E34/Q). This note computes the entire generic Mordell–Weil lattice and the constant Weil–Chatelet capitulation kernel for the complete-linear-system construction of minimal splitting fields. It explains why Hilbert irreducibility on this family cannot simply produce rank-stable splitting fields. It is not a bound on orders in Sha or a new proof of BSD. No originality claim for standard torsor and rigidity arguments.

## 1. Setup and actual sources

Let k=Q, E=E34 and C a locally soluble E-torsor of exact period n>=3, with class xi in Sha(E/k). The arguments apply to any elliptic curve over Q with End_Q(E)=Z. No existence of a nonzero xi is asserted. The known Cassels period=index argument (archived in theory-heat-brauer-splitting-dimension.md) gives a k-defined line bundle D on C of degree n. Let B=|D|=P^(n-1) be its complete linear system, K=k(B) its rational function field. The universal divisor over B is generically finite of degree n. Its irreducible incidence variety I is a projective bundle of relative dimension n-2 over C, since evaluation of sections at a point is onto for n>=3 and has rank-one target.

Sources actually retrieved 2026-12-09: L. Radicevic, Capitulation discriminants of genus one curves, arXiv:2212.00838, https://arxiv.org/abs/2212.00838 (abstract: bound c(n) H_E^(2n-2) for some odd-index degree-n splitting field, not a simultaneous rank or uniform root-discriminant bound). Mazur–Rubin–Larsen, Diophantine stability, https://arxiv.org/abs/1503.04642 (abstract: cyclic extensions with no new points, not required to split a prescribed torsor). Mazur–Rubin, New rational points of algebraic curves, indexed Proposition 2.1 of https://bpb-us-e1.wpmucdn.com/sites.harvard.edu/dist/a/189/files/2023/01/NEW-RATIONAL-POINTS-OF-ALGEBRAIC-CURVES.pdf#page=4, constructs S_n rank growth from linear systems; no priority claimed for that phenomenon. J. Milne, Abelian Varieties, https://jmilne.org/math/CourseNotes/AV.pdf#page=25, indexed Theorem 3.2 and Corollary 3.7 on extension of rational maps and translations of homomorphisms; Snowden's Lecture 4, https://public.websites.umich.edu/asnowden/teaching/2013/679/L04.html, actual rigidity argument retrieved. Baker, https://academic.oup.com/imrn/article-abstract/2003/29/1571/764194, and Silverman, https://arxiv.org/abs/math/0305041, give lower canonical-height bounds in abelian extensions, not the general nonabelian normal closures here. The genus-one morphism description is also classical; see indexed Proposition 19 and preceding discussion of https://jtnb.centre-mersenne.org/item/10.5802/jtnb.532.pdf#page=19 (its stated non-CM hypothesis is not imported; our argument uses End over Q rather than over an algebraic closure). PDF-linked sources were indexed excerpts only, not PDF documents opened for analysis.

## 2. Generic splitting field and its normal closure

Use the identification C=Pic^1(C) via the torsor structure. The ordered divisors linearly equivalent to D form the variety

    Z = {(x_1,...,x_n) in C^n : sum_i [x_i] = [D] in Pic^n(C)}.

The first n-1 points determine the last point uniquely as the degree-one class [D]-sum_(i<n)[x_i]. Thus Z is k-isomorphic to C^(n-1), in particular smooth, proper and geometrically integral. The symmetric group S_n acts by permuting coordinates. Its action is faithful and generically free, since the base-point-free linear system has divisors with n distinct geometric points in characteristic zero (Bertini for a smooth curve). The quotient on the open set of distinct points is the corresponding open set in B. Hence M=k(Z) is Galois over K with group S_n, and L=k(I)=M^(S_(n-1)) has degree n over K. Its normal closure is M. Here S_(n-1) fixes label 1. The genus-one curve C becomes trivial over L since the marked point x_1 is an L-point. Both fields are function fields of varieties over Q, not number fields.

## 3. Exact lattice, including its integral normalization

Write A_(n-1)={a in Z^n : sum a_i=0}, with permutation action on coordinates. There is a canonical S_n-equivariant group isomorphism

    E(M) = E(k) direct sum A_(n-1),

where a corresponds to the E-valued morphism x -> sum_i a_i x_i. This sum is defined intrinsically by the torsor action when the coefficients sum to zero (equivalently use differences x_i-x_n). The constant summand has trivial S_n action.

Proof. Every M-point of the constant E is a rational map Z -> E, and Weil's extension theorem extends it to a morphism since Z is smooth. Fix a geometric point of C to identify the first n-1 coordinates with E. By rigidity the morphism over kbar is a translation of a homomorphism, with n-1 coefficients in End_kbar(E). Because the map is k-defined, its linear part is Galois invariant: translating the origin in a torsor changes only the constant term. Thus all coefficients m_1,...,m_(n-1) lie in End_k(E)=Z, even for this CM curve. The obstruction to choosing a translation so that the map descends is precisely (sum m_i) xi in H^1(k,E): the torsor cocycle of C^(n-1) consists of the same cocycle xi in every coordinate, and the indicated homomorphism pushes it forward to this sum. Equivalently compare the Galois differences of the constant translation with that cocycle. Therefore n divides sum m_i. Given this divisibility, set a_n=-(sum m_i)/n and a_i=m_i+a_n for i<n. These integers have sum zero. Using x_n=[D]-sum_(i<n)[x_i], the intrinsic map sum a_i x_i has exactly the required geometric linear part (coefficient a_i-a_n=m_i). The difference from the original morphism is a constant defined over k, hence in E(k). Conversely every such zero-sum map exists over k. Uniqueness follows because a zero linear part forces a_i=a_n for all i<n and their total sum zero forces all a_i=0. This proves the integral splitting, including its equivariance. No assumption on Sha finiteness.

Rational maps from P^(n-1) to E are constant, so E(K)=E(k). Taking S_(n-1)-invariants yields

    E(L)=E(k) direct sum Z*Q,
    Q=(n-1)x_1 - x_2 - ... - x_n.

The coefficient vector is primitive in the invariant lattice: the last n-1 entries must all be equal and the sum must be zero. In geometric elliptic coordinates Q=[n]x_1-[D], i.e. the Picard morphism C->E, x->n[x]-[D], of degree n^2. In particular for the E34 fixture with inherited base rank two,

    rank E(K)=2, rank E(L)=3, rank E(M)=n+1.

These are exact function-field statements, independent of any residual prime. The factor n in Q is intrinsic to the obstruction xi and cannot simply be removed: a k-defined morphism C->E with linear part [1] would trivialize C. The pullback of a degree-one ample line bundle along Q:C->E has degree n^2; this is a geometric degree statement, not an absolute canonical-height estimate at a specialization.

## 4. Constant capitulation kernel

The kernel of H^1(k,E)->H^1(L,E) is exactly the cyclic group generated by xi. Indeed I is birational to C times P^(n-2) (a projective bundle is generically trivial), so L is a purely transcendental extension of k(C). If an E-torsor C_eta has an L-point, it has a k(C)-point: a rational map from affine space over the infinite field k(C) to C_eta is defined at some rational point of its nonempty open domain. The resulting k(C)-point is a rational map C->C_eta over k and extends over the complete smooth curve by properness. If it is constant, eta=0. Otherwise its geometric linear part is an integer endomorphism [m], by the same descent argument for linear parts as above. Existence of the map implies eta=m xi by applying the induced homomorphism to the torsor cocycle (up to a uniform sign convention, irrelevant for the generated subgroup). Conversely the classes generated by xi vanish since C has an L-point. The argument for M is identical: a rational map C^(n-1)->C_eta extends after passing to kbar by identifying the target with E, then descends. Its linear coefficients are integers and its torsor relation is eta=(sum m_i) xi. Thus the same kernel is obtained over M.

For comparison over K, not over k, inflation–restriction for the finite Galois extension M/K gives ker[H^1(K,E)->H^1(M,E)] = H^1(S_n,E(M)). The integral lattice above and the permutation-module sequence

    0 -> A_(n-1) -> Z^n -> Z -> 0

give H^1(S_n,A_(n-1))=Z/n, since invariant summation has image nZ and H^1(S_n,Z^n)=H^1(S_(n-1),Z)=0. The cocycle sigma->x_(sigma(1))-x_1 is its generator (the connecting image of 1 in the displayed sequence). Hence the generic splitting is represented by the full standard integral lattice, not by an additional unknown p-dependent direction. There is also the constant-group summand H^1(S_n,E(k))=Hom(S_n,E(k)), which is E(k)[2] for n>=3; it is not part of the computed constant capitulation kernel unless it comes from a constant class. We do not conflate cohomology over K with cohomology over k.

## 5. Arithmetic consequences and limitations

Hilbert irreducibility supplies number-field specializations of the generic degree-n cover with Galois closure S_n. It does NOT identify the specialized Mordell–Weil group with the generic one or bound its rank from above. In particular the generic extension already increases the rank by one, so one cannot appeal to specialization of a rank-stable generic family here. For p>=5 the previous quadratic capitulation theorem in theory-heat-quadratic-capitulation-degree.md independently proves that every number-field minimal degree-p splitting of a hypothetical class of order p must increase the rank. The generic calculation gives a structural explanation and an exact primitive generator, not an independent upper bound on the actual rank jumps. Over Q the full S_p normal closure is nonabelian, so the abelian height-gap theorems do not apply. The generic geometric degree n^2 does not force small specialized canonical heights; it does not yield a contradiction with Baker or Silverman.

No new arithmetic upper bound on ranks, absolute heights, or discriminants was established. No uniform integer annihilator of Sha, no new primary vanishing, no numerical census or tests. The 17 certification has not been restarted or confirmed. This is a theoretical audit of a standard construction; priority not established and not counted as a positive step toward BSD. The previous stop rule remains: a new proof attempt must supply an independent arithmetic upper bound or a global reciprocity theorem, not another equivalent criterion. A concrete independently actionable task is the outstanding 17-primary class-group certificate, once its actual computation result is available.
