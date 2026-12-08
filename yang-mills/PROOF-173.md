# Stage 173 — exact temporal cancellation and collective force-score concentration

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial extents >=4, beta>0, stationary restored Euclidean path of Stages27,35,73, with full physical endpoint fields. Prove an exact noncommutative temporal cancellation for coordinated link variations and a conditional sub-Gaussian score bound, then transfer it to actual relative physical increment energies. The observable is a transported spatial action gradient, not curvature itself, and this result does not supply an all-function neutral correlation bound. Independent analytic review required.

## 1. Conditional slab and covariant variations

Use the full restored stationary window [0,T+1], T>=1, with all temporal links present. Let S be the sum of all spatial and temporal Wilson defects 1-Re U_p in this window; boundary half weights and the true vacuum endpoint factors, if included, are fixed under the variations below. Choose a set of N distinct positive x-directed spatial links with bases on one plane of fixed x coordinate, and use the same set E at every interior time t=1,...,T. (The plane allows transport without any of the chosen x links.) Fix every other raw variable of this window, including all temporal links and both complete endpoint slices, and call this environment Z. Conditional on Z the remaining variables have their exact joint Wilson density proportional to exp(-beta S) against product Haar. We do NOT assume independence of the selected coordinates; they can share spatial and temporal plaquettes.

For each selected base j choose a fixed spatial path at time 0 from a common root to j, using y,z links only. Append the temporal path at j from time 0 to t and call the unit product C_(j,t). Every C is Z-measurable and C_(j,t+1)=C_(j,t) T_t(j), with T_t(j) the positive temporal link. Under arbitrary spacetime vertex gauges C transforms from its root to its endpoint, so it transports left-trivialized color vectors to the common root by conjugation.

Fix real spatial weights w_j, real time weights alpha_t, with alpha_0=alpha_(T+1)=0, and a unit imaginary quaternion n at the root. Let D_n be the derivative of the simultaneous changes
    U_t(j,x) -> exp(s alpha_t w_j Ad_(C_(j,t)^-1) n) U_t(j,x).
Every coefficient depends only on the fixed exterior Z. The corresponding vector field is divergence-free for product Haar of the free variables: it is a sum of independent-coordinate left multiplication generators with fixed coefficients. It generates a global one-parameter group. The score Y_n=D_n S is linear in n. Define the root color vector Y by Y_n=n dot Y. Similarly define the transported spatial force G by n dot G=D_n S_sp, with S_sp the sum of spatial defects only. Under a gauge transformation Y and G conjugate at the root, so their Euclidean norms and the norm events used below are physical invariant path observables. A fixed component n is used only conditionally for the integration argument; it is not itself claimed invariant.

## 2. Exact cancellation on temporal plaquettes and all-field Hessian budget

For a chosen spatial edge from j to j+x its positively oriented temporal plaquette at bond t is
    P_t=U_t(j,x) T_t(j+x) U_(t+1)(j,x)^-1 T_t(j)^-1.
Other orientations have the same scalar trace. Under the coordinated variation it becomes
    exp(s alpha_t w_j v) P_t exp(-s alpha_(t+1) w_j v),
where v=Ad_(C_(j,t)^-1)n, because the next-slice generator is transported by T_t(j) back to v. This is an exact SU(2) identity at arbitrary noncommuting field values. By cyclicity of the scalar part its trace equals
    Re[exp(s (alpha_t-alpha_(t+1)) w_j v) P_t].
In particular an interior bond with equal time weights makes no contribution to ANY derivative of the scalar trace. On the other temporal bonds the absolute first and second directional derivatives are bounded by |alpha_t-alpha_(t+1)| |w_j| and (alpha_t-alpha_(t+1))² w_j², respectively. No approximation in s or weak-field chart was needed for cancellation.

For a spatial plaquette at time t, at most two of its links are selected (all selected links have direction x). Differentiating the product of unit quaternion factors and their inverses twice bounds the absolute second derivative of its half trace by the square of the sum of the absolute generator speeds on that plaquette. This is <=2 times the sum of squared speeds. Each spatial link belongs to four spatial faces. Summing yields
    |D_n² S_sp| <= 8 W2 sum_(t=1)^T alpha_t²,
    W2=sum_j w_j².
Combining with the exact temporal calculation gives, for every free field and every exterior,
    |D_n² S| <= L := W2 [8 sum_t alpha_t²
                             + sum_(t=0)^T (alpha_t-alpha_(t+1))²].     (1)
Also, writing W1=sum_j |w_j|, the vector norm obeys
    |Y-G| <= B := W1 sum_(t=0)^T |alpha_t-alpha_(t+1)|.                (2)
Indeed the scalar bound on n dot (Y-G) holds for every unit n in the three-dimensional root color space. These bounds are uniform in the surrounding spatial volume. The time-boundary term is explicit, rather than omitted in a formal continuum integration by parts.

## 3. Actual conditional score concentration

At fixed Z use Haar integration by parts with the divergence-free generator D_n and normalized density exp(-beta S). For any differentiable scalar H on the free compact product manifold,
    E[D_n H | Z] = beta E[H Y_n | Z].
Taking H=1 gives E[Y_n|Z]=0. Taking H=Y_n gives beta E[Y_n²|Z]=E[D_n² S|Z]<=L. Thus
    E[Y|Z]=0, E[|Y|²|Z]<=3L/beta.                                    (3)
