# Stage 98 — complete-update smoothing and energy-norm approximation below rate one

Scope: actual finite periodic SU(2) Wilson law with extents >=4, beta>=0, N=4V links and the rate-one single-link heatbath H=sum_e(I-E_e) on L2(mu). A finite-volume spectral regularity and approximation theorem, including on the gauge-invariant restriction. NOT a volume-uniform low-energy estimate, a weak-coupling gap, a physical transfer gap or continuum construction. Independent mathematical review required.

## 1. Separate complete words in the exact heatbath semigroup

Each E_e is an orthogonal conditional expectation, a positivity-preserving Markov contraction on L2(mu) and L-infinity(mu). Thus 0<=H<=N I, and the norm-convergent expansion

    exp(-tH)=exp(-Nt) sum_(n>=0) t^n/n! sum_(e1,...,en) E_e1 ... E_en

is the law of a rate-N Poisson word with independent uniform link labels, acting in chronological order on functions by conditional transitions. Split into S_t (words visiting every link) and R_t (remaining words). Independent rate-one clocks or a union bound over the missing labels give

    ||R_t||_(2->2), ||R_t||_(infty->infty) <= min(1,N exp(-t)).

Each term is an actual Markov transition multiplied by its word probability; no conditional independence of configurations is assumed. The operators commute with simultaneous vertex gauge transformations, because every heatbath conditional is gauge equivariant. In particular S_t, R_t preserve invariant observables.

## 2. Kernel and input-variable regularity for complete words

At an update of link e the conditional density against normalized Haar on S^3 is k_e(q|exterior)=exp(h_e dot q)/Z(h_e), with |h_e|<=6 beta. In particular k_e<=exp(12 beta). Each full configuration has density w against product Haar nu with w>=exp(-3 beta N): there are 6V=3N/2 plaquettes, each half-trace in [-1,1], and the normalizing constant is at most exp(3 beta N/2).

Fix a word of length n visiting all N links. Introduce one integration variable per update and mark the last update of each link. Those N variables are the final coordinates y; all earlier updated variables are integrated out. The complete transition density K(x,y) relative to nu(dy) is the integral of the product of the n one-link densities over all nonlast update variables. In this expression the initial coordinates x appear only before their first update. Remove the N marked density factors using the upper exp(12 beta) for each. The remaining factors integrate to one: integrate the unmarked variables in reverse chronological order, since each factor is normalized in its own update variable and all later remaining factors have already been integrated. Marked variables are held fixed. This proves

    0 <= K(x,y) <= exp(12 beta N).

For any fixed input link j, differentiate along a unit tangent on its S^3. An individual kernel depends on the initial x_j only while that link has not yet been updated, and only through the staples of the updated link. A plaquette half trace is an ambient linear functional of each link separately with norm one, and at most six incident faces can be affected. Consequently the derivative of the unnormalized log density has magnitude <=6 beta and that of the log normalizer is bounded by the same number (differentiate under the compact Haar integral). Thus each derivative of log k is bounded by 12 beta. The product derivative and reverse-integration estimate give

    |grad_(x_j) K(x,y)| <= 12 beta n exp(12 beta N).

Both continuity and differentiation under the finite integrals are justified by smoothness on compact products. Cauchy-Schwarz, with w>=exp(-3 beta N), gives int |F| dnu <= exp(3 beta N/2)||F||_(L2(mu)). Summing the complete-word probabilities, using the Poisson mean Nt, yields for every F in L2(mu)

    ||S_t F||_infty <= A ||F||_2,
    Lip_j(S_t F) <= 12 beta Nt A ||F||_2,
    A=exp(27 beta N/2).

Here Lip_j uses geodesic distance in a single link, with all others fixed. Uniform convergence of the Poisson sum and the derivative/Lipschitz bounds follows from the finite first moment. In particular S_t maps the L2 unit ball to a uniformly bounded, equicontinuous family on the compact configuration space, and is compact from L2 to L2 by Arzela-Ascoli. This is smoothing in the INPUT variables, which is needed for approximating observables. It does not assert a local bound independent of N.

## 3. Spectral regularity below one

Let P_a=1_[0,a](H) for 0<=a<1, defined by the spectral theorem. For F=P_a F, set G=exp(tH)F, so ||G||_2<=exp(at)||F||_2. Then F=S_t G+R_t G and

    ||F-S_t exp(tH)F||_2 <= N exp(-(1-a)t)||F||_2,
    ||H^(1/2)(F-S_t exp(tH)F)||_2 <= sqrt(N) N exp(-(1-a)t)||F||_2.

Since S_t exp(tH) P_a is compact and approximates P_a in operator norm as t->infinity, P_a is compact and has finite rank. This proves discreteness with finite multiplicity strictly below one (at each fixed finite volume); it does not place the first positive eigenvalue away from zero uniformly in beta or volume. No claim is made at the threshold one or on the essential spectrum above it.

