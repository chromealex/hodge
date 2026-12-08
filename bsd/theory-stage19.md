# BSD theory stage 19 — translated character flats, uniform ray-tower descent and a finite leading-form certificate

## Scope and research decision

Continue theory-stage18.md. Stop refining the already solved E_34 modular-fiber control. Fix E=E_n:y^2=x^3-n^2*x, K=Q(i), and a good split prime p>=5. When applying the conclusions to the primitive unit derivative z, retain the earlier hypotheses identifying its nonzero fine direction with the generalized Kato class (in particular the two-dimensional Selmer condition and nonzero localization). No new point search, modulus increase, or actual two-variable Katz computation was performed.

The result here strengthens the spectral descent of theory-stage09: the number of translated Iwasawa character flats, rather than the number of active conductor levels, can bound the p-power loss uniformly throughout a two-variable tower, even when the Mordell–Weil ranks in that tower grow. We also obtain a finite sufficient test from a genuine two-variable annihilator or characteristic series. The test is not a new unconditional rank-two converse: the actual arithmetic input and the comparison of the derivative with global points over the ray fields remain to be established.

Sources checked:
- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608 . The result relates nonvanishing to Selmer dimension and the localization map; it is not a proof of Mordell–Weil rank two.
- M. Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, preprint 6 Nov 2026, https://arxiv.org/abs/2611.09192 . The abstract starts with a rank-two Mordell–Weil group. We do not import a rational-origin theorem from it.
- B. S. Banwait, Second derivatives of p-adic L-functions and the Shafarevich–Tate group of rank-two CM elliptic curves, preprint 8 Sep 2026, https://arxiv.org/abs/2609.08431 . The stated unit criterion and regulator computations concern curves already of rank two. Its proof and Lean formalization were not independently reviewed here. It cannot be used to replace the missing rank-two converse.
- P. Monsky, On p-adic power series, Math. Ann. 255 (1981), 217–227, Theorem 2.6. For the zero-set formulation and simple-factor criterion see Lai, Longhi, Tan, Trihan, Pontryagin duality for Iwasawa modules and abelian varieties, §§3.2–3.3, https://www.ams.org/tran/2018-370-03/S0002-9947-2017-07016-1/S0002-9947-2017-07016-1.pdf . The relevant statements were located in indexed text; the PDF could not be opened for independent page inspection in this session. We give the needed specialization arguments explicitly below.
- A. Lei and F. Sprung, Ranks of elliptic curves over Z_p^2-extensions, https://arxiv.org/abs/1809.10127 ; F. Sprung, Chromatic Selmer groups and arithmetic invariants of elliptic curves, §6, https://doi.org/10.5802/jtnb.1190 . The ordinary cotorsion setting and rank-growth context motivate the use of the two-variable dual. We formulate the algebraic hypothesis precisely rather than claim a computed annihilator.
- Agboola–Howard, Ann. Inst. Fourier 56 (2006), https://doi.org/10.5802/aif.2206 , even-sign anticyclotomic rank bound as in stage 09. The ordinary cyclotomic rank bound for CM curves follows from the CM Euler system/nonvanishing theorems (see Rubin, Euler Systems, Remark 3.5.7).

No mathematical originality or priority in the literature is claimed.

## 1. Two-variable arithmetic setting

Let K_infty/K be the compositum of the cyclotomic and anticyclotomic Z_p-extensions, with Gamma=Gal(K_infty/K)~=Z_p^2, Lambda=Z_p[[Gamma]]. Let X be the Pontryagin dual of the p-primary ordinary Selmer group over K_infty. Assume that X is finitely generated torsion over Lambda (the standard ordinary cotorsion setting); the subsequent statements are implications under this explicit assumption. We do not identify a particular numerical power series for X in this stage. In particular the previously saved one-variable modular-symbol jets in stages 23–24 do not supply a two-variable annihilator.

