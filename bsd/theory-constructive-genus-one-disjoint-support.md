# BSD — locally prescribed and disjoint-support rank-two-lower-bound twists

Follow-up to theory-constructive-genus-one-parameter.md at d5818f38. This note strengthens the unconditional infinitude result: one can keep any finite set of local square classes fixed and choose the remaining prime supports pairwise disjoint. It also identifies a fixed biquadratic splitting restriction on every new prime and gives a rank lower bound in the associated multiquadratic composita. This is not a theorem of exact rank two for infinitely many rational twists and does not address the missing universal rank-two BSD converse. No mathematical priority is asserted.

## 1. Input from the preceding proof

Let D/Q be the smooth projective model of
    t^2+2=11u^2, t^2+8=17v^2,
with identity O=(3,1,1). It is an elliptic curve of positive rank: the preceding note proves that R=(-3,1,1) has infinite order, using the map to Y^2=X(X+374)(X+1496) and Nagell-Lutz. It also proves that the double cover of D defined by
    w^2=(t^2-4)/a
has genus five for every nonzero rational square class a. By Faltings there are only finitely many rational points on that cover. These prior deductions are used here; no finiteness of any Sha is assumed.

For t>2 over R, t in Z_2^*, t in 3 Z_3, a=sf(t^2-4) (the unique positive squarefree integer in its rational square class) satisfies a=5 mod 24 and gcd(a,6*11*17)=1. The preceding explicit two-point and 2-descent independence proof establishes
    rank E_(1122*a)(Q) >= 2,
where E_n: y^2=x^3-n^2*x.

## 2. Arbitrary finite local prescription at the base point

Fix any finite set S of rational primes, enlarged to contain 2,3,5,11,17. In D(R) require t finite and t>2. In each D(Q_l) with l in S choose an open neighborhood of O in which t is finite and
    (t^2-4)/5 belongs to Q_l^{*2}.
At l=2 and l=3 also require t in Z_2^* and t in 3 Z_3, respectively. Such neighborhoods exist: the displayed rational function is defined and nonzero at O and has value 1 there, and the subgroup of nonzero squares is open in each local field. For the real place positivity is sufficient.

The diagonal multiples of R in the compact topological group D(R) times product_(l in S) D(Q_l) return to the product neighborhood of O infinitely often. To see this, take a convergent subsequence of the positive multiples, with indices successively chosen to have gaps tending to infinity. The differences of successive terms tend to the identity and their indices are unbounded. Their rational points are distinct because R has infinite order. No weak approximation for arbitrary adelic points is claimed; only simultaneous return near the same rational identity is needed.

For each resulting point, put a=sf(t^2-4) as in section 1. Since a/5 is a square at all places in S, a is divisible by 5 exactly once (compare the valuation parities at 5). Thus a=5b with b positive squarefree, prime to 5610=2*3*5*11*17, and b=1 mod 24. More strongly,
    b in Q_l^{*2} for every l in S.
The identity 6F_-(t)=1122*(t^2-4)*(uv)^2 gives the twist E_(5610*b). For every l in S this curve is Q_l-isomorphic to E_5610: if b=s_l^2, the usual scaling of x and y by s_l^2 and s_l^3 supplies the isomorphism. The same holds over R since b>0.

Infinitely many distinct a, and hence b, occur within these neighborhoods. Indeed, for each fixed a, the corresponding rational points of D lift to rational points of the genus-five curve in section 1, so only finitely many are possible by Faltings. The infinite collection of distinct returning rational points cannot be covered by finitely many square classes. In particular b=1 can be discarded. This proves infinitude even after fixing arbitrary finite local square-class data equal to those of the base point. We do not obtain quantitative density or an effective uniform bound on the number of repeated square classes.

## 3. Pairwise disjoint new prime supports

Start with any prescribed finite S_0, enlarged as above. Inductively apply section 2 with
    S_j = S_0 union {all primes dividing b_1,...,b_(j-1)}.
Choose b_j>1 among the infinitely many eligible squarefree values. For any prime l in S_j, being a local square forces the valuation of b_j to be even. Because b_j is squarefree this valuation is zero. Consequently
    gcd(b_i,b_j)=1 for i!=j,