In fact every eigenfunction F with eigenvalue lambda<1 has a continuous bounded representative. Fix t with r=N exp(-(1-lambda)t)<1. From F=exp(lambda t)(S_t+R_t)F, the operator exp(lambda t)R_t has norm <=r both on L2 and on L-infinity. The source exp(lambda t)S_t F is bounded and continuous by section 2. R_t preserves continuous functions (each finite heatbath word does so, and the Poisson sum converges uniformly on bounded functions). Its geometric Neumann series therefore converges uniformly to a continuous function, and converges in L2 to F. Explicitly ||F||_infty <= exp(lambda t) A ||F||_2/(1-r). Since P_a is finite rank, all vectors in its range are continuous. This boundedness estimate is not a uniform integrability bound as volume increases.

## 4. Explicit polynomial approximation in the energy norm

For integer m>=1 introduce the zonal polynomial smoothing J_m on one S^3 coordinate, with normalized Haar kernel proportional to ((1+x dot y)/2)^m. The normalization is independent of x by rotation invariance. Under this probability kernel the variable u=(1+x dot y)/2 has Beta(m+3/2,3/2) density (the S^3 first-coordinate Haar density is proportional to sqrt(1-s^2)). Thus E||x-y||^2=6/(m+3). The geodesic distance is <=2 times the chord length, giving expected distance <=sqrt(24/(m+3)). For a separately Lipschitz continuous function U, apply the product kernel over all N coordinates and telescope the replacements one at a time:

    ||J_m^(tensor N) U-U||_infty <= N max_j Lip_j(U) sqrt(24/(m+3)).

The output is a polynomial restriction of degree <=m separately in each of the N quaternion coordinates: expand the kernel as a polynomial of x and integrate its coefficients. Since left/right unit quaternion multiplication is orthogonal on R^4, this product smoothing commutes with every vertex gauge transformation. Hence for invariant F in the band, the approximant is itself invariant, without gauge fixing.

Choose U=S_t exp(tH) F, and P=J_m^(tensor N)U. Define

    B=N exp(-(1-a)t),
    C=12 beta Nt exp(27 beta N/2+at),
    D=N C sqrt(24/(m+3)).

With ||F||_2 arbitrary, the actual estimates are

    ||F-P||_2 <= (B+D)||F||_2,
    ||H^(1/2)(F-P)||_2 <= sqrt(N)(B+D)||F||_2.

For centered F subtract the mu mean of P if desired: this does not increase L2 error and leaves energy unchanged. For a band [b,a] with b>0, the relative energy-norm error is <=sqrt(N/b)(B+D); for an eigenfunction use b=lambda>0. These statements distinguish absolute from relative error near the unknown gap.

For a prescribed absolute energy norm error 2^(-s)||F||_2, the arithmetic implementation uses integer t with floor((1-a)t)>=s+2+2 bitLength(N). Let A_bits=ceil(27 beta N+2at), so exp(27 beta N/2+at)<=2^A_bits since e<=4. With L=12 beta Nt and c=ceil(24 N^2 L^2), take m=2^M with M=bitLength(c)+2 A_bits+2s+4+bitLength(N) for c>0. Then sqrt(N) B<=2^(-s-2) and sqrt(N) D<=2^(-s-2), using 2^bitLength(x)>x for positive integers. If c=0 choose m=1 and D=0. In particular the requested bound holds. The degree is represented by its exponent to avoid materializing enormous integers; this is a conservative certificate, not a practical polynomial construction.

## 5. Why this does not yet extend Stage97

Stage97 requires both bounded local support k and degree d, or a quantified tradeoff for growing k,d, so that the exponential rare-event probability beats its polynomial-evaluation cost. Here the approximant can involve all N links (k=N-1), and the guaranteed degree grows very rapidly with beta N. The Stage97 relative exceptional bound on this approximant can be completely trivial. This does not establish a uniform relative exceptional-energy bound on the low-energy band. Even a successful transfer would still require the other collective finite-size hypotheses and a physical-time scale argument.

What is now proved is a precise finite-volume regularity theorem for the actual heatbath spectrum, not a hypothesis that low eigenfunctions are finite local loop sums. To continue, seek partial-update/local conditional smoothing with control of dependence outside a neighborhood, or a collective bound directly on the exceptional energy. The whole-volume smoothing proof gives a baseline and explains why simply increasing polynomial degree is not a viable proof of the continuum gap.

## 6. Implementation

spectral-band-smoothing.mjs implements exact rational/integer error budgets and degree exponent planning; the tests check arithmetic and flags only. No Wilson spectral diagonalization or numerical kernel integration. The analytic compactness and smoothing arguments require independent review. No novelty or formal verification claim.
