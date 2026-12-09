# Stage 236 — all-function low-band blindness of noisy covariant spatial block averages

Baseline ad6f9876d6fb1949a19f1493dcfe1581b588aecf. Actual untwisted finite spatial SU(2) Wilson theory with stationary restored Euclidean path (Stage35), beta>=0, spatial periods multiples of b>=2 and >=2b. Test a new lossy spatial observation: the full quaternion means of volume-averaged transported paths (Stages156,159,160), with independent isotropic Gaussian measurement noise at a specified resolution. Obtain an actual all-function upper on physical low-band retention, not merely a bound on the amplitude of the observed means. This rules out this particular precision regime as a robust coarse observation. It is not a bound for the noiseless means, their exactly rescaled values, long-flowed observations, or the physical mass gap. Independent review required.

## 1. Gauge-covariant observation and the actual uniform conditional signal budget

Choose K>=1 deterministic oriented positive coarse spatial edges with length b, connecting distinct coarse vertices. For each use the full unnormalized quaternion mean of Stage156:
    M_e(U)=b^-3 sum_(u in {0,...,b-1}^3) C_X(u) L_(X,mu)(u) C_(X+b e_mu)(u)^-1.
For the connector trees choose the coordinate order with mu FIRST for this edge (any fixed order for the other two coordinates). This is a specified variant of the common-order observation, chosen so that Stage160's private-link proof applies separately to EVERY chosen edge after a coordinate permutation. The path length and gauge covariance are unchanged by this choice. Each M_e is in the closed unit quaternion ball, transforms by g_X M_e g_Y^-1 and is a continuous polynomial in original links and their conjugates. We do not normalize by |M_e|.

Write M for the vector of all K means in R^(4K), with ordinary counting Euclidean norm. Let X_1 denote the full physical orbit of the adjacent spatial slice in the actual stationary path. Stage160's conditional moment holds with the entire exterior of the central slice fixed, not just for the stationary vacuum. Its argument selects b private links in a pair of different transverse path offsets and integrates independent tilted Haar; all equal-transverse pairs cost b^-2. By tower and linearity, without any joint independence of the K means,
    E[|M|^2 | X_1] <= S,
    S=K [b^-2 + (1-b^-2) exp(-b/(4 beta+2))],              (1)
with the exponential term replaced by zero at beta=0. The statement also holds with the previous full physical orbit in place of X_1. It is valid uniformly in spatial volume and in the neighboring slice. We use no continuum scale or low-energy assumption to prove this bound.

Let G be a standard independent Gaussian in R^(4K), independent of the complete restored path. Observe Y=M+sigma G for sigma>0. This observation is gauge equivariant in distribution: the original vertex gauges at the coarse endpoints act by left/right unit quaternion multiplication on each block of G, which is an orthogonal transformation preserving its product Gaussian law. The physical observation consists of invariant functions of Y (including any quotient/trace/normalized-direction functions where defined); we will prove a stronger upper allowing ALL raw functions of Y. This is a deliberately noisy observation, not an assertion that the Wilson measure itself includes this measurement noise.

We even allow one extra bit H=1_(|M|>r) revealing whether the exact signal exceeds a chosen radius r>0 before the noise. The event is gauge invariant. Information can only increase when that bit is supplied. No claim is made that the experiment can infer H from Y alone.

## 2. Conditional Gaussian mixture comparison with a rare large-signal flag

Put epsilon=S/sigma^2 and assume 0<epsilon<=1/4. Choose
    u=sqrt(epsilon),   r^2=sigma^2 u.
By (1) the conditional probability of H=1 given X_1 is at most S/r^2=u, uniformly. Write x for X_1, q_x=Pr(H=0|x)>=1-u. Given x and H=0 the signal M lies in the ball of radius r and has conditional mean zero. To justify the last assertion, central-slice vertex gauges remain a symmetry even after conditioning on X_1 and H, since they act on neither the neighboring physical orbit nor the norm flag. At a coarse edge's source vertex, the center gauge -I flips that edge mean, with its distinct target unchanged. This may flip other means as well but preserves the total norm. Thus each quaternion component has conditional mean zero. No independence of different means is required. The statement holds almost everywhere by the conditional symmetry of the restored law.

Let gamma_sigma be the centered Gaussian probability of covariance sigma^2 I in R^(4K). The conditional GOOD output probability at fixed x,H=0 has density relative to gamma_sigma
    rho_x(y)=E[exp(y dot M/sigma^2-|M|^2/(2 sigma^2)) | x,H=0].
Jensen and the zero mean prove
    rho_x(y)>=exp(-u/2)   for every y.
