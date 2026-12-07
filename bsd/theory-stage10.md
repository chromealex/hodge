# BSD theory stage 10 — geometric Euler-characteristic descent and a primitive-pole obstruction

## Scope and dependencies

Continue theory-stage09.md. No further numerical census, no increased-precision computation of actual elliptic units, and no new rational point. Retain the even-sign CM setting E=E_n/Q, K=Q(i), and a good split p>=5, with the hypotheses of the preceding stages when z is identified with the primitive elliptic-unit direction of a nonzero generalized Kato class. The conditional goal is the algebraic rank-two converse in that setting, not a proof of all BSD.

This note proves a geometric sufficient condition using maps to twisted isogeny covers, including an Euler-characteristic version for proper varieties. It also rules out two concrete ways of attempting to construct those maps. These deductions use ordinary Kummer theory, algebraic curves and the bounded capitulation result of stage 09. They are not claims of mathematical research priority.

References checked:
- Agboola–Howard, Ann. Inst. Fourier 56 (2006), 1001–1048, DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf, printed p. 1022 (Theta function and norm compatibility, visually verified), and the even-sign bounded Selmer rank theorem used in stage 09.
- Miller–Stoll, Explicit isogeny descent on elliptic curves, Math. Comp. 82 (2013), 513–529, https://arxiv.org/abs/1010.3334; Cremona–Fisher–O'Neil–Simon–Stoll, Explicit n-descent on elliptic curves III, https://www.mathe2.uni-bayreuth.de/stoll/papers/Explicit-Descent-III.pdf, for the standard Kummer/cover interpretation. No general rank theorem is imported from these papers.
- W. Stein, Genus one curves, https://www.wstein.org/research/node14.html (canonical divisor and index).
- Stacks Project, Algebraic Curves, Lemma 53.5.2, https://stacks.math.columbia.edu/tag/0BS6 (Riemann–Roch on a smooth proper curve).

## 1. The actual genus-one cover is the geometric comparison object

Write p=pi*pi_bar in Z[i], fix the CM component T_pi, and let q=p^m. Use the usual identification of the reduction of T_pi with E[pi^m] (multiplication by pi and p differ by a unit on the chosen summand). Write z_m for the resulting finite integral class in H^1(K,E[pi^m]) obtained from the primitive bottom class z. Its image in H^1(K,E) is xi_m, the corresponding projected Sha obstruction. Any unit choices in the identifications are to be used consistently; the order of the obstruction is unchanged.

Twist the isogeny [pi^m]:E->E by the translation cocycle z_m. This gives a smooth projective geometrically integral genus-one curve C_m with a map beta_m:C_m->E, geometrically the original isogeny, and with underlying E-torsor class xi_m (choose the sign convention for the twist accordingly).

For every number field F/K,

C_m(F) != empty  iff  res_(F/K) xi_m = 0.

More precisely, if x in C_m(F) then the isogeny Kummer class of beta_m(x) equals res_(F/K) z_m. This follows by twisting the fiber of the isogeny, or directly from the cocycle of a preimage. Conversely if P in E(F) has this Kummer class then the twisted fiber over P has an F-point. These are geometric formulations of the exact Kummer sequence, not a new way to solve the cover.

Over a ray-class field J_m containing the division field and the relevant unit jet depth, use the fixed pairing of stage 06, a generator Tdual of E[pi_bar^m], and a descent function f_m with

div(f_m) = q(Tdual) - q(O).

Normalize the descent function using the isogeny Kummer pairing, as in stages 05–06. Over J_m the multiplicative class A_(j,m) of the actual weighted unit moment represents res(z_m). The isogeny cover has a birational model

Y^q = f_m(X)/A_(j,m)

