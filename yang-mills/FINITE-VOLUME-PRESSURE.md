# Finite-volume pressure investigation — a rank-free certificate, not an infrared bound

Baseline b2a2857e24af788282f56ee7f2691cdc12ce9459, 2026-12-09.
We tried the finite-volume partition-function route instead of continuing the boundary-skeleton estimates. The actual weak-coupling pressure bound was NOT obtained. This note gives a rigorous finite-cutoff certificate with explicit errors for the full thermal trace (not just individual eigenvalues), then records exactly why it does not prove a uniform estimate on the tuned continuum trajectory. No new numbered milestone or closed gate.

## 1. Source scope and normalization

Bhattacharjee et al., Proof of the Yang–Mills Mass Gap from a Finite-Volume Bound, version 4, posted 8 December 2026, https://www.preprints.org/manuscript/202611.1282, DOI 10.20944/preprints202611.1282.v4. The abstract explicitly leaves its weak-coupling finite-box inequality open. The accompanying public repository https://github.com/anaxia-research/4Y-M (README accessed on 9 December) describes a sufficient bound (P) on the vacuum-normalized log trace on a specified physical box, and an orbit/refinement conjecture to propagate the bound. It also discusses the free-field obstruction and explicitly distinguishes finite spectral algebra in Lean from analytic statements in the paper. Neither the full version-4 PDF nor the raw OneBox.lean and ClosureConjecture.lean files were retrieved in this investigation. We do not import the source's constants, exact box geometry, propagation theorem, or coupling conversion. The following is an independent certificate in our own transfer convention, not a verification of their complete argument.

At fixed spatial torus of even side N>=4 and beta>=0, let T be the actual positive compact physical SU(2) Wilson transfer of Stages01/27/228, with simple maximal eigenvalue lambda_0>0. Write P=T/lambda_0 for its normalized spectral operator (unitarily equivalent to the physical stationary Markov operator). For integer B>=2 define

    Z_B=Tr T^B,       X_B=log Tr P^B,       R_B=Z_(2B)/Z_B^2.

Temporal circumferences B and 2B use the SAME spatial torus and beta. Multiplicative constants per time bond cancel from R_B and X_B. Arbitrary box-dependent normalization factors do not cancel. X_B>=0; no sign or monotonicity in beta is assumed. The actual pressure bound sought on a specified physical box is X_B<=x_* with a small constant x_*>0 independent of cutoff. An upper on R_B is not that bound; a lower close to one can certify it. No equivalence to the external authors' full condition (P) is asserted without checking their normalization and geometry.

## 2. Vacuum-free pressure certificate by two-sided dyadic trace estimates

Let r_i=lambda_i/lambda_0, with r_0=1 and 0<=r_i<=1. Since the trace is finite, 0<=X_(2B)<=X_B. The exact identities

    -log R_B=2 X_B-X_(2B),
    X_B= sum_(j=0)^(k-1) 2^(-j-1) [-log R_(2^j B)]
                     +2^(-k) X_(2^k B)                 (1)

follow by cancelling the common lambda_0 powers and telescoping. Set S_k equal to the displayed finite sum. Using X_(2^k B)<=X_B gives the certified enclosure

    S_k <= X_B <= S_k/(1-2^(-k)).                       (2)

This is valid at every fixed cutoff, with no ground-state eigenfunction or estimate of its energy. If actual cyclic partition functions at the required times are available, the width of the certificate relative to the upper endpoint is at most 2^-k. It is not necessary to send time circumference to infinity at each cutoff. The maximum time circumference for k ratios is 2^k B. For fixed k and bounded B a, this time remains physically bounded. All ratios must still be computed for the same spatial torus; (2) does not give spatial-volume propagation.

For a single ratio R_B>1/2, the spectral probability argument of the preceding investigation gives the stronger upper

    X_B <= -log[(1+sqrt(2 R_B-1))/2],                   (3)

and the elementary lower X_B>=-log(R_B)/2. Indeed the largest thermal weight p_0=e^-X_B satisfies R_B=sum p_i^2<=p_0 and R_B<=p_0^2+(1-p_0)^2. These inequalities are sharp in the appropriate two-level or many-small-level limits. A ratio close to one and small normalized pressure are thus interchangeable sufficient targets with explicit constants; a mere positive ratio is not enough.