For the specified congruent-number curves, E(K_infty)[p]=0. Indeed over a place K_v=Q_p the curve has good reduction and full rational 2-torsion. Its point count is divisible by 4 and is positive and less than 3p by Hasse; hence it is not divisible by p. The formal group over Q_p has no p-torsion. The two split CM residual characters over K are therefore both nontrivial and have prime-to-p order. Restriction to a pro-p extension cannot kill either. All finite subextensions L/K of K_infty have prime-to-p rational torsion (the finite Mordell–Weil torsion subgroup). This argument does not assert that the full ray fields containing division points have no p-torsion.

For every finite L/K in K_infty, restriction on H^1(L,E[p^infinity]) to K_infty is injective by inflation–restriction. Thus the finite-layer Selmer group injects into the corresponding invariants of the infinite-layer Selmer group. This direction alone is enough: no assertion of a surjective control map with a computed uniform error is required. Dualizing, the relevant quotient of X surjects onto the finite-layer Selmer dual. By Kummer it in turn surjects onto the dual of the divisible Mordell–Weil contribution, whose rational representation is dual to E(L) tensor Q_p. Consequently every finite character of Gamma occurring in that dual representation is a zero of every element of Ann_Lambda(X). We may use the inverse characters when passing to E(L) tensor Q_p itself; the cyclotomic factors used below are unchanged as vanishing conditions under inversion.

## 2. Uniform descent from an integral group-ring operator

Here is a general lemma which makes the arithmetic implication precise.

Suppose that, for every finite L/K inside K_infty, a fixed finite product P of integral group-ring factors (or its projection to Z[Gal(L/K)]) kills every nontrivial character space of E(L) tensor Q_p. Let its augmentation be a positive integer p^c. We do NOT require bounded rank. Then every p-primary class xi in H^1(K,E) that becomes zero over L is killed by p^c, uniformly in L.

Proof. Take q=p^m killing xi, lift xi to z_m in H^1(K,E[q]) by Kummer exactness. Since res xi=0, there is P_L in E(L) with delta(P_L)=res(z_m). The group-ring operator P commutes with the Kummer map and acts on the restricted class by its augmentation, as res(z_m) is Gal(L/K)-invariant. Hence
    delta(P(P_L))=p^c res(z_m).
The point P(P_L) is invariant modulo torsion: its rational Mordell–Weil class has only the invariant component, by semisimplicity of the finite group representation in characteristic zero. Multiply by the order of the finite torsion subgroup of E(L), a p-unit, to make this an actual K-point, and undo the multiplier modulo q by an integer inverse. This produces a K-point whose Kummer class restricts to p^c res(z_m). Restriction on H^1(K,E[q]) is injective, since E[q](L)=0. Thus p^c z_m is itself a global Kummer class, and p^c xi=0. The same proof works with p^b res(xi)=0, giving p^(b+c) xi=0.

For compatible xi_m from a Tate module, a nonzero coherent obstruction has order p^(m-h) at large m, with fixed h (stage 02). A uniform capitulation bound p^c therefore makes any comparison over varying L with m-b_m unbounded above sufficient to establish global origin. If comparison is first over a larger J_m containing L_m with v_p([J_m:L_m]) bounded by c0, corestriction to L_m adds only the fixed c0; no further degree factor from L_m/K is needed. This is the cofinal ray-field setup of stage 09. This lemma concerns actual global Kummer comparisons, not local points or abstract Galois invariance without a Kummer lift.

## 3. Translated flats: a fixed one-digit loss for each entire family

Choose a nonzero f in Ann(X). Monsky's theorem expresses its zero set on the finite-order characters of Gamma as a finite union of proper Z_p-flats. Since Gamma has rank two, a flat is either a point (two independent character conditions) or a line defined by
    chi(gamma)=zeta
for a primitive gamma in Gamma (extendible to a topological Z_p-basis) and a p-power root of unity zeta. A line with zeta=1 passes through the trivial character; call it homogeneous. A translated line has zeta of exact order p^k with k>=1.

For every translated line the factor
    Phi_(p^k)(gamma)=sum_(j=0)^(p-1) gamma^(j*p^(k-1))
