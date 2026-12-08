# Stage 130 handoff

Parent 82ad8d59f2b66c32fd5119c57c12169e6934aed1. Scope yang-mills only.

Results: actual Stage45 vacuum, Stage127 dressed winding trials L>=16,t<=1e-6. Normalize X_l to unit V_l and tilt mu by w=prod |X_l|²; auxiliary nu, g>=E_mu w/4. Exact residual single/adjacent-pair insertion a_l at each position, scalar s_l and imaginary b_l, |a_l|<=160t², local drift truncation tail <=4t² x0^(k-2). R/sqrt(w)=(sum s_l) fbar+sum Tr(b_l V_l...V_(l-1)). Tilted weighted influence <=1/16+3072t<1/8; scalar covariance with truncation sums to Var_nu(sum s)<=2e11 L t⁴. Joint tensor trace of two imaginary insertions, singlet/triplet decomposition: singlet-singlet zero, remaining terms have a triplet arc. Condition on free private original line links in arc away from insertion support; tilted reference product with triplet mean norm<=1/2, Stage45 absolute term expansion yields uniform contraction (3/4)^m, m>=d/2 for far pairs. Vector second moment <=2e11 L t⁴. Exact individual Rayleigh center r0 minimizes residual, diag centered variance <=8e12 L t⁴. Stage129 near/far offdiag row improves to 2Lt⁴, Stage128 L eta<=t² and 29952 L b^L<=t² bound centered cross, row off<=21000Lt⁴. With G>=I/2, ||(H-r0)Pi|| and ||(I-Pi)H Pi||<=5e6 sqrt(L) t². Keep minimum of old/new off-trial bound. Spectral window halfwidth 1e7 sqrt(L)t² around exact r0 gives >=3/4 mass for every unit trial and injection of dimension V/L. Known center 3L-Lt²/21 requires adding Stage127 uncertainty 2e9 L t³. No complementary lower, isolated true band, length-uniform analytic radius, weak coupling or continuum result. Independent review open; dependencies Stages45,127–129.

Tests: 17/17 exact rational budget and finite tensor-singlet assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-centered-variance-test.mjs
    node yang-mills/winding-centered-variance-cli.mjs budget 64 1 1000000 1 1 10000000 1
    node yang-mills/run-all.mjs

Next: dressed defect-energy comparison on the complement, or higher-order quasi-local normal form; do not identify spectral concentration with isolation or a physical mass gap.
