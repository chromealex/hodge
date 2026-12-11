# AR145 — Incompatible second descent invariant: candidate complete classification of T(Q)

## 0. Claim, scope, and dependency discipline

Let E=Q(X), X^3=5, e=1-4X+2X^2, T: Tr_E/Q(e^4 z^11)=0 (projective z), C: U^11=(e/4)(1+3Y^2), J=Jac(C), Gamma=J(E), F0=E(mu11), F1=F0(mu3). The known trace point is P=[10:5:4], with image (U,Y)=(1,-(X+2)/(X-2)); we also use P for its class relative to infinity. Write phi=1-sigma, sigma(U,Y)=(zeta11 U,Y), and M_i=Gamma intersect phi^i J(F0). As in AR93, a point of T(Q) has parameter t with
    Y=(t-X)/(t+X), U^11=e(t^3+5)/(t+X)^3,
and this reconstructs the trace point uniquely.

**Theorem, subject to the correctness of the explicitly retained earlier lemmas:** T(Q) consists only of P. The decisive new step is a second-layer contradiction for the primitive 11-divided difference of any hypothetical second point. This is a candidate closure pending independent mathematical review, NOT a proof of the whole Beal conjecture. The Beal implication retains the earlier separate cubic descent and modular level-lowering dependencies (AR63–66, AR81–85, AR101/104/112, AR113). Under those reductions it excludes the remaining D=5 family A^3+B^11=(5c^3)^r for primitive positive solutions, r>=5 prime, r!=11. It does not claim another signature, arbitrary cubic core, or general Beal.

The new proof does not need c_S(L)=0 for the degree-33 root field, an exact global Mordell-Weil rank, or any of the AR130/134/138–141 good-prime ideal audits. In particular it does not depend on B subset 11 Gamma: the maximal division argument in section 7 works starting at depth s=0. It uses the bad-place 2-Selmer line only to exclude t=91 mod121, and the certified 11-class/virtual-unit bounds of AR99-RUN-01/AR98, together with the local constructions AR91–92 and the logarithmic injectivity AR144. This shortens the critical dependency chain substantially. A completed CI arithmetic run is not an independent review of these lemmas.

Actual status at publication: AR144 workflow 48622728426, job 149425113024, completed SUCCESS. The new residue calculations were performed in JavaScript and in an independently structured Python implementation (explicit Artin-Schreier roots and the inverse-square-root series recurrence); both give the mismatch below. The Python program was actually run in the current container, including the complete parameter census. The new CI is prepared, not yet observed. Earlier reviewers have not certified every prerequisite (in particular AR89/92/93 and later local analytic arguments require review). The unresolved unconditional degree-33 class computation is neither completed nor needed here.

## 1. Complete 11-adic parameter coverage for T, not merely the first coefficient chart

At 11 the two unramified completions are K_l=Q11 and K_q=Q11(omega), omega^2+omega+1=0. Use lifts X=47 and X=47 omega modulo121. For an unramified local unit v, being an eleventh power is equivalent to v^120=1 mod121; this follows from the principal-unit logarithm and the prime-to-11 residue group. In particular L0(v)=(v^120-1)/11 mod11 is additive on unit classes.

If t is integral with t!=8 mod11, all denominators and t^3+5 are units. Test e(t^3+5)/(t+X)^3 at both completions for every such t mod121. The complete finite list is 91,119. If t is nonintegral, use s=1/t in 11 Z11 and test e(1+5s^3)/(1+sX)^3 for all eleven s mod121. No residue passes.

For t=8 mod11, the factor t+X_l at the linear completion has some finite valuation m>=1, and v11(t^3+5)=m since the other two factors are units. The valuation of U^11 at the quadratic completion is m, so m is a multiple of eleven and t=-47=74 mod121. Write t^3+5=11^m H0 with H0 a rational unit. At the quadratic completion e/(t+X)^3 has 120th power (12,44) mod121 in basis (1,omega). Its L0 value has nonzero omega-coordinate 4; multiplication by H0 cannot cancel that coordinate. Thus U/11^(m/11) cannot have the required eleventh power. All singular cases are excluded. The parameter is finite by AR93, and these cases cover all rational t.

