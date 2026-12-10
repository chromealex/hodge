# BSD-STRING-46–95 — reconstructed research notes and handoff

## Provenance and reading rules

Reconstructed from the numbered conversation stages of 2026-12-10, after recorded STRING-45 (37beaea8) and STRING-96 (90839da7). This is a faithful technical digest, not a verbatim transcript, independent source audit, or certification of the claims made in chat. All fifty stages are represented. Source names and theorem numbers below identify the intended checks; they have not been independently reverified during this migration. In particular, inaccessible or changing author-PDF revisions, citation numbering, signs, character conventions, and local conditions require checking against a fixed version. Arithmetic tables reported in the conversation are preserved separately below as UNVERIFIED historical data; no claim that those calculations ran in this migration.

Fixed curve E=E_34: y²=x³−1156x; K=Q(i); E_1: y²=x³−x; good split p≥5, p≠17. A=O[[S]], uniformizer pi, residue field k. The original task is to compare p-adic and complex BSD invariants, not merely to reformulate vanishing of Sha. No stage here establishes BSD or a new Sha closure. Familiar commutative-algebra statements can be checked directly; claimed arithmetic applications remain conditional. Novelty of specialized deductions is unverified. In particular, do not use prior Sha-free hypotheses to prove the same Sha vanishing.

## STRING-46 — vertical order of the regulator

For R=O[[S1,S2]], an injection H→R with pseudo-null cokernel becomes an isomorphism at (pi); thus vertical divisibility of a nonzero class agrees with that of its image, measured in the localized lattice. Proposed application to Castella, Generalised Kato classes, Thm 5.1.1. For a factorization L_triple²=w∏F_j with all mu(F_j)=0, 2 mu(L_triple)=v_pi(w). Warning: a primitive two-variable series need not remain primitive after specialization; S2+pi becomes pi at S2=0. Need exact integral regulator and period normalization on the chosen line.

## STRING-47 — auxiliary Euler factors and Hida hypotheses

Inspect Alonso–Castella–Rivero Prop 4.6 and Castella's congruence ideal comparison. Extra product B=∏_{q in Sigma_exc}(1+1/q)^2 has v_p(B)=2∑v_p(q+1) for q≠p. Auxiliary set {29,37,73,97}; for every good split p choose two distinct ell with p∤ell(ell−1)(ell+1). Indeed possible split prime exclusions for ell=29: {5,29}; 37: {37}; 73: {37,73}; 97: {97}; at most two excluded. At 2,17 the q+1 factors are 3,18. This checks only factors of the stated form, not the exact set Sigma_exc or period factors. Hida split-conductor condition requires care at 2.

## STRING-48 — quadratic twist cancellation

For the quadratic twist E_d of E_1 the inducing character is lambda_d=lambda_1 chi_d|G_K. Since chi_d^c=chi_d, lambda_d^c/lambda_d=lambda_1^c/lambda_1. More generally Ad^0(V⊗chi)=Ad^0(V), integrally for the corresponding twisted lattice. The base finite CM character at 2 has conductor (1+i)^3; its square has conductor (1+i)^2 (requires convention check). Twist cancellation does not remove all ramification at 2 or identify Hecke algebras.

## STRING-49 — local adjoint defect at 2

Source to verify: T. and V. Dokchitser, Euler factors determine local Weil representations, Example 3.2. The asserted inertia image Q8 for E_1 gives adjoint action of C2×C2 on the three nontrivial sign characters, with matrices diag(1,−1,−1) and diag(−1,1,−1). Averaging by 1/4 is zero integrally and modulo pi. Thus T_ad^I=0, (T_ad/pi^n)^I=0. For the discrete adjoint D, wild inertia prime to p and tame inertia computation, including the kernel of its action, are needed to conclude H¹(I,D)=0 and H¹(Q_2,D)=0. No global congruence result follows solely from this.

## STRING-50 — Maksoud adjoint comparison

Source: A canonical generator for congruence ideals of Hida families, Theorem 3, https://link.springer.com/article/10.1007/s40687-026-00598-y. Under its hypotheses char X_ad equals the adjoint p-adic L-function corrected by exceptional local factors. Exact exponent/direction to be checked. For induced residual rho, absolute irreducibility over Q(mu_p) follows if the ratio of inducing characters remains nontrivial over K(mu_p); auxiliary odd-order ramification away from p survives this unramified base change. For finitely generated torsion A-module X, mu(X)=0 iff (X/pi X)⊗_{k[[S]]}k((S))=0, by localization and Nakayama. Integral adjoint splitting (standard induced lattice, p odd): Ad^0 rho=chi_K⊕Ind(delta), delta=lambda/lambda^c.