with this convention (or the inverse convention simultaneously on the pairing and the class). Here X is a point on E, not an affine x-coordinate alone; take the smooth projective normalization, including the fibers over the divisor of f_m. Changing the representative of A_(j,m) by a q-th power merely rescales Y. Standard isogeny descent identifies this model with the twist of the isogeny. One can also see the genus statement directly: the divisor of f_m is a multiple of q, so the cover is unramified in characteristic zero; f_m is not a p-th power over the algebraic closure, because otherwise the divisor (q/p)(Tdual-O) would be principal, contradicting exact order q. Thus the radical extension has geometric degree q and Riemann–Hurwitz gives genus one.

We have specified the cover whose points would solve the comparison. We have not constructed an F-point or its algebraic coordinates on a cover of an unresolved curve.

## 2. Zero cycles and Euler characteristics replace individual points

**Proposition.** Suppose a proper F-scheme X admits an F-morphism h:X->C_m. Let B be a coherent sheaf on X defined over F, and put d=chi(X,B), the alternating sum of dimensions of coherent cohomology. If d!=0, then

d * res_(F/K) xi_m = 0.

Moreover there exists an actual point R in E(F) whose projected finite isogeny Kummer class is d * res_(F/K) z_m. This does not require the Mordell–Weil generators over F.

Proof. First consider any F-rational divisor D on C_m, of degree d. Write it as an integer combination of closed points, permitting negative coefficients. At a closed point x the Kummer class of beta_m(x) over its residue field is the restricted class z_m. Taking the trace of beta_m(x) to F and using corestriction of the Kummer sequence gives the residue-field degree times res z_m. Sum with the divisor coefficients. Thus the point

R = sum_x n_x Trace_(F(x)/F)(beta_m(x))

is in E(F) and delta(R)=d res z_m. Equivalently R is the degree-zero divisor class of beta_(m,*)(D)-d(O) on E. In particular d annihilates the image in H^1(F,E).

It remains to construct such a divisor of degree chi(X,B). By properness the derived direct image Rh_*B has bounded coherent cohomology on C_m; since C_m is a smooth curve, it is perfect. Its determinant is an actual line bundle L over F (not merely a geometrically Galois-invariant divisor class). Riemann–Roch on the genus-one curve gives chi(C_m,V)=deg(det V) for each vector bundle V. The same holds for a coherent sheaf with its torsion contribution included in the determinant; a skyscraper sheaf of length e at a closed point of degree l contributes el to both sides. By additivity it holds for a bounded perfect complex. The Leray Euler characteristic identity therefore gives

deg L = chi(C_m,Rh_*B) = chi(X,B) = d.

A line bundle on a smooth integral curve has a rational section over its function field, giving a divisor defined over F with its degree. Apply the first part to that divisor. This proves both conclusions. No actual point of X over F or positive-degree effective cycle of a prescribed degree has been assumed. If desired use the determinant of the individual coherent direct images with alternating signs, which gives the same argument without derived notation.

In the special case of a smooth projective geometrically integral curve X of genus g, take B=O_X. Then d=1-g. One can instead push forward its canonical divisor of degree 2g-2; for odd p these have the same p-adic valuation. A genus-one source with B=O_X gives d=0 and supplies no information. It can still help if one constructs a line bundle of degree having small p-valuation. A genus-zero source cannot map nonconstantly to a genus-one curve in characteristic zero; a constant F-map would already trivialize the torsor.

## 3. Apply bounded capitulation and the spectral criterion

Recall the stage-09 result: in the even-sign anticyclotomic tower D_r/K there is a fixed N such that any p-primary class in H^1(K,E) that becomes zero over any D_r is killed by p^N. This follows from bounded Mordell–Weil rank, stabilization, absence of p-primary torsion in the pro-p tower, and inflation–restriction. The constant N is independent of r and does not assume finiteness of Sha.

Consequently, if X_m and h_m:X_m->C_m are defined over D_{r(m)}, and d_m=chi(X_m,B_m)!=0 for a coherent sheaf B_m also defined there, the proposition gives

p^(N+v_p(d_m)) xi_m = 0.

If m-v_p(d_m) is unbounded above along the sequence of precisions, the compatible Tate-module obstruction is zero. Indeed a nonzero compatible obstruction has exact order p^(m-h) for a fixed h and all sufficiently large m. Thus:

