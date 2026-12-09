# Stage 226 — exact covariant star decimation and an entropy-density approximation at logarithmic scaling

Baseline e7f24b227f0664549523fd1566eb02bf03594af6. Actual finite periodic four-dimensional SU(2) Wilson law, isotropic L^4 torus, L divisible by four, L>=4, beta>=8. Use the untwisted measure for probabilistic estimates because the inherited Stage53 orthant bound was proved for that measure. The exact algebraic integration also holds with central twist signs. This stage gives a controlled effective-action approximation in relative entropy PER VOLUME after a specific exact local decimation. It does not assert global total variation closeness, a Fourier separation of the physical connection, or a coarse spectral contraction. Independent review required.

## 1. Exact gauge-covariant partial integration

Select direction-0 links whose three transverse base coordinates are even, with arbitrary longitudinal base. There are m=V/8, V=L^4, of them. As in Stage225 no two share an elementary plaquette. Reveal all complementary links R. Every plaquette containing a selected link has precisely one such link and belongs to precisely one star of six faces. In ambient unit quaternion notation its (corrected, if twisted) trace is v_(e,j)(R) dot q_e, j=1,...,6, with a unit coefficient v_(e,j). This coefficient is a signed three-link path oriented to transform exactly as q_e under vertex gauges; this follows from invariance of the plaquette trace for arbitrary q_e. Put
    H_e=sum_j v_(e,j), h_e=|H_e| in [0,6],
    D_e=sum_(j<k)(1-v_(e,j) dot v_(e,k))=(36-h_e^2)/2.
Thus D_e is the sum of fifteen gauge-invariant defects of pairs of staple paths (closed paths of length at most six, possibly with retracing). In particular 0<=D_e<=18.

Define z(t)=int exp(t q0) dHaar(q), and W_beta(h)=log z(6 beta)-log z(beta h). With S_rest the sum of all original plaquette defects that do not touch deleted links, the EXACT normalized retained marginal nu has density proportional to
    exp[-beta S_rest - sum_e W_beta(h_e)]
relative to product Haar on R. The original integrals over deleted variables are precisely z(beta h_e) by rotational invariance, and all field-independent factors cancel from the normalized law. The local interaction is continuous even at h_e=0 and is invariant under every vertex gauge action on R. There is no global gauge choice. This is a geometric decimation of a subset of raw links, not a literal projection onto low physical momentum or a transfer-time coarse graining.

## 2. A one-sided polynomial loop approximation to the exact interaction

Let m(t)=z'(t)/z(t)=E_t q0. Symmetry gives 0<=m(t)<=1 for t>=0. For t>=1 there is an absolute upper
    1-m(t)<=14/t.
To see this set y=t(1-q0). Its probability density is proportional to exp(-y) sqrt(y(2-y/t)) on [0,2t]. The denominator is >=int_0^1 exp(-1) sqrt(y) dy >=2/9; the numerator for E y is <=sqrt(2) Gamma(5/2)<3. The elementary gamma bound follows from Gamma(5/2)=3 sqrt(pi)/4, pi<4. Hence E y<=27/2<14. The argument does not require the asymptotic expansion of a Bessel function.

Integrating m over [beta h,6 beta] shows
    0<=W_beta(h)<=beta(6-h),
    beta(6-h)-W_beta(h)=int_(beta h)^(6 beta) (1-m(t)) dt.
If h>=3 and beta>=8 the right side is <=14 log(6/h)<= (14/3)(6-h)<= (14/9)D, where 6-h=2D/(6+h)<=D/3. If h<3, then D>27/2 and the same entropy difference is <=6 beta<=beta D^2. These bounds cover arbitrary exterior staples, not only coherent ones.

The identity
    (6-h)-D/6=(6-h)^2/12<=D^2/108
motivates the polynomial reference potential
    V_beta(D)=beta D/6 + beta D^2/108.
It is an upper envelope of beta(6-h), so for every exterior, including h=0,
    0<=V_beta(D)-W_beta(h)<=2D+2 beta D^2.                  (1)
For h>=3, use the entropy bound above and V_beta-beta(6-h)<=beta D^2/108. For h<3, use the alternative entropy bound and the same polynomial remainder. The constants are deliberately conservative. In particular the leading pair-loop coefficient is beta/6 in this normalization. The quadratic correction is a sum of products of two loop defects and uses only the same local support, at most eighteen retained links. It is included to ensure the ONE-SIDED comparison, not because it has been shown to equal the second-order effective coefficient.

Define a normalized reference nu_ref on the SAME retained graph by replacing every W_beta by V_beta while keeping beta S_rest exactly. No sign restriction, perturbative density comparison or near-Haar assumption on nu_ref is used.

## 3. Actual expected effective-action error from the original Wilson measure

For every original configuration (including its deleted q_e), write d_(e,j)=1-v_(e,j) dot q_e. The ambient triangle inequality gives
    1-v_j dot v_k <= 2(d_(e,j)+d_(e,k)).
