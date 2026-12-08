# BSD — a simultaneous rank-two cube over a quotient function field

Follow-up to theory-rank-two-cassels-stable-cubes.md at 9c733589. We separate the geometric simultaneous-point problem from arithmetic specialization. We give an exact rank-two construction for every binary dimension over a function field, prove an obstruction to independent packet parameters, and reduce specialization of the two known points on each vertex to finitely many thin sets. The general simultaneous specialization over Q with the earlier Monsky conditions is NOT established. No complex nonvanishing or BSD proof is claimed.

## 1. Statement and construction

Let E/Q be an elliptic curve of rank exactly two, for example the previously certified E_210. Write E:y^2=f(x) with f a separable monic cubic, and use the twist convention E^(d): d*y^2=f(x). For b>=1 let G=F_2^b, identify its dual with G using chi_a(g)=(-1)^(a dot g), and put
    A=product_(a in G, a!=0) (E x E)_a.
This is an abelian variety over Q of dimension m=2*(2^b-1). On its a-th pair let g in G act by simultaneous multiplication by chi_a(g). The action is faithful. Let X=A/G be the integral projective quotient, let L=Q(A), and let K=Q(X)=L^G. The extension L/K is Galois of degree 2^b with group G (the standard fixed-field theorem). The varieties are geometrically integral and their function fields have constant field Q.

For each coordinate copy of E write (u_(a,j),v_(a,j)), j=1,2, for its generic point. For the standard basis vectors e_i of G put
    d_i=v_(e_i,1)^2=f(u_(e_i,1)) in K,
    s_a=product_(i:a_i=1) v_(e_i,1),
    d_a=s_a^2=product_(i:a_i=1) d_i.
Then g(s_a)=chi_a(g)*s_a. For a!=0 this implies s_a is not in K and d_a is not a square in K (if d_a had a square root in K, the two roots in L would be +/-s_a). Thus d_1,...,d_b are independent squareclasses; L=K(sqrt(d_1),...,sqrt(d_b)) by the degrees.

For every nonzero a, the two explicit points
    P_(a,j)=(u_(a,j),v_(a,j)/s_a), j=1,2,
belong to E^(d_a)(K), since the ratio is invariant under G and d_a*(v_(a,j)/s_a)^2=f(u_(a,j)). Under the isomorphism E^(d_a)_L -> E_L given by multiplying the second coordinate by s_a, they become the two independent coordinate projections A -> E. At a=0 the twist is the fixed curve E, and use its two known rational points.

## 2. Exact ranks, not only lower bounds

Weil's extension theorem says a rational map from a smooth variety to an abelian variety extends to a morphism. A morphism from an abelian variety to an abelian variety is a translation of a homomorphism, by the rigidity lemma. See Hindry–Silverman, Diophantine Geometry, A.7.1.5 and following (retrieved theorem excerpt). Consequently
    E(L)=E(Q) direct sum Hom_Q(A,E).
The equality is via evaluating at the origin and then subtracting this constant value. For every E/Q, End_Q(E)=Z: a rational endomorphism acts on the one-dimensional space of rational invariant differentials by a rational scalar, this action is injective in characteristic zero, and the only rational elements of the endomorphism ring are integers. This remains true for the CM curve, whose nonrational CM maps are not Q-defined.

Therefore Hom_Q(A,E)=Z^m, with basis the coordinate projections. On each pair the action of G by precomposition is the character chi_a, whereas constants are fixed. Tensoring with Q gives the G-representation
    E(L) tensor Q = (E(Q) tensor Q)_(trivial)
                     direct sum direct sum_(a!=0) Q^2_(chi_a).
For a nontrivial character, the points on the corresponding quadratic twist over K identify with the exact anti-invariant points in E(L) (the explicit twist isomorphism above). After tensoring with Q this equals the character subspace: multiply by the character projector sum_g chi_a(g) g, which sends points to exact character-eigenpoints and multiplies vectors in the component by |G|. For the trivial character the same argument gives the invariant space. This is the usual multiquadratic rank decomposition, as in Rubin–Silverberg, Twists of elliptic curves of rank at least four, Lemma 2.1 (retrieved excerpt), and Rank frequencies for quadratic twists of elliptic curves, arXiv:math/0010056.

Every component has dimension exactly two. This proves an unconditional simultaneous rank-two cube over K for arbitrary b, including its fixed base vertex. It is not a theorem about rational numbers D_x. It uses no Selmer-group computations, assumption on Sha, or analytic rank theorem.

The dimension m is optimal in the following restricted construction class: if L=Q(A') for an abelian variety with an origin-preserving action and quotient by G, and all nontrivial characters are to have rank at least two over the invariant field, then Hom_Q(A',E) has rank at least 2*(2^b-1). By Poincare complete reducibility over Q this rank is the multiplicity of the E-isogeny factor, since End_Q(E)=Z, and is <=dim A'. Thus merely using fewer independent abelian factors cannot achieve all vertices.

## 3. Why separate rational packet parameters do not work

