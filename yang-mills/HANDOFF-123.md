# Stage 123 handoff

Parent c2eccdbda9afcd4a6bfc466bb084bbf99b0ec1a5. Scope yang-mills only.

Results: actual continuous-time spatial SU(2) Hamiltonian K=A-2t M, t=kappa lambda, extents>=5. Retain ENTIRE lowest free band of single odd direction i, straight winding loops x of length L, dimension V/L, Casimir 3L. Root-only Stage122 complement resonant; complete-band Q has free separation >=1. Explicit fixed-lattice Neumann disk |z-3L|<=1/4, |t|<=1/(24V). Second order: disjoint face norm² 1/4 denominator12, shared face label0 norm²1/16 denominator6, label2 norm²3/16 denominator14, 4L incident faces. Winding diagonal -F/12-L/21, vacuum -F/12 (F=3V), so vacuum-subtracted band energy (3L-L t²/21+O_lattice(t³))/(2kappa). Parity selection n>=L d_transverse(x,y) on Schur offdiagonal. Nearest minimal ribbon L faces: surviving simple deformed loop channel at each stage, amplitude1/4 per face, denominators6 c(S) for cyclic runs of processed faces. Catalan recurrence gives sum reciprocal run products = L Catalan_(L-1)=binomial(2L-2,L-1). Exact leading nearest hopping -J_L t^L, J_L=binomial/(2^L 6^(L-1)), and transverse Fourier dispersion -2J_L t^L(cos p_j+cos p_k) plus common branch and O_lattice(t^(L+1)). No volume-uniform remainder, no weak-coupling gap, no neutral sector conclusion or continuum proof. Independent review open; dependencies Stages45,48,59,122.

Tests: 24/24 exact rational coefficient, geometry and Catalan recurrence assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-band-ribbon-test.mjs
    node yang-mills/winding-band-ribbon-cli.mjs coefficients 64 64 64 0
    node yang-mills/winding-band-ribbon-cli.mjs ribbon 10
    node yang-mills/run-all.mjs

Next: volume-uniform vacuum-relative higher-order connected ribbon control, or genuinely nonperturbative mechanism. Do not extrapolate the fixed-volume strong-coupling expansion to weak coupling or infer the full gap from one odd band.