## 3. Actual rank-free control of all thermal traces from the positive temporal-star approximation

Use the positive finite-rank transfer T_M of Stage228 at the SAME spatial torus and coupling. For the m=N^3/2 even spatial stars, set n=2M+1 and choose

    n>=max(1,72 beta,log_2(m/epsilon)),  0<epsilon<1.

Stage228 proves the pointwise physical orbit-kernel comparison

    (1-epsilon) K <= K_M <= K,                         (4)

as well as positivity of both operators. This is an all-field bound on the ORIGINAL normalized Wilson kernel, obtained by truncating the positive even Haar-star series after degree 2M, not an entrywise spectral approximation. In particular T_M is a single fixed transfer independent of time circumference. It uses the original spatial weights and the exact physical Gauss projection. The inherited analytic proofs need independent review.

For every integer B>=2, the trace of the Bth power is the cyclic integral of B copies of its kernel. This follows by the Hilbert-Schmidt composition and trace pairing, or directly from the Wilson path integral. All integrands in (4) are nonnegative. Multiplication and integration give

    (1-epsilon)^B Z_B <= Z_(M,B) <= Z_B.                (5)

There is no prefactor depending on rank or the number of physical eigenvalues. The corresponding maximal eigenvalues satisfy

    (1-epsilon) lambda_0 <= lambda_(M,0) <= lambda_0,

by the positive-kernel comparison applied to the strictly positive top eigenfunction and the operator order of Stage228. With delta=-log(1-epsilon)>0, it follows that

    |X_(M,B)-X_B| <= B delta,                          (6)
    |log R_(M,B)-log R_B| <= 2 B delta.                 (7)

For (6) use log Z_(M,B)-log Z_B in [-B delta,0] and B(log lambda_(M,0)-log lambda_0) in the same interval; their difference has absolute value at most B delta. For (7) the two errors in log Z_(M,2B) and 2 log Z_(M,B) both lie in [-2B delta,0]. Thus the pressure approximation is controlled even when the effective Hilbert-space rank diverges exponentially. A uniform additive estimate on each normalized eigenvalue alone, such as Stage228's min-max estimate, does not establish this: the sum of errors over all levels may diverge. The use of the positive cyclic kernel in (5) is what resolves this particular trace-control issue.

In particular, for beta=O(log N), B=O(N^p) for fixed p, and any fixed required pressure error eta>0 (or eta=N^-q for fixed q), choose epsilon<=min(1/2,eta/(2B)). Then B delta<=2B epsilon<=eta, and the required polynomial degree remains O(log N). No physical tuning is deduced from this choice. It is only an explicit accuracy budget if such a tuning is given independently.

Combining (1)-(2) with (7), the finite-rank traces at times B through 2^k B yield an enclosure on the original pressure without finding lambda_(M,0). Let S_(M,k) be S_k formed using the reference ratios. Then |S_(M,k)-S_k|<= k B delta, by summing the weighted errors 2^(-j-1) 2 (2^j B) delta. Consequently

    max(0,S_(M,k)-k B delta) <= X_B
         <= (S_(M,k)+k B delta)/(1-2^(-k)).            (8)

Alternatively use (6) and a certificate (2) for the reference transfer itself to obtain the often tighter enclosure

    max(0,S_(M,k)-B delta) <= X_B
         <= S_(M,k)/(1-2^(-k)) + B delta.               (9)

These are genuine upper and lower bounds on the full finite-volume physical pressure of the original Wilson law. They do not restrict to a finite list of trial states, a center-even sector, or a guessed vacuum.

## 4. Explicit finite algebra and what is not proved by it

The reference transfer T_M has finitely many polynomial features in the spatial link quaternion coordinates after removal of the strictly positive spatial weights, followed by gauge averaging. Its eigenvalues are the nonzero eigenvalues of a finite feature Gram operator. For rational beta an alternative fully rational pressure-ratio certificate can avoid diagonalization altogether by approximating the ORIGINAL positive scalar plaquette weights in each cyclic integral, rather than approximating the operator.

