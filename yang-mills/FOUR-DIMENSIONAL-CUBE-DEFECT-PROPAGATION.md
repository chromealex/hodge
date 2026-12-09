# Four-dimensional cube-defect propagation and direct physical transfer estimate

Baseline cabd54c8f9fdbff723b63a7fd1445c77ed3642d1, 2026-12-09. Research correction after the user's review: suspend the classical magnetic fibre relaxation route as the main mass-gap argument. Return to the original isotropic four-dimensional periodic Wilson law. This note gives a self-contained conditional propagation calculation in the established cube-defect programme and explicit finite-periodic observation estimates. The weak-coupling seed is NOT established. No original scientific priority or continuum mass-gap claim.

## 1. Exact directional transfer identities

Use the original untwisted SU(2) Wilson partition function Z(l_1,l_2,l_3,l_4; beta) with normalized Haar and identical coupling on each plaquette, periodic extents >=4. Use the same convention in every box. The plaquette normalization exp(beta s_p) versus exp[-beta(1-s_p)] has no effect on a doubling defect because it changes log Z by a constant per four-volume. For each fixed cross-section and choice of time direction, the physical transfer T is positive compact, with simple top eigenvalue lambda_0 and all physical center sectors included, and Z_B=Tr T^B. We use the inherited standard Wilson transfer construction; no claim to a new construction. Isotropy permits any coordinate as the time direction. Write P=T/lambda_0, r_j=lambda_j/lambda_0, r_0=1, and X_B=log Tr P^B. With d_B=2 log Z_B-log Z_(2B),

    d_B=2 X_B-X_(2B) >= X_B >=0,
    t_B=Tr P^B-1 <= exp(d_B)-1,
    d_(2B) <=2 X_(2B) <=2 t_B^2
             <=2 (exp(d_B)-1)^2.                    (1)

The first inequality uses 0<=r_j<=1. The quadratic bound uses sum_(j>0) r_j^(2B) <= (sum_(j>0) r_j^B)^2. Every comparison in (1) keeps cross-section and beta fixed.

## 2. Four-dimensional dyadic propagation

For any N>=4 define Delta_N=16 log Z(N,N,N,N)-log Z(2N,2N,2N,2N). For k in {0,1,2}^4 write F(k)=log Z(2^k_1 N,...,2^k_4 N) and G(k)=2^(4-|k|) F(k), where |k| is the sum of its components. A unit coordinate increment satisfies

    G(k)-G(k+e_i)=2^(4-|k|-1) d_i(k) >=0,           (2)

where d_i(k)=2F(k)-F(k+e_i) is the directional defect in (1). In particular D=Delta_N=G(0)-G(1,1,1,1)>=0. Along every ordering of the four doublings its decomposition is 8 d_first+4 d_second+2 d_third+d_last, with all terms nonnegative.

For D<=1/512,

    Delta_(2N) <=480 D^2.                           (3)

Proof: cap(k) replaces every component 2 by 1. Let E_j be the maximum of G(cap(k))-G(k) over k with at most j coordinates equal to 2. By (2) E_j>=0 and E_0=0. We prove E_j<=2(2^j-1)D^2 for j=0,...,4. The claim is trivial for j=0. Assume it for j<=3. It implies E_j<=D/8 since D<=1/512. For k with j+1 twos choose i with k_i=2 and put a=k-e_i, b=a-e_i. Both a,b have j twos, cap(k)=cap(a), and |a|<=4+j. All capped vectors lie between the zero and all-one vectors coordinatewise, so (2) gives

    0<=G(b)-G(a)<=D+E_j,
    x=d_i(b)=2^(|a|-4)(G(b)-G(a))
          <=2^j(D+E_j)<=9D<=1/16.

For 0<=x<=1/16, exp(x)-1<=x/(1-x)<=(9/8)x. The directional inequality (1) at b, with its other three extents fixed, gives

    G(a)-G(k)
      =2^(4-|a|-1) d_i(a)
      <=(9/8)^2 2^(|a|-4) (D+E_j)^2
      <=(9/8)^4 2^j D^2 <=2*2^j D^2.