## STRING-51 — splitting the Selmer local conditions

At a split p, choose diagonal local basis for rho with characters alpha,beta. H=diag(1,−1), U=e12, L=e21 have adjoint characters 1,alpha/beta,beta/alpha. For the ordinary line U, the minus quotient is H⊕L. Inertia kernels outside p preserve the splitting. Shapiro then identifies the Ind(delta) term with a rank-one asymmetric Selmer condition over K: full at one p-prime, unramified at its conjugate and outside p. If exact Maksoud conditions match these, X_ad splits into X_chiK⊕X_delta,asym and mu is additive. Orientation and lattice remain to be checked.

## STRING-52 — quadratic component

For D=A^vee(chi_K), restriction to K trivializes the character; the degree-two descent is exact for odd p. If all finite local conditions are unramified, the group over K is Hom(Cl(K),D), which vanishes because Z[i] is Euclidean. Thus Sel_ur(Q,D)=0 and X_ad=X_delta,asym conditional on STRING-51. Ferrero–Washington not needed in this component.

## STRING-53 — residual comparison

For pi-divisible D and H⁰(K,D)=0, 0→D[pi]→D→D→0 yields H¹(K,D[pi])=H¹(K,D)[pi]. If local kernels/cokernels have zero generic k[[S]]-rank, residual Selmer corank detects mu(X). A character value delta(g)−1 that is a unit gives zero invariants, globally or at the local subgroup containing g. Auxiliary ramified characters provide this for corresponding places. No proof that the residual Selmer module has rank zero.

## STRING-54 — class-field model and one-sided extension warning

For F=K(bar delta), Delta=Gal(F/K) has prime-to-p order. Idempotents e_eta=|Delta|^{-1}∑eta(sigma)^{-1}sigma are integral. Source to verify: Crișan–Müller, The vanishing of the mu-invariant for split prime Z_p-extensions over imaginary quadratic fields (2020). The one-sided extension theorem gives finite Z_p-generation for an appropriate one-sided ramified module. The varying ratio lambda/lambda^c is anticyclotomic rather than one-sided; this theorem does NOT directly imply the desired mu=0. Consider two-variable main conjecture (Rubin; Johnson-Leung–Kings).

## STRING-55 — specialization and pseudo-null defect

Let R=O[[U,S]], A=R/(U), torsion X with char_R(X)=(F) and F(0,S)≠0. The Euler-characteristic specialization identity is char_A(X/UX)/char_A(X[U])=(F(0,S)); hence mu(X/UX)=mu(F(0,S))+mu(X[U]). Counterexample X=R/(pi,U): char_R=1 but specialization has mu=1. If X has no nonzero pseudo-null submodule and U∤F then X[U]=0. Need both the arithmetic kernel and analytic specialization to be controlled.

## STRING-56 — depth at the single relevant prime

At q=(pi,U), R_q is regular local of dimension two. If U∤F, X_q[U] has finite length. Therefore mu(X[U])=0 iff depth(X_q)≥1 (zero module allowed), equivalently pd≤1 for nonzero X_q. Given 0→J→Y→X→0 with depth Y_q≥1 and J_q free or zero, depth lemma implies the desired depth. Here Y is fully p-ramified and J is the image of forbidden local inertia. No-pseudo-null property of Y does not automatically pass to its quotient.

## STRING-57 — inertia injection criterion

Class field theory gives E_units→U_p⊕U_pbar→Y→Cl∞→0. If localization i_p:E_units→U_p is injective, the map U_pbar→Y is injective: an element in the kernel comes from e with i_p(e)=0. Localizing, J_q≅U_pbar,q. Together with depth(Y_q)≥1 and local unit-module freeness this removes X_q[U]. This is a sufficient algebraic criterion, not a proved property of the specific arithmetic modules.

## STRING-58 — elliptic units and Coleman localization

Source: Johnson-Leung–Kings, On the equivariant and the non-equivariant main conjecture for imaginary quadratic fields, Thm 6.4; source to verify: On extended interpolation properties of the Katz p-adic L-function (2026). If E_units is torsion-free rank one and a Coleman functional has nonzero value on an elliptic unit, i_p is injective by tensoring with the fraction field. Expected reciprocity shape Col(loc(c_a))=(Na−sigma_a)L_Katz. Need exact character, twist, local prime, and nonzero value in this normalization.

## STRING-59 — local free cohomology