annihilates all its characters. Its augmentation is p, independently of k and of the depth of the finite layer. Projection of gamma to any finite group Gal(L/K) makes this an actual integral group-ring operator. Its inverse-character evaluations vanish on the same line up to the Galois conjugacy of zeta. Thus a single factor also handles all conjugate lines with that gamma and the same exact order. For an isolated nontrivial character, choose any gamma on which it is nontrivial and apply the same construction. For a finite set of such characters, the product of finitely many factors has augmentation p to the power of the number of factors.

The issue is homogeneous lines. They cannot be removed by one of these factors merely from the equation chi(gamma)=1: every such line contains the trivial character, which the operator must not annihilate. The following two situations handle them:

(a) If rank is bounded along the Z_p-extension fixed by the closed subgroup generated by gamma, only finitely many distinct characters on that line occur in any Mordell–Weil representation in the full tower. Indeed the corresponding isotypic space in a finite layer is fixed by gamma and belongs to the rational points over the associated fixed subfield (tensoring with Q_p commutes with taking finite-group invariants). Bounded rank implies stabilization of the rational point spaces in the one-variable tower; the union of their finite character supports is therefore finite. Kill those nontrivial characters by finitely many cyclotomic factors as above.

(b) It is enough that a second annihilator g of X is NOT divisible by gamma-1. Specialize g along that line by setting gamma=1; this is a nonzero one-variable Iwasawa power series. It has only finitely many torsion-character zeros: after dividing its common p-power content, Weierstrass preparation makes its zeros in the open unit disk the zeros of a finite-degree polynomial. Thus only finitely many characters of X on the homogeneous line can occur, whether or not f itself vanishes along the entire line.

These alternatives yield a useful theorem.

**Uniform ray-tower capitulation theorem.** Suppose each homogeneous line in the zero set of one actual nonzero annihilator of X either has bounded Mordell–Weil rank in its fixed-field Z_p-extension or can be removed by a second annihilator as in (b). Then there is a uniform integer c such that all p-primary classes capitulating in any finite L/K inside K_infty are killed by p^c.

Proof: take the finite product of factors for all translated lines, all isolated nontrivial characters, and the finitely many nontrivial characters remaining on the homogeneous lines. Its augmentation is p^c and it kills every nontrivial Mordell–Weil character at every level. Apply §2. Repeated factors need not be minimized. This proof establishes existence of c, and gives a method to compute a bound from an explicit flat list and finite supports. It does not assert that such a list is already available for our actual curves.

The theorem is stronger than the bounded-rank argument of stage 09: a translated line can contain infinitely many distinct characters of unbounded conductors and can allow unbounded rank growth; still the entire line costs only one digit. The theorem does not require the auxiliary point's orbit rank or its individual conductor support to be small.

## 4. A characteristic-series sufficient test that does not ignore pseudo-null modules

A characteristic series F_X is not automatically an annihilator of X: pseudo-null submodules can contribute finite-character support invisible to the characteristic ideal. We avoid that mistake.

For a primitive gamma, the ideal (gamma-1) is height one in Lambda, and localization at it is a DVR. If F_X is not divisible by gamma-1, the localized module X_(gamma-1) is zero by the definition of the characteristic ideal. Since X is finitely generated, choose for each generator an element outside that prime that annihilates it after localization, and multiply them. The resulting actual annihilator is outside (gamma-1). This supplies alternative (b) of §3 for every such homogeneous line. In other words, a homogeneous line that cannot be removed by a second annihilator must correspond to a factor gamma-1 of F_X. This conclusion handles pseudo-null contributions without assuming their absence.

Hence a sufficient condition for the uniform theorem is: every homogeneous simple factor gamma-1 of F_X corresponds to a Z_p-direction with bounded Mordell–Weil rank. For even-sign E_n the anticyclotomic rank is bounded by the ordinary CM results and the cyclotomic rank is bounded by the classical CM nonvanishing/Euler-system results. If there are no other homogeneous simple factors, these two known directions cause no obstruction. We have NOT proved absence of additional homogeneous factors for all curves. Boundedness in just the two coordinate directions cannot be substituted for that assertion.

