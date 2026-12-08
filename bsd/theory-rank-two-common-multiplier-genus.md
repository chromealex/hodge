# BSD — common-multiplier genus barrier for joint rank-two extensions

Continuation of theory-rank-two-paired-symbol-cubes.md at f66ad9d8. We isolate an additional obstruction to combining the explicit rank-lower-bound constructions with paired-prime Selmer upper bounds. The obstruction applies to nonconstant common multipliers over a purely transcendental parameter field, not to individual rational specializations. No general rank-two extension or analytic converse is obtained.

## 1. Simultaneous generic rank bound

Let F be a characteristic-zero field, E_1,...,E_N elliptic curves over F pairwise nonisogenous over F, with End_F(E_i)=Z. Let d in F(t)* have geometrically nontrivial squareclass (not a square over algebraic closure of F(t) obtained by extending the constant field to an algebraic closure of F, i.e. not a square in Fbar(t)). Let C/F be the smooth projective double cover with function field F(t,sqrt(d)), and let g be its genus. For the quadratic twist convention d*y^2=f_i(x), we claim
    sum_i rank E_i^(d)(F(t)) <= g.
Here rank is dimension after tensoring with Q; the anti-invariant groups below are finite rank even for an arbitrary constant field F.

Proof. Each twist point becomes an anti-invariant rational map C -> E_i under the quadratic-cover involution, via the twist isomorphism. It extends to a morphism since C is a smooth complete curve and E_i is proper. Send it to the induced homomorphism Jac(C) -> E_i, defined over F (pushforward on divisor classes of degree zero). The kernel consists of constant maps, and an anti-invariant constant is a point of order dividing two. This assertion follows after base change to Fbar and use of the Abel-Jacobi map with a geometric basepoint; it does not require C(F) nonempty. Hence the twist rank is bounded by the rank of Hom_F(Jac(C),E_i). By complete reducibility over F, Jac(C) is F-isogenous to a product of powers of the distinct E_i and a residual abelian variety with no such simple factor. As End_F(E_i)=Z, the rank of each Hom group equals the multiplicity m_i of the corresponding elliptic factor. Thus sum_i m_i <= dim Jac(C)=g, giving the assertion. This is the simultaneous version of the standard individual Jacobian bound (Rubin–Silverberg, Rank frequencies for quadratic twists of elliptic curves, Experimental Mathematics 10 (2001), 559–569, Remark 2.12, https://arxiv.org/abs/math/0010056; the individual bound is also proved above). No independence of homomorphisms belonging to different factors over Fbar is assumed.

In particular, if every twist has generic rank >=2 then g>=2N. Multiplying d by a square, write d=c*f(t) with f squarefree polynomial of positive degree m and c nonzero. Its branch count over Fbar is m+(m mod 2), and g=floor((m-1)/2). Thus m>=4N+1, and if m is even, m>=4N+2. The bound is necessary, not a construction.

## 2. Applicability to positive congruent-number twists

Use E_D:y^2=x^3-D^2*x, D positive squarefree. For distinct D,D' the curves are not Q-isogenous. Here is a proof that handles the CM issue. Their isomorphism over Q(sqrt(D'/D)) is the usual quadratic-twist isomorphism, whose Galois conjugate under the nontrivial character differs by [-1]. Since D'/D>0 the isomorphism is defined over R. The endomorphism algebra over C of E_D is Q(i) (the order is Z[i]); complex conjugation acts on i by -i, as is explicit from (x,y)->(-x,i*y). Therefore End_R(E_D)=Z. If a nonzero Q-homomorphism E_D -> E_D' existed, composition with the inverse real twist isomorphism would be a nonzero real endomorphism, hence multiplication by a nonzero integer. But under an automorphism of Qbar/Q negating sqrt(D'/D), this endomorphism must change sign by the twist relation, contradicting rationality of integer multiplication. Thus Hom_Q(E_D,E_D')=0. Positivity matters: for these CM curves the negative twist is a self-twist. End_Q(E_D)=Z as well.

Fix a rational positive cube of dimension b with 2^b distinct positive squareclasses, as in ab18c634. A common geometrically nonconstant multiplier d(t) with generic rank >=2 on all NEW curves therefore requires
    genus C >= 2^(b+1),
    deg squarefree part d >= 2^(b+2)+1.
The four-vertex square already requires genus >=8 and degree >=17 (>=18 if even). This differs from the earlier Griesmer bound: here the old cube is fixed over Q and one common new multiplier is used; we need all its new curves simultaneously, not just independent characters on a multiquadratic cover with all multipliers varying.

## 3. More independent rational parameters do not remove the degree bound