**Geometric sufficient criterion.** In the anticyclotomic tower it suffices to construct the morphisms and sheaves above with nonzero Euler characteristic of bounded p-valuation, or more generally with unbounded precision gain m-v_p(chi(X_m,B_m)). A source curve of fixed genus g!=1 suffices. So does a varying genus provided m-v_p(g-1) is unbounded above. There is no growing field-degree penalty.

The contrapositive is informative: if the compatible obstruction were nonzero, every smooth projective source curve of genus g!=1 mapping to C_m over any D_r would have

v_p(g-1) >= m-h-N.

In particular for nonconstant maps with g>=2 the genus would be at least 1+p^(m-h-N) at high precision. This is a divisibility constraint, not just a lower bound on geometric degree.

For a map defined over J_m containing L_m=D_{r(m)}C_{s(m)} as in stage 09 with bounded v_p([J_m:L_m])<=c, use the point R_m produced by the determinant divisor. Put b_m=v_p(d_m) and remove the prime-to-p factor of d_m by multiplication by an integer inverse modulo p^m. After the fixed trace to L_m let t_m be the number of active transverse cyclotomic conductor levels of this resulting point, as defined in stage 09. Then the exact same spectral argument gives

p^(N+c+b_m+t_m) xi_m = 0.

Thus m-b_m-t_m unbounded above suffices. The advantage is that the input can be a map and a coherent sheaf, rather than a known global point: the determinant produces the appropriate point to which the spectral test applies. We do NOT know that the actual diagonal-cycle geometry yields such a map with a useful Euler characteristic or controlled conductor support.

## 4. First obstruction: simple base change preserves the critical loss

One might try to obtain X_m by pulling back the degree-q cover beta_m:C_m->E along a known morphism g:B->E from a fixed smooth projective curve B. Let X_m be the full fiber product B x_E C_m. This is finite étale of degree q over B, since beta_m is an isogeny cover in characteristic zero. It has the desired projection to C_m, but its coherent Euler characteristic cannot give a precision gain by this naive construction.

Indeed if geometrically connected its genus satisfies

g(X_m)-1 = q(g(B)-1)

by Riemann–Hurwitz. Without connectedness the same identity for chi(O) follows by summing over geometric components (or Riemann–Roch for the finite étale pushforward). More generally for a vector bundle V on B,

chi(X_m,g_pullback^* V) = q*chi(B,V).

To prove the latter use Riemann–Roch on each component, multiplication of bundle degrees by the cover degree, and multiplication of chi(O) by the étale degree. It also holds for coherent sheaves by additivity.

Therefore any such pulled-back nonzero Euler characteristic is divisible by p^m and does not satisfy §3. Choosing a lower-degree connected component defined over the desired field could help, but showing that such a component exists requires new arithmetic input. A geometrically connected component need not itself descend to that field. Nor is the formula a claim that every sheaf on the pullback is of pulled-back type. Finding a new determinant line bundle of subcritical degree, rather than merely pulling back a known bundle, remains a possible route.

## 5. Second obstruction: the weighted Theta product is not an ordinary descent function in a variable elliptic point

This addresses a more specific attempted geometric identity on the E_34 control of stages 07–08. It is an obstruction to an identity of RATIONAL FUNCTIONS; it does not contradict the previously compared values at torsion points.

For p=5, q=5^m, M=680q, and auxiliary ideal (3), set

Theta_3(T) = Delta^8 / psi_3(x(T))^12,
Delta=64*34^6,
psi_3(x)=3*x^4-6*34^2*x^2-34^4.

As in stage 07, this is the normalized auxiliary theta function: the product over the eight nonzero 3-torsion points gives (psi_3/3)^2, and the lattice-discriminant ratio cancels the 3^12 factor. Directly its divisor in characteristic zero is

div(Theta_3)=96(O)-12*sum_(U in E[3], U!=O)(U).