Thus G(cap(k))-G(k)<=E_j+2*2^j D^2. This proves the induction. In particular E_4<=30D^2. Since Delta_(2N)=16[G(1,1,1,1)-G(2,2,2,2)], (3) follows. This is the established type of cube-ascent argument, not a new physical mechanism.

## 3. Direct physical spectral consequence of a seed, including balanced rectangles

Suppose at fixed beta there is a side N0>=4 with Delta_N0<=delta<=1/512, where delta>0. Let c=-log(480 delta)>0. Then (3) can be iterated because 480 delta<1, giving, for N_k=2^k N0,

    Delta_Nk <= exp(-c*2^k)/480.                     (4)

Choose the time direction first in the defect decomposition of section 2. For physical spatial cross-section N_k^3 and B=N_k, d_B<=Delta_Nk/8. Equation (1) gives

    r_*^N_k <= Tr P^N_k-1
      <= exp(Delta_Nk/8)-1 <= Delta_Nk/4
      <= exp(-c*2^k)/1920,                           (5)

where r_* is the norm of P on the vacuum complement. Consequently

    <f,(I-P)f> >= (1-exp(-c/N0)) ||f||^2
                  for every f orthogonal to the vacuum,
    m_(a,N_k)=-log(r_*)/a >= c/(a N0).              (6)

At delta=1/512, c=log(16/15). Thus a uniformly small seed on an actual sequence with a N0<=ell gives m>=log(16/15)/ell.

The same lower holds on all rectangular spatial cross-sections with three extents in [B,2B] for a common dyadic B=N_k. Indeed define g(l)=log Z(l)/prod_i l_i. For any one time extent t with others fixed, g=(log lambda_0+X_t/t)/cross_section_volume is nonincreasing in integer t because X_t is nonnegative and nonincreasing. Therefore g is coordinatewise nonincreasing. At fixed spatial cross-section V with sides in [B,2B], write d_B=2BV[g(spatial,B)-g(spatial,2B)]. Both rectangular points lie between the two cube endpoints. Hence

    0<=d_B<=2BV [g(B^4)-g((2B)^4)]<=Delta_B.

Here cube superscript denotes the vector of four equal side lengths in the argument of g. By (1), (4) and exp(x)-1<=2x for 0<=x<=1, r_*^B<=2 Delta_B<=exp(-c B/N0)/240. Taking Bth roots proves (6) on these balanced rectangles. The result is not claimed for arbitrary unbounded aspect ratios.

## 4. Finite-periodic bridge for bounded reflected slab insertions

We can use a parent cube defect to bound non-vacuum thermal weights at HALF the temporal circumference of the doubled periodic cube, on its own spatial cross-section. Let B=2N, spatial sides also B. In the parent defect choose the three spatial directions first and time last. The last directional term has coefficient 1, hence d_N on spatial B^3 is <=Delta_N. By (1),

    t=Tr P^(B/2)-1 <= exp(Delta_N)-1.               (7)

This uses a trace at half time circumference on the SAME spatial cross-section, not a comparison of vacua of different boxes. On the dyadic sequence in (4), for k>=1, t<= exp[-c*2^(k-1)]/240.

Let F be a bounded gauge-invariant lattice insertion in a time slab of w>=1 steps. Normalize its insertion operator M by lambda_0^w, as in CUBE-JOINT-LIMIT.md. Pointwise domination of its kernel by ||F||_infty times the normalized transfer kernel of P^w gives ||M||<=||F||_infty=:K, by applying domination to |f| and the L2 contraction of P^w. The reflected conjugate insertion is M*. For integer h>=0 with B-2w-h>=B/2, let the uncentered reflected periodic correlation and stationary vacuum correlation be

    C_B(h)=Tr(M* P^h M P^(B-2w-h))/Tr P^B,
    C_v(h)=<Omega,M* P^h M Omega>,

where Omega is the normalized physical vacuum on the same spatial B^3. These are exact insertion formulas; h=0 is allowed when the support and insertion construction permit touching slab boundaries. Let z=Tr P^B-1<=t. In the trace numerator the vacuum term is C_v(h); the remaining terms are nonnegative because they are diagonal elements of M* P^h M multiplied by nonnegative powers of eigenvalues. Their sum R<=K^2 t. Indeed each diagonal element is at most K^2, and the long free time power is at least B/2. Also 0<=C_v(h)<=K^2. It follows directly that

    |C_B(h)-C_v(h)|=|R-z C_v(h)|/(1+z)<=K^2 t.     (8)

