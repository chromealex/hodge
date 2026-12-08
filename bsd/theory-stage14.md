# BSD theory stage 14 — an actual old–new modular gluing and its exact critical loss

## Scope and status

Continue theory-stage13.md. Fix E=E_n: y^2=x^3-n^2*x, n positive squarefree, K=Q(i), and a good split prime p>=5, p=pi*pi_bar in O=Z[i]. Retain the hypotheses of earlier stages only when identifying the primitive elliptic-unit derivative z with the nonzero generalized Kato direction. This stage does not assume or prove the unknown rank of E, finiteness of Sha, or the uniform complex rank-two assertion.

In contrast to the earlier abstract gluing targets, we construct an explicit family of auxiliary modular abelian varieties (quadratic twists of the indicated l-new subvarieties) with actual injections E[pi^m]->B_m[p^m] at EVERY depth. We compute their full p-primary old–new intersection and the exact ideal of retraction multipliers in the graph quotient. The latter is precisely the critical p-power cost, so this construction does not yet give a rational-origin theorem. The remaining condition on the particular derivative class is isolated separately, including an exact Mordell–Weil image test on a known-rank control.

Sources:
- K. A. Ribet, Congruence relations between modular forms, Proceedings of the ICM, pp. 503–514, https://math.berkeley.edu/~ribet/Articles/icm.pdf . Printed pp. 507–509 and 511 visually inspected: degeneracy maps, dual kernel component group, composition matrix, old–new intersection, Hecke action, and Theorem 4.3 on the antidiagonal Shimura subgroup. These results concern integral abelian-variety maps, not just congruent eigenvalues of a pair of forms.
- LMFDB, https://www.lmfdb.org/EllipticCurve/Q/32/a/ and https://www.lmfdb.org/EllipticCurve/Q/32a1/ . The level-32 genus-one modular curve with its rational cusp as origin is y^2=x^3+4x, and the conductor-32 class includes E_1. The standard old/new decomposition is also described in Ribet, ICM paper, §§2–3.
- Standard modular curve genus formula, quadratic twisting of abelian varieties and equivariant homomorphisms, and Kummer exactness. We use Dirichlet's theorem in reduced arithmetic progressions to obtain primes at every depth.
- Stage 12's graph-gluing construction and stage 13's rigidity theorem are recalled, not assumed to produce a new point.

The deductions below are applications of known modular Jacobian and descent theory. No mathematical priority is claimed.

## 1. Explicit two-isogeny from every curve of the family

Let D_n be the quadratic twist of J_0(32) by n, with model

    D_n: y^2=x^3+4*n^2*x.

The usual degree-two isogeny with kernel {O,(0,0)} is

    f:E_n -> D_n,
    (x,y) -> (x-n^2/x, y*(1+n^2/x^2)).

It extends at the kernel by sending it to the origin. Its dual is the degree-two isogeny from D_n to y^2=x^3-16*n^2*x, followed by (x,y)->(x/4,y/8). In particular f^vee f=[2]. Both are defined over Q. These formulas follow from the standard quotient by rational two-torsion, or by substitution and the addition law. They commute over K with [i]:(x,y)->(-x,i*y). Thus f induces an isomorphism of the full p^m-torsion modules and of each chosen CM summand for every odd p, with no p-power loss. Section 6 verifies these formulas on an actual finite-field control.

## 2. A concrete auxiliary variety at any precision

Fix a good prime l not dividing 2np, with l=3 mod 4. Define the two degeneracy maps X_0(32l)->X_0(32) by forgetting the l-subgroup and quotienting by it. Let

    alpha_0:J_0(32)^2 -> J_0(32l)

be the sum of their pullbacks on Jacobians, and beta_0 its transpose for the canonical principal polarizations (the pair of pushforwards). Thus

    beta_0 alpha_0 = [[l+1,T_l],[T_l,l+1]].

Since J_0(32) is isogenous to E_1, the trace at inert l is zero: in the point count for E_1 the x and -x quadratic character terms cancel because -1 is a nonsquare. Hence T_l is the zero endomorphism of this genus-one Jacobian. Put d=l+1. The composite is [d] on each of the two elliptic factors.

Ribet's Theorem 4.3 identifies ker alpha_0 with the antidiagonal image of the Shimura subgroup S of J_0(32), itself the kernel of pullback to J_1(32). Pullback followed by pushforward for X_1(32)->X_0(32) is multiplication by its degree phi(32)/2=8; thus S is killed by 8. In particular ker alpha_0 has order prime to p. The duality statement in Ribet §3 identifies the component group of ker beta_0 with the Cartier dual of ker alpha_0, so that component group also has order prime to p.