For this alternative use exp[beta(1+s_p)] with s_p=Re U_p and the positive-argument Taylor polynomial through degree d. The extra exp(beta) per plaquette cancels in the ratio of times 2B and B. For n=d+1>=max(1,24 beta), the tail of exp(t) for 0<=t<=2 beta is <=2^-n by the factorial bound n! >=(n/e)^n and geometric control of later terms. Since exp(t)>=1, this gives a relative pointwise lower 1-2^-n and upper one for each polynomial weight. With P_B=6N^3 B plaquettes in the original isotropic periodic torus, the exact finite polynomial Haar integral Q_B obeys

    (1-2^-n)^(P_B) Z'_B <= Q_B <= Z'_B,                (10)

where Z'_B uses the shifted positive plaquette weights. The corresponding rational ratio Q_(2B)/Q_B^2 has log difference from log R_B bounded by 2P_B [-log(1-2^-n)], provided both use the same degree. This normalization of Z'_B differs from the transfer by at most a common per-time scalar and so cancels in the ratio.

Every Q_B is exactly rational when beta is rational: the scalar plaquette trace is a polynomial in real quaternion coordinates with integer coefficients (inversion is linear conjugation), and normalized S^3 Haar moments vanish for any odd coordinate exponent. For nonnegative integers a_i the even moment is

    integral prod_(i=0)^3 q_i^(2 a_i) dHaar
       = prod_i (1/2)_(a_i) / (2)_(sum_i a_i),

by the Dirichlet law of the four squared coordinates of a uniform unit vector in R^4. All factors are rational rising factorials. Independent link Haar integrals therefore give finite rational sums. This uses the original periodic unfixed variables, with physical cyclic trace recovered by the standard transfer identity; no gauge fixing approximation is needed.

This construction gives a mathematical certificate procedure, not a claim of efficient evaluation. Expansion over all original plaquettes has enormous size. Even the Stage228 reference rank bound binom(2M+24,24)^(N^3/2) is exponentially large in spatial volume. The degree estimate is NOT a polynomial-time complexity bound. Neither Q_B nor the feature Gram spectra have been computed on physically relevant boxes here. Existing positive polynomial approximations in Stages86/228 supply much of the machinery; the present trace certificate is a direct use of them, not an originality claim.

## 5. Result of the actual infrared attempt

We tried to use these certified trace enclosures to propagate a small pressure from the strong-coupling reference to the weak-coupling tuned box. They control truncation error and remove the unknown vacuum normalization; they do NOT supply a comparison of the thermal traces on distinct spatial tori and couplings. Neither positivity of the finite-rank transfer nor its rank bound yields a useful upper on X_(M,B). For example rank alone allows arbitrarily many eigenvalues arbitrarily close to its top; the upper log(rank) grows with N. Individual spectral accuracy, even at every matched index, cannot be summed over an uncontrolled number of high levels. A direct polynomial comparison of the original weights at two different beta values gives errors proportional to the number of affected faces, which diverges on physical boxes. No cancellation of those errors along the coupling orbit has been proved.

The missing nonperturbative statement remains an upper X_B<=x_* (or equivalently a sufficiently strong lower on the matched R_B) on the required physical boxes uniformly along the actual tuned sequence, plus the justified bridge to the continuum/spatial-volume limit. A verified finite-box certificate at one rational coupling and cutoff does not prove that uniform statement. The external abstract and public repository also state that the full weak-coupling inequality/closure remains open. This investigation does not identify their precise propagation hypotheses with ours.

Decision: keep (5)-(10) as explicit finite-volume certification machinery, but do not count it as a new proof stage or improvement of the actual infrared bound. A useful continuation must obtain a genuine upper on the original normalized pressure in the weak-coupling regime or an independently proved matching/closure estimate between resolutions. Merely making the trace approximation more accurate cannot resolve this. No numerical evaluation, formal verification, independent proof review, or originality certification was performed. All six original internal gates remain open, as does the mass gap. The external continuum construction remains separately attributed.
