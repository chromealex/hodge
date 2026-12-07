# BSD theory stage 13 — deep CM torsion congruences, elliptic-factor rigidity, and the critical isogeny defect

## Scope and status

Continue theory-stage12.md. Fix E=E_n: y^2=x^3-n^2 x with n positive squarefree, K=Q(i), and a good split prime p>=5, p=pi*pi_bar in O=Z[i]. In the arithmetic application, z_m is the compatible finite class of the primitive elliptic-unit derivative in H^1(K,E[pi^m]), and xi_m is its image in H^1(K,E). Retain the previous nonvanishing, Selmer dimension and localization hypotheses when relating its rational origin to the rank-two converse. The arguments of this stage apply to arbitrary finite cohomology classes in this component, not only to z_m.

Stage 12 gave sufficient bounded-complexity visibility conditions and a graph-gluing construction. Here we prove that, at sufficiently large depth, any such gluing using products of elliptic curves has trivial visibility kernel. The theorem does not require bounded conductor, a fixed bad-reduction set, or even a bound on the number of elliptic factors. We then quantify the cost of replacing the product by an isogenous abelian variety. This is a restriction on one approach, NOT a proof of rational origin or BSD.

Sources:
- The modular moduli description of Y_1(N) for N>=4: https://www.lmfdb.org/knowledge/show/ag.modcurve.x1 (Elkies, Poonen, Mascot). Use the fine moduli property on the smooth elliptic locus for N>=25.
- W. Stein, Explicitly Computing Modular Forms, §6.2, printed p.93, https://www.wstein.org/msri06/refs/stein-book-on-modular-forms.pdf#page=107 (page visually checked). The index, cusp and genus formulas used in §1 are stated there.
- Faltings' finiteness of rational points on a curve of genus >1 over a fixed number field, and Faltings' Hom/isogeny theorem for abelian varieties over a number field. We use both classical theorems; no effective version is assumed.
- Agashe–Stein, Visibility of Shafarevich–Tate Groups of Abelian Varieties, JNT 97 (2002), DOI 10.1006/jnth.2002.2810, https://www.williamstein.org/papers/visibility_of_sha/JNT/visibility_of_sha_v6/ ; Jetchev–Stein, Visibility at Higher Level, https://wstein.org/papers/vishigher/html/node3.html . These provide context for the gluing approach of stage 12, not an unconditional higher-rank visibility theorem.
- E. Torti, On the level raising of cuspidal eigenforms modulo prime powers, https://orbilu.uni.lu/bitstream/10993/45536/1/Level%20raising%20modulo%20prime%20powers%281%29.pdf . The abstract and introduction were consulted for the distinction between congruence/level raising and actual geometry. We do not apply a level-raising theorem here, or assume a weak mod-p^m eigenform is the reduction of a single characteristic-zero newform. In particular residual irreducibility assumptions must be checked over the field where they are used.

All deductions below are written proofs from stated inputs. No originality in the mathematical literature is claimed.

## 1. Finitely many elliptic targets, even without bounding their conductors

Write G_m=E[pi^m], a cyclic group of order p^m in characteristic zero. The CM endomorphisms are defined over K, so it is a G_K-module. Fix
    F=K(E[pi^2]).
This is a fixed finite Galois extension of K, of degree at most phi(p^2)=p(p-1), since the cyclic group is acted on by scalar units. In particular for the E_34,p=5 control the upper bound is 20 over K. No actual division field computation is needed for this degree bound.

Suppose B/K is an elliptic curve, and j:G_m->B[p^m] is an injective G_K-map with m>=2. Its restriction to the subgroup G_2 of order p^2 is injective. Thus B(F) has a point of exact order p^2. The pair (B_F,P) is represented by a noncuspidal F-point of X_1(p^2).

For N=p^2 the index in PSL_2(Z) is (p^4-p^2)/2, the number of cusps is (2p(p-1)+(p-1)^2)/2, and there are no elliptic fixed points. Consequently
    g(X_1(p^2)) = 1+(p^4-p^2)/24 -(p-1)(3p-1)/4.
This is greater than one for every p>=5 (its value at 5 is 12, and the numerator of 24(g-1) is (p-1)(p^2(p+1)-6(3p-1)), positive in that range). Hence Faltings gives finitely many F-points. On the noncuspidal fine moduli locus they give finitely many F-isomorphism classes of B. This statement concerns actual F-isomorphism, not just the finite set of j-invariants. Alternatively if using a coarse j description, one must bound the descent forms using the rational marked point, rather than infer finiteness of twists from finiteness of j alone.