Let k=Q, K=k(t_1,...,t_r), and suppose a geometrically nonconstant common multiplier d in K* (not a constant times a square over kbar(t_1,...,t_r)). Represent its squareclass by c*f(t_1,...,t_r), f a squarefree nonconstant polynomial, by factoring the numerator and denominator in the UFD k[t_1,...,t_r]. In characteristic zero f remains squarefree over kbar (distinct geometric factors have multiplicity one); let its total degree be m.

Take 2r algebraically independent constants a_i,b_i and L=k(a_1,...,a_r,b_1,...,b_r), then embed K into L(t) by t_i -> a_i+b_i*t. Injectivity follows from the substitution automorphism of k[a_i,b_i,t] sending a_i to a_i+b_i*t, or simply algebraic independence. The polynomial f(a+b*t) has degree m in t, since its leading coefficient is the nonzero top homogeneous part evaluated at b. It is squarefree in L[t]: after base change to kbar, the substitution is an automorphism of kbar[a,b,t], preserving the squarefree factorization; localizing at nonzero elements of kbar[a,b] preserves distinct nonunit prime factors. Each original nonconstant geometric factor remains nonconstant in t by the same leading-coefficient argument. Consequently the result is separable in t and remains squarefree over Lbar. This is a generic-line field embedding, not a specialization to fixed rational a,b which might lose independence.

A field extension injects the group of rational points and preserves independence modulo torsion. Also Q is relatively algebraically closed in L, so no new homomorphisms between the constant elliptic curves over Q appear over L: homomorphisms of abelian varieties over algebraically closed extensions are invariant under extension of algebraically closed fields, by rigidity, and the Galois action on Hom over Qbar is unchanged for the regular extension L/Q. Equivalently a morphism defined over L descends to Qbar by rigidity and then to Q by Galois invariance. Therefore End_L(E_i)=Z and the curves remain pairwise nonisogenous over L. Apply Section 1 over L to d(a+b*t). If all twists over K have rank >=2, then m>=4N+1.

This proves the same total-degree bound for arbitrary finitely many independent rational parameters, as long as the squarefree multiplier is polynomial after clearing square denominators. If the multiplier is presented as a quotient, the total degree of the product of numerator and denominator is an upper bound on the degree of its squarefree part. The theorem does not cover nonrational parameter fields, arbitrary algebraic relations among parameters, or special fibers whose rank jumps.

## 4. Consequences for paired prime forms

In the paired-symbol construction at f66ad9d8, one adds prime pairs (p_j,q_j) subject to compatible residue profiles. Suppose one tries to produce a common multiplier by substituting rational parameters into a product of r pairs of polynomial forms, each form of total degree at most two, up to multiplication by a constant and a rational square. The squarefree polynomial part has degree <=4r. If the family is geometrically nonconstant, the simultaneous generic rank condition forces
    4r >= 4N+1,
    r >= N+1.
For a single pair r=1, genus <=1, so even one elliptic curve cannot acquire two generic independent points by such a formula. For the existing four-vertex square, at least five pairs of degree-at-most-two factors are necessary even to avoid this genus obstruction. More factors are not sufficient: the prescribed prime values, joint residue profiles, and existence of elliptic Jacobian factors are separate arithmetic/geometric conditions. This degree argument does not prohibit a two-prime numerical multiplier arising from a higher-degree construction or a special rational point.

For any particular squarefree specialization already satisfying the Selmer upper bound, two independently certified rational points still give exact rank two, exactly as in ab18c634. The new theorem rules out only certain attempts to generate these points generically, not the desired arithmetic statement itself.

## 5. Handoff

- Proven simultaneous rank-sum/genus bound for one common double cover and distinct F-isogeny classes, with the positive j=1728 specialization justified over Q.
- Extended it to arbitrary rational parameter spaces by a generic-line embedding; no assumption of independence preservation under numeric specialization.
- Derived an exponential degree barrier for extending a fixed positive cube and a lower bound of 2^b+1 pairs of degree-at-most-two polynomial factors in that ansatz.
- Regression checks the degree thresholds for b=0..12, distinct squareclasses in the existing exact square, and the single-pair obstruction. Executed in a JavaScript isolate; no full repository suite or formal proof audit. No numerical rational specialization or new rank-two vertex.
- Next: a rational-parameter approach must use sufficiently high degree and Jacobians containing all the required twists, then independently establish prime-value/Selmer conditions. Alternatively investigate a nonrational parameter space with direct arithmetic rank certificates or the distinct analytic interpolation barrier. Do not equate this necessary bound with sufficiency or impossibility of rational cube extensions.
- No proof of BSD, no claimed novelty in the standard Jacobian method, no analytic-rank or Sha result.
