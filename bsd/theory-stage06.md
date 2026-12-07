# BSD theory stage 06 — finite elliptic-unit moments and the Weil-evaluation obstruction

## Scope and arithmetic hypotheses

Continue theory-stage05.md. No new point search or enlargement of the numerical census. Work with E=E_n/Q, K=Q(i), and a good split ordinary prime p>=5, p not dividing 2n. Use the same CM constituent T=T_pi, its conjugate T_bar_pi, and compatible bases. Their characters are denoted rho and rho_bar, so rho*rho_bar=chi_cyc. At finite precision m write q=p^m, R=Z/q, and use the reductions of these characters. In particular rho and rho_bar are both residually nontrivial. Let D_infty/K be the anticyclotomic Z_p-extension, fix an exponent eta:G_K->Z_p and coordinate s=gamma-1 with the positive-action convention rho_s(g)=rho(g)(1+s)^eta(g) from stage 04. If the original coordinate includes c-1, retain that automorphism in eta. It is not discarded when computing a derivative.

Assume the earlier hypotheses for the primitive elliptic-unit class to have the direction of the nonzero generalized Kato class: two-dimensional Selmer space, nonzero localization, and the hypotheses of Castella's CM nonvanishing theorem. Choose an actual minimally divisible twisted elliptic-unit generator u with augmentation divisibility j>=1 in the localized relaxed module. The minimal anticyclotomic order-two case of stage 04 has j=1; this order has not been established for all E_n. The arguments below hold for any such known j. No arithmetic choice of a particular auxiliary ideal attaining the minimum is made here.

We derive an exact multiplicative representative of the normalized global derivative at each finite precision. We do NOT prove that this representative lies in the global Mordell–Weil evaluation subgroup. No general rank-two converse, new rank equality, or proof of general BSD is claimed.

Sources:
- Agboola–Howard, with appendix by Rubin, Anticyclotomic Iwasawa theory of CM elliptic curves, Ann. Inst. Fourier 56 (2006), 1001–1048, DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf. In particular §2.3 and Proposition 2.3.1 (twisting the actual elliptic-unit Euler system), and Lemma 2.4.5 / Proposition 2.4.4 for its interpretation in relaxed cohomology. The printed pp. 1023–24 and 1029 were checked visually. The finite moment formula below is derived, not quoted as a theorem from this paper.
- Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608.
- Miller–Stoll, Explicit isogeny descent on elliptic curves, Math. Comp. 82 (2013), 513–529, DOI 10.1090/S0025-5718-2012-02619-6, https://mathe2.uni-bayreuth.de/stoll/papers/isogeny-descent.pdf; and Cremona–Fisher–O'Neil–Simon–Stoll, Explicit n-descent on elliptic curves III, https://www.mathe2.uni-bayreuth.de/stoll/papers/Explicit-Descent-III.pdf. Use the standard multiplicative evaluation of the connecting map with normalized descent functions, as in stage 05. We use these for background, not for a claimed generation theorem.

## 1. Finite coefficient depth for a weight jet

Put r=m+floor(log_p j). For j=1 this is simply r=m. Then p^r>j, and for each 1<=k<=j,

v_p(binomial(p^r,k))=r-v_p(k)>=m.

Indeed binomial(p^r,k)=(p^r/k)*binomial(p^r-1,k-1), and the last binomial is a p-adic unit (reduce the polynomial (1+X)^(p^r-1) modulo p). Consequently

(1+s)^(p^r)=1 in R[s]/(s^(j+1)).

There is thus a well-defined finite group-ring specialization from the cyclic group of order p^r to the truncated weight representation, sending its generator to 1+s. The residue eta(g) mod p^r suffices to compute every coefficient binomial(eta(g),k) mod q for k<=j; this follows from the same cyclic relation or Vandermonde's identity.

This bound is sufficient, not asserted optimal for a particular input. It guarantees precision in the weight variable; it does not assert a bound on the degree of a splitting field of a Sha torsor.

## 2. Recover the derivative from an actual finite ray-class unit