Source to verify: Thomas–Venjakob, On spectral sequences for Iwasawa adjoints, Thm 8.2 (global H¹_Iw torsion-free under applicable conditions). Local algebraic criterion: if a perfect complex C=RΓ(Q_p,T_R), T_R free rank one, has derived reduction with H⁰=H²=0, local Euler characteristic gives dim H¹=1. A minimal free model then has one copy of R in degree 1, hence C≃R[−1]. For residual theta, H⁰/H² vanish if theta≠1,omega. Identify the local unit module with this H¹ before applying.

## STRING-60 — unbounded residual Frobenius order

For auxiliary ell from STRING-47 and p split, write p=a²+b², alpha=a+bi. STRING-45 gives k_ell=v_ell(Im(alpha^(ell−1))) finite. In conductor ell^n the pro-ell Frobenius component has order ell^(n−k_ell) for n>k_ell, unchanged by mod-p reduction. Thus for any fixed finite forbidden set of residual values, increasing n avoids it; likewise conjugate values by inversion, and products at distinct ell by coprime order. Can arrange residual local regularity without yet proving complex or mod-p nonvanishing.

## STRING-61 — simultaneous complex nonvanishing

Source: Castella, Generalised Kato classes on CM elliptic curves of rank 2, Prop 6.1.1, invoking Greenberg/Rohrlich. Write A(phi)=L(0,psi_E^{-1}phi^{-1}). Proposed sequence: choose phi1 deep in ell1 tower with A(phi1)≠0, fix it, then choose phi2 deep in ell2 tower avoiding exceptions for A(phi2) and A(phi1 phi2). Check the precise sign, conductor and scope of the cofinite nonvanishing theorem after twisting by phi1. Complex nonvanishing is not p-unit nonvanishing.

## STRING-62 — Finis mod-p nonvanishing proposal

Source: Tobias Finis, Divisibility of anticyclotomic L-functions and theta functions with complex multiplication, Annals of Mathematics (2006), Thm 1.1. Intended application varies ell≠p split prime power conductor, fixes p-adic valuation, and uses no inert conductor divisors (2 ramified, 17 and ell split). The prior chat claimed v_p(L(0,psi_E^{-1}phi^{-1})/Omega)=0 outside a finite exceptional set and simultaneous unit values at phi1,phi2,phi1phi2 by sequential selection. This is NOT certified here: verify exact local terms, ramified-place treatment, infinity type, sign, primitive algebraic normalization, and cofinite scope for both twisted characters. If any hypothesis fails the later unit claims must be withdrawn.

## STRING-63 — Katz interpolation factors

In compatible conventions, chi=psi_E^{-1}phi^{-1}, chi(p)chi(pbar)=1/p gives the product (1−chi(pbar))(1−chi(p)^−1/p)=(1−chi(pbar))². Choosing auxiliary Frobenius order >p−1 avoids cancellation with the fixed residual unit of E; for products coprime orders give the same conclusion. If STRING-62 unit values and p-period normalization are correct, the three auxiliary Katz series have unit constant terms and are units, giving mu=lambda=0 and a=m in STRING-45. Need verify which p-adic prime gives the integral unit and exact interpolation normalization.

## STRING-64 — Hida 2009 and the unknown scalar

Set b_p=v_pi(eta_phi(Q0)/K_ad(Q0)), where both are nonzero and normalized compatibly. Hida, Quadratic Exercises in Iwasawa Theory (2009), DOI 10.1093/imrn/rnn151, Cor 3.8, offers integral divisibility h_i L_p^-(delta)|H(delta) without earlier split-conductor restriction. One direction does not show b_p=0. With h_K=1 and chosen prime-to-p ray class orders, intended class-number factor is a unit; exact definition h_i to check. Need matching Hecke algebras and reverse divisibility.

## STRING-65 — conductor stability

For q≠p, if finite inertia image is prime to p, invariants commute with reduction by averaging, including higher ramification groups; Artin conductor unchanged. For E and auxiliary twists inertia orders at 2,17,ell1,ell2 divide powers of 2,2,ell1,ell2 respectively. Thus no conductor drop at these places. Residual conductor minimality differs from twist minimality. Maksoud Prop 15 gives level corrections. Claimed w contribution is twice b_p if all other factors are units; Castella Thm 5.2.1 still inverts p.

## STRING-66 — integral CM main conjecture

Source: Castella, Tamagawa Number Conjecture for CM Modular Forms and Rankin–Selberg Convolutions, Thms 4.2.1,4.3.1,4.3.5; Agboola–Howard and Arnold. Intended integral Coleman reciprocity and characteristic-ideal identity for individual CM modules. If exact characters and local conditions match STRING-63 unit auxiliary factors, their modules have trivial characteristic ideal (finite-length in one variable), not necessarily zero. This does not give integral triple-product main conjecture or a primitive diagonal class.