Each root of psi_3 is the x-coordinate of a pair of distinct nonzero 3-torsion points; the zeros at those points are simple, while psi_3 has pole order 8 at O. These facts give the stated divisor, independently of the scalar normalization.

Let the primary Gaussian representatives alpha=a+bi be those of stages 07–08, with 0<=a,b<M, a odd, a+b=1 mod 4, and Norm(alpha) prime to 5 and 17. Define

W_q(T) = product_alpha Theta_3([alpha]T)^w_alpha,
w_alpha = eta(alpha)*rho_bar(alpha)^(-1) mod q,

with any integer lifts of the weights. This rational function in T is defined over K; the actual conjugate-unit moment is its evaluation at the oriented primitive M-division generator P0, with the convention of those stages. Weights can be changed by q-multiples without affecting the function's q-power class. The evaluation is well-defined at P0 because the selected residues are invertible modulo M and M is prime to 3. We ask whether W_q(T) can be IDENTICALLY represented by ordinary isogeny descent functions evaluated on algebraic maps of the same variable T.

**Primitive-pole lemma.** Let S be any finite list of pairwise nonassociate nonzero Gaussian integers alpha, and let the integer weights w_alpha not all be divisible by 5. Then the divisor of product Theta_3([alpha]T)^w_alpha has a coefficient not divisible by 5.

Proof. Choose alpha of maximal norm among the weights not divisible by 5. Over the algebraic closure choose a point U with exact O_K-annihilator (3 alpha); this exists because E[3 alpha] is free of rank one over O_K/(3 alpha), as follows from the complex lattice with CM by Z[i]. Then [alpha]U is nonzero 3-torsion. Each isogeny [beta] is étale, so the valuation of its pulled-back theta at U is either 0, -12, or 96. It is nonzero only if [3 beta]U=0, which implies alpha divides beta in Z[i]. If beta is not associate to alpha and has weight prime to 5, then Norm(beta)>=2 Norm(alpha), contrary to maximality. All other terms with weight divisible by 5 contribute zero modulo 5. The selected term contributes -12*w_alpha, nonzero modulo 5. This proves the lemma.

The proof works with p>=5 in place of 5 whenever the same auxiliary theta construction is allowed; here we apply it to the explicitly defined p=5 control weights.

There is an especially simple witness for the actual residue-box convention for every m>=1, not just the two previously computed levels:

alpha_m=(M-1)+(M-6)i.

This is primary, and its norm is prime to 85. Indeed M is divisible by 8, 5 and 17, so a+b=1 mod 4, Norm(alpha)=2 mod 5 and 3 mod 17. The quadratic twist factor chi_136(Norm(alpha)) is +1: the norm is 5 mod 8 and 3 is a nonsquare mod 17, so both quadratic factors are -1. On the chosen branch i=2 mod 5, rho_bar(alpha)=1 mod 5. At i=7 mod 25 the fourth powers of a+ib and a-ib are 1 and 11 modulo 25 respectively, hence eta(alpha)=3 mod 5. The higher exponent is the base-6 discrete logarithm of their fourth-power quotient modulo 5q, as in stage 08; reducing it modulo 5 gives the same 3. Thus w_alpha=3 mod 5.

Also 2 Norm(alpha_m) > 2(M-1)^2, an upper bound for the norms of ALL representatives, since M>=3400. There are no other associates in the representative list. Therefore no other representative can be a Gaussian multiple of alpha_m, even with weight divisible by 5. At a point U of exact annihilator (3 alpha_m) the valuation of W_q is exactly -12*w_alpha for the chosen lifts, and is prime to 5.

**Rational-function no-go result.** There do not exist nonconstant rational maps phi_k:E->E, constants c!=0, integers e_k, and a rational function H!=0 over the algebraic closure such that

W_q = c * H^q * product_k (f_m o phi_k)^e_k