Choose a finite ray-class field J/K in the tower used to define the elliptic-unit Euler system, sufficiently large that it contains D_r and K(E[p^m]). The CM ray-class description of the division field and the inclusion of the anticyclotomic tower in the ray-class tower allow this choice; no minimal ray conductor is claimed. Use a fixed auxiliary ideal a prime to the appropriate conductor and p, and let epsilon_J in O_J^* denote the actual finite-layer elliptic unit of its norm-compatible Euler system. Equivalently, use its compatible p-adic completion and reduction modulo q. The unit is defined with the norms and conductor factors in Agboola–Howard §2.3. It is not an arbitrarily chosen unit, nor do we identify it with an unnormalized theta value at an arbitrary torsion point.

Write G=Gal(J/K), H=G_J, and choose compatible generators of T/q and mu_q so that the twisting identification
T = Z_p(1) tensor rho_bar^(-1)
identifies their bases on H. The finite twist is well-defined because rho_bar is trivial modulo q on H. By the definition of the twisted Euler system (Proposition 2.3.1), reduction of its J-layer class is the ordinary multiplicative Kummer class of epsilon_J in this identification. More explicitly, twisting the norm-compatible system in Iwasawa cohomology tensors by rho_bar^(-1); after reduction modulo q and specialization to a field on which this character is trivial, that twist is the fixed coefficient identification just described. It commutes with the finite coefficient projection. This is the finite-layer compatibility used here, not a division of a norm by [J:K].

Use finite Shapiro: the J-layer class corresponds to a cocycle U:G_K -> (T/q) tensor_R R[G] with G_K action on the group ring by left multiplication and on T/q by rho. On H the action is trivial. The projection of U|_H to its identity coefficient is the class d_epsilon of epsilon_J, expressed additively using the chosen generator of mu_q. This is the usual coefficient-at-identity convention for Shapiro; using the inverse action would change all corresponding signs.

For h in H and sigma in G, choose any lift sigma_tilde in G_K. Since H is normal and acts trivially, the cocycle identity gives

U(sigma_tilde^(-1) h sigma_tilde) = sigma_tilde^(-1) U(h).

Taking the identity coefficient gives

U(h)_sigma = rho(sigma) d_epsilon(sigma_tilde^(-1) h sigma_tilde).

Conjugating a multiplicative Kummer class has the cyclotomic factor:

d_(sigma epsilon)(h) = chi_cyc(sigma) d_epsilon(sigma_tilde^(-1) h sigma_tilde).

It follows that

U(h)_sigma = rho_bar(sigma)^(-1) d_(sigma epsilon)(h).

The expressions are independent of the lift since H acts trivially on the coefficients and d_epsilon is a homomorphism on H.

The group-ring specialization sigma -> (1+s)^eta(sigma) first projects to the anti-cyclotomic finite layer D_r, by Shapiro and corestriction, and then to R[s]/(s^(j+1)). These are precisely the coefficient projections of the fixed twisted Iwasawa class. Thus the coefficient of s^k of the restricted jet is

sum_(sigma in G) binomial(eta(sigma),k) rho_bar(sigma)^(-1) d_(sigma epsilon)(h).

By stage 04, normalizing the original cocycle by a coboundary makes all coefficients of degrees <j zero, and its coefficient of s^j is an integral representative D_j of the primitive specialization. Restriction to H removes the entire coboundary, including all its weight coefficients: the action of rho_s(h) is 1 in the truncated ring since J contains both the required division field and D_r. We can therefore read the derivative directly from the preceding formula, with no division by p^m or by the field degree.

Define the explicit multiplicative moments in J^*/J^{*q}:

A_(k,m) = product_(sigma in G) sigma(epsilon_J) ^ [rho_bar(sigma)^(-1) binomial(eta(sigma),k)].

Exponents are in R, and any integer lifts give the same power class. This is a finite product of conjugates of an actual elliptic unit, with all character weights specified. The choice of Tate and root-of-unity bases fixes the harmless common component identification.

**Proposition (finite moment formula).** Under the stated divisibility hypothesis, A_(k,m)=1 for 0<=k<j, and under the multiplicative Kummer identification