Sum over the fifteen pairs to obtain D_e<=10 sum_j d_(e,j), and by Cauchy-Schwarz D_e^2<=600 sum_j d_(e,j)^2. The left sides are retained-measurable, so their expectations under nu equal those under the full original law. No estimates on a reference ensemble are substituted.

Use Stage53's one-face upper tail in the actual untwisted Wilson law:
    Pr(d_p>=u)<=exp[-lambda (u-d_*)_+],
    lambda=7 beta/32, d_*=768 B/(7 beta),
    B=1+(6+2/V)log 2+log(beta/8)/L.
As in Stage53 the bounds require all periods divisible by four and the inherited reflection-positivity and entropy derivations. The probability is zero for u>2. Integrating the tail, or using the nonnegative reference variable d_*+Exp(lambda), gives
    E d_p<=M1=d_*+1/lambda,
    E d_p^2<=M2=d_*^2+2 d_*/lambda+2/lambda^2.
The moment bounds require no independence. Consequently E_nu D_e<=60 M1 and E_nu D_e^2<=3600 M2, uniformly in e. Define the nonnegative difference of total effective actions
    T(R)=sum_e [V_beta(D_e)-W_beta(h_e)].
Then (1) proves
    E_nu T <= m [120 M1+7200 beta M2].                    (2)
In particular M1<=C B/beta and M2<=C B^2/beta^2 since B>=1; hence
    E_nu T/V <= C B^2/beta.                               (3)
All constants are independent of L,beta; the entropy factor B is displayed, not treated as constant outside its intended regime. In a joint beta->infinity, beta=O(log L) sequence, B is uniformly bounded and the error density tends to zero as O(1/beta). The result also holds in any sequence with B^2/beta->0. Markov's inequality gives convergence of T/V to zero in nu probability on these sequences. This is a genuine normalized effective-action estimate on the actual retained law, not the global-near-flat approximation of Stage224.

## 4. Relative entropy and pressure comparison without an unproved reference estimate

Use partition functions Z_exact and Z_ref for the two explicitly normalized-potential formulas in sections 1–2 (with the same retained Haar measure and the same additive convention). Since T>=0,
    Z_ref/Z_exact=E_nu exp(-T)<=1.
Jensen gives
    0<=log(Z_exact/Z_ref)<=E_nu T.
Also log(dnu/dnu_ref)=T+log(Z_ref/Z_exact). Hence
    0<=KL(nu || nu_ref)=E_nu T-log(Z_exact/Z_ref)<=E_nu T.
Divide by V and apply (2)–(3). Both the effective pressure difference per original vertex and the relative entropy per original vertex are O(B^2/beta). At logarithmic scaling with beta->infinity, both tend to zero. This argument needs no control on expectations under nu_ref: the one-sided polynomial envelope is essential to its simple direction. The reverse relative entropy is NOT bounded here.

This is not a uniform small interaction norm. A total bound of order V/beta may diverge, and the Pinsker inequality cannot make the full laws close from this density estimate. Nor does small entropy density imply low-mode agreement. For an explicit illustration, on M independent bits take P_M to be uniform and Q_M to be the law obtained by first choosing a fixed fair global bit G, setting bit 1=G, and independently drawing all other bits with their original fair laws except bit 2 which equals G with probability 3/4. Both have full support and KL(P_M||Q_M) is the same finite positive constant for every M>=2 (the remaining M-2 bits cancel). The observable 1_(bit1=bit2) nevertheless has means 1/2 and 3/4 respectively. Thus vanishing entropy density does not even imply convergence of a chosen bounded observable without further structural input. This elementary example is not a Wilson counterexample.

## 5. Handoff and next genuine requirement

New results: exact elimination of V/8 links into fifteen pair-staple defects per star, a one-sided polynomial effective action, and a vanishing entropy/pressure density error on the actual measure at beta->infinity with beta=O(log L). This is a partial integration of local fluctuations, not a full gauge-covariant low-momentum decomposition. Untouched microscopic Wilson plaquettes still occur, and the polynomial reference itself is at strong stiffness, not a proven infrared contraction class. No claim is made that further eliminations preserve the one-sided error bound: the next eliminated variables see the generated loop interactions and are no longer generally independent tilted Haar factors.

For the next meaningful stage, seek a stable multiscale comparison class including the generated loop interactions, or a local conditional/relative-energy control of the approximation that can be transported to a complete physical spectral channel. In particular an independent estimate on low physical mode expectations or time-separated collective correlations is still required. Accumulating more entropy-density comparisons alone cannot close the physical scale or spectral gap gates. All six global continuum gates remain open. No numerical Wilson integral, numerical tests, formal verification or independent review is claimed; the Stage53 tails and the new derivation need independent review. Exact decimation with signs holds for the twisted action, but the probabilistic error estimates in this stage are restricted to the untwisted theory.