There are also finitely many K-isomorphism classes of these B. For each F-isomorphism class occurring, choose one representative B_0/K. The K-forms of B_0 becoming isomorphic over F are classified by descent cocycles for the finite Galois group Gal(F/K) with values in Aut_F(B_0) (automorphisms preserving the origin). The latter is finite for elliptic curves in characteristic zero. Thus there are finitely many cocycles and finitely many K-forms. This proves:

**Lemma 1.** The set of K-isomorphism classes of elliptic targets admitting a primitive CM torsion congruence at depth at least two is finite. No conductor or bad-reduction bound on the targets was imposed.

This set may be very difficult to determine. We have not enumerated X_1(p^2)(F), and Faltings' theorem does not give a usable explicit threshold here.

## 2. Arbitrarily deep elliptic congruences imply actual isogeny

For a fixed B in the finite set of §1, suppose injective equivariant maps j_m:G_m->B[p^m] exist for unbounded m. Choose compatible Z_p bases of the rank-one T_pi(E) and rank-two T_p(B), identifying their reductions with the corresponding torsion groups. The image of the chosen generator is a primitive vector modulo p^m (its additive order is exactly p^m). Lift each vector to T_p(B), and pass to a convergent subsequence in the compact Z_p-lattice. The limiting vector v is primitive because the reductions modulo p can be made constant and nonzero. For every g in G_K, the congruence
    (rho_B(g)-rho_pi(g) I) v_m = 0 mod p^m
passes to exact equality for v. This uses one convergent subsequence of vectors, not different subsequences for different g; each fixed g gives a continuous matrix action.

Thus there is a nonzero G_K-homomorphism V_pi(E)->V_p(B). The CM projector on V_p(E) is G_K-equivariant, so this gives a nonzero map V_p(E)->V_p(B). By Faltings' Hom theorem Hom_K(E,B) tensor Q_p is nonzero. A nonzero homomorphism of elliptic curves is an isogeny.

Combine this with Lemma 1:

**Theorem 2.** There is an integer M(E,p)>=2 such that for every m>=M(E,p) and every elliptic curve B/K admitting an injective G_K-map G_m->B[p^m], B is K-isogenous to E.

Proof of uniformity: every nonisogenous member of the finite set has bounded possible congruence depth by the preceding compactness argument. Take one larger than the maximum of these bounds, or two if the set is empty. The threshold is independent of B, its conductor and any future product in which it appears. It depends on the fixed E,p. We have not computed it. No general Frey–Mazur conjecture or uniform statement in E,p has been used.

This argument is deliberately for an embedded cyclic CM constituent, not an assumed isomorphism of the full two-dimensional torsion representations. Over K the auxiliary B need not itself have CM or good reduction at p initially.

## 3. Prime-to-p isogeny and integral lifting in the deep case

For our E and good split p the two residual CM characters are distinct. At the p-adic place where one constituent is connected, its inertia character is the cyclotomic character modulo p, up to unramified factors, and the other is unramified. Since K at this place is Q_p, choose an inertia element g whose two eigenvalues differ modulo p. This is the standard good ordinary local representation, with the CM splitting. Distinctness also underlies stages 04, 05 and 12.

**Lemma 3.** Every K-isogenous elliptic curve B admits a K-isogeny f:E->B of degree prime to p. Moreover every equivariant injection j:G_m->B[p^m] is the restriction of f composed with a CM endomorphism [a] on E for some a in O which is a unit at pi.

Proof. Choose any K-isogeny h:E->B. Its p-primary kernel U is G_K-stable and contained in E[p^k] for some k. On E[p^k]=E[pi^k] direct sum E[pi_bar^k], the chosen g acts by two scalar units lambda,mu with lambda-mu invertible modulo p^k. The projection to the first component is (g-mu)/(lambda-mu), an integer-linear combination of g and identity modulo p^k. Both this and its complementary projection preserve U. Thus U is the direct sum of its intersections with the two cyclic components. Each intersection is a unique subgroup of its order, so U=E[pi^a pi_bar^b] for suitable a,b. The isogeny [pi^a pi_bar^b] defined over K has exactly that kernel. Hence h factors through it as f composed with this endomorphism, and the remaining f has degree prime to p.

Now f induces an isomorphism of the p^m-torsion G_K-modules. After composing j with its inverse, the conjugate CM projection of the map is zero: equivariance for g makes it annihilated by the unit lambda-mu. The chosen component map is a scalar in O/(pi^m) and injectivity means that scalar is a pi-unit. Lift it to a in O. Then j=(f[a])|G_m, as asserted.

