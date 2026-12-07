# BSD theory stage 12 — Hecke annihilation of Picard torsors and uniform bounded-complexity visibility

## Scope and status

Continue theory-stage11.md. Do not expand the numerical census or increase the precision of the control elliptic-unit computations. Work with E=E_n: y^2=x^3-n^2x, K=Q(i), and a good split prime p>=5, p=pi*pi_bar in Z[i]. The derivative class z and its compatible projected finite Kummer classes z_m, Sha images xi_m, and genus-one covers C_m are as in stages 04–11, with all earlier hypotheses retained when identifying the derivative with the nonzero generalized Kato direction. In particular no new nonvanishing, rational origin, or universal analytic rank-two result is assumed.

The new approach has two branches: (1) an exact Hecke obstruction/certificate for a map from a modular or Shimura curve to C_m, and (2) a sufficient criterion for annihilating the compatible obstruction by visibility in abelian varieties of bounded arithmetic complexity. We prove both statements, but do not construct the required maps or auxiliary varieties on unresolved covers.

Sources consulted this stage:
- Standard degree and Jacobian action of the modular Hecke correspondence: https://openmaths.org/courses/LG-GAL/modular-curves-and-the-eichler-shimura-congruence.html , §2. Use the same correspondence on a Shimura curve whenever its two maps, degree and Hecke eigenquotient satisfy the explicit hypotheses below. For the Jacquet–Langlands identification and modular abelian quotients see §4.10–4.11 of A. Pasten, Shimura curves and the abc conjecture. The present argument does not require the full Jacquet–Langlands theorem or assert existence of a desired map to a twisted torsor.
- Agashe–Stein, Visibility of Shafarevich–Tate Groups of Abelian Varieties, JNT 97 (2002), 171–185, DOI 10.1006/jnth.2002.2810, https://www.wstein.org/papers/visibility_of_sha/ . Visibility is the kernel on H^1 induced by an actual embedding into an abelian variety. Their theorem that every class is visible in a suitable abelian variety is not a uniform bounded-dimension, bounded-bad-reduction theorem.
- Jetchev–Stein, Visibility of the Shafarevich-Tate Group at Higher Level, https://wstein.org/papers/vishigher/html/node3.html . We use the motivation for higher-level visibility; we do not assume their conjectural general strong visibility or the irreducibility hypotheses of their particular constructions for our split CM residual representation.
- Faltings–Zarhin finiteness of unpolarized abelian varieties of fixed dimension and good reduction outside a fixed finite set over a fixed number field: Zarhin, Invent. Math. 79 (1985), 309–321, DOI 10.1007/BF01388976. See also the statement of this theorem in https://doi.org/10.1007/s40993-026-00757-8 (2026). We use the established finiteness theorem, not an effective algorithm for listing all the varieties.
- Standard Picard torsors, Poincare complete reducibility over a number field, and the Kummer and Brauer facts from stages 02, 10 and 11. The proofs below are deductions from these inputs; no claim of research priority is made.

## 1. Exact criterion for a map from an auxiliary curve

Let F/K be a number field, X/F a smooth projective geometrically integral curve, J=Pic^0(X) its Jacobian, and theta_X=[Pic^1(X)] in H^1(F,J). The degree-d Picard torsor has class d theta_X for every integer d; this follows from addition of line-bundle classes after choosing a degree-one class over an algebraic closure. This is a statement about the Picard varieties, not an assumption of actual rational divisors of degree one.

Let C/F be an E-torsor of class xi, and let f:J->E be an F-homomorphism.

**Map criterion.** There is an F-morphism X->C inducing f on Jacobians if and only if

f_* theta_X = xi in H^1(F,E).

Proof. Over an algebraic closure choose a point of X and a point of C, so X maps into its Jacobian via Abel–Jacobi and C is identified with E. An F-morphism to C with linear part f exists exactly when the resulting translation cocycles agree up to a coboundary. Equivalently, pushing out the J-torsor Pic^1(X) along f gives an E-torsor of class f_* theta_X. An equivariant isomorphism of that torsor with C, composed with the canonical morphism X->Pic^1(X), gives the map. Conversely an actual map induces the morphism on degree-one Picard torsors (or the same translation-cocycle equality). This argument does not need X(F) nonempty.

In particular on a modular curve with an F-rational cusp, theta_X=0. Every F-map from it to C would already give an F-point of C by evaluating at that cusp. The usual modular parametrization X->E is not by itself a map to the twisted cover C.