This is the exact score identity with the true conditional fields; no stochastic approximation to the Wilson measure.

For M(s)=E[exp(s Y_n)|Z], take H=exp(s Y_n). Smoothness on the compact free space justifies differentiation and yields
    M'(s)=(s/beta) E[(D_n² S) exp(s Y_n)|Z].
For s>=0, (log M)'<=s L/beta, giving M(s)<=exp(s² L/(2 beta)). Apply the same argument to -D_n for negative s. If L=0 all generators are zero and the estimates are trivial; otherwise Chernoff optimization gives Pr(|Y_n|>=v|Z)<=2 exp(-beta v²/(2L)) for v>0. For a fixed orthonormal root color basis, the event |Y|>=u requires some coordinate >=u/sqrt(3) in absolute value. A union bound over just these three coordinates proves
    Pr(|Y|>=u | Z)<=min(1,6 exp(-beta u²/(6L))).                       (4)
No factor equal to N or T occurs. By (2) the same bound holds for |G|>=B+u. It holds for arbitrary exteriors (using the explicit finite conditional densities), including arbitrarily rough or atypical fields and arbitrary fixed endpoint slices. The estimate does not require the selected links to be conflict independent.

For the useful uniform space-time average choose w_j=1/N, alpha_t=1/T for all interior t. Then W2=1/N, W1=1,
    L=(8T+2)/(NT²)<=10/(NT), B=2/T.
Consequently
    Pr(|G_(N,T)|>=2/T+u | Z)
       <= min(1,6 exp(-beta NT u²/60)).                               (5)
And by the conditional L2 triangle inequality,
    (E[|G_(N,T)|²|Z])^(1/2) <= sqrt[3(8T+2)/(beta NT²)] + 2/T.
This yields a genuine interacting collective average-force fluctuation estimate, including temporal cancellation of all T-1 interior bonds. For a fixed u>0 and increasing N,T with beta NT->infinity and T->infinity, the actual probability of exceeding u vanishes (adjust the threshold by B). No statement about physical rescaling of the force, where u may tend to zero rapidly, is made without checking the exponent. The score is a derivative of the action and has conditional mean zero by integration by parts; this does not assert that every other collective observable has such a score representation.

## 4. Relative physical increment bound, without a rare-state assumption

Let P be the original normalized positive reversible physical transfer in stationary L2(mu), and let C be the path event |G_(N,T)|>=2/T+u. The actual probability bound p=min(1,6 exp(-beta NT u²/60)) of (5) holds conditional on the complete fixed exterior Z, in particular both full endpoint spatial slices X_0,X_(T+1). For every nonnegative integrable function A of those endpoints,
    E[1_C A] <= p E[A].
This includes A=|f(X_0)|² or |f(X_(T+1))|² for EVERY physical L2 f, not just the vacuum or bounded functions. Thus the same probability upper holds under either endpoint-state squared reweighting, including all physical low-energy states and arbitrary superpositions. It is not a slice-local event at either endpoint, so no multiplication projection on the single-slice Hilbert space is asserted.

Use A=|f(X_(T+1))-f(X_0)|² and the exact physical stationary increment identity of Stage35. The result is the actual relative form inequality
    (1/2) E[1_C |f(X_(T+1))-f(X_0)|²]
       <= p <f,(I-P^(T+1))f>.                                       (6)
The coefficient is uniform in physical energy and volume. This is stronger than an additive vacuum-probability estimate for the exceptional event and does not divide by an unknown physical gap. It controls one specified class of path fluctuations. For unions of different force events, a separate estimate or a union bound is needed; no statement about a union over all spatial positions without loss follows.

## 5. Research meaning and limitation

This stage takes a different approach from the worst-field exchanges of Stages170–172: it bounds a genuine collective gauge-covariant observable under the actual conditional Wilson measure, even after weighting by arbitrary physical endpoint states. Internal temporal force terms cancel exactly, leaving a controlled spatial score and boundary contribution. Nevertheless this only controls transported gradients of the action. It neither gives the actual all-function maximal correlation upper for the retained T_k of Stage169 nor proves a Poincare inequality for the complete neutral field space.

In particular the stationary nonflat quantized flux field of Stage163 has zero spatial action gradient, so (5) cannot exclude it or prove decay of all curvature/holonomy degrees of freedom. Flat holonomy differences of Stage172 likewise do not force a large spatial score. No inference that small score means small posterior variance is justified. The probability bound is for raw fine path variables in lattice normalization, not their physically flowed analogues. No independent weak-coupling mass lower, physical cutoff law, or continuum reconstruction has been established; all six global Stage153 gates remain open. A next step must address how non-score collective modes contribute to the physical correlation, or a new independent mechanism for the full neutral spectrum. Repeating improvements of the score-tail constants alone would not resolve that issue. No novelty or formal proof verification claim. Independent analytic review required.

## 6. Implementation

continuum-collective-force-score.mjs computes exact rational temporal norm, boundary and Hessian budgets, outward dyadic concentration and relative endpoint increment factors. The rational bound uses exp(-x)<=2^-floor(x), materialization cap 4096 only weakening the analytic bound. It checks the full noncommuting quaternion temporal variation identity at rational unit-quaternion samples for unequal and equal integer powers, and verifies the uniform-profile constants. These are arithmetic diagnostics, not numerical Wilson integration, actual spectrum computation or independent proof verification.