Set B_0=(ker beta_0)^0, the actual l-new abelian subvariety, not a particular simple eigenquotient. Write J=J_0(32l)^(n), B=B_0^(n), and alpha:D_n^2->J, beta:J->D_n^2 for the quadratic twists of these varieties and homomorphisms. Here twisting uses the central automorphism [-1], so all group identities, finite kernels and connected components descend unchanged. J need not be identified with the Jacobian of a specified twisted curve, and B is not asserted to be simple. The construction is over Q, and we take its CM constituent over K.

If p^m divides d, then for every t in D_n[p^m]^2, beta alpha(t)=[d]t=0. Its image in the component group of ker beta must be zero (it is p-primary and that group has prime-to-p order), so alpha(t) lies in B. Also alpha is injective on the entire p-primary torsion. We obtain the actual closed immersion of finite Galois modules

    D_n[p^m]^2 -> B[p^m],  t -> alpha(t).

In particular, writing G_m=E_n[pi^m], the following is an explicit injective K-map:

    j_m:G_m -> B[p^m],  x -> alpha(f(x),0).

This is a geometric construction, not an inference from scalar Hecke congruences or a claim that a weak eigenform mod p^m lifts to one simple characteristic-zero factor.

For every m>=1, Dirichlet's theorem gives infinitely many primes in the reduced class

    l = 4*p^m - 1 mod (4*p^(m+1)).

Exclude the finitely many primes dividing 2np. Then l=3 mod 4 and v_p(l+1)=m exactly. Thus the injection exists for every n and every admissible p,m. No Mordell–Weil rank assumption entered the proof.

## 3. Exact old–new congruence group and cost in dimension

Let A_old=im alpha in J. Since alpha:D_n^2->A_old has prime-to-p kernel, it identifies their p-primary torsion. If v_p(d)=m exactly, beta alpha=[d] proves

    (A_old intersect B)[p^infinity] = alpha(D_n[p^m]^2)
                                     ~= (Z/p^m)^4

as finite abstract groups, with the displayed map identifying the full Galois-module structure. Indeed a p-primary element of the intersection has a unique p-primary preimage under alpha and that preimage is killed by [d], hence by [p^m]; conversely all such torsion points lie in B as proved above. Thus its order is p^(4m), not merely divisible by p.

There is also a Hecke sign refinement before twisting. Ribet's formula (printed p.509) transports the l-operator on the old variety through the degeneracy map to the matrix [[T_l,l],[-1,0]]. Here T_l=0, l=-1 modulo p^m, and therefore on the intersection just identified this operator is [[0,-1],[-1,0]]. The two sign eigenspaces are the images of (t,-t) and (t,t), respectively, each a full copy of D_n[p^m] after transporting the operator by twisting. One could use the analogous diagonal or antidiagonal embedding to place the CM summand into one of these sign eigenspaces. For the graph and point comparison below we use the first-coordinate embedding of §2. The assertion concerns the actual old–new intersection; it does not select a single newform with a full depth-m congruence.

Compute the dimension directly. At level 32 the index is 48, there are eight cusps and no elliptic fixed points, giving genus one. At level 32l the index is 48(l+1) and the number of cusps is 16. The genus is therefore 4l-3. Since beta is surjective (its composite with alpha is an isogeny), the dimension of B is

    dim B = 4l-5.

The inequality l>=4p^m-1 gives dim B>=16p^m-9. Thus these explicitly constructed auxiliary varieties necessarily have exponentially growing dimension, even though the base curve E is fixed. Stage 12's fixed-dimension criterion cannot be applied to this family. We do not need to estimate the bad-reduction set to see that failure.

For the previously solved E_34 at p=5 the first five exact-depth examples computed this stage are:

| m | q=p^m | l | level 32l | dim B | p-primary intersection order |
|---:|---:|---:|---:|---:|---:|
|1|5|19|608|71|625|
|2|25|199|6368|791|390625|
|3|125|499|15968|1991|244140625|
|4|625|4999|159968|19991|152587890625|
|5|3125|49999|1599968|199991|95367431640625|

