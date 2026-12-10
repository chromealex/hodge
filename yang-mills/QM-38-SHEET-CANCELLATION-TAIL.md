# QM-38 — reflected sheet large-deviation bound for the O(4) cancellation exterior

Baseline 409fb201c9b3d0dd252c71b2f676baa9cb9359cb, 2026-12-10. Follow QM-37. Finite periodic SU(2) Wilson measure, N=2^k>=4, beta>=1. No external O(4) spectral result is needed. The new result is a sheet-specific application of classical site reflection positivity and chessboard dissemination, not a physical mass theorem.

## 1. Exact gauge-invariant defect and general conditional strip

Use coordinates (t,x,y,z), free positive direction-1 links q_(t,y) at x=0,z=0. Denote the two direction-3 staples, both written in the same endpoint convention as the free link, by unit quaternions S_+, S_-. The real trace of each oriented plaquette is q dot S_+ or q dot S_- (orientation reversal preserves real trace). Put h=S_++S_-, r=|h|, and D=2-q dot h. Then

    0<=r<=2, 0<=D<=4,
    r^2=2+2 S_+ dot S_-,
    D>=2-r,
    D=(2-r)+r(1-q dot h/r) when r>0.

The staples transform in the same endpoint representation as q; their relative inner product and r are invariant under all local gauge transformations. Neither r nor the cancellation event depends on a free link. The exact QM-37 exterior has r=0 and D=2 at every site. For arbitrary frozen exteriors the time and direction-2 plaquettes give nearest-neighbor terms beta q_i dot R_ij q_j, where left/right unit quaternion multiplication gives R_ij in SO(4), after consistent orientation; the two direction-3 terms give beta h_i dot q_i. This follows by cycling real quaternion traces of each two-free-link plaquette. Thus the general conditional strip has transported bonds and a random external field, not the zero-field O(4) model. No independence of fields or transports is asserted.

## 2. Wilson partition lower bound

Let V=N^4 and E=sum_p(1-Re U_p), one plaquette of each positive coordinate orientation per site. Haar reference is normalized. Z=integral exp(-beta E). Restrict all 4V links to SU(2) geodesic distance at most r0=1/(4 sqrt(beta)) from I in the unit S^3 metric. Bi-invariance gives plaquette distance <=4r0, so 1-cos(theta_p)<=8r0^2=1/(2 beta). The energy penalty on this product ball is <=3V. The normalized radial Haar density is (2/pi) sin^2(theta), hence for r0<=pi/2 its ball mass is >=8 r0^3/(3 pi^3)=beta^(-3/2)/(24 pi^3), by sin(theta)>=2theta/pi. Consequently

    Z >= exp[-V C(beta)],
    C(beta)=6 log(beta)+4 log(24 pi^3)+3.

No gauge fixing, thermodynamic limit, or perturbation expansion is required. The constant is deliberately crude.

## 3. Exact anisotropic chessboard dissemination

Tile only the (x,z) directions, leaving (t,y) fully periodic inside every tile. Tile (j,k), j mod N, k mod N/2, is the closed cell slab [j,j+1] x [2k-1,2k+1] in (x,z), with full t,y torus. Its central direction-1 links sit at z=2k. Its two 13 plaquettes per (t,y) have bases (t,j,y,2k-1) and (t,j,y,2k). Across all K=N^2/2 tiles these are all N^4 distinct 13 plaquettes, exactly once, including the periodic seam. The two orientations of a shared link or plaquette are never counted as additional plaquettes.

Site reflection positivity holds for the pure Wilson measure in x and z: fix the links within the two antipodal reflecting site hyperplanes. No unit plaquette connects both strict halves. The action splits into a shared boundary action and two reflected half actions, and the conditional product Haar measure likewise splits. For a real function F of one closed half the reflected quadratic form is the integral over boundary links of the square of its half integral against the positive boundary weight. This also applies to complex functions with conjugate reflection. This proof uses neither link-plane positivity nor a gauge fixing.

Let Dbar_jk=N^(-2) sum_(t,y) D at the central links of tile (j,k). For A={Dbar_00>=s}, 0<s<=4, reflections in the tile boundaries transport A exactly to A_jk={Dbar_jk>=s}: x reflection reverses free link orientation and z reflection exchanges the two plaquettes, while real plaquette traces are unchanged. Standard chessboard dissemination via repeated Cauchy-Schwarz in x and z, with block counts N and N/2 powers of two, yields

    mu(A) <= mu(intersection_(j,k) A_jk)^(1/K).

