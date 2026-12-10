# QM-37 — exact periodic O(4) strip embedding, invariant mass-scale comparison, and cutoff mismatch

Baseline e1a80852c556077fc91bb745aa8e3fd689a96f53, 2026-12-10. Follow QM-36. This stage uses explicitly attributed external O(4) preprint results as hypotheses; it does not independently verify their proofs. The new derivations are an exact conditional periodic geometry, an invariant-sector correlation construction, and a scale comparison. None establishes a four-dimensional physical gap or the joint finite-width strip limit.

## 1. Exact periodic conditional O(4) model

Use the QM-34 geometry with periodic transverse direction 2 of even length m>=4 and even time period n>=4. Directions 1 and 3 have lengths at least 5. Integrate every positive direction-1 spatial link with base (0,i,0) at each time t, i modulo m. Freeze all temporal links to I, all transverse spatial links to I, and the two direction-1 opposite links at transverse direction-3 offsets +1 and -1 to +I and -I respectively, for each i,t. Other fixed direction-1 links can be set to I. The two direction-3 spatial plaquette contributions containing each free link cancel identically. The direction-2 spatial plaquettes connect adjacent free links including the periodic seam, and the temporal plaquettes connect time neighbors including the time seam. Each variable-dependent plaquette is counted once. Consequently the conditional action is exactly
    beta sum_(i,t) [q_(i,t) dot q_(i+1,t) + q_(i,t) dot q_(i,t+1)]
