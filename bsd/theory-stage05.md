# BSD theory stage 05 — lossless CM Kummer descent, relative field degree, and the ideal-class comparison

## Scope

Continue theory-stage04.md. No search of additional curves. This stage supplies exact criteria in a fixed Tate representation and separates what can be proved by elementary Galois cohomology from the missing arithmetic comparison. It does NOT prove global-point origin, the rank-two converse, or general BSD. No claim of originality in the mathematical literature is made.

Use E=E_n/Q, K=Q(i), and a good split prime p>=5, p not dividing 2n. Write p=pi*pi_bar in Z[i]. The endomorphisms are defined over K. The full Tate module splits into rank-one Z_p CM components; choose the component T=T_pi and V=T tensor Q_p. Multiplication by pi and p differ by a unit on T, so the p-adic and pi-adic filtrations agree. For simplicity we identify T/p^m T with the corresponding direct summand M_m of E[p^m]. All statements about D below concern the integral representative of the chosen CM component of the rational generalized Kato class; allow one fixed nonzero scaling and use the conjugate component for descent to Q. In the first-derivative setting of stage 04 this is the class [D_1], assuming the hypotheses there, including minimal anticyclotomic order and a minimally divisible elliptic-unit generator. More generally the same arguments apply to D_j. The existence of those arithmetic inputs has not been newly established.

References: Castella, https://arxiv.org/abs/2204.09608; classical Kummer theory, Bashmakov, https://doi.org/10.1070/RM1972v027n06ABEH001392 and Lombardo–Tronto, https://doi.org/10.1093/imrn/rnab216 (background on division fields and Kummer extension degrees); Sah's lemma (also prove the relevant degree-one case below), https://jtnb.centre-mersenne.org/item/JTNB_2003__15_1_11_0.pdf. For the class-group approach to fine Selmer groups in CM towers see Lim–Sujatha, *On the Structure of Fine Selmer Groups and Selmer Groups of CM Elliptic Curves* (2020), and Lim–Wang–Yan, *Fine Selmer groups of CM elliptic curves*, https://doi.org/10.1016/j.jnt.2025.05.012. The latter abstract and introductory material were checked; no deep fine-Selmer conjecture from that paper is assumed. The deductions below include their proofs and do not require a general Kummer open-image theorem.

## 1. Restrict to the torsion field without a norm denominator

Let F_m=K(E[p^m]), G_m=Gal(F_m/K), and H_m=G_(F_m). The action of G_m on M_m is a character rho_m with values in (Z/p^m)^*. Since all CM endomorphisms are defined over K, G_m is abelian (the image lies in the units of the split CM endomorphism ring). The character has nontrivial reduction mod p: at the prime where the constituent is connected, inertia acts through the ordinary CM height-one character, nontrivial mod p; alternatively stage 04 proved absence of local p-torsion for this family at good split p. Thus some sigma in G_m has rho_m(sigma)-1 a unit.

If a:G_m->M_m is a 1-cocycle, comparing a(sigma*g) with a(g*sigma) gives

(rho_m(sigma)-1)a(g) = (rho_m(g)-1)a(sigma).

Dividing by the unit shows a is a coboundary. This is Sah's lemma in the required case. Inflation–restriction therefore gives an injective restriction map

H^1(K,M_m) -> H^1(F_m,M_m) = Hom_cont(H_m,M_m).

The last identification uses trivial action. A coboundary restricts to zero on H_m, so the restricted character of a class is independent of its cocycle representative. This is a LOSSLESS comparison: equality on H_m implies equality over K modulo p^m, without multiplication by the possibly very p-divisible degree [F_m:K]. The same argument for F_infty=union F_m and continuous cohomology with V works, because the CM character has a central element whose difference from 1 is invertible. One may alternatively deduce injection for integral classes by applying all finite-level injections and p-adic separation (the inverse-limit H^0 obstruction vanishes since the global residual character is nontrivial).

This does not say that the restriction of an arbitrary class is the Kummer class of a global point over K, nor that equality with a point over F_m suffices. The Kummer class on the comparison side must itself descend as the Kummer class of a global point over the original field.

## 2. Exact finite field-degree formula

Let z_m in H^1(K,M_m) be the reduction of an integral CM class z, and let B be any finite list of points P_1,...,P_r in E(K). Denote by w_i their projected p^m-Kummer classes. On H_m, identify M_m with R=Z/p^m and put w=(w_1,...,w_r), d=res(z_m). Let L_m(B) be the fixed field of ker(w) over F_m, and let L_m(B,z) be the fixed field of ker(w) intersect ker(d). These fields are finite abelian extensions of F_m, Galois over K because the restrictions transform equivariantly under G_m. L_m(B) is obtained from the pi^m-division points of the P_i (equivalently, the pi-component of p^m division, up to a unit). To see the latter, if Q is a p^m-division of P, then pi_bar^m Q is a pi^m-division of P, and multiplication by pi_bar^m kills the other torsion component and is a unit on the chosen one. The field defined by the cocycle does not depend on which division point was chosen, since F_m contains all the required torsion.

**Proposition.** The exact degree of the relative extension satisfies