For t=91 mod121, U=-1 mod11 at the linear completion. AR91 gives a root alpha_l of e/4 in Q11, with alpha_l^11=e/4 and residue -1. In the cyclotomic factor of the root field L above the linear place, alpha=alpha_l*zeta11 and lambda=zeta11-1 is a uniformizer, v_lambda(11)=10. Then U-alpha has valuation exactly one: U-alpha_l has valuation at least ten, while alpha_l(1-zeta11) has valuation one. The corresponding 2-Kummer coordinate a(U-alpha), a=12/e, has odd valuation, whereas the known P's coordinate is a unit. AR125/127 established that the local 2-Selmer image is the line of P, and AR126 section 1 proves its coefficient for every rational trace point is nonzero at 3. Therefore every such point has exactly P's bad-place profile, so 91 is impossible. This application does not require the coefficient chart, only the previously proved local-line statement. Hence every T(Q) satisfies t=-2 mod121.

## 2. Local cyclic filtration and genuine trace generators

Use b=e/4 (avoid the letter a for 3e/4). Let H=K_v(zeta11), G=Gal(H/K_v), lambda=zeta11-1, and normalize v_lambda(lambda)=1, so 11/lambda^10=-1 mod lambda. Define N_i=J(K_v) intersect phi^i J(H). By AR91, at the linear place the local phi quotient has dimensions one in weights 6,7,8,9,0 and zero elsewhere, with no rational phi-torsion. By AR92 at the quadratic place it has dimensions two in those five weights, one in weight 1, zero elsewhere. By AR144 section 3 the entire local phi-primary torsion at the quadratic place is the rational line generated by T0=[(0,-theta)-infinity], theta=(1+2 omega)/3, and its image in the phi quotient is nonzero, of weight zero. T0's unit evaluation has L0=(4,2), independent of P's (1,8). The linear torsion vanishing follows from the quadratic kernel character and the fact H is totally ramified over Q11. The phi^10 identity is 11 times an automorphism.

Multiplication by phi^i from J(H)/phi J(H) to phi^i J(H)/phi^(i+1) J(H) is surjective, with kernel the image of J[phi^i](H). For i>0 any kernel here has weight zero; at i=0 it is zero. G acts on this map with twist chi^i, since g phi g^-1=u_g phi with u_g modphi=chi(g). Taking fixed points on each finite 11-torsion quotient is exact by averaging (10 invertible). Explicitly, an invariant residue is lifted to a fixed representative by taking the sum of ten conjugates and multiplying by an integer inverse of ten modulo eleven. Thus N_i/N_(i+1) is the corresponding weight -i component for i=0,...,9. At i=0 it includes the torsion contribution; for i>0 the relevant weight is nonzero. Finally N_10=11J(K_v): inclusion from right is immediate, and if 11A is fixed for A in J(H), taking its trace gives 10 times the fixed element, and Bezout for 10 and 11 descends the division. These observations avoid assuming that phi is injective locally.

Construct the actual representatives from the earlier local image proof:
* Linear: choose U0=alpha_l, Y0=0 and D_k=[Q_k-Q0] with Y(Q_k)=lambda^k, U(Q_k) the branch near U0, k=6,...,10 (AR91).
* Quadratic: choose U0 in K_q the Teichmueller eleventh root of the Teichmueller part of b, and Y0^2=(U0^11/b-1)/3. By AR92 its leading square D=Y0^2/lambda^10 modlambda equals 8+6 omega, a nonsquare in k=F121. Thus Y0 lies in the unramified quadratic extension H'/H, v_lambda(Y0)=5, and conjugation negates Y0. For k=6,...,10 and c=1,omega, take Y(Q)=Y0+c lambda^k and choose U near U0 as in AR92. Let D_k(c)=Tr_(H'/H)[Q-Q0]. The same construction for k=11,c=theta supplies the unramified Kummer direction of weight 1. For k>=7 the analytic eleventh-root branch exists. For k=6 the Artin-Schreier lift in section 4 supplies an explicit choice.

The normalized first evaluation of D_k has leading coefficient -1/theta at the linear place and -2c/theta at the quadratic place in depth k. This follows by evaluating (Y-theta)/(Y0-theta), including the unramified norm at the quadratic place. In the quadratic k=11 case the latter coefficient has nonzero absolute trace because c=theta. The weight projection used next kills other weights.