There is a finite coefficient test. Divide F_X by its common p-power content so its reduction modulo p is a nonzero series. Write H(X,Y) for its lowest nonzero homogeneous part, of degree d, in the coordinates X=gamma_1-1,Y=gamma_2-1. If gamma=gamma_1^a gamma_2^b is primitive, the initial homogeneous form of gamma-1 mod p is the nonzero linear form aX+bY. If gamma-1 divides F_X, it also divides the primitive series (p is a unit at the height-one prime (gamma-1)); hence aX+bY divides H. Therefore if H has no zero on P^1(F_p), there is no homogeneous simple factor at all. The conclusion is invariant under multiplying the characteristic series by a unit, which multiplies H by a nonzero constant modulo p.

For d=2, with H=AX^2+BXY+CY^2 and A,C nonzero mod p, the no-root condition is that B^2-4AC is a nonsquare mod p (p odd). Checking only the two one-variable quadratic leading coefficients A and C is insufficient; the mixed coefficient B matters.

In particular, at p=5 the two synthetic series
    F1=X^2+2XY-Y^2,
    F2=(X-Y)(X+Y+XY)
have EXACTLY the same restrictions to both coordinate axes. Their lowest homogeneous forms are different: the first is anisotropic (discriminant 8=3 mod 5), whereas the second has the two homogeneous zero lines corresponding to gamma_1=gamma_2 and gamma_1 gamma_2=1. The latter has nontrivial torsion zeros of arbitrarily high order. These are formal algebra examples, not Selmer series asserted to arise from elliptic curves. They demonstrate concretely why the earlier separate one-variable jets cannot establish the new two-variable input.

## 5. Stronger effective bound when an actual annihilator is supplied

For a nonzero actual annihilator f in Lambda, divide common p-power content; the resulting primitive series need only annihilate the rational representations, which is all that is needed for the following argument. Let H be its initial homogeneous form modulo p, degree d. Suppose H has no projective zero over F_p.

Given a nontrivial finite character of Gamma, let p^n be the maximum order of its two values. Write these values as zeta^a,zeta^b for a primitive p^n-th root zeta and integers a,b not both divisible by p. Put t=zeta-1, a uniformizer of Q_p(zeta), with v_t(p)=e_n=(p-1)p^(n-1). Evaluate at
    X=zeta^a-1=a*t+O(t^2),
    Y=zeta^b-1=b*t+O(t^2).
All coefficients of total degree <d are divisible by p, so those terms have t-valuation at least e_n. The degree-d terms reduce to H(a mod p,b mod p)*t^d mod t^(d+1). All higher-degree terms are divisible by t^(d+1). The infinite series converges at these inputs; the argument does not require it to be polynomial. If e_n>d, the degree-d contribution is a unit times t^d and cannot cancel. Thus
    v_t(f_primitive(zeta^a-1,zeta^b-1))=d,
and the value is nonzero.

Consequently every nontrivial torsion-character zero of the primitive annihilator must have conductor exponent n satisfying (p-1)p^(n-1)<=d. Let N0 be the largest such n, or zero if none. All finite-layer Mordell–Weil characters factor through Gamma/p^N0 Gamma. Hence all rational point spaces stabilize at the corresponding two-variable layer; the old rank-stabilization argument gives a uniform p-power capitulation bound (at most p^(2N0), by corestriction from that layer of degree p^(2N0), also for subfields via compositum). When d<p-1 there is no nontrivial torsion-character zero: the Mordell–Weil rank is constant from K itself, and restriction on H^1(K,E) to every finite pro-p layer is injective by the torsion-free-lattice/inflation–restriction proof of stage 09. This does not imply Sha vanishes; it only prevents its classes from capitulating in these particular fields.

For a genuine anisotropic characteristic series, §4 gives the qualitative uniform bound without an actual-annihilator hypothesis. The explicit conductor bound in this section is stronger but requires the latter, or another independent control of the finite-character support. We do not apply the explicit bound to an unverified characteristic series.

## 6. Reproducible finite certificate and executed checks