No rank factor or lower bound on the vacuum wavefunction is needed.

Write D_B(h)=C_B(h)-C_B(h+d), and D_v analogously for positive integer d. The vacuum contribution cancels, D_v(h)>=0, and spectral calculus gives D_v(h+d)<=r_*^d D_v(h). Under (4)-(6), take rho=exp(-c d/N0). If h+2d+2w<=B/2, all three periodic times obey (8), and

    D_B(h+d) <= rho D_B(h)+4 K^2 t.                 (9)

Proof: D_B(h+d)<=D_v(h+d)+2K^2t<=rho D_v(h)+2K^2t<=rho D_B(h)+2(1+rho)K^2t. This does not assume that D_B(h) is nonnegative in finite temperature.

## 5. Conditional finite-volume stability for ordinary local insertions

A second direct consequence removes the need to identify the vacuum wavefunctions of different boxes. Let B=2N_k and take periodic rectangular boxes with all four extents in [B,2B]. Put m=B/2=N_k. Holding three spatial sides in that interval fixed, the directional defect at time m is

    d_m=2m V [g(spatial,m)-g(spatial,2m)]
        <=2m V [g(m^4)-g((4m)^4)]
        <=8 Delta_m + Delta_(2m)/2 <=9 Delta_m.

The volume bound is V<=64m^3, and the normalized free-energy difference telescopes into Delta_m/(16m^4)+Delta_(2m)/(256m^4). Monotonicity and the seed propagation justify each inequality. Thus Tr P^m-1<=exp(9 Delta_m)-1<=18 Delta_m, since 9 Delta_m<=9/512<1/2.

Fix a bounded gauge-invariant local insertion F whose support fits in an open integer box with width at most m in each direction, with the same placement and definition when each volume is enlarged. The insertion may be complex. When a single direction's extent t lies in [B,2B], choose that direction as time and let w<=m enclose the insertion. Then t-w>=m. The normalized insertion M has norm <=K=||F||_infty and the ordinary periodic expectation is Tr(M P^(t-w))/Tr P^t. Its difference from <Omega,M Omega> has magnitude at most 2K(Tr P^m-1), by bounding each non-vacuum diagonal matrix element by K and the normalization error by the same thermal tail. The vacuum term is identical for two time extents with the other three sides fixed, since they use the same normalized transfer and insertion. Changing one side therefore costs at most 72K Delta_m; change all four sides consecutively to get

    | E_box1 F - E_box2 F | <=288 K Delta_(B/2).      (10)

The proof does not require the insertion to be reflection-positive. In particular the sequence of dyadic periodic cube expectations converges at fixed cutoff for every fixed bounded local gauge-invariant observable under the seed. Indeed (10) compares consecutive cubes and the errors are summable by (4). For all boxes in the indicated balanced windows, comparison with the window's smaller cube proves the same fixed-cutoff local limit. On the cube of side B>=2N0 the error to the limit is at most 288 K Delta_(B/2)/(1-480 delta), since successive defects decrease by at least the factor 480 delta. This is a conditional periodic finite-volume estimate, not uniqueness of all Gibbs states. No estimate for arbitrary-aspect boxes, unbounded insertions, or continuum-uniform prefactors is asserted.

## 6. Precisely stated continuum conditional implication

On a joint sequence of actual tuned Wilson couplings beta_j and spacings a_j tending to zero, suppose one proves the following seed condition:

    N0,j>=4, a_j N0,j<=ell<infinity,
    Delta_(N0,j)(beta_j)<=delta<=1/512 uniformly.    (SEED)