There is a stronger obstruction than simply failing to find good formulas. Let C_i be geometrically integral smooth projective double covers of P^1 with coordinate parameter t_i, given by y_i^2=f_i(t_i), and take independent variables t_1,...,t_b. Assume each cover is geometrically nontrivial. Let L'=Q(product C_i) over K'=Q(t_1,...,t_b), with the independent sign group G. Then every quadratic twist E^(prod_(i in S) f_i(t_i)) with |S|>=2 has rank zero over K'.

Indeed over Qbar every rational map product C_i -> E is a morphism by Weil extension. After choosing geometric base points it factors through the product of their Jacobians, or equivalently is a constant plus a sum of maps from the individual factors (the Albanese universal property and rigidity). The summand associated with C_i is invariant under all involutions in factors j!=i, modulo constants. On the quotient of the group of maps by constant maps, there is consequently no character supported on two or more indices. A mixed-character eigenmap must therefore be constant; exact anti-invariance then makes its value 2-torsion. This proves rank zero even after considering maps over Qbar, and hence over Q. The original genus-three rank-two packet constructions over a single parameter cannot simply be placed side by side in independent variables and multiplied: the mixed twists lose their generic rank. This is an obstruction for this product ansatz, not for coupled functions or arithmetic specializations.

## 4. A quantitative restriction on a single rational parameter

Suppose instead one tries to use K'=Q(t) and independent squareclasses d_1(t),...,d_b(t) that remain independent over Qbar(t). Let C be the smooth projective connected cover with L'=Q(t,sqrt(d_1),...,sqrt(d_b)), so C -> P^1 is geometrically Galois with group G. Let m_0 be the number of geometric branch points (including infinity if ramified).

Each inertia group is cyclic of order two in characteristic zero. It gives a nonzero column v_j in G, with sum_j v_j=0 (equivalently the parity of the divisor of every d_a is even). For each a!=0 the quadratic quotient C_a: s^2=d_a(t) has branch count w_a=#{j:a dot v_j=1}, and genus g_a=w_a/2-1 by Riemann-Hurwitz. Its twist rank over Q(t) is <=g_a: the anti-invariant maps C_a -> E modulo constants give homomorphisms Jac(C_a) -> E, and the rank of this Hom over Q is at most the dimension of the Jacobian since End_Q(E)=Z. This rank bound, including the case of absent rational base point, follows by sending a morphism to the induced map of Jacobians; its kernel consists of constants, which in the anti-invariant space have rank zero. See Rubin–Silverberg, Rank frequencies, Remark 2.12.

Thus a simultaneous generic rank-two cube requires w_a>=6 for ALL nonzero a. The b-by-m_0 matrix of branch vectors defines a binary linear code of dimension b, all words of even weight, minimum distance at least six. In particular
    m_0 >= sum_(i=0)^(b-1) ceil(6/2^i).
For clarity the Griesmer inequality used here follows by induction: choose a nonzero word of minimum weight d>=6, delete its support, and take the residual code. Its dimension decreases by one: a word supported on the deleted coordinates must either be zero or the whole minimum word. For each nontrivial coset of that word, choose the representative with <=floor(d/2) ones inside the support. Its weight is at least d, so the residual distance is >=ceil(d/2). Iteration proves the bound. The lower bound is necessary and does not guarantee a code or a curve with the required elliptic quotient factors.

Riemann-Hurwitz also gives
    g(C)=1+2^(b-2)*(m_0-4).
Alternatively sum the genera of the nontrivial quadratic quotient character spaces; since each >=2, g(C)>=2*(2^b-1). This agrees with the branch count by summing w_a=2^(b-1)*m_0. For b=6 the Griesmer bound is m_0>=14, hence g(C)>=161. These are restrictions on generic simultaneous sections on a one-parameter cover, not impossibility of such a cover or of a cube over Q. The finite code calculation in the companion test is only bookkeeping of these necessary bounds.

## 5. Arithmetic specialization: finitely many covers suffice, if Hilbert property holds

The quotient X=A/G above is not unirational in characteristic zero. For each nonzero character, projection onto its pair of factors induces a dominant map X -> (E x E)/{+/-1}. The latter has a Kummer K3 resolution with a nonzero regular two-form; a dominant rational map from a rational variety to it would pull that form back nontrivially to a resolution of projective space, which has no regular two-forms. Thus X cannot be dominated by a rational parameter space. This standard Kummer surface fact is also described in the literature on Kummer varieties (Shioda, Kummer surfaces in characteristic 2, introductory characteristic-not-two case). This does not exclude rational curves or rational points on X. In fact X(Q) is Zariski dense for our positive-rank E because E(Q) is infinite and A(Q) is Zariski dense in the product. But the image of A(Q) has trivial twisting torsor; density alone cannot yield independent d_i.

Here is a precise sufficient specialization property. If X has the Hilbert property over Q (its rational points are not thin), then there exist infinitely many specializations to Q for which the d_i remain independent and all nonzero vertex curves have rank >=2. The proof uses only finitely many covers for each b, not an infinite sequence of Selmer lifts.