[L_m(B,z):L_m(B)] = ord(z_m mod <w_1,...,w_r>_R).

The order of zero in the quotient is taken as 1.

Proof. The group on the left identifies with d(ker w), a subgroup of the cyclic group R. Thus it has order p^a, where p^a is the least p-power annihilating d on ker w. For any k, p^k d annihilates ker w if and only if it factors through the image A=w(H_m) subset R^r as an additive (hence R-linear) map A->R.

Every such map extends to R^r. To prove this, lift A to a sublattice of Z^r containing p^m Z^r and use Smith normal form. In a suitable basis A is generated by p^(e_i) e_i with 0<=e_i<=m. The image of each such generator is killed by p^(m-e_i), hence is in p^(e_i) R; choose a coefficient for the corresponding coordinate by lifting after division by p^(e_i). This defines the required extension, also when a generator is zero. Consequently p^k d annihilates ker w precisely when it is a linear combination of w_i on H_m. By §1 this equality holds on K. The least such p-power is the quotient order, proving the proposition.

Neither primitivity nor independence of the P_i is needed in this finite formula. If B generates the full p-adic Mordell–Weil component, then the projected Kummer exact sequence identifies this quotient order, for a Selmer class, with the order of its image xi_m in the chosen component of Sha(E/K)[p^m].

For compatible integral Selmer classes z=(z_m), let tau=(xi_m) in the corresponding Tate module of Sha. If tau=0, the relative extension degree for the full group B is 1 at every m. If tau!=0, let h+1 be the first index at which xi is nonzero. Exact compatibility gives

[L_m(B,z):L_m(B)] = p^max(0,m-h).

Indeed the first nonzero xi has exact order p and each subsequent lift increases its order by a factor p. Hence bounded relative degrees, or even limsup(m-v_p(relative degree))=infinity, characterize rational origin. Unlike the splitting-field criterion in stage 02, this criterion measures degrees RELATIVE to the global Kummer division field. The initial extension F_m causes no loss. The cost is that the full global Kummer subgroup must actually be identified or its generation proved.

For an arbitrary fixed finite subgroup of generators B the same formula computes the obstruction relative to their span. Its bounded-degree condition implies membership in the Q_p-span of those generators: after multiplying by a common bounded p-power, at infinitely many precisions the class lies in their integral span, and compactness of the finite product Z_p^r gives compatible limiting coefficients. Equality of reductions for all levels implies equality in H^1(K,T). This is not a procedure for finding unknown global generators.

## 3. Why one known point is provably insufficient

Assume the rank-two Selmer dimension and nonzero fine Kato class as in stages 02–04, with one nontorsion rational point P. Then P's Kummer class and the fine class z are independent in rational Selmer cohomology: the former has nonzero local logarithm and the latter has zero local restriction. This independence also holds for their projected CM components over K, by the induction/Shapiro identification and complex conjugation. Thus their restricted characters on G_(F_infty) are independent over Q_p by §1.

The joint character image on G_(F_infty) is a closed Z_p-submodule of Z_p^2 (choose integral representatives). It has rank two because a proper Q_p-linear span would give a nonzero relation of the two characters. Therefore it contains p^h Z_p^2 for some fixed h. Since G_(F_infty) is a subgroup of H_m, this gives, for m>=h,

p^(m-h) <= [L_m({P},z):L_m({P})] <= p^m.

In particular the relative degree has asymptotic logarithmic slope 1 even if Sha is finite and a second independent rational point exists. The slope against one known point establishes only independence from that point, not non-rational origin. It cannot certify BSD or disprove it. The same warning applies to numerical tests of relative field growth against an incomplete Mordell–Weil group.

One may also express the relative degree through Chebotarev: among good primes of K splitting completely in L_m(B), the conditional density of primes splitting completely in L_m(B,z) is the inverse relative degree. This gives a finite-level comparison test, not a way of obtaining the missing global points. No such densities or actual number fields were computed here.

## 4. Fine class as a class-group character with bounded initial normalization

The rational fine class z has zero restriction at both p-adic places of K. At places not dividing p the rational finite local condition is zero, since the local elliptic curve group has an open pro-residue-characteristic subgroup and its p-adic completion is finite. Thus every rational local restriction of z is zero.

Choose an integral lift and multiply by a fixed p-power if necessary so that its reductions lie in the usual projected Selmer groups. Here is why the extra multiplier needed for the following argument is independent of m. At each of the finitely many bad and p-adic places, the rationally zero restriction of an integral cocycle is a coboundary of an element of V; clear the finitely many denominators simultaneously. At the other good places v not dividing p, inertia acts trivially on T, and the rationally zero restriction is a coboundary which is already zero on inertia. At such good places the integral unramified condition agrees with the local Kummer condition for the p-adic completion of E(K_v), by good reduction. These observations also justify the integral Selmer lift after scaling. Scaling by a nonzero fixed p-power does not change rational origin.