Choose B_j=2^k_j N0,j with k_j>=1 and L_j=a_j B_j tending to infinity. The above algebra yields t_j <= exp[-c L_j/(2 ell)]/240. For each fixed continuum separated positive-time word F, suppose its actual bounded gauge-invariant lattice approximants F_j converge in the reflected correlations on this SAME joint sequence, have slab widths with a_j w_j uniformly bounded, and log max(1,||F_j||_infty)=o(L_j). These are explicit additional hypotheses, not consequences of SEED. Then the error in (9) vanishes. For physical time steps a_j d_j tending to tau>0 use rho_j=exp[-c a_j d_j/ell] in (9) (this is at least r_*^d_j; the proof via D_v>=0 is unchanged). Passing to reflected limits gives the direct IR inequality of CONTINUUM-REBASE-262.md, with common rho=exp(-c tau/ell). If only positive h are admitted, take h down to zero using continuum semigroup strong continuity on the word vectors. Under the reconstruction and dense-core hypotheses already stated there, this excludes energies in (0,c/ell).

The existence and identification of such a joint sequence, renormalized probe convergence, and the uniform weak-coupling SEED are not proved here. Nor does (10) allow one to exchange the volume and UV limits unconditionally: K may grow with the cutoff. The earlier finite-periodic cube joint-limit theorem uses a different conditional BP input. There is no proof that a mass gap conversely gives SEED without uniform control of thermal level counting. No historical continuum gate is marked closed.

## 7. The actual unresolved weak-coupling input

This is not a solution of SEED. At beta=0 normalized Haar gives Z=1 and Delta_N=0, but that is not the tuned trajectory. In particular an exact finite coupling continuity estimate by bounding each plaquette separately has volume-size cost: with shifted Wilson action S=sum_p(1-s_p), 0<=S<=12 N^4, differentiation gives Delta_N'=-16 E_N S + E_(2N) S, so |Delta_N'|<=192 N^4. A fixed slack in the seed then certifies only a coupling increment O(N^-4) by this crude estimate. The exact normalized derivative is
    Delta_N'=96 N^4 [ <s_p>_(N^4) - <s_p>_((2N)^4) ]
by isotropy and translation invariance (six faces per lattice site). Its integrated finite-size difference, not the bulk plaquette expectation separately, is the quantity that must be controlled to use a coupling interpolation. This identity is standard differentiation, not an estimate of that difference. No uniformly small defect on the growing weak-coupling seed boxes is established. Do not iterate the constant in (3) as progress on the remaining analytic problem.

## 8. Prior art, user review and handoff

The cube-defect finite-size scheme and quadratic ascent are established research directions. The Sussman–Alpöge programme is explicitly identified in Alberto Francescato's 2026-12-09 three-dimensional fixed-coupling preprint, https://hexagonmath.org/2612.00919v1. Its public abstract also explicitly reports model-only review and implementation hypotheses; no independent check of its seed computation was performed here. The four-dimensional programme of Bhattacharjee et al. (https://github.com/anaxia-research/4Y-M, README, GapFree.lean and related module descriptions) already advertises a quadratic ascent and one-box criterion, including a weak-coupling obstacle. We inspected the public README and abstracts, not the entire source proofs; the present ascent is classified STANDARD / RELATED, not a candidate original solution. See also https://hexagonmath.org/2610.00341v7 for a separate conditional cube estimate. The exact scope of (8)-(10) versus existing volume dependence theorems requires a literature comparison; no priority assertion. All analytic proofs require independent review.

Correction to prior research priorities: uniqueness of the corrected-flat SU(2) magnetic orbit in TWISTED-FIBRE-REGULAR-OBSERVATION-LOSS.md is a standard twisted-holonomy fact, not an original contribution. Its 2D classical relaxation is not a quantum 4D spectral result. The original dossier is amended explicitly, preserving the historical proofs. Do not count this conditional finite-size calculation or classical fibre work as a closure of a fundamental obligation.

Diagnostics: 96 directional and 22 propagation inequalities and 200 reflected finite-spectrum thermal checks in the previous interrupted run; 405 additional balanced-rectangle inequalities for separable synthetic spectra and 200 ordinary thermal tail checks passed in the present continuation. These are algebraic toy-model consistency checks, NOT computations of the four-dimensional Wilson seed, a full repository run or proof verification. No executable files changed. The previous interrupted attempt did not update the branch; this document records the recovered calculation and extension. No numbered stage or historical gate closure.

Next main task: prove SEED (or an independent full infrared spectral inequality) on the actual tuned four-dimensional Wilson law. In particular, determine a nonperturbative way to bound finite-size free-energy differences without assuming the desired spectral suppression. No claim that this has been achieved.