## 2. A Hecke correspondence imposes an explicit annihilator on theta_X

Suppose X carries an F-defined correspondence with two finite maps X'->X, and the pull-push operator T sends degree-one divisors to degree-d divisors. For example T_l for a good prime l on X_0(N) is given by the two degeneracy maps from the curve parametrizing an additional cyclic l-subgroup. Both maps have degree l+1, the number of lines of a two-dimensional F_l-vector space. The same proof applies to a connected Shimura curve and a good-prime correspondence whenever the pull-push operator has this degree. We do not silently assume it for a correspondence between different connected components.

The correspondence induces a map Pic^1(X)->Pic^d(X), with linear part T:J->J. Thus functoriality of torsors gives

T_* theta_X = d theta_X.

If f T = [a] f for some integer eigenvalue a, then

(d-a) f_* theta_X = 0.

For the elliptic quotient attached to E_n, take the eigenvalue a_l=l+1-#E_n(F_l). It is enough that f T_l=[a_l]f be an equality on Jacobians. If it is known only after tensoring Hom with Q, it is still an integral equality, since Hom of abelian varieties is torsion-free. A map over a larger field need not automatically belong to this particular Hecke eigenspace; the hypothesis must be checked.

More concretely, suppose h:X->C is already an F-map inducing f. Over the algebraic closure choose x in X. Push forward the Hecke cycle of x to C and subtract a_l times h(x). This is a signed divisor

D_l(x)=h_* T_l(x)-a_l h(x)

of degree l+1-a_l. Its divisor class is independent of x, because the difference between the classes at x and x' is f(T_l-a_l)[x-x']=0. Since all the operators and h are defined over F, the constant divisor class is Galois invariant. If C is locally soluble over the number field F, this invariant class is an actual F-line bundle: the obstruction in Br(F) is zero by evaluation on local points and Brauer-Hasse-Noether, as in stage 11. Hence a rational divisor of the indicated degree exists. This gives a geometric certificate in addition to the cohomological annihilator.

## 3. Uniform Hecke annihilator four for the congruent-number family

At any good odd prime l congruent to 3 modulo 4, a_l=0. Here is a direct proof, not an additional CM theorem: the character sum for the trace pairs x and -x. Their cubic values x^3-n^2x have opposite signs, and -1 is a nonsquare in F_l. The contributions cancel, including the zero at x=0. Hence #E_n(F_l)=l+1.

For every finite set of excluded primes, the gcd of l+1 over all remaining primes l=3 mod 4 is exactly 4. Each is divisible by 4. To rule out an extra factor of 2 choose a prime l=3 mod 8 outside the excluded set. To rule out any odd prime v choose l=3 mod 4 and l=1 mod v, possible by the Chinese remainder theorem and Dirichlet's theorem on primes in reduced progressions. Then l+1=2 mod v. These choices can avoid any fixed finite bad-level/conductor set. Equivalently the gcd is already achieved by a finite list, though the proof does not give a universal fixed list independent of the level.

Assume the correspondences of §2 exist on X at all such good primes outside a finite set and f is the E_n eigenmap for each of them. Combining their annihilators gives

4 f_* theta_X=0.

If a map X->C_m with that linear part were constructed over F and xi_m is p-primary with p>=5, the exact map criterion would give 4 res xi_m=0, hence res xi_m=0. Alternatively a Bezout combination of the divisors D_l above gives an actual divisor of degree 4 on the locally soluble C_m, and its pushforward under the cover beta_m gives the Kummer point as in stage 10. This can work even if X itself has no rational point or only divisors of large degree. Unlike the degree of the entire pulled-back cover, the annihilator four does not grow with m.

If F varies in the anticyclotomic tower D_r, the uniform capitulation bound from stage 09 makes such a map at arbitrarily large precision sufficient for global origin of z. Indeed the base Sha image is killed by the fixed power p^N. More generally a map into a torsor representing p^b_m xi_m suffices if m-b_m is unbounded. If z is then a nonzero fine class under the earlier CM and localization hypotheses, one known nontorsion rational point together with z proves algebraic rank two. The analytic rank-two statement must still be established independently.

The construction of h (or equivalently the equality f_* theta_X=xi_m) is the missing step. Since f_* theta_X has order dividing 4, such an equality is already impossible for any nonzero p-primary xi_m. The theorem supplies a useful certificate or obstruction, not the desired construction by itself.

## 4. Hecke-equivariant twists cannot furnish nonzero p-primary translation data