For k=6,...,10 put i=10-k and form B_k=Tr_(H/K_v)(phi^i D_k), with both choices of c at the quadratic place. For k=11 use i=9 at the quadratic place. These are actual classes of J(K_v). Their leading layer classes are ten times the projected D_k evaluations, because g(phi^i D_k)=phi^i u_g^i g(D_k), and on weight k the factor is chi(g)^(i+k)=1 mod11. In particular for B_9, the weight-nine coefficient of the evaluation of a phi-preimage is 1/theta at the linear place and 2c/theta at the quadratic place, since -10=1 and -20=2 mod11. The preimage is only determined modulo phi-torsion, which has weight zero and does not change this coefficient.

These leading classes span each nonzero layer N_i/N_(i+1): the one or two depth-k coefficients are independent, and the final depth-eleven trace is nonzero. Thus these five linear and eleven quadratic trace generators generate J(K_v)/11J(K_v), and dropping the k=10 generators gives generators of N_1/11J(K_v). No computation of an actual global basis is assumed.

## 3. Raw logarithms: analytic branches and the linear critical correction

Use raw abelian log coordinates Lambda_j dual to U^j dU/Y, j=0,...,4, consistently with AR142–144. At either completion good reduction is obtained over an extension by alpha^11=b, gamma^2=lambda^11/3, U=alpha(1+lambda Z), Y=gamma W, with
    W^2=((1+lambda Z)^11-1)/lambda^11.