Work on a nonempty open U of X where the d_i are regular nonzero functions, the twist curves are elliptic schemes, and the generic sections P_(a,j) are defined. For each a!=0, the degree-two cover obtained by adjoining sqrt(d_a) is geometrically integral (the original G-action remains faithful geometrically). Avoid its rational images to ensure d_a is nonsquare on specialization. To avoid a prescribed finite set of rational squareclasses for any chosen d_a, add the same covers sqrt(d_a/c) for the finitely many nonzero constants c. They too are geometrically integral.

For each nonzero a and each nonzero coefficient pair modulo 13, consider the cover obtained by solving
    [13]R=k P_(a,1)+l P_(a,2)
on the elliptic scheme. It is finite etale over U of degree 169. It suffices to take one pair from each projective line in F_13^2 (14 pairs), since divisibility is tested modulo 13 and a nonzero scalar is invertible there. This cover is geometrically connected: after base change to L=Q(A) the displayed point becomes [k]pr_(a,1)+[l]pr_(a,2). By an integral GL_2 coordinate change on that pair, it is [g]pr_1 where g=gcd(k,l) is prime to 13. The pullback of [13] along [g] on E is geometrically connected (the curve [13]R=[g]P is isomorphic to E by P=[13]S,R=[g]S, with an inverse from Bezout). Taking its product with the remaining factors preserves geometric integrality, and removing the open complement preserves it. Thus the original cover is geometrically integral and has degree >1. One may use the normalization over X to express its image as a thin set. Avoiding its rational image means that the specialized linear combination is not divisible by 13 in the rational Mordell-Weil group.

By the no-rational-13-torsion theorem of Mazur–Tate, E^(d)(Q)/13 has dimension equal to its Mordell-Weil rank for any rational d (see https://public.websites.umich.edu/~asnowden/teaching/2013/679/L22.html). Avoidance of all the indicated degree-169 covers therefore gives two independent points on each nontrivial twist. The Hilbert property means that the finite union of these thin images and the closed complement of U cannot exhaust X(Q); it supplies such rational points and allows exclusion of any finite list of squareclasses in a nontrivial direction. This proves the claimed sufficient property and infinitude for fixed b. There are at most 15*(2^b-1) covers before the optional finite squareclass exclusions. See Luger, A mixed fibration theorem for Hilbert irreducibility on non-proper varieties, DOI 10.1007/s00013-025-02177-z, for the definition of Hilbert property in terms of finite covers. No Hilbert property of X for b>=2 is established here.

For b=1, X is the product Kummer surface of E with itself. Demeio's theorem (Elliptic Fibrations and the Hilbert Property, IMRN 2021, DOI 10.1093/imrn/rnz108; also Pasten–Salgado, Non-thin rank jumps for double elliptic K3 surfaces, Proposition 1.5, DOI 10.1007/s00229-024-01554-2) supplies the Hilbert property because E has positive rank. Thus in dimension one the specialization deduction applies unconditionally and gives infinitely many quadratic twists of rank AT LEAST two with the fixed rank-two base vertex. This is a deduction from existing Kummer results, not an originality claim. It does NOT prove exact rank two for the new vertices: ranks can jump on specialization. Nor does the Hilbert property by itself ensure positive squareclasses, prescribed local squareclasses, the mutual-prime structure of the earlier Monsky packets, or any of the analytic conditions needed in the binary transfer. Those require separate approximation or arithmetic results.

## 6. Handoff and limits

- Exact simultaneous rank-two cube of every dimension over Q(A/G), with two explicit generic sections in each nontrivial vertex; optimal dimension within abelian-cover constructions.
- Obstruction: independent one-variable packets combined in a product of curves give rank zero in mixed characters. Single rational parameter with geometrically independent squareclasses must satisfy the branch-code/genus lower bounds.
- Sufficient arithmetic specialization via finitely many explicitly defined covers, and unconditional rank-at-least-two specialization for b=1 using the published product-Kummer Hilbert property theorem. No rational cube of arbitrary dimension is constructed here, and no compatibility with the earlier prime packet conditions is proved.
- JS regression checks finite character orthogonality and descent identities for b=1..8, branch bounds, and the 14 projective coefficient lines mod 13. It does not compute a rational specialization, a Selmer group, or an analytic derivative.
- Literature checked at theorem/excerpt level: Rubin–Silverberg, Weil extension and rigidity, Griesmer bound, Demeio and Pasten–Salgado, Mazur–Tate. No full independent proof audit of those sources. No repository-wide test suite or formal proof assistant run.
- Next: investigate Hilbert property/local approximation or a coupled low-dimensional family which simultaneously satisfies rank lower bounds and the Monsky upper bounds. The complex second-derivative interpolation remains a separate missing input. No general rank-two converse, analytic rank equality for new specializations, full Sha finiteness or BSD proof. No priority claim.