## STRING-67 — direct regulator criterion

In W1,W2 coordinates the proposed factorization at W2=0 is L_diag²=w F_E(S) G(S), G=F12^iota F1(0)^iota F2(0). Assuming mu(F_E)=0 (Hsieh/Finis, check sign/type and normalization), G unit, M=Ae, kappa=pi^m f0e primitive f0, integral R:M→A with R(kappa)=L_diag, and b=mu(R(e)), one obtains 2(m+b)=v_pi(w). Hence 0≤m≤v_pi(w)/2, and unit w forces both zero. Need exact identity for the same projected class and regulator; primitive over A differs from primitive augmentation.

## STRING-68 — diagonal specialization and nonanomalous primes

Coordinates W1=u^{-1}sqrt((1+S1)(1+S2))−1, W2=sqrt((1+S1)/(1+S2))−1; inverse 1+S1=u(1+W1)(1+W2), 1+S2=u(1+W1)/(1+W2). For p odd and u≡1 mod maximal ideal this is integral. If local action is independent of W2, constant-series section gives exact H¹(T_R)/W2≅H¹(T_A). Verify actual representation in Castella Thm 5.1.1. Independent elementary fact: full rational 2-torsion implies 4|#E(F_p), 0<#E(F_p)≤2p+1<4p, so p∤#E(F_p) for good p≥5. For ordinary split p, unit root not 1 mod p. If local H¹ free rank one (STRING-59), a regulator injection with pseudo-null cokernel into R is an isomorphism by principal ideal theorem. Global localization may still have defect b.

## STRING-69 — vertical normalization across weights

If (eta)=(K_ad) after inverting pi in A=O[[T]], factoriality gives eta=pi^t u(T)K_ad with u∈A^× and integer t=mu(eta)−mu(K_ad). At a nonvanishing arithmetic point the same valuation difference holds, measured with correct ramification scaling. Proposed period comparison w~(eta(Q0)/K_ad(Q0))²∏(1+q^{-1})² gives m+b=t after unit local corrections. The asserted exact factorization constants still need source audit.

## STRING-70 — twist-level Euler factors

Maksoud Prop 16 and formula (17) are intended to compare twist-minimal and original generators. At 17 the proposed factor is (1−1/17)(1−r(S)/17)(1−r(S)^−1/17). For r=c(1+S)^d, d≠0 as log_p((4+i)/(4−i))≠0: the ratio is not a root of unity (distinct prime ideals). If d=p^n a with a unit in Z_p, first nonconstant mod-p coefficient is at S^{p^n} and nonzero. Thus mu of the proposed factor is zero, not necessarily its augmentation. At auxiliary ell the proposed factors 1−ell^−1 are units. Need exact level formula and minimal twist hypotheses.

## STRING-71 — integral descent to class field theory

Suppose L=K(bar delta)K_ac∞, Gal(L/K)=Delta×Gamma, |Delta| prime to p, delta factors through it with nontrivial residual Delta character. For D=A^vee(delta), H^i(Delta×Gamma,D)=0 by averaging and D^Delta=0; restriction gives H¹(K,D)=Hom(G_L,D)^G. At forbidden inertia with finite prime-to-p image, H¹(image,D)=0; for an open procyclic subgroup generated by gamma, H¹=D/(delta(gamma)−1)D=0 because the dual multiplication is surjective if the nonzero factor acts injectively on A. This yields exact local descent under the stated assumptions. Candidate X_delta,asym is a character component of the maximal abelian pro-p module unramified outside one p-prime. Must account for actual kernel of delta, inverse character in Pontryagin dual, and any local condition not just inertia.

## STRING-72 — character orientation and Hida 2013

For Hom_G(Y,D) equivariance is f(sigma y)=delta(sigma)f(y) in the chosen convention; dual tensor presentation proposed as Y_O completed-tensor over O[[G]],delta A, with dual action explicitly checked before use. Source: Hida, Image of Λ-adic Galois representations modulo p (2013), Prop 5.6, https://www.math.ucla.edu/~hida/Image.pdf, gives vertical comparison under hypotheses including a cube-free tame-level setup. Cannot apply automatically to ell-power conductors. Ray class orders away from p supported at 2,17,ell_j have prime factors from q and q−1 for split q, and powers of 2 at ramified 2. Thus h^- conductor factor, if a quotient order, is prime to p.