With M,M' independent draws from this conditional signal law, Gaussian integration gives the exact identity
    int rho_x(y)^2 d gamma_sigma(y) = E exp(M dot M'/sigma^2).
All signal norms are bounded on this event, so the integrals and interchanges are justified. The real random variable v=M dot M'/sigma^2 has mean zero and |v|<=u. Taylor's integral remainder gives exp(v)<=1+v+exp(u) v^2/2. For u<=1/2, exp(u)<2. Therefore
    ||rho_x-1||_(L2(gamma_sigma)) <= u.
This bound has NO exponential cost in K. The dependence on K is entirely in the actual second moment budget S and the chosen noise scale. It does not assume that M itself is Gaussian or that different blocks are independent.

Define the unnormalized good-output kernel k_x=q_x rho_x, so its integral is q_x. Then
    k_x >= (1-u) exp(-u/2) >= 1/4,
    ||k_x-1||_(L2(gamma_sigma)) <= 2u.                     (2)
These estimates are uniform for almost every x. They concern only the flagged good output; no likelihood-ratio lower for the untruncated noisy mixture was assumed.

## 3. All-function correlation and physical spectral retention

Let f(X_1) be any centered physical L2 function and let g(H,Y) be any square-integrable function of the flagged observation, not necessarily invariant. Put g_0(y)=g(0,y). By the actual good-output lower (2), after averaging over x,
    ||g_0||_(L2(gamma_sigma)) <= 2 ||g||_(actual L2).
For the good part of the mixed expectation use centering E f=0 to subtract the SAME Gaussian test mean for every x:
    |E[conj(f(X_1)) g(H,Y) 1_(H=0)]|
      = |E_x conj(f(x)) int g_0(y) [k_x(y)-1] d gamma_sigma(y)|
      <=4u ||f|| ||g||.
For the bad part Cauchy-Schwarz in the actual joint law and the uniform conditional probability of H=1 give
    |E[conj(f(X_1)) g(H,Y) 1_(H=1)]|
      <=sqrt(E[|f(X_1)|^2 1_(H=1)]) ||g||
      <=sqrt(u) ||f|| ||g||.
These two bounds prove by Hilbert-space duality
    ||E[f(X_1)|H,Y]|| <= c(epsilon) ||f||,
    c(epsilon)=min(1,4 sqrt(epsilon)+epsilon^(1/4)).       (3)
For epsilon>1/4 use the trivial c=1. The proof covers arbitrary complex L2 functions, including nonlinear functions of all output amplitudes, phases and flags, with no bounded-observable or finite-polynomial restriction. Removing the flag or passing to invariant functions cannot increase this upper.

Now consider the physical slice at time zero. By the actual stationary transfer identity, for the SAME centered physical f applied to the two consecutive slices,
    ||f(X_0)-f(X_1)||_path^2=2 <f,(I-P)f>.
The added Gaussian does not change this norm. Conditional expectation contraction, (3) and the triangle inequality yield
    ||E[f(X_0)|H,Y]||
       <= sqrt(2 <f,(I-P)f>) + c(epsilon) ||f||.          (4)
For every normalized centered state in the full band H_phys=-log(P)/a<=E,
    ||E[f(X_0)|H,Y]||^2
       <= min(1,[sqrt(2 a E)+c(epsilon)]^2).               (5)
There is no gap assumption, and the same estimate holds in the neutral sector. It is an upper on retention of any state IF such a centered band state exists. It is not a proof of existence of any light state or an upper on the mass gap. Vacuum constants are excluded by centering, as is essential in (3).

For a coarse observation intended to have energy-relative reconstruction loss <=D <f,(I-P^b)f> with D uniform, (5) shows a necessary limitation: if aE->0 and b a E->0, a nonempty centered band cannot be retained when epsilon->0. For a physical-scale b a comparable to a nonzero constant, the relative inequality is only a contradiction for energies with D b a E sufficiently below one. More generally the direct retention bound (5) rules out near-isometric preservation of a fixed bounded nonempty physical band regardless of b a, when aE and epsilon tend to zero. Do not equate loss of retention with nonexistence of such a band.

## 4. Explicit resolution regime

For beta=O(log b) and b->infinity, the exponential in (1) decreases faster than any power of b. Thus S=O(K/b^2). For any fixed finite family K, noise sigma=b^(-theta) with 0<=theta<1 has epsilon=O(b^(-2(1-theta)))->0. The noise may itself tend to ZERO, yet the entire noisy nonlinear observation becomes blind to every possible bounded-energy centered state along a->0, at the explicit rate in (5). For a growing deterministic family the sufficient condition is
    K[b^-2+exp(-b/(4 beta+2))]/sigma^2 ->0.
The bound may be trivial outside this regime. The physical scale trajectory is not proved here; the displayed conditions are assumptions about a proposed joint limit, not a way to define the lattice spacing by the sought mass.

The Stage160 result controlled only the multiplication by the raw small amplitude. Small amplitude alone cannot exclude information in its exactly rescaled value or discontinuous functions of it; rescaling an exact nonzero signal is invertible. Equations (2)-(5) address a distinct question: robust all-function spectral observability under a specified amount of independent finite-resolution Gaussian noise. They do NOT exclude using exact noiseless M, using noise at or below its natural scale, or a differently renormalized/flowed signal. Nor do they prove that a precision at the natural scale is sufficient to retain the band. Gaussian noise is an additional design choice for this candidate observation, not a restriction imposed on all possible RG maps.

## 5. Handoff and decision

Actual new result: a uniform conditional Gaussian-mixture estimate with a revealed rare large-signal flag, and a full physical band retention upper for this noisy nonlinear block-averaged quaternion observation. It extends the earlier amplitude bound to arbitrary functions of a genuinely lossy observation at an explicit resolution, even if the absolute noise tends to zero. No new positive observability inequality was obtained. No claim of a universal precision obstruction for arbitrary nonlinear maps is made.

A viable continuation must either prove a genuinely positive relative low-band retention bound for a renormalized spatial observation at its relevant scale, or move to the separate independent physical scale problem with a concrete new mechanism. Further exact spectator deletions and refinements of this noisy-observation obstruction are not accepted as progress on the mass-gap gate. In particular no independent collective contraction, physical scale, continuum reconstruction, or all-group extension has been established. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed; the Stage160 moment and geometry arguments remain subject to review.