This is the one-event form of the classical chessboard inequality, applied in two directions to slab functions; full periodic t,y directions are spectators. On the disseminated event the nonnegative total Wilson energy satisfies E>=K N^2 s=V s/2, since the used plaquettes partition orientation 13. The numerator is at most exp(-beta V s/2) by normalized reference measure. Combining with section 2 proves the unconditional finite-volume bound

    mu(Dbar_00>=s) <= min(1, exp[-N^2(beta s-2 C(beta))]).

For s>4 the event is empty. The proof extends to any of the translated slabs. It does not use a chessboard inequality for arbitrary single plaquettes or assume their independence.

## 4. Exterior marginal and physical scaling consequences

For 0<=delta<2 and 0<f<=1 let A_ext be the exterior event that at least f N^2 central links have r<=delta. The deterministic bound D>=2-r gives A_ext subset {Dbar>=f(2-delta)} for every possible free-strip configuration. Therefore the exact exterior marginal obeys

    mu_ext(A_ext) <= min(1, exp[-N^2(beta f(2-delta)-2 C(beta))]).

In particular for each fixed delta<2 and f>0, on a sequence N~W/a, beta=(kappa+o(1))log(1/a) with kappa>0 and N powers of two, this is <=exp[-(kappa f(2-delta) W^2+o(1)) a^(-2) log(1/a)]. The fixed-width physical square is taken along these sequences; this is not a claim for arbitrary aspect ratios. The exact prescribed exterior in QM-37 has Haar measure zero; the bound addresses its gauge-invariant thickening, not only that measure-zero point.

More quantitatively, for any u>0, outside an event of probability <=exp(-u N^2), Dbar <=(2 C(beta)+u)/beta (if threshold exceeds 4 the event is empty). The average amplitude defect 2-r is at most Dbar; the same is true of the nonnegative weighted alignment defect r(1-q dot h/r), interpreted as zero at r=0. The exterior amplitude statement is also a statement under the exterior marginal. Thus on growing physical sheets the mean amplitude deficit is O(log(beta)/beta) with this probability, not a pointwise uniform estimate. For delta=2-epsilon, the fraction with r<=2-epsilon is at most (2 C(beta)+u)/(beta epsilon) outside that small-probability event.

These statements isolate the actual additional four-dimensional interaction missing from QM-37: typically a field of magnitude nearly 2 beta in this mean sense. They do not prove a conditional uniform gap, because the four transported neighbor terms can compete with that field and the orientations are correlated. They do not prove a physical transfer gap either. A small equilibrium probability does not bound the multiplication projection by the event on normalized L^2 states (its norm is one whenever the event has positive probability). An energy-relative bound on the physical low-energy subspace or a direct physical transfer comparison is still required. No BP, IR, SSC or historical continuum gate closure.

## 5. Prior art and checks

Classical source for the chessboard method: Marek Biskup, Reflection Positivity and Phase Transitions in Lattice Spin Models, LNM 1970 (2009), Theorem 5.8, p. 50, equations (5.34)-(5.35), https://www.math.ucla.edu/~biskup/PDFs/private/2008-2010/Biskup-LNM08.pdf . The theorem page was inspected. The site-plane Wilson factorization above directly checks the needed positivity. A closely related recent preprint, Large-Field Suppression and Conditioning Obstructions in Finite-Volume Wilson Lattice Gauge Theories, version 2, https://airr.science/papers/ARR-2026-1KD8YWD6KE8SKTHQ/versions/v2/ , states general multi-plaquette large-field chessboard bounds and Haar-ball estimates (Theorem 3.2); its readable overview and theorem excerpt were inspected, not independently verified. Do not claim novelty of large-field suppression, chessboard estimates, or Haar-ball partition estimates. Candidate incremental contribution is the precise gauge-invariant cancellation-exterior marginal, anisotropic sheet tiling with no plaquette duplication, and amplitude/alignment consequence for QM-37. Prior-art search is preliminary, no priority or peer-review claim.

Executed 72598 deterministic JavaScript controls in an isolated JS runtime: 70056 tiling/reflection checks (N=4,8,16), 2512 unit-quaternion identities (signed axes and seeded normalized vectors), and 30 exponent normalization checks. Companion qm38-test.mjs reproduces them. They test geometry and algebra only, not the analytic chessboard theorem, Monte Carlo, continuum construction, or a gap. Full repository suite not run.

Next: prove an energy-relative bound for exceptional sheet exteriors on the physical transfer low band, or exploit the typical transported field in a gauge-invariant block inequality without treating the field as independent or uniformly aligned.