A tempting way to create a map to C_m is to take an ordinary parametrization phi:X_bar->E_bar and twist X by automorphisms that project to translations by points of E[pi^m]. We can rule out the simplest Hecke-compatible version of this idea.

Assume the induced f on the Jacobian satisfies the eigencondition above. Let g be a geometric automorphism of X such that phi(g x)=phi(x)+t for a fixed geometric point t of E. Require that g commute with the good-prime Hecke correspondences as operations on divisors, not just their induced maps on J. Define the E-valued sum

B_l(x)= sum_{y in T_l(x)} phi(y) - [a_l]phi(x),

including multiplicities. It is constant in x, because the difference is f(T_l-a_l)[x-x']. Commutation of g with the correspondence and the translation formula give

B_l(g x)-B_l(x)=[l+1-a_l]t.

Thus every good-prime annihilator kills t; by §3, [4]t=0. In particular t cannot be a nonzero p-primary point for p>=5.

Consequently any twist constructed solely by these Hecke-compatible automorphisms has zero p-primary translation cocycle. This rules out that specified way of lifting the derivative cocycle to modular or Shimura automorphisms. It does NOT rule out all twisted modular curves, maps that change the Hecke correspondence, a construction through a different eigencomponent, or the possibility of a new arithmetic correspondence. If a proposed twist changes the correspondence, the precise Hecke compatibility must be established afresh; applying the previous annihilator without it would be invalid.

## 5. A different geometric route: uniform visibility in abelian varieties

Let F now be a FIXED number field containing K, and xi in H^1(F,E). An actual closed embedding i:E->A of abelian varieties makes xi visible if i_*xi=0 in H^1(F,A). The exact cohomology sequence of 0->E->A->A/E->0 identifies such a torsor with a fiber over an F-rational point of the quotient A/E, up to the conventional sign. This allows an auxiliary rational point on a different abelian variety, instead of a rational point on C. It does not assume the torsor itself trivial.

The theorem of Agashe–Stein supplies some such A for every individual class, but their construction may have growing dimension or bad reduction as the order grows. In fact for a locally soluble elliptic torsor the familiar restriction-of-scalars bound on the visibility dimension is its order, by period-index. That grows at the critical rate for a hypothetical nonzero compatible Tate obstruction.

The following uniform version uses a fixed dimension bound and a fixed set S of finite bad-reduction places. Both bounds are required in the argument. In particular it is not valid to apply a fixed-field Faltings theorem to a sequence of different fields of unbounded degree.

**Lemma (uniform retraction multiplier for fixed ambient A).** For fixed A/F and E/F with End_F(E)=Z[i], there is a positive integer D(A,E), independent of the embedding, such that every closed F-embedding i:E->A admits an F-homomorphism r_i:A->E with r_i i=[D(A,E)].

Proof. Poincare complete reducibility over F (choose a polarization over F) gives an F-isogeny alpha:A->E^h x B, with B having no nonzero F-homomorphism from E. If there are no E-subvarieties, the assertion is vacuous. Fix a positive integer D killing ker alpha. For any i, the composite alpha i has zero B-component and its E-components are Gaussian endomorphisms a_1,...,a_h, not all zero. Let g be a Gaussian greatest common divisor, so its ideal is generated by the a_j. The kernel of the vector (a_j):E->E^h is exactly E[g], using the Gaussian Bezout identity. As i is a closed embedding, E[g] is contained in E[D]. In characteristic zero, the CM complex lattice identifies E[g] with O/(g), O=Z[i], so this containment implies g divides D in O. Choose b_j in O with sum b_j a_j=g. Composing alpha with the row (b_j) on E^h gives r'_i with r'_i i=[g]. Then [D/g]r'_i is the required r_i. The Gaussian gcd and divisibility can equally be interpreted as annihilator ideals. This shows why merely choosing a retraction for one embedding would not suffice, and why allowing arbitrary noninjective homomorphisms instead of embeddings would invalidate the conclusion.

**Theorem (bounded-complexity visibility).** Fix a dimension bound G and finite S. There exists an integer D, depending on F,E,G,S but not on A or i, such that every visible class in H^1(F,E) for an embedding into an abelian variety of dimension at most G with good reduction outside S is killed by D.

Proof. By Faltings–Zarhin there are only finitely many F-isomorphism classes of such abelian varieties (take the finite union for dimensions 1,...,G). Take the lcm of the fixed-A multipliers from the lemma for those containing E. If i_*xi=0, then [D]xi=(r_i i)_*xi=0 after composing the appropriate retraction with the remaining integer multiplier. No assumption on Sha(E), Sha(A), or rational rank was made. This is an existence theorem for a bound, not an effective computation of D. The proof uses the unpolarized finiteness theorem; it does not presume all auxiliary polarizations have bounded degree.

For the compatible images xi_m of the integral derivative over fixed F, if their restrictions have nonzero Tate-module obstruction, their exact p-primary orders are p^(m-h) for some fixed h at large m (stage 02). Hence the theorem gives the following sufficient criterion:

If for an unbounded sequence m there exist A_m/F and closed embeddings i_m:E->A_m, with uniformly bounded dimension and good reduction outside a fixed S, such that
    p^b_m (i_m)_*(res_(F/K) xi_m)=0
and m-b_m is unbounded above, then the restricted Tate-module obstruction is zero.

Indeed [D]p^b_m res xi_m=0, contradicting the growth of the orders for a nonzero coherent class. To return to K, fixed-field restriction on rational Sha Tate modules is injective by cor res=[F:K], so a zero restricted Tate obstruction implies a zero original one. Equivalently the finite-level annihilator gains only the fixed v_p([F:K]). Under the prior Kato hypotheses this proves global-point origin and the rank-two conclusion described above. For zero Tate obstruction one can trivially choose A=E and identity embeddings at every precision, so existence of such bounded-complexity witnesses is equivalent to vanishing in this sense. It is not a proof of their existence without already knowing vanishing.

Conversely, if a coherent obstruction were nonzero, no family of auxiliary visibility embeddings with bounded dimension and fixed good-reduction set can realize it with unbounded precision gain. One must allow the dimension, set of bad primes, or defect to escape every fixed bound of the indicated kind. This applies to any possible coherent class, and does not exhibit an actual elliptic curve with infinite Sha.

There is an elementary alternate certificate when an ambient A has a polarization lambda. The map i^vee lambda:A->E^vee, followed by the inverse of the canonical principal polarization of E, gives a retraction up to multiplication by the degree of the induced ample line bundle on E (not the square of that degree). It kills every visible class. Thus independently of the finiteness theorem, uniformly bounded p-valuation of these induced polarization degrees suffices. For a Jacobian embedding induced by a modular parametrization this specializes to the familiar modular-degree multiplier, with the appropriate duality normalization. No uniform bound on those degrees for varying levels has been proved here.

## 6. Concrete gluing target and its easiest failed special case

For each m let G_m=E[pi^m] and choose an auxiliary abelian variety B_m/F and a closed F-embedding of finite group schemes j_m:G_m->B_m[p^m]. Define

A_m=(E x B_m)/{(x,-j_m(x)):x in G_m}.

The natural map E->A_m is a closed embedding because the graph kernel meets E x {0} trivially. The quotient map is an isogeny, so good reduction outside S for E and B_m implies the same for A_m (good reduction of abelian varieties is invariant under isogeny).

If the actual finite cohomology class z_m in H^1(F,G_m) has zero image in H^1(F,B_m), then xi_m is visible in A_m. To see this, the image of z_m in H^1(F,E x B_m) is (xi_m,-(j_m)_* z_m); the graph quotient kills it by exactness. With a defect p^b_m the analogous assertion holds for p^b_m xi_m. This is a precise alternative target for the geometric construction. The condition on z_m is equivalent to its being a connecting class of an F-rational point on B_m/j_m(G_m) for the corresponding isogeny sequence. This point may be on a different abelian variety, not E. Visibility of xi_m could in general also arise from a different lift of xi_m to H^1(F,G_m); the displayed criterion uses the actual chosen derivative lift and is sufficient.

Suppose B_m can be chosen of bounded dimension with good reduction outside a fixed S, over fixed F. Then the theorem of §5 applies without requiring a bounded degree for the gluing isogeny. It is an alternative to constructing a second point on E, not an established way to choose the B_m.

For F=K, the most immediate candidate B_m=E^r cannot give a nontrivial instance. At the split good p, the two residual CM characters are distinct: at one prime over p the connected constituent has nontrivial cyclotomic inertia, while the other constituent is unramified. The difference of their values is a unit for some inertia element. Therefore every G_K-equivariant map E[pi^m]->E^r[p^m] has zero conjugate-component projection. Indeed equivariance gives (rho-rho_bar) times that projection zero, and this difference is invertible modulo p^m. The remaining map into E[pi^m]^r consists of scalar coefficients in O/(pi^m). Each scalar lifts to an endomorphism in O, so j_m extends to a map u:E->E^r. Since j_m is injective, at least one of the lifted coefficients is a unit at pi. The condition (j_m)_*z_m=u_*xi_m=0 thus already implies xi_m=0.

One can also see directly that no nontrivial visibility kernel is obtained from this gluing: the automorphism (x,y)->(x,y+u(x)) of E x E^r sends the anti-graph to G_m x {0}. Identify E/G_m with E by [pi^m]. In the resulting E x E^r the embedding of E is the row of maps (pi^m,u_1,...,u_r). These Gaussian coefficients have gcd a unit, by injectivity on E[pi^m]. A Gaussian Bezout row gives an actual retraction, so the induced map on H^1 is injective. This argument uses the distinct residual characters over K; it is not asserted unchanged over the full division field where those characters may become trivial.

A genuinely different auxiliary abelian variety or different arithmetic structure is necessary. Moreover if B_m has no common rational isogeny factor with E and has bounded dimension and good reduction outside fixed S over K, one cannot have such injective congruences at arbitrarily large m: by Faltings–Zarhin a subsequence has B_m isomorphic over K to a fixed B. After fixed identifications, extract a compatible nonzero p-adic intertwiner T_pi(E)->T_p(B) from the primitive finite embeddings by compactness of the coefficient lattice. Explicitly extend the chosen bases and lift their vectors in T_p(B); a subsequence converges, its reduction mod p is nonzero, and equivariance holds in the limit because the errors are multiples of p^m. This defines a nonzero G_K-map V_pi(E)->V_p(B). The CM projector on V_p(E) extends it to a nonzero map V_p(E)->V_p(B). Faltings' isogeny theorem then gives a nonzero rational homomorphism E->B, a contradiction. This additional argument is not needed for the bounded-complexity theorem, but clarifies why an infinite series of congruences to unrelated bounded-complexity varieties would fail.

## 7. Executed finite controls and reproducibility

The companion theory-stage12-check.mjs is a small certificate generator for the annihilator in §3. Given n and a finite list of excluded primes, it enumerates good primes l=3 mod 4 within its explicit finite bound, independently counts E_n(F_l) by square-residue multiplicities, and reports running gcds until 4 is reached (otherwise INCOMPLETE). It verifies the zero trace at each selected prime. This is not a solver for a Hecke eigenspace or a map X->C.

Executed for the existing control n=34 and four different excluded sets, with independent exhaustive (x,y) point-count checks:
- No excluded primes: l=3 gives 4.
- Exclude 3: l=7,11 give 8,12, gcd 4.
- Exclude 3,7,11,19,23: l=31,43 give 32,44, gcd 4.
- Exclude 3,5,7,11,13,19,23,31,43,47: l=59,67 give 60,68, gcd 4.

All four annihilator controls and seven independent point counts PASS. They confirm concrete integer arithmetic only; the general gcd statement is proved above using Dirichlet's theorem. No new curves, explicit Shimura parametrizations to a torsor, modular congruences, visible Sha classes or actual auxiliary abelian varieties were computed. The functions were executed in isolated JavaScript and the results and standalone runner uploaded. The Node filesystem CLI was not separately executed on the user's Mac, and there is no machine-formalized proof of the theoretical deductions.

Replay:
    node bsd/theory-stage12-check.mjs
    node bsd/theory-stage12-check.mjs 34 3 7 11 19 23

## 8. Next research decision

We now have two independent precise conditional routes, not a proof of BSD:
1. Construct an actual Hecke-eigen morphism to the derivative torsor, or a correspondence producing the same Picard-torsor equality, with verified descent and bounded capitulation. Merely invoking a known untwisted modular parametrization or a Hecke-compatible translation twist cannot do this.
2. Construct the projected derivative's finite Kummer realization on B_m/j_m(G_m) in the gluing target with sufficient uniform complexity control, without assuming the second point on E. Visibility somewhere is a classical theorem, but no uniform bound of the needed kind follows from it. Check genuine arithmetic gluing/congruence constructions; do not assume general visibility at bounded level or apply irreducible-residual hypotheses to the split CM case.

The second route provides a useful general obstruction/criterion beyond the particular auxiliary theta formula. Neither route currently supplies the missing geometric input for a curve of unknown rank. No new rank equality, no finiteness proof for the unresolved p-primary Sha, no proof of the complex analytic rank-two converse, and no solution of full BSD are claimed. These are written mathematical arguments, not a formal proof-assistant verification. Do not assign a theoretical percentage of completion or substitute numerical census progress for the missing theorem.