and no b_j is divisible by a prime in S_0.

This constructs an infinite sequence of distinct quadratic twists E_(5610*b_j) of rank at least two, with pairwise disjoint variable prime supports. Their quadratic characters are linearly independent: a nonempty finite product of the b_j contains a prime of one selected b_j to odd exponent, and so is not a rational square.

There is also a mutual Jacobi-symbol restriction. For i<j and every q|b_i, the construction gives (b_j/q)=+1. Hence (b_j/b_i)=+1. Since both b_i,b_j are 1 mod 4, quadratic reciprocity for Jacobi symbols gives (b_i/b_j)=+1 as well. This controls the total symbols, NOT each individual symbol between a prime of b_i and a prime of b_j. In particular this is not a construction of prescribed full Monsky matrices.

## 4. Every new prime splits in a fixed biquadratic field

Let q divide b_j. It is not 2,3,5,11,17. The valuation of t^2-4 is odd at q. If t had negative valuation, then t^2-4 would have twice that valuation, even. Thus t is integral at q, and t^2=4 modulo q. The parameter equations then give
    11u^2=6 mod q, 17v^2=12 mod q.
Here u,v are units at q by the equalities in Q_q and the fact that their right hand sides are units. Consequently
    (66/q)=+1, (51/q)=+1.
The second symbol uses 17*12=4*51. These two square classes are independent over Q, so every new q splits completely in the fixed biquadratic field Q(sqrt(66),sqrt(51)), by the elementary Frobenius criterion in quadratic extensions. This is a genuine necessary prime restriction; it does not prescribe the symbols between distinct new primes.

## 5. Rank over the multiquadratic composita

For h>=1 put L_h=Q(sqrt(b_1),...,sqrt(b_h)), of degree 2^h by the square-class independence. The usual character decomposition of the rational Mordell-Weil group under Gal(L_h/Q) identifies its eigenspaces with the corresponding quadratic-twist point spaces over Q. Explicitly the twist isomorphism over Q(sqrt(b_i)) sends a rational point on E_(5610*b_i) to a point on E_5610 whose conjugate is its negative; the character projectors in Q[Gal(L_h/Q)] separate the resulting point subspaces. Thus the h rank-at-least-two twist spaces and the base point space are linearly independent subspaces of E_5610(L_h) tensor Q.

The base parameter t=3 has a=5 and n=5610. The previously proved Monsky reduction in theory-constructive-companion-all-factors.md gives rank E_5610(Q)=2 (the residual matrix is empty). Therefore
    rank E_5610(L_h) >= 2(h+1).
This is only a lower bound over auxiliary fields, not a rank statement over Q for the other twists. No assertion about Sha over L_h is made.

## 6. Literature and scope

The search for an unconditional infinite exact-rank-two family with this fixed congruent-number j-invariant did not provide a theorem covering the present subfamily. In particular B. Savoie, Infinitely many elliptic curves over Q(i) with rank 2 and j-invariant 1728, https://arxiv.org/abs/2506.17605 (abstract checked), concerns curves over Q(i) that are not base changes from Q. It cannot be substituted for exact rank two over Q in our family. Rubin-Silverberg, Rank frequencies for quadratic twists of elliptic curves, https://arxiv.org/abs/math/0010056 (abstract checked), provides infinite rank-at-least-two families, not the needed exact-rank conclusion here. This is a targeted literature check, not an exhaustive nonexistence claim.

The new local-control result is strictly stronger than mere infinitude with two fixed square classes, but does not force the alternating residual Monsky matrix to be nonsingular. The newly introduced primes can contribute additional Selmer directions, and their mutual individual Legendre symbols are not controlled. No infinite exact-rank-two subfamily, analytic rank result, odd-primary Sha finiteness, or proof of BSD is obtained. No arithmetic experiment, point enumeration, executable tests or formal machine verification were performed. The proof uses compactness, the previously established genus-five Faltings argument, elementary quadratic reciprocity, and rational character projections. Further work toward exact rank requires independent arithmetic control, not just further local congruences.