res_(J/K)(D_j mod q) = delta_q(A_(j,m)).

Here delta_q is the classical multiplicative connecting homomorphism, identified with the chosen CM component over J. Proof: the preceding coefficient calculation, linearity of Kummer, and the injectivity of Kummer on J^*/J^{*q}. All lower coefficients of the normalized jet vanish; therefore their multiplicative classes are trivial. The coefficient of degree j gives the displayed formula.

In particular for the minimal case j=1:

A_(1,m) = product_sigma sigma(epsilon_J) ^ [eta(sigma) rho_bar(sigma)^(-1)],

and the twisted norm A_(0,m) is a q-th power in J. This is an actual formula in finite-layer units, not merely the statement that some radical exists by Hilbert 90. Its evaluation still requires the real elliptic unit, the twisting character and its finite layer.

## 3. Equivariance and independence of enlarging the ray field

Reindex the product by tau*sigma for tau in G. The binomial identity
binomial(a-b,k)=sum_(l=0)^k binomial(-b,k-l)binomial(a,l)
and character multiplicativity give in multiplicative power classes

tau A_(k,m) = product_(l=0)^k A_(l,m) ^ [rho_bar(tau) binomial(-eta(tau),k-l)].

All binomial coefficients are well-defined at the stated finite depth by §1. When the lower moments vanish, tau A_(j,m)=A_(j,m)^rho_bar(tau). This is exactly the complementary character required by multiplicative Kummer: its homomorphism to mu_q has cyclotomic action, whereas the intended CM representation has character rho=chi_cyc/rho_bar. This checks both the inverse character weight and the translation sign in the formula.