as rational functions in T, where each f_m is an ordinary q-isogeny descent function with divisor divisible by q. Constant evaluations that are defined and nonzero only alter c and do not help. Every term on the right has divisor divisible by q, including the pullbacks via the morphisms phi_k (rational maps between these smooth projective curves extend). The primitive pole on the left contradicts this already modulo 5.

This excludes the strategy of replacing the torsion generator by a free elliptic variable and seeking an unramified Weil-function identity in the function field using the same weighted product. It does NOT exclude identities on the finite torsion scheme, a different function agreeing there, or identities on auxiliary varieties that are not maps from the original elliptic parameter curve.

More quantitatively suppose h:X->E is a nonconstant morphism of smooth projective curves over the algebraic closure and such a descent-function identity exists after pulling W_q back by h. At each point V of X above the primitive pole U, the valuation is e(V/U)*v_U(W_q). Divisibility by q of that coefficient forces q|e(V/U), since the latter valuation is prime to 5. Summing ramification indices in the fiber shows q|deg(h). If one instead uses the direct radical cover Y^q=W_q(T), it is totally ramified at U and has full degree q there. This is another critical-degree constraint, separate from the étale pullback in §4. It does NOT say that an arbitrary degree divisible by q over the variable curve implies a p-adically large field degree over the arithmetic base, nor that the genus of every such ramified source has p-valuation at least m. Those would require additional arguments.

## 6. Executed exact algebraic controls

The companion theory-stage10-check.mjs computes the actual selected Gaussian representative and anticyclotomic/complementary weights for five precisions q=5,25,125,625,3125, using exact BigInt arithmetic. It checks primary status, norm bound, the compatible Hensel lift of i, the logarithm in the finite cyclic principal-unit group and the primitive pole coefficient. It does not evaluate the full elliptic-unit orbit at the higher precisions.

Results for integer lifts 0<=w<q:

| q | a | b | eta | rho_bar | w | pole order |
|---:|---:|---:|---:|---:|---:|---:|
|5|3399|3394|3|1|3|-36|
|25|16999|16994|3|16|8|-96|
|125|84999|84994|28|91|58|-696|
|625|424999|424994|153|466|58|-696|
|3125|2124999|2124994|1403|2966|1308|-15696|

Every pole order is a 5-adic unit (i.e. not divisible by 5). The symbolic proof in §5 applies to every precision; these five checks verify the coordinate and weight implementation, not a finite inference of the theorem.

The script additionally checks the Gaussian annihilator/divisibility rule in small exact integer modules, the ramification divisibility arithmetic, and the étale genus formula in finite integer models: 14,040 + 8,480 + 128 = 22,648 counted comparisons, PASS. The five actual-box witness checks are additional to these counts. Execution was in isolated JavaScript before upload; the standalone Node CLI has not been separately run on the user's Mac. No actual ray-field arithmetic, higher-precision theta moment, global Kummer comparison, or map to an unresolved cover was computed.

Replay: node bsd/theory-stage10-check.mjs

## 7. Exact next geometric target

The useful construction is now sharply specified: produce a proper variety X_m over D_{r(m)} with a map to the actual derivative cover C_m and a coherent sheaf of nonzero Euler characteristic with subcritical p-valuation. Over a two-variable ray field also control the conductor spectrum of the trace of the determinant divisor. Do not merely pull back a known curve along the entire degree-q cover, or use the free-variable weighted theta product as if it were an unramified descent function. Both shortcuts have explicit obstructions.

A natural alternative is to study components of the finite torsion scheme and the divisor class of the derivative cover, or genuine geometric correspondences after specialization, for a line bundle on C_m of controlled degree. The existence of such a bundle or of the required morphism is the missing theorem; it has not been deduced from the theta formula, norm relations, or local vanishing. If it is obtained uniformly, the proposition and bounded capitulation give rational origin, and the earlier rank-two argument applies under its stated hypotheses. The analytic rank-two assertion and full BSD remain separate.

These are written proofs and elementary verified arithmetic controls, not machine-formalized proofs or a solution of BSD. No percentage of theoretical completion is assigned.