## STRING-73 — cube-free restriction and newness

For any p-adic V with lattice T and bar V^{I_q}=0, q≠p, V^{I_q}=0 and Swan conductor is preserved because wild inertia image is prime to p. Thus Artin conductors agree. For our CM residual rep at 2,17,ell_j, claimed zero invariants; every congruent form at the same tame level must have that conductor, excluding tame oldforms of lower level. This is a possible way to establish reducedness of the localized Hecke algebra (classical specialization density and control still needed), not a proof of Gorenstein or all hypotheses of Hida Prop 5.6.

## STRING-74 — explicit arithmetic CM branch

Since h_K=1, ray class inverse limit Z=lim Cl_K(C pfrak^n) ≅ [(O_K/C)^××Z_p^×]/im O_K^× for C prime to p. With finite tame group prime-to-p and units of order 4, Z≅Delta×Z_p, |Delta| prime to p. Over a splitting coefficient ring, O[[Z]]=∏_chi O[[S]] by integral idempotents. Thus an arithmetic character component is regular; distinct finite characters cannot be congruent mod pi. This does NOT establish the identification with full CM Hecke algebra or eliminate CM/non-CM congruences.

## STRING-75 — local adjoint factors versus global congruences

For B_q=1−q^{-1}Frob on adjoint inertia invariants, candidate determinants: 1 at 2 (zero invariants), (1−1/17)(1−r/17)(1−r^{-1}/17) at 17, 1−1/ell_j at auxiliary primes (only diagonal line). These have mu=0 under prior local hypotheses. Counterexample to regular-branch sufficiency: T_n=A[x]/(x(x−pi^n)) is reduced, finite free, complete intersection, with regular branches; projection x↦0 has congruence ideal (pi^n), by ann(x)=(x−pi^n). Global congruence order may be arbitrary. Target equality mu(eta)=mu(X_ad)=mu(K_ad), not disappearance of all congruences.

## STRING-76 — separate congruence and arithmetic theorems

Proposed route: Maksoud gives mu(eta)=mu(X_ad) modulo unit vertical corrections; Rubin/Hida's anticyclotomic main conjecture gives mu(Y_p[psi])=mu(K_ad) for appropriate one-sided ramification module over the anticyclotomic tower. For rho=Ind(tau), tau=xi^{-1}Psi, delta=tau/tau^c=xi^{c−1}Psi^{1−c}; ordinary positive component Hom(tau^c,tau) selects delta if tau is the ordinary line. Check which local prime is allowed and exact Hida conditions (including any quadratic restriction). Inversion and unit-power coordinate change preserve vertical length. Global analytic normalization and Hecke compatibility remain open.

## STRING-77 — projected geometric class

Source: Castella Prop 4.3.1/4.3.2, formula (4.3), Thm 5.1.1. Proposed integral triple-product CM splitting into four induced components under residual hypotheses; projection onto E must match actual geometric lattice, not just a rational summand. Algebraic strengthening of STRING-67: for ANY integral M and integral R, if R(kappa)^2=w F_E G with w,G units and F_E primitive, then kappa∉pi M, by reduction. No global freeness required for this statement. Does not imply primitive augmentation. Both authors' congruence ideals are compared via annihilator construction only when same algebra and branch.

## STRING-78 — imprimitive factors at split primes

Adjoint ratio cancels scalar quadratic twist at 17; 2 and auxiliary ramification remains in stated setup, with same conductor for prime-to-p finite character and residual character. At a split q≠p, E_q=1−c(1+S)^d with c unit, d≠0 from log_p(alpha/bar alpha)≠0 for a Gaussian prime alpha. Reduction has a nonzero coefficient at S^{p^{v_p(d)}}; mu(E_q)=0. Thus removing such factors preserves mu but not necessarily lambda or augmentation. This does not compare the underlying measures' normalization or arbitrary nonsplit Euler factors.

## STRING-79 — CM periods and single-point comparison

Integral generators of invariant differentials of a good-reduction elliptic scheme differ by a unit. Over a common extension, an isomorphism of good-reduction CM curves extends to Neron models; compatible period scaling therefore has no extra p-order from differential choice alone. This is not a statement about global measure normalization or canonical modular periods. If two nonzero series are already associated in A[1/p], F_H=pi^r u F_C; evaluating at one nonzero arithmetic point computes r. Do not infer this rational association merely from both being called Katz functions.

## STRING-80 — type (2,0) specialization