Let J'/J be a larger finite layer of the SAME norm-compatible unit system, with characters and eta mod p^r factoring through G. Replace epsilon_J by Norm_(J'/J)(epsilon_J'). On expanding that norm in the displayed product, the exponent of each lift of sigma is exactly the exponent assigned to sigma; the binomial and character factors are unchanged on cosets. Hence the moment computed from J' equals the restriction of the moment computed from J. This statement concerns actual norm-compatible layers and compatible bases. No norm compatibility for unrelated choices of auxiliary ideal or arbitrary elliptic units is assumed.

At level m, restriction from K to J is injective on H^1(K,T/q) by the same direct Sah-lemma argument as stage 05: G is abelian, and the action contains an element with rho-1 invertible modulo p. This is true even when the degree of J has large p-part. The finite moment identity can therefore be compared with the Kummer class of points defined over K without losing precision.

## 4. The exact missing Weil-function identity

Let P_1,...,P_h be global points of E(K). For the pi^m-isogeny use a dual torsion generator of order q and the standard normalized descent function f_m with divisor q(T_dual)-q(O). The normalization is chosen compatibly with the isogeny Weil pairing; equivalently evaluate on degree-zero divisors with support disjoint from the function's divisor. With this choice write B_(i,m) for the corresponding multiplicative class of the projected Kummer image of P_i in J^*/J^{*q}. For instance the degree-zero evaluation definition makes multiplying f_m by a constant harmless. Changing the generator or the pairing convention must be done on both sides.

Then the exact finite comparison is

product_sigma sigma(epsilon_J) ^ [rho_bar(sigma)^(-1) binomial(eta(sigma),j)]
  = product_i B_(i,m)^a_(i,m)  in J^*/J^{*q}.

If it holds at arbitrarily large m for one fixed finite set of global points, or holds after raising the left side to a fixed bounded p-power, compactness of the coefficient module and lossless restriction imply that D_j lies in their Q_p-linear Kummer span. Indeed, apply stage 05 at each precision and extract a convergent subsequence of the coefficient vectors. Equality in the inverse limit follows from equality at every finite reduction. More generally one can use the relative-degree criterion of stage 05 for a full generating set. In particular when the hypotheses of Castella's theorem apply, a nonzero fine class so realized, together with a known nontorsion rational point, yields rank two, after CM conjugation and descent to Q.

The equality is NOT derived from the norm identity, the complementary-character transformation law, or the compatibility in J. Those identities hold for the left-hand side whether or not its Selmer class has global-point origin. A proof of the displayed comparison is the remaining substantive arithmetic problem.

## 5. A torsion-evaluation obstruction

The elliptic units in §2.3 themselves are constructed using special values of elliptic functions at torsion points of CM elliptic curves. This invites an apparently simple comparison: replace the weighted product by ordinary isogeny Weil-function evaluations at torsion points. The following lemma shows why that cannot give a nonzero descended class.

**Lemma.** Let J/K be as above. If a class z in H^1(K,T/q) restricts to the projected Kummer class of a torsion point of E(J), then z=0. The conclusion also holds for a finite sum of such classes with coefficients in R.

Proof. The natural G-action fixes the restricted class, because it descends from K. The projected isogeny Kummer map is injective on E(J)/pi^m E(J), and is G-equivariant. Thus the corresponding torsion point class modulo pi^m is G-invariant. Its image is supported in the pi-primary torsion subgroup: all prime-to-pi torsion is divisible by pi^m inside E(J). On the finite pi-primary torsion subgroup, choose sigma in G with rho(sigma)-1 a p-adic unit modulo p (as in stage 05). Any lift of sigma acts on this subgroup by the CM character; its action minus the identity is invertible on every finite pi-primary quotient, also modulo pi^m. Consequently the invariant torsion point class is zero. Its Kummer image vanishes. Injectivity of restriction from K to J now gives z=0. A finite linear combination of torsion points is again torsion and satisfies the same argument. The torsion subgroup quotient injects into E(J)/pi^m E(J) because a point whose pi^m multiple is torsion is itself torsion.

For a nonzero integral D_j some reduction, and every sufficiently high reduction, is nonzero (the residual character is nontrivial, H^0 on these modules vanishes, and integral cohomology is p-adically separated). Hence its multiplicative moment A_(j,m) cannot equal a product of the normalized isogeny Kummer evaluations of torsion points of E(J) at sufficiently large m. In particular if epsilon_J itself, under the twisting identification, were a projected Kummer class of such a torsion point, every weighted conjugate sum would also be the Kummer class of a torsion point: the rho_bar^(-1) weight cancels the cyclotomic factor exactly as in §2, leaving the ordinary G-action on the CM Kummer group. This would contradict nonzero D_j for all sufficiently large m.

This does not say that ordinary elliptic units have no relation to torsion functions. Their defining theta values and the normalized Weil-function evaluation map for a global point are different constructions. The lemma rules out identifying them as point Kummer classes merely because they both involve torsion. It leaves open genuinely non-torsion divisor constructions or p-adic linear combinations of global points.

## 6. Executed finite-algebra controls and next step

The companion theory-stage06-check.mjs checks the cyclic relation, binomial periodicity and Vandermonde translation, inverse-character equivariance, the factorization of the weighted moment into cosets (including alternative lift choices), and compatibility of its coefficients with an extra norm layer on which the characters are trivial. The tests use small explicit finite cyclic product groups and coefficient rings, not actual number fields. They include j=1 and j>=p, where the naive depth r=m is insufficient in general. 44,150 counted coefficient comparisons passed in the isolated JavaScript execution. A handful of auxiliary assertions are also executed. The standalone Node CLI was assembled from these same functions, not separately executed on the user's Mac.

Replay: node bsd/theory-stage06-check.mjs

The next constructive task is to implement the actual CM ray-field unit at one controlled split prime and one previously certified rank-two curve (as a regression control, not a new curve census), evaluate its weighted moment, and independently compare against the normalized isogeny Weil functions of the known global points. Select the auxiliary ideal and verify the lower moments and nonzero derivative rather than assume minimality. Then identify which arithmetic ingredient of that comparison could be established without a known second point. Actual ray-class field arithmetic, unit evaluation, and the global comparison are not yet executed. In particular the 44,150 tests do not test the value of an actual elliptic unit or prove the displayed Weil identity.

All mathematical deductions above are written proofs from stated inputs, not machine-formalized proofs or a claim of new published mathematics. The old computational stages remain unchanged.