In particular B at the first depth is a specific 71-dimensional abelian subvariety, namely the twist by 34 of (ker(J_0(608)->J_0(32)^2))^0. We have specified the morphism defining it and the torsion embedding; we have not constructed equations for a 71-dimensional group law or computed its full rational Mordell–Weil group. The theorem supplies its arithmetic geometry without such computations.

## 4. The graph quotient has exactly the critical retraction ideal

We first check a necessary Hom assertion. Over Q, B_0 has no E_1 isogeny factor: the l-new/old decomposition associates its characteristic-zero factors to newforms whose levels are divisible by l, whereas the newform attached to E_1 has conductor 32, prime to l. This is the standard decomposition of J_0(32l) up to Q-isogeny. Therefore Hom_Q(B_0,E_1)=0. The conclusion also holds over K=Q(i). If a nonzero K-homomorphism existed, adding or subtracting its conjugate under Gal(K/Q) would give a nonzero invariant or anti-invariant homomorphism (Hom is torsion-free). An invariant one descends to Q; an anti-invariant one is a Q-map to the quadratic twist of E_1 by -1. But that twist has the same model y^2=x^3-x, hence is Q-isomorphic to E_1. Both contradict the old/new assertion. Twisting both source and target by n preserves the Hom group. Consequently

    Hom_K(B,E_n)=0.

This does not rely on B being absolutely simple. It is also consistent with the residual congruences, which concern finite torsion rather than rational homomorphisms.

Form the precise quotient from stage 12:
    A=(E x B)/{(x,-j_m(x)):x in G_m},   i_E:E->A.
The map i_E is a closed embedding. Every K-homomorphism R:A->E pulls back to (c,0):E x B->E for c in End_K(E)=O, by the Hom vanishing. Such a map descends if and only if c vanishes on G_m, equivalently c in (pi^m). Conversely each c in (pi^m) gives a descended R. This proves an EXACT ideal identity, not just a bound:

    {R i_E : R in Hom_K(A,E)} = pi^m O.

In particular the least positive integer multiplier achievable by retraction is p^m: (pi^m) intersect Z = p^m Z. The degree of any nonzero composite R i_E is divisible by p^m (its Gaussian norm). One can realize the integer multiplier p^m and the CM multiplier pi^m, but neither kills the pi-primary obstruction with subcritical p-adic exponent. We do not assign a degree to R itself, which has positive-dimensional fibers.

This family therefore realizes exactly the first required input of stage 13 (the actual torsion inclusion), but fails the hoped-for uniform retraction bound. Even if visibility of the derivative were established, composing with a retraction here would yield only p^m xi_m=0, which already holds. This is not a proof that no visibility relation can hold; it is an exact limitation on using these retractions to extract a vanishing theorem. Additional arithmetic information beyond this graph-gluing geometry is needed.

## 5. The remaining connecting-class comparison is now concrete

Let z_m in H^1(K,G_m) be the actual finite derivative class, with image xi_m in H^1(K,E). Let k:E->J be k(x)=alpha(f(x),0), extending the displayed map j_m to J. Let q_J:J->C=J/B denote the quotient and lambda:C->D_n^2 the isogeny with beta=lambda q_J. Its kernel is the component group of ker beta, of prime-to-p order.

The actual image (j_m)_* z_m in H^1(K,B) maps under B->J to k_* xi_m. The graph visibility condition from stage 12 is satisfied if (j_m)_* z_m=0, but nothing in the old–new calculation establishes that vanishing. It is important not to confuse the group-module injection with its induced map on cohomology. A Hecke eigenvalue congruence or the size of the intersection cannot establish the desired equality of connecting classes.

There is an exact test on the already solved control, or for any class already known to be of global point origin. Use the [pi^m] isogeny Kummer convention, and suppose z_m=delta_pi^m(P) for P in E(K). (If starting with a projection of the [p^m] Kummer map instead, insert the complementary pi_bar^m unit in converting to this convention.) Take R in E(Kbar) with [pi^m]R=P. Then U=q_J(k(R)) lies in C(K), since the cocycle of R lands in G_m and q_J kills its image under k. The boundary for 0->B->J->C->0 gives

    boundary(U) = (j_m)_* z_m.

Moreover

    lambda(U) = ( f([(l+1)/pi^m] P), 0 ).

Here (l+1)/pi^m is an actual Gaussian integer, not a formal division in a cohomology group. The expression follows by evaluating beta k(R)=([l+1]f(R),0).