For the resulting z, the restriction of its reduction to G_(F_m) vanishes on inertia everywhere and on decomposition groups at every prime above p and the bad primes. At the finitely many specified places the restriction of an integral coboundary is zero modulo p^m because the module action is trivial over F_m; at the other places use the good-prime inertia argument. Thus the finite cyclic extension cut out by d=res(z_m) over F_m is unramified at all finite places and completely split at the specified places. The base is totally imaginary. Global class field theory identifies d with an R-valued homomorphism on the ideal class group of F_m modulo the classes of primes above those specified places.

For sigma in G_m, equivariance follows directly from the cocycle rule:

d(sigma h sigma^(-1)) = rho_m(sigma) d(h), h in H_m.

It is independent of the lift of sigma, since d is an additive character. Hence the relevant class-group quotient carries the indicated CM character. This is a concrete integral class-field realization of the fine class, after the fixed normalization, not merely a local regulator scalar. No class groups, characters, or explicit field generators have yet been computed for an actual elliptic-unit derivative.

Do not attempt to prove that all these characters vanish or that the whole relevant class group has bounded p-exponent in order to prove global origin. Nonzero fine classes of genuine rank-two curves also yield growing nontrivial unramified characters. The required comparison is with the unramified characters that arise from global Kummer combinations. Character equivariance, unramifiedness, and an Euler-system relation alone do not prove that comparison.

## 5. Multiplicative form of the remaining geometric identity

Because F_m contains all p^m torsion it contains mu_(p^m). Pair M_m with a generator of the dual isogeny kernel using the isogeny Weil pairing. This identifies res(z_m) with a classical multiplicative Kummer class alpha_m in F_m^*/F_m^{*p^m} by Hilbert 90. For the projected Kummer classes of global P_i, the corresponding multiplicative classes beta_(i,m) are values of normalized Weil functions for the dual torsion points (up to the fixed invertible component identification). One precise convention is to use the pi^m-isogeny pairing and normalize the functions so that pullback under the isogeny is a p^m-th power. If P_i lies on the support of a chosen function, evaluate on a degree-zero divisor disjoint from that support representing the same point. This is the standard isogeny descent evaluation; the normalization is necessary, because multiplication of a function by an arbitrary constant can change its power class.

With the same pairing and normalization throughout, the desired comparison at precision m is exactly

alpha_m in < beta_(1,m),...,beta_(r,m) > in F_m^*/F_m^{*p^m}.

By §1 this multiplicative identity descends to K with no degree denominator. By §2 its failure to bounded p-power defect measures the precise order of the quotient class. If using the first jet D_1 from stage 04, alpha_m is obtained by taking the finite-weight normalized cocycle, restricting it to F_m, and using the Weil pairing and Hilbert 90. Merely specifying that construction abstractly does not compute alpha_m or express it in the subgroup of Weil-function values. The identity requires a new arithmetic input. In particular alpha_m is not assumed to be the value of an ordinary untwisted elliptic unit, or a root of a unit that has been shown to evaluate at a global point.

For the isogeny descent functions see the Weil-function discussion in Elkies, Math 223 (2024), https://abel.math.harvard.edu/~elkies/M223.24/index.html, and the classical isogeny descent evaluation formula.

Under the earlier CM and localization hypotheses, if z has global-point origin over K, complex conjugation gives origin of the conjugate CM component of res(kappa_p); together these imply global origin of res(kappa_p) in the full Tate representation. Corestriction to Q and division by 2 then give kappa_p in E(Q) tensor Q_p. Combined with the known P and dim Sel=2 this gives algebraic rank exactly 2. None of those implications assumes Sha finiteness. But the new multiplicative identity or degree bound itself remains unproved. If the full complex rank assertion or leading-term formula is sought, there are additional analytic and arithmetic conditions.

## 6. Executed finite-algebra controls and next step

The companion theory-stage05-check.mjs exhaustively checked the finite-group identity of §2 on every subgroup specified by a pair of generating vectors in the following ambient modules: (Z/4)^2 (256 pairs), (Z/3)^3 (729 pairs), (Z/9)^2 (6561 pairs). For each pair it explicitly enumerates the joint image, computes the order of the last coordinate on the kernel of the first coordinates, and independently searches the smallest annihilating power whose last-coordinate map is a combination of the first coordinates. A further 12 checks for p=3,5,7 and m=3 verify the model degree p^(m-h) for h=0,1,2,3. All 7546 generator-pair comparisons and 12 slope controls passed in isolated JavaScript. These are finite linear-algebra regression tests, not computations of actual Kato classes, elliptic units, class fields, or rational points; the standalone Node CLI was assembled but not separately run.

Replay: node bsd/theory-stage05-check.mjs

Next theoretical test: find an arithmetic comparison map between the actual twisted elliptic-unit jet defining alpha_m and Weil-function evaluations of global points, or prove a uniform relative-degree bound by an independently justified geometric generation theorem. Work in the precise CM character of the unramified class-group quotient; keep the global-point evaluation subgroup distinct from the full quotient. A construction proving the required comparison without already knowing the full Mordell–Weil group would be substantive progress. We have not proved such generation, nor obtained any new rank equality for the infinite family.

The prior partial Stage 50 analytic batch added by parallel work is preserved and not counted here. The proofs are written mathematical arguments, not machine-formalized proofs.