The new runner theory-stage19-check.mjs accepts a JSON file with p and a complete triangular coefficient jet of the primitive series modulo p. Row d contains the coefficients of Y^d, XY^(d-1), ..., X^d. It finds the first nonzero homogeneous row and evaluates it on the p+1 projective directions. If there are no roots it reports the conductor bound from §5 (only applicable with the arithmetic hypothesis on the input). If roots exist, it reports them and does not infer a homogeneous flat or a torsion zero. Higher coefficients can change the conclusion in those directions. A zero jet is rejected as insufficient.

Example of a MODEL input at p=5 (not an actual elliptic-curve series):
    {"p":5,"jet":[[0],[0,0],[-1,2,1]]}
The output certifies anisotropy, degree 2, and no possible nontrivial torsion zeros IF the input is a true primitive annihilator.

The control routine exhaustively evaluates five synthetic polynomial inputs on all primitive exponent pairs at p=5,n=1,2 and p=13,n=1. It independently computes (1+t)^a-1 and polynomial products in F_p[t]/(t^e), the reduction modulo p of the cyclotomic integer ring, using exact binomial coefficients. All 1416 pairs agree with the leading-valuation assertion where its conditions apply; ambiguous directions are explicitly marked. Lower-degree p-divisible terms and higher-degree terms are included in controls to test the valuation argument. Two additional controls use the split leading form with roots at slopes +/-1 and retain the ambiguous directions; no nonvanishing is inferred there.

The second routine checks translated-line operators in (Z/p^r)^2. For p=5 at r=1,2,3 and p=13 at r=1 it verifies the two cyclotomic factors and their product on every character of the two selected translated flat families. Exact vanishing in the cyclotomic quotient is tested by coefficient equality along the cosets of the degree-p cyclotomic polynomial, not floating-point complex arithmetic. All 13312 relevant character tests pass. The augmentation of the product is p^2 in each case.

Total: 14728 counted algebraic checks, PASS. The uploaded script was independently replayed in isolated JavaScript and its output matched the saved report exactly. These are formal polynomial/group-ring controls, not evidence that an actual CM elliptic-unit series has the required initial form. The standalone filesystem Node CLI has not separately been run on the user's Mac.

Replay:
    node bsd/theory-stage19-check.mjs
    node bsd/theory-stage19-check.mjs path-to-verified-two-variable-jet.json

## 7. Exact missing arithmetic inputs and next decision

The uniform theorem removes a growing degree/character-support loss in a potentially important case. To USE it on the actual unit derivative there remain two distinct tasks:

1. Obtain the two-variable CM Selmer characteristic or annihilator series with justified normalization, including the mixed initial coefficient. Identify the homogeneous flat factors, or certify their absence by the finite initial-form test. The cyclotomic rank-two coefficient of stage 23 or the anticyclotomic vanishing order alone is insufficient. Neither a normalized Katz coefficient nor the whole two-variable series has been calculated in this stage. Any use of Rubin's two-variable main conjecture must track the actual ordinary local conditions, the CM constituent, and Euler factors; do not identify an arbitrary Katz measure with an actual annihilator.
2. Independently show that the weighted elliptic-unit derivative has global Kummer approximants over the ray fields to arbitrarily high precision with controlled defect. The new uniform capitulation theorem can then descend those approximants without charging the full p-power field degrees. It does not construct them. Exact local reciprocity, pointwise congruences, or bounded ranks in the tower do not by themselves imply their global-point origin.

If both inputs hold for an unresolved curve with one known nontorsion rational point and the previous rank-two Selmer hypotheses, the nonzero fine class is independent of that point, yielding algebraic rank two. The complex analytic rank-two assertion and the full leading coefficient conjecture are separate. No new rank equality or general BSD proof is obtained here. The proofs are written mathematical arguments, not formal proof-assistant verification. No percentage of theoretical completion is assigned.

The next useful constructive task is the actual mixed Katz coefficient, not increasing the number of model tests or continuing the solved modular-fiber census. If this coefficient calculation or the genuine global Kummer comparison cannot be performed, record the blocker rather than present further equivalent conditions as a proof.