with normalized Haar reference. Quaternion SU(2) is the uniform sphere S^3 in R^4 and Re(q q'^-1)=q dot q'. This is precisely the nearest-neighbor ferromagnetic O(4) square-lattice model at inverse coupling beta, with both periods periodic, not a spin-wave approximation. Unlike QM-34's open transverse strip, this geometry matches the periodic rectangles of the external O(4) papers. The fixed exterior is special and no measure estimate for it, or transfer comparison to arbitrary fluctuating Wilson exteriors, is implied.

## 2. External input and scope

OpenAI, Sharp mass bounds for the two-dimensional O(4) model, 2026-09-23, Theorem 1.1 and Proposition 7.1, asserts a unique periodic thermodynamic limit and full positive Osterwalder-Schrader transfer mass M(beta) with c rho(beta)<=M(beta)<=C rho(beta) for sufficiently large beta, rho(beta)=sqrt(beta) exp(-pi beta). Proposition 7.1 supplies a block scale b=L^N comparable to 1/rho(beta) for each sufficiently large beta. Lemma 10.1 and equations (10.2)-(10.4), with the O(4)-equivariant probability kernel of section 5, provide vector-valued pulled-back block observables F,G of norm at most one with component correlation c_FG>=1/8, zero means, and time-support separation d>=b. Invariance makes their correlation matrix c_FG I_4. Equation (10.5) gives the transfer correlation estimate for bounded time-separated observables. The claimed uniqueness of the periodic square limit also gives spatial/time interchange symmetry.

OpenAI, Exact mass asymptotics for the two-dimensional O(4) lattice model, 2026-10-05, states M(beta)~32 exp(pi/4-1/2) rho(beta). This is the FULL transfer energy, not necessarily the bottom of the invariant sector. We do not infer an exact singlet prefactor from it. All imported O(4) claims used below are conditional inputs, not new independent proofs or verified Lean theorems. The release scope note lean/docs/215.md explicitly excludes the separate O(4) spectral-gap result from its Lean formalization; the all-temperature O(n) spin two-point statement is a different result. Sources actually read: HTML rendering of the September theorem, section 7.1 and section 10; October abstract; Lean scope note. Source text links:
    https://wcook04.github.io/plectis-atlas/papers/Sharp-mass-bounds-for-the-two-dimensional-O4-model-September-23-2026.html
    https://github.com/openai/math/tree/main/preprints/Exact-mass-asymptotics-for-the-two-dimensional-O4-lattice-model-October-5-2026
    https://github.com/openai/math/blob/main/lean/docs/215.md
No exhaustive proof audit or independent reconstruction is made.

## 3. Invariant-sector upper bound via separated pairs

In the periodic infinite-plane state of the external theorem, let M_inv be the bottom positive transfer energy restricted to the SO(4)-invariant vacuum-orthogonal Hilbert subspace. This symmetry is the common SU(2) left/right row symmetry under the double cover of SO(4), not the full 4D physical local gauge group. Restriction gives M_inv>=M, including the convention of infinite gap for a trivial orthogonal subspace. The reverse order-of-magnitude estimate needs a separate argument because an upper on M alone does not bound M_inv from above.

Use the block vector functions F,G from section 2. For spatial translation tau_R by R perpendicular to time, form invariant bounded observables A_R=F dot tau_R F and B_R=G dot tau_R G. Their norms are at most one, their time supports are unchanged, and their spatial supports are finite for every R. The full gap and spatial/time interchange symmetry imply spatial clustering of any fixed bounded local observables as R->infinity at FIXED beta and b. In particular E A_R and E B_R tend to zero because F,G are centered, and
    lim_(R->infinity) E[A_R B_R]
       =sum_(i,j=1)^4 (E[F_i G_j])^2
       =4 c_FG^2 >=1/16.
This uses clustering of the local products F_i G_j with their translates, not independence of the block fields in the same pair. The separated time slabs can be positioned as in the OS correlation bound. The centered reflected Hilbert vectors of A_R and B_R are invariant, vacuum-orthogonal, and have norms at most one: uncentered reflected norms are bounded by sup norm, and subtracting the vacuum component is an orthogonal projection. The transfer contraction on this subspace therefore gives
    |Cov(A_R,B_R)| <= exp(-M_inv d).
The same bound holds in the spatial separation limit. Thus M_inv<=log(16)/d<=log(16)/b. With b comparable to 1/rho(beta) for all sufficiently large beta by the external shooting result, this proves, conditional on the cited inputs,
    c rho(beta) <= M_inv(beta) <= C' rho(beta).
It gives order bounds, NOT an exact singlet prefactor, a finite-cylinder eigenvalue bound, or a mass estimate for a fixed number of strips. The argument works in the infinite-plane OS state, and the scalar pair support is allowed to grow in space when taking the infimum of positive energies over all local invariant observables. No uniformity of spatial clustering in beta or R is needed for this iterated argument.

## 4. Physical-scale mismatch on the 4D logarithmic trajectory

Assume the inherited 4D SU(2) logarithmic tuning beta(a)=(kappa+o(1))log(1/a), kappa=11/(3 pi^2), with lengths measured in fixed reference units. The imported order bounds and the derived invariant order comparison imply
    M_inv(beta(a))/a = a^(pi*kappa-1+o(1)) -> 0,
    pi*kappa-1 = 11/(3 pi)-1 = 0.16713624934... >0.
The same is true of M(beta(a))/a. Indeed the square-root beta factor is subpower and the bounded prefactors do not affect the exponent. The independent physical length associated with this O(4) periodic infinite-plane model is a/rho(beta(a)), which grows as a^(-0.16713624934...+o(1)). In particular a finite physical strip of width m a~W has m rho(beta(a)) ->0. It is not automatically in the thermodynamic regime of the O(4) mass theorem. A massive O(4) scaling at fixed nonzero mass would instead require beta=(1/pi)log(1/a)+(1/(2 pi))log log(1/a)+O(1) from rho(beta) comparable to a. This is a scale matching calculation, not a derivation of the 4D running coupling.

Thus even granting the external nonperturbative mass theorem and the invariant comparison above, importing the two-dimensional infinite-plane O(4) mass as a 4D physical mass lower fails on the stated 4D trajectory. This is not a no-gap theorem for Yang-Mills, not a joint m~a^-1 finite-strip estimate, and not an upper bound on the actual 4D physical singlet gap. The restricted surfaces have a different renormalization scale; additional fluctuating 4D directions and interactions could change it. The next acceptance target should be an actual coupling of the conditional surface sector to those complementary degrees of freedom, with a cutoff-uniform all-physical-state inequality, or a direct proof on the full Wilson dynamics. No BP, IR, SSC or historical continuum gate closure.

## 5. Novelty and diagnostics

The equivalence SU(2)~S^3 and the O(4) spin action are classical, as are clustering and the OS spectral bound. The O(4) gap results are external, not original. Candidate technical increment: periodic conditional embedding with exact spectator cancellation; the explicit invariant-sector doubling of the cited vector-block test, and the mismatch of mass scales on the repository's inherited tuning. No priority claim or independent proof verification. The conditional implications must be distinguished from unconditional new gap theorems.

Actually executed deterministic JS diagnostics: 8448 periodic link/plaquette-incidence checks across twenty size choices; 101 finite isotropic-second-moment model checks of the separated-pair correlation contraction (independent copies of a mixture of equal and independent signed coordinate spins on the eight quaternion units); four logarithmic-scale identities. All 8553 PASS. These checks do not test the external O(4) papers, interacting thermodynamic clustering, the physical cutoff trajectory or a Wilson ensemble. Full repository suite not run. Companion qm37-test.mjs reproduces the controls.