The class U modulo q_J(J(K)) is killed by p^m, because its boundary is killed by p^m and the boundary is injective on that quotient. The finitely generated Mordell–Weil groups and the prime-to-p isogeny lambda identify their p-adic completions appropriately. In particular lambda gives an isomorphism C(K) tensor Z_p -> D_n(K)^2 tensor Z_p: a quasi-inverse is obtained by an isogeny whose composition multiplier is prime to p. Under this isomorphism the image of q_J(J(K) tensor Z_p) becomes beta(J(K) tensor Z_p). A p-primary element of a finitely generated quotient vanishes if and only if it vanishes in its p-adic completion. We conclude the exact equivalence

    (j_m)_* delta_pi^m(P)=0
      iff ( f([(l+1)/pi^m]P), 0 ) lies in beta(J(K) tensor Z_p).

The right side is an actual integral Mordell–Weil image computation, not a rank comparison. It is a useful finite-depth test of the gluing approach on E_34 with the known P,Q of stages 07–08. It does NOT supply a P when z_m has unknown rational origin, and applying it by assuming such a P would be circular. Even on the solved control, this image lattice has not yet been computed, so we have NOT verified vanishing of the image of its derivative in H^1(K,B). Knowing that its Sha image on E is zero does not establish that stronger statement for this particular j_m.

One possible next substantive computation is the image of the two degeneracy pushforwards on the 73-dimensional twisted J_0(608) for E_34, or the corresponding localized integral congruence module together with actual rational divisor classes. A rank computation on a factor is insufficient without the integral image. Any suggested auxiliary modular factor must also retain the exact embedding and improve upon the critical annihilator in §4 if it is to be used for a uniform BSD argument. No such improvement or comparison is claimed here.

## 6. Executed finite arithmetic controls

The script theory-stage14-check.mjs was actually executed in isolated JavaScript and independently replayed from the uploaded source, with the output matched exactly to theory-stage14-results.json.

It selected the five primes in the displayed p=5 table, and two p=13 controls at depths 1,2 (l=103,2027; auxiliary dimensions 407,8103). For all seven it checked primality by trial division, exact valuation v_p(l+1), the genus using the index/cusp sum independently, the dimension lower bound, and the vanishing trace by direct finite-field point counts on E_34. The old–new intersection orders and retraction exponents in the JSON are computed from the PROVED formulas, not by enumerating the torsion of these high-dimensional varieties.

Additionally an independent finite-field implementation of F_(19^2)=F_19[i], i^2=-1, enumerated all points of E_34 and D_34. Both groups have order 400. Each has 25 points killed by 5, and the chosen pi=2-i kernel has five points. The code checks for all 400 points that f lands on D_34, commutes with the CM action, and that f^vee f agrees with doubling. It checks all 625 pairs of 5-torsion points for additivity, the bijection on 5-torsion and the specific five-element CM kernel. The saved report contains the actual five point coordinates and their images, in the chosen finite-field basis.

Counts: 400 curve-image checks, 400 CM-commutation checks, 400 dual-composition checks, 625 group-law checks, plus the point and torsion enumeration and seven level certificates; PASS. Uploaded script and report blob identities are e18f41f484a8b59bee646227f96a7322dc4790e6 and adc1f8f5d30f103b77936889aa1659a13b0717a5.

Replay:
    node bsd/theory-stage14-check.mjs

The Node CLI itself was not separately executed on the user's Mac. These controls are real finite-field calculations on the degree-two elliptic isogeny and integer checks of level formulas. They are NOT a computation of the integral homology of J_0(608), a numerical verification of Ribet's theorem, a construction of global points on B/j_m(G_m), or a formal verification of the theoretical deductions.

## 7. Handoff and limits

The concrete torsion inclusion required in stage 13 has been obtained for every depth, using an actual modular subvariety rather than a speculative family of elliptic congruences. This is constructive progress on one prerequisite, not a proof of rational origin. The exact retraction ideal and dimension growth show why this standard old–new gluing cannot simply meet the bounded-complexity criterion. The separate connecting-class comparison for the particular primitive derivative is still missing, as is an independent way to obtain a subcritical annihilator or another global arithmetic argument.

No new rank equality for an unresolved curve, no second rational point, no uniform p-primary Sha finiteness result, no universal analytic rank-two statement, and no solution of full BSD have been established. No new census or higher unit-precision experiment was run. The proofs are written mathematical arguments using specified external results, not machine-formalized proofs.