This lemma uses CM defined over K and distinct residual characters, not just the abstract fact that E and B are isogenous. It can fail for a different source lacking these hypotheses.

## 4. Consequence for visibility through products of elliptic curves

Let B=product_(i=1)^r B_i with arbitrary elliptic curves B_i/K and any finite r. Suppose j:G_m->B[p^m] is injective. The image of a generator of G_m has order p^m, and the order of its tuple is the maximum of its p-power coordinate orders. Thus some projection j_i:G_m->B_i[p^m] is itself injective. For m>=M(E,p), Theorem 2 and Lemma 3 apply to B_i and give j_i=(f[a])|G_m, deg f prime to p, a a pi-unit.

Consider the anti-graph quotient of stage 12:
    A=(E x B)/{(x,-j(x)):x in G_m},   i_E:E->A.
We claim that the map on H^1(K,E) induced by i_E is injective for these m. First its kernel consists of classes killed by pi^m: by exactness for 0->G_m->E x B->A->0, a pair (xi,0) in the kernel is the image of a class in H^1(K,G_m), with the anti-graph convention. In particular any class in the kernel is pi-primary.

Define c=[deg f] [a] in End(E). The map
    E x B -> E, (x,y) -> c(x) + f^vee(y_i)
annihilates the anti-graph, because f^vee f=[deg f]. It descends to an actual homomorphism R:A->E with R i_E=c. The Gaussian integer c is a pi-unit; on every pi^m-torsion cohomology class it acts invertibly by the Gaussian Bezout identity. Consequently the indicated kernel is zero.

**Theorem 4 (elliptic-product rigidity).** At sufficiently high depth m, gluing G_m to an arbitrary product of elliptic curves over K cannot make a nonzero cohomology class visible. This holds even with arbitrarily many factors and arbitrarily large conductors. It does not depend on knowing any Mordell–Weil generator of E. The proof uses a single primitive projection; the other factors cannot improve the visibility of the class.

The same argument shows immediately that, if the actual finite derivative class z_m maps to zero in H^1(K,B) after multiplication by p^b, then p^b xi_m=0. In particular this route cannot annihilate a nonzero compatible Tate-module obstruction with b bounded or with m-b unbounded above.

A special case already holds at depth ONE for products of different congruent-number twists. Indeed E_d over K is the quadratic twist of E_n by d/n. Its two CM characters are rho_pi chi_(d/n) and rho_pi_bar chi_(d/n). An injection of the pi-component modulo p forces equality with one of these residual characters. Equality with the same component forces chi_(d/n)=1, since p is odd; for positive squarefree n,d this means n=d (a positive rational number that is a square in Q(i) is a square in Q). Equality with the opposite component would force their ratio to have order at most two, impossible on the connected-prime inertia group, where the residual ratio has order p-1>=4. This uses good reduction of the source E_n at p, not good reduction of its twists: a quadratic character still has order at most two if ramified there. Therefore products of other E_d cannot provide a primitive projection at any depth. If a copy of E_n is present and the primitive projection lands there, the preceding direct retraction argument applies even before M(E,p). No computational search across other twists is required.

## 5. Quantitative extension: an isogenous product can help only at critical p-power cost

Let B/K now be an abelian variety admitting a K-isogeny
    alpha:B -> product_i B_i
to a product of elliptic curves. Allow the dimension and all conductors to vary. Let e>=0 be such that the p-primary part of ker(alpha) is annihilated by p^e. This is the exponent bound, not necessarily v_p(deg alpha); the latter is an upper bound and can be much larger.

Given a primitive j:G_m->B[p^m], assume m>e. The order of the image of its generator under alpha is at least p^(m-e). Choose a projection h=pr_i alpha j with image of maximal order p^(m-d), where 0<=d<=e. Since G_m is cyclic, ker(h)=G_d, and multiplication by pi^d identifies G_m/G_d with G_(m-d). Thus h factors exactly as
    G_m --[pi^d]--> G_(m-d) --j'--> B_i[p^(m-d)]
where j' is injective and G_K-equivariant. If m-d>=M(E,p), Lemma 3 gives j'=(f[a])|G_(m-d) with f prime-to-p isogeny and a pi-unit.

Suppose (i_E)_* xi=0 for the original graph quotient. As above choose a lift w in H^1(K,G_m) with image (xi,0) under the anti-graph. Applying h to w yields zero in H^1(K,B_i). Applying the factorization and Lemma 3 yields
    (f[a])_* ([pi^d]xi)=0.