The special fiber W^2=Z^11-Z is smooth. Thus log differences on a common residue disk are given by the convergent formal primitives of these differentials. At the linear place, for the Y-disk Y in lambda^6 O_H about Q0, the good coordinates Z,W have positive valuations (Z=O(lambda^2)/lambda, W=Y/gamma) and reduce to (0,0), a smooth point. At the quadratic place, v11(U0/alpha-1)=1/11: its eleventh power ratio differs from one with valuation one, which implies this value by comparing the binomial terms. Throughout U-U0 in lambda O_(H') we have the same r valuation 1/11 and v11(Y)=1/2; the good-model infinity parameter Z^5/W has valuation 1/220. These points lie on the same good-model infinity disk. In particular the analytic square-root branch in U used below, and the analytic Y branches for k>=7, admit formal integration. The formal log on the good model converges on these disks; composition and integration have the same derivative and zero constant at Q0. The calculations do not identify two different local residue branches by an indefinite integral.

In the linear case let a=U0 modlambda=-1 and b=-1 modlambda. Differentiate the curve equation:
    U^j dU/Y=(6b/11) U^(j-10) dY.
In the linear Y-disk with Y0=0, expansion gives
    Lambda_j(D_k)=(6b/11) U0^(j-10)
      sum_(n>=0) binom((j-10)/11,n) 3^n lambda^(k(2n+1))/(2n+1).
Here coefficients b,U0 on the right before reduction are actual lifts. Relative to the leading valuation k-10, the nth term has valuation at least (2k-10)n-10 v11(n!)-10 v11(2n+1). For k>=7 this is strictly positive for every n>=1. For k=6 it is nonnegative, with equality only at n=5: use 10 v11(n!)<=n-1 and, if v11(2n+1)=r>=2, n>10r-1; for r=1 the first n is 5, next is 16. At n=5 explicitly v11(5!)=0. These valuations grow to infinity. Thus the normalized residue is
    lambda^(10-k) Lambda_j(D_k) =
      -6 b a^(j-10)                  if k>=7,
      -6 b a^(j-10) (1-(j+1)^5)      if k=6.
For the critical term n=5, lambda^60/11^6=1 modlambda and 3^5/5!=-1 mod11. Dropping this term would give an incorrect local basis.

## 4. Quadratic raw logs and the critical weight-six integration

At the quadratic place put a=U0 modlambda=6+2 omega, b=4+9 omega, y0=Y0/lambda^5 modlambda, y0^2=D=8+6 omega. For k>=7 integrate the same differential in Y between Y0 and Y0+c lambda^k. In the binomial expansion of U^(j-10), the term of degree d in the increment, with n binomial factors of degrees one or two, has relative valuation >= (k-5)d-10 v11(n!)-10 v11(d+1). Since d>=n, this is >=2d-10 v11((d+1)!)>=d for d>=1. The leading log of the unramified norm D_k(c) is consequently
    lambda^(10-k) Lambda_j(D_k(c)) = -12 b a^(j-10)c modlambda.
The same is valid for k=11.

For k=6 the analytic eleventh-root series in Y need not converge, and cannot be used. Instead write U1=U0+lambda*u_lift. The equation for Y1=Y0+c lambda^6, divided by lambda^11, has residue
    u^11-a^10 u=6 b y0 c,  u=a z, z^11-z=6 y0 c.
The right side has zero absolute trace over F11 in k'=k(y0), so a root exists; the derivative -a^10 of the residue equation is a unit, giving a Hensel lift u_lift in H'. The residue u may be chosen arbitrarily among the solutions. In the entire disk U=U0+lambda*v, use the analytic square root Y=Y0(1+S(v))^(1/2), S(v)=((U0+lambda*v)^11-U0^11)/(3 b_actual Y0^2). The coefficients of S for degrees l=1,...,10 have v_lambda at least l, with leading coefficient
    lambda^(-l) [v^l] S = -binom(11,l)/11 * a^(-l)/(3D).
The degree-eleven coefficient has valuation one. The log integral is lambda/Y0 times the primitive of (U0+lambda*v)^j (1+S(v))^(-1/2), from 0 to u_lift. All valuations in the next calculation are relative to the prefactor lambda^-4 / y0.

For a monomial of degree d write d=r+11q, where q counts degree-eleven factors of S and r is the sum of other degrees, including the numerator degree. Its coefficient has valuation at least r+q; integration loses 10 v11(d+1). If v11(d+1)=v>=1 then r=10 mod11 and r>=10. Having r+q<=10v forces d<=110v-100, while d>=11^v-1. Thus only two positive-degree critical cases are possible: d=10,q=0,r=10, or d=120,q=10,r=10, and both are equality. For v>=3 the lower bound is larger. If v=0, every positive degree has positive coefficient valuation. This proves convergence and absence of negative-valuation terms after normalization, and controls all tails without a finite precision assumption. In the degree-120 case group the expansion by the power q of S_11; its coefficient contains binom(-1/2,10)=0 mod11, so it vanishes in the normalized residue. At degree 10, lambda^10/11=-1 modlambda.

Define
    K_j=[x^10] (1+x)^j (1 - sum_(l=1..10)(binom(11,l)/11)x^l/(3D))^(-1/2).
Only terms through degree ten are used, so reduce exponent -1/2 to 5 modulo11. Exact values (basis 1,omega) are (0,8),(4,5),(3,6),(10,2),(7,7). An independent inverse-square-root series recurrence verifies them. The surviving normalized integral from Q0 to Q is
    lambda^4 Lambda_j([Q-Q0]) =
      (a^j u - a^(j-10) K_j u^11)/y0 modlambda.
Take the residue trace k'/k. Since z^121-z=6(y0^11 c^11+y0 c) and y0^121=-y0, we get
    T_c=Tr(u/y0)=-6 a(c+D^5 c^11),
    T'_c=Tr(u^11/y0)=a^10 T_c+12 b c.
Thus
    lambda^4 Lambda_j(D_6(c))=a^j T_c-a^(j-10) K_j T'_c.
This expression is independent of the chosen Artin-Schreier root. The independent Python verification enumerates the 11^4 residue field and exhibits actual solutions of both equations c=1,omega; it checks these trace identities directly. It also checks the exceptional denominator cases in finite ranges (the proof above is uniform). This critical calculation is necessary: neither naive first-order integration nor assuming convergence of the eleventh-root series in Y at depth six is justified.

## 5. Exact trace-log matrices, and determination of the second layer

For each B_k, apply phi^i to the raw log by multiplying the jth coordinate by (1-zeta11^(j+1))^i. Its leading factor after dividing by lambda^i is (-(j+1))^i. For k=6,...,10, i=10-k and the normalized residues computed above are now integral. The Galois trace to K multiplies their residues by ten because H/K is totally ramified. For the additional quadratic generator B_11 with i=9, the leading valuation is at least ten in lambda, so its K-log belongs to 11 O_K^5 and is zero in raw reduction mod11.

All these trace-generator logs are integral. Since their classes span J(K_v)/11 J(K_v), iteration expresses the log of an arbitrary point as a convergent 11-adic sum of logs of such representatives. The remaining term tends to zero by compactness of J(K_v) and continuity of the log, so every local log is integral. This is an upper bound on the actual lattice, not just on the chosen points. In the linear place the five rows have rank 5 mod11. In the quadratic place the ten displayed rows have rank 9 mod11, and B_11 contributes zero. Combining with AR144's inclusion 11 O_K^5 subset L_K gives the exact quadratic lattice of index 11 in O_K^5 if desired. The contradiction requires only integrality and the deeper row independence below.

The linear rows, in order k=10,9,8,7,6, are:
    5,6,5,6,5
    6,10,7,9,8
    5,2,1,8,4
    6,7,8,1,2
    0,5,0,0,0
The quadratic rows, in order k=10,9,8,7,6, with c=1,omega for each and coordinates in pairs (1,omega), are:
    6,2,10,9,9,1,8,0,4,5
    9,4,2,1,10,8,0,8,6,10
    5,9,2,4,6,8,1,0,2,8
    2,7,7,9,3,9,0,1,3,5
    6,2,7,3,4,9,7,0,1,4
    9,4,8,4,2,6,0,7,7,8
    5,9,8,5,10,6,5,0,6,2
    2,7,6,3,5,4,0,5,9,4
    0,4,9,4,0,2,6,9,10,6
    9,6,5,1,8,5,10,3,10,7
Their ranks are 5 and 9. Crucially, the rows for k=9,8,7,6 alone have ranks 4 and 8 respectively, equal to their numbers. For an actual D in N_1, its raw log reduction is a combination of just these deeper rows, since N_1/11J(K_v) is generated by them plus the possible B_11. The latter has zero raw reduction and has no effect on the second layer. By independence the coefficients on these rows are uniquely determined by the raw log of D, even though its whole local class modulo 11 (including B_11 and torsion) need not be determined by the raw reduction. In particular the coefficient(s) on k=9 yield the weight-nine invariant via section 2. This avoids treating a raw log reduction as an injective map at the quadratic place.

## 6. The global compatibility space

AR99-RUN-01 and AR98 imply the indicated 11-class components of F0 vanish; AR89/90 bound the global minus weight-nine virtual-unit space of F1 by dimension two. The certified projected cyclic conjugate ratio of the AR104 unit (standard direction) and the projected abelian cyclotomic unit generate this entire ambient space, not necessarily actual Mordell-Weil classes. AR144 computed their coefficient-nine formal Kummer logs in the two residue embeddings (1,omega):
    standard: linear (6,1), quadratic (2,5);
    abelian:  linear (9,7), quadratic (9,7).
The quadratic pair has determinant two, so it is independent. All coefficients are with w=log(1+lambda) the truncated variable, congruent to lambda modulo lambda^2, exactly as in AR144. The leading coefficient of a depth-nine class is the same in these variables. The two local evaluations of ANY global weight-nine class must have one common pair of F11 coefficients in these two directions. It is not enough for each localization separately to lie in its local ambient image.

Recall also the global exact local-log injectivity from AR144:
    Gamma/11 Gamma -> L_K/11 L_K, L_K=Lambda(J(K_q)).
For clarity this uses the actual lattice. Its proof uses injection on each ambient global weight 6,7,8,9 in the quadratic completion, and independence of P and the rational local torsion T0 at weight zero. If a global class has local log divisible by 11 in L_K, subtract a local 11-multiple, leaving only torsion, and the first layer forces the 11-primary torsion coefficient zero. Each higher preimage has nonzero weight distinct from the torsion weight; localization injectivity successively forces membership in M5=11 Gamma. This proof uses neither the full class parity of L nor AR141's good-prime subgroup vanishing.

## 7. Uniform contradiction and classification

Suppose Q is a rational trace point distinct from P. By section 1, h=t+2 in 121 Z11. Set w=h/11 and m=v11(w)>=1. The AR142 uniform expansion, in the two unramified fields, gives
    Lambda([Q-P])=w(c+11^m O^5)
where c is the constant-block vector with entries 3eX/(X-2)^2. Its residues are 8 (linear) and 9+4 omega (quadratic), in every one of the five coordinates. The Abel-Jacobi map is injective on the curve, so D=[Q-P] is nonzero by AR93; Gamma is torsion-free by AR86 and finitely generated. Write D=11^s R with s maximal, R not in 11 Gamma. Here s is allowed to be zero. Linear log integrality and the valuation m of its first coordinate force s<=m. If s<m, the quadratic log of R is in 11 L_K: AR144 proves c_K and 11 O_K^5 belong to L_K. Injectivity from section 6 forces R in 11 Gamma, contradiction. Thus s=m. This exact depth identity does not use AR141.

Put u=w/11^m, a rational 11-adic unit, and let ubar be its nonzero residue in F11. The raw local logs of R are ubar times c modulo11. The raw P logs from AR143 (also independently recalculated in the Python checker) are
    linear (2,1,8,6,7)
    quadratic (3 omega,7 omega,omega,9 omega,5 omega).
The global first layer M0/M1 is the line of P (AR88). In the full linear trace basis from section 5, the coefficients of P and c are respectively (8,7,0,5,7) and (1,7,8,7,2). Their first components have ratio 1/8=7. As the first local weight-zero evaluation of P is nonzero (AR144), this independently confirms the global first-layer scalar: the global class
    D'=R-7 ubar P
belongs to M1, where ubar is lifted to an integer. It is in N_1 at each place.

Divide the raw mod11 log vectors of D' by ubar. They are
    linear (5,1,7,10,3),
    quadratic (9,5,9,10,9,8,9,7,9,2).
By the exact deeper trace-row matrices they have unique coefficients
    linear k=9,8,7,6: (2,8,5,8);
    quadratic k=9,8,7,6 with c=1,omega: (2,5,5,0,8,10,9,1).
Any B_11 coefficient is irrelevant. Consequently the second invariant of D', divided by ubar, has local weight-nine coefficients
    linear: 2/theta = 9+7 omega;
    quadratic: 2(2+5 omega)/theta = 5+2 omega.
Here the evaluation is of a phi-preimage; ambiguities from local torsion have weight zero and cannot affect coefficient nine. Since D' is globally in M1, its unique global phi-preimage exists, and its quotient class has weight nine by AR89. Thus these two coefficients must be localizations of a single element of the global ambient space of section 6. But (5,2) at the quadratic place forces the pair (3,6) in its standard and abelian directions. At the linear place those coefficients predict
    3*(6,1)+6*(9,7)=(6,1),
instead of (9,7). The mismatch is (3,6), nonzero. Multiplying back by any nonzero ubar preserves the contradiction. Therefore no such Q exists.

This rules out arbitrary division depth and all nonzero parameter displacements, not only finitely many moduli. Together with the full coverage in section 1 and the known P it proves the stated candidate classification. There is no appeal to a global rank-one theorem, finite search of rational parameters, or 2-class parity certificate of the degree-33 field. For the retained Beal family, P corresponds to the known imprimitive coefficient ratio (t=-2, A=2Z in chart 1); the second chart was excluded by AR127, and primitivity/positivity rule P out. Other earlier residual branches and original modular assumptions must be checked before interpreting the conclusion beyond this target.

## 8. Reproduction, review, priority

Run python3 beal-search/verifyAR145.py. The independent Python implementation was executed locally, PASS, reproducing the JavaScript derivation of the trace rows, all coefficients, mismatch and full mod121 parameter coverage. It explicitly solves the residue Artin-Schreier equations, verifies the inverse-square-root series by a recurrence, checks the exceptional denominator arithmetic and both row representations by substitution, and checks all ten nonzero scalar multiples of the obstruction. For the prior global ambient input, replay verifyAR144.mjs and its certified unit/class dependencies; AR144 CI already passed. The new CI runs both verifiers and checks that the actual weight-nine basis residues used in AR145 coincide with AR144's output. No independent proof review of the analytic steps has yet been obtained; a targeted checklist follows in AR145-REVIEW-CHECKLIST.md. No claim that a finite-field arithmetic verifier substitutes for the analytic proof.

Classical background: Poonen–Schaefer, Explicit descent for Jacobians of cyclic covers of the projective line (1997), https://math.mit.edu/~poonen/papers/descent.pdf; Stoll, Chabauty without the Mordell-Weil group, arXiv:1506.04286; Bruin–Stoll, The Mordell-Weil sieve, LMS J. Comput. Math. 13 (2010), 272–306. These supply the general context for isogeny descent and saturation. No claim of a new general Chabauty theorem. The explicit two-place trace-log obstruction, including the critical denominator corrections and the resulting classification of this twisted trace curve, is a candidate original application, priority unresolved. Do not describe the whole Beal conjecture as solved. Independent review of the minimal chain and separate Beal reduction is now the priority, not an AR146 expanding finite moduli.