Hida–Tilouine, Anti-cyclotomic Katz p-adic L-functions and congruence modules (1993), Thm II, and Hida 2009 use related Katz measures. Castella uses delta=lambda_0^c/lambda_0 of type (1,−1) in stated convention, chi=delta N^−1 of type (2,0). Formally (chi^c)^−1 N^−1=delta. Need functional equation including the exact twist/local factors before claiming valuations agree. Gamma(2), discriminant 4, unit group order 4 and prime-to-p conductor norms are p-units; Gauss/epsilon factors require checking.

## STRING-81 — unramified local interpolation

For an unramified local multiplicative character over Q_p, standard conductor-zero additive character and self-dual measure give local epsilon factor 1; unramified Gauss factor in the stated Hida–Tilouine convention is 1. Candidate common interpolation factor is (1−b)(1−p^−1 a^−1), a=chi(p), b=chi(pbar). This is conditional on the actual arithmetic character being unramified in the local sense used (algebraic infinity type and p-adic avatars must not be conflated), matching Haar conventions and nonzero values. It cannot alone certify global period comparison.

## STRING-82 — congruence ideals and flat base change

For finite A-algebra T with surjective lambda:T→A and finitely generated kernel, C(lambda)=lambda(Ann ker lambda). Under flat base change A→B it commutes with extension: Ann is the kernel of multiplication map T→T^r for finite kernel generators. If T torsion-free and T⊗Q=Q×X with branch idempotent e, eT=T projected to A; T∩eQ=Ann ker lambda. Thus module congruences are A/C(lambda). Maksoud Prop 9 and Remark 3: primitive-family and residual ordinary freeness hypotheses offer an alternative to cube-free level in intended comparison; check actual statement and same integral algebra.

## STRING-83 — twist-minimal level proposal

At 2, base inducing character theta of conductor (1+i)^3 has theta(−1)=−1; any norm twist trivial on −1 since Norm(−1)=1. As −1∈1+(1+i)^2, conductor cannot drop below 3, giving exponent 5 for induction. At 17 remove quadratic twist. At auxiliary split ell, a(alpha/beta)=n gives a(alpha nu)+a(beta nu)≥n for any twist, with equality by taking nu=alpha^−1 on local units. Global Dirichlet twist can realize finite local unit characters. Candidate N_min=32 ell1^n1 ell2^n2. Verify all global characters and twist minimality in Maksoud Thm 3; if satisfied level corrections from STRING-70/75 have zero mu.

## STRING-84 — consolidated arithmetic descent

Repeats STRING-71 with explicit H¹ inertia quotient vanishing and Shapiro's ordinary positive line Hom(V^−,V^+). After precise dual tensor and coordinate identification, target equality mu(X_delta,asym)=mu(Y_p[psi]). Hida 2009 integral main conjecture gives desired mu(Y_p[psi])=mu(K_ad) if exact character, CM type, local ramification and normalization match. Source hypotheses reported: p>3, finite order prime to p, local nontriviality, nontriviality on specified quadratic restriction. Not independently checked at migration; no assertion that the chain is closed.

## STRING-85 — three specialization defects and circularity

Let X be rank one over A; Y=X_tors, Q=X/Y, Q**≅A, C=A/Q finite length. If h=char_A(Y) has h(0)≠0, Y[S] finite length and Q[S]=0. Specializing gives 0→Y/SY→X/SX→Q/SQ→0 and 0→C[S]→Q/SQ→O→C/SC→0. Thus ell_O((X/SX)_tors)=v_pi(h(0))+ell_O(Y[S])+ell_O(C[S]). Example X=(pi,S) specializes to O⊕k despite torsion-free X. Need independent removal of all defects. STRING-44 assumed Sha-free input for freeness; reusing that to prove Sha-free is circular.

## STRING-86 — duality and reflexivity