Compose with f^vee; its degree multiplier and a are pi-units on this component. Therefore [pi^d]xi=0, and equivalently p^d xi=0. The proof works for every visible class, including classes with a different finite lift than the fixed z_m. If instead p^b (i_E)_* xi=0, apply the same proof to p^b xi.

We obtain the uniform implication
    m-e>=M(E,p) and p^b(i_E)_* xi=0  =>  p^(e+b)xi=0.

For compatible xi_m whose Tate-module obstruction is nonzero, the exact orders at large m are p^(m-h) for some fixed h. Hence any proposed gluing with defect b_m and an elliptic-product isogeny of p-kernel exponent p^e_m must satisfy either
    m-e_m < M(E,p)
or
    e_m+b_m >= m-h.
In particular e_m+b_m >= m-max(M(E,p)-1,h) at all sufficiently large m. Conversely existence of these visibility witnesses along an unbounded sequence with m-e_m-b_m unbounded above would force rational origin by stage 02. If e_m and b_m were bounded, the criterion would give the desired conclusion.

This is a precise obstruction to obtaining deep visibility merely by hiding a product of elliptic curves behind an isogeny of bounded p-power defect. It does NOT prove that an auxiliary abelian variety of dimension >1 can never work. Its K-isogeny decomposition may have genuinely higher-dimensional simple factors; even an elliptic product up to isogeny is not covered if the p-exponent of the mixing isogeny grows at the critical rate. We do not assume Poincare reducibility gives uniformly bounded integral projectors.

## 6. What remains of the modular-congruence strategy

At fixed E,p, searching for an unlimited series of elliptic auxiliary eigenquotients is not a viable strategy for obtaining nonzero deep visibility. The same applies to a direct product of such quotients, even if infinitely many different levels are allowed. The new candidate must use the primitive torsion of a genuinely higher-dimensional factor or an isogeny mixing factors with unbounded p-kernel exponent. This is a stronger restriction than the bounded-complexity result of stage 12.

For a proposed higher-dimensional modular auxiliary B, there remain THREE distinct checks:
    (a) an actual injective G_K-map G_m->B[p^m], not merely a congruence of scalar Hecke eigenvalues;
    (b) a global point on B/j(G_m) whose connecting class is the particular finite derivative z_m, up to controlled p-power defect; a rank inequality or some unspecified visible class does not establish this equality;
    (c) a uniform retraction/visibility annihilator with subcritical p-valuation (for example stage 12's bounded-complexity theorem, if its hypotheses genuinely hold).

The new obstruction does not provide any of these missing constructive inputs. At low finite depth, visibility through nonisogenous elliptic curves may still occur; the threshold here is existential. A modular-form congruence at one depth is not a proof of a tower of such congruences, and a weak eigenform mod p^m need not lift to a single characteristic-zero newform. Do not invoke irreducible-residual level raising over K without checking its hypotheses for this split CM character.

Next substantive test: choose a specific higher-dimensional modular factor and its integral Hecke congruence module at a fixed small prime, then determine whether it supplies the actual map in (a) and a connecting-class comparison in (b) for the primitive unit derivative. A control on the already solved E_34 can validate the integral comparison machinery, but it does not establish (b) for a curve of unknown rank. If no such explicit construction is available, state the blocker; do not turn more abstract equivalent formulations into a claim of approaching a proof.

## 7. Executed finite-algebra controls

The companion theory-stage13-check.mjs was executed in isolated JavaScript and its output saved in theory-stage13-results.json. It checks:
- Five genera of X_1(p^2) at p=5,13,17,29,37, including independent index/cusp calculations using totients. The values are 12, 1070, 3269, 28834, 77044. These calculations are checks of the standard formula, not enumeration of rational points.
- The integral projector and stable cyclic subgroups of the split two-character module for p=5 at depths 1,2,3, and p=13 at depth 1: 16,444 vectors and 332 stable cyclic generators.
- Primitive projection and lower-depth factorization in products of cyclic modules at p=5 depths 1,2, and p=13 depth 1: 17,947 tuples and 71,776 factored-map checks.

All passed. The tests are finite module arithmetic, not computations of actual Galois images of an auxiliary B, modular congruence classes, or a threshold M(E,p). The standalone Node CLI was assembled from the functions actually run; no separate Mac execution, formal proof-assistant verification, or new field-level Kummer identity was performed.

Replay:
    node bsd/theory-stage13-check.mjs

No new rank equality, no second rational point on an unresolved curve, no uniform p-primary Sha finiteness theorem and no proof of full BSD have been obtained. The main progress is a rigorous exclusion of a broad class of prospective auxiliary constructions without any conductor or product-dimension bound.