For perfect two-term complex C=[P1→P2] in degrees 1,2 over A, M=ker d, X=coker d, dual C'=RHom(C,A)[−3], X'=H²(C'), there is exact sequence 0→Ext¹(X,A)→X'→M*→Ext²(X,A)→0. M is free over regular local dimension two (second syzygy). If rank M=1, Q'=X'/tors embeds as ideal of A of finite colength and (Q')**/Q'≅Ext²(X,A). Local duality equates its length with finite submodule X_fin. Thus Q' free iff X_fin=0. Self-duality alone insufficient: skew 3×3 matrix rows (0,0,pi),(0,0,S),(−pi,−S,0) has coker (pi,S)⊕A/(pi,S). Actual Selmer complex amplitude, complementary conditions and involution need checking.

## STRING-87 — compact control index

Derived specialization gives exact 0→M/SM→M0→X[S]→0 for M0=H¹(C⊗^L A/(S)). If M and M0 free rank one, cokernel finite length, and X_fin=0 iff X[S]=0 iff control is an isomorphism. Nonzero finite X-submodule has a nonzero S-annihilated element since S acts nilpotently. Writing map as unit times pi^d gives X[S]≅O/pi^d. Mod-p nonzero control suffices. Source Castella Prop 6.2.1 has differing extracted/visual versions in prior conversation; use only injection until fixed-version verification.

## STRING-88 — strict Kummer direction

For asserted MW basis P=(-2,48), Q=(-16,120) of E_34 (LMFDB 18496.j3, verify generators/saturation), let a=log_E(P), b=log_E(Q), d=min(v_p(a),v_p(b)). R_p=(b/p^d)P−(a/p^d)Q is primitive in the p-adic MW completion and has log zero. For good nonanomalous p local p-adic completion is torsion-free and log injective, so local Kummer class is zero. Its global Kummer class is nonzero mod p if basis is p-saturated. Strict Selmer membership at all other places follows from compatible Kummer conditions, not from log alone. Need lift over anticyclotomic tower. First obstruction cup product ell∪kappa(R_p) with deformation character derivative ell (sign convention), on the Selmer complex including local data. Historical numerical claims below are superseded by stage 91 and require replay.

## STRING-89 — finite-order lifting criterion

M_n=H¹(C⊗^L A/(S^n)), exact 0→M/S^n M→M_n→X[S^n]→0. For x∈M_1, lift to M_n iff partial_1(x)∈S^{n−1}X[S^n]; natural square multiplies boundary by S^{n−1}, and subtract an M/S^n lift to prove sufficiency. First Bockstein is partial_1 followed by X→X/SX, so vanishing iff lift to S². If X[S] finite length, Noetherian stabilization makes N=X[S^∞] finite length L; S^L N=0; lift to S^{L+1} iff x comes from M. Example complex A²→A row (S^r,pi^a): X=A/(S^r,pi^a), kernel generated by (pi^a,−S^r), primitive (1,0) lifts mod S^n iff n≤r; control index pi^a. Need independent L bound.

## STRING-90 — normalized minors and resultant

For square matrix d of size n and rank n−1 over Frac(A), choose nonzero adjugate column c, divide by gcd of coordinates to obtain u generating M=ker d (UFD). J=(u_i). Ext²(X,A)=A/J by dual presentation; ell_O(X_fin)=ell_O(A/J). Select f,h∈J without common height-one divisor, f not divisible by pi; by Weierstrass f=unit·P distinguished, reduce h to polynomial H mod P. Then ell_O(A/(f,h))=v_pi(Res(P,H)) bounds ell_O(X_fin); if f unit then bound zero. For J=(pi^a,S^r) exact ar. This gives a finite-order lift test IF actual matrix and bound available, not an arithmetic computation of it.

## STRING-91 — minimal presentation and local logarithms

For N_p=#E(F_p), normalized logs a_p=log_E(P)/p, b_p=log_E(Q)/p can be reduced via t([N_p]P)/(pN_p), t=−x/y, for nonanomalous good p. The corrected ten-prime table reported in chat follows below (not replayed). Local map on known rational directions is surjective if one coefficient unit. Let s_p=dim Sha(E/Q)[p]. With appropriate CM and local-condition identifications, usual residual Selmer has dimension 2+s_p; Poitou–Tate and surjectivity of ordinary localization and dual localization yield reversed condition dimension 1+s_p. For minimal perfect two-term A-complex with rank-one H¹,H² and derived residual dimension 1+s_p, matrix size n=1+s_p, rank n−1. If s_p independently zero then n=1 and d=0. Cannot use that consequence to prove s_p=0.

## STRING-92 — division-field class groups

Source: De–Majumdar–Mondal, Relative p-class groups and p-Selmer groups, arXiv:2412.13022, Thm 2.4 and Prop 2.7. For L_p=K(E[pfrak]), theta character, r_p=dim Cl(L_p)[p]^(theta), intended inequality r_p≤dim Sel_p(E/Q)≤r_p+1. If rank-two, sign positive, parity and no p-torsion hypotheses apply, dim Sel=2 ceil(r_p/2); hence Sha[p]=0 iff r_p∈{1,2}. Need fixed-version verification. For p=5, from [2]P=[i]P, x²=D/(1+2i), D=1156, put z²=x and w=34/z, w⁴=D(1+2i). Eliminating i gives F_5(X)=X⁸−2312X⁴+6681680; degree 8 by Eisenstein over K at 1+2i. Verify field identification with division point, including y coordinate. Proposed PARI computation: b=bnfinit(polredabs(F_5),1); print(b.no,b.cyc,bnfcertify(b)); count invariants divisible by 5. No class-group run recorded here. Total 5-rank≤2 would suffice conditional on theorem and field identification; otherwise need specific component.

## STRING-93 — twist component and reflection barrier

F=K(sqrt(34)) ramified above 17; L_1,p=K(E_1[pfrak]) unramified there for p≠17; intersection K. M_p=L_1,p F, Gal≅F_p^××C2 assuming full character image. E_34[pfrak]=E_1[pfrak]⊗epsilon; target field fixed by kernel chi epsilon. Prime-to-p norm and transfer identify character component in Cl(M_p)[p]. Base E_1 analytic rank zero, analytic Sha=1 and CM rank-zero theorem (Rubin) imply base chi component zero under relevant conditions (verify LMFDB 32.a3 and theorem). On full division field theta theta^c=omega; reflection omega theta^−1=theta^c, same class rank by conjugation. Reflection thus gives no independent upper bound for twist component.

## STRING-94 — higher Fitting ideals

Source: Tatsuya Ohshita, On higher Fitting ideals of Iwasawa modules ... elliptic units II, arXiv:1710.04568, Thm 1.3, Cor 1.4, §5.4. For A_p=Cl(L_p)[p^∞]^(psi), minimal number of generators r_p≤2 iff Fitt_2(A_p)=Z_p, by structure theorem. Intended finite-level equality with elliptic-unit Kolyvagin ideal C_2^ell. Need exact hypotheses, base-change/augmentation and inverse character conventions, nontrivial local characters, no mu_p in L_p. Nonanomaly helps at the unramified p-prime, and good split division field is ramified at one p-prime. A unit admissible derivative of order≤2 would be a meaningful certificate only if it enters the actual Fitting ideal. Arbitrary single mod-p evaluation is insufficient. No universal rank bound proved.

## STRING-95 — auxiliary prime selection and circularity

Two projected Kummer classes c_P,c_Q independent under MW saturation. Restriction to L=K(E[p]) injective, Gal(L/K) prime to p. Evaluation G_L→F_p² onto. The nontrivial theta-isotypic quotient has no common quotient with any abelian extension of K containing L; Chebotarev can realize identity evaluation matrix, with chosen primes upstairs and norms ≡1 mod p^N for fixed N. This only detects rational directions. Kolyvagin operators D_l=∑_{j=1}^{m_l−1} j sigma_l^j and D_l1l2=D_l1 D_l2 act on elliptic units, with reflected character omega psi^−1. Ohshita Prop 5.1/5.6/5.7 and §5.4: proof chooses primes in a sequence whose length depends on class-group generator count, not a priori two. Proposed finite criterion using N>2e (e=ell A_p), a functional evaluation modulo p^{N−e} in Fitt_0(Y) for quotient Y by selected classes, is conditional on exact construction/hypotheses. Do not claim arbitrary choices meet them. See committed STRING-96 for exact linear-algebra obstruction to a determinant-only proof.

## Historical numerical appendix (not certified or rerun)

The chat reported these ten-prime normalized logs at STRING-91, replacing inconsistent STRING-88 directions. They are retained for reproducibility only:

| p | reported N_p | log(P)/p mod p | log(Q)/p mod p |
|---:|---:|---:|---:|
|5|8|2|2|
|13|20|0|10|
|29|40|15|25|
|37|40|12|31|
|41|52|24|19|
|53|68|20|23|
|61|72|49|1|
|73|68|19|22|
|89|80|63|20|
|97|116|84|35|

Replay should recompute N_p by point count and t([N_p]P),t([N_p]Q) over exact rationals; verify normalized log residues. No test result or certificate is attached to these rows. Earlier STRING-88 residues are withdrawn in favor of a future independent replay; neither table establishes a global Selmer result.

## Final handoff

Completed migration of all numbered research notes 46 through 95. No source was independently reread for this transfer, no computation performed, no Sha closure or BSD proof. Distinguish:
- standard algebraic lemmas (especially 55–58, 69, 75, 82, 85–90);
- conditional arithmetic reductions (most remaining stages);
- unresolved normalization, Selmer compatibility and actual primitive elliptic-unit derivative.
Priority: verify actual arithmetic inputs from fixed primary sources; do not promote chat claims to proved results. STRING-96 supplies a rigorous reason why two rational-point evaluations cannot bound the full Selmer group. Next investigate an independently controlled reflected derivative/pairing, not a repeated reformulation.
