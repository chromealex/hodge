# Stage 146 handoff

Parent ece2ac0536e6d49677e211f995721a45d4edcfcc. Scope yang-mills only.

Results: actual Stage144–145 auxiliary squared T in Haar-unitary coordinates. First layer multiplier -sum a_l(p)s_p/6 (a_l=3 times number face links in layer); exact face derivative block -(n'+n)^T c a/6 times s_p, n_l=A_l-3, T0 eigenvalue F(n)=n^T c n. Clean face = empty or single longitudinal fundamental. Clean fusion increments Delta>=0, a<=3 Delta, so positive F'-F and ratio |T1 scalar/(F'-F)|<=1/2. Define skew S_p removing all transitions having a clean end; norm<=8 Haar, <=4 Fourier per face, preserves kinetic-square graph domain at fixed lattice. U=exp(t sum S_p), transformed first coefficient W1=hat T1+[T0,S], only dirty-dirty transitions. Flag counting 3b_l<=n_l, sum dirty a_j<=16(n neighbors); positive circulant c-seminorm and shift Cauchy yield sum main numerator<=96F; local Casimir increment summed over dirty faces<=40N, remaining numerator<=480N<=160F. Total <=256F. Fusion norm sums give ||W1 f||_Fourier<=1024||T0 f||_Fourier and symmetric Haar block row form ±1024 T0. W1 P0=0. Reference T0+tW1 complement >=18(1-1024t), uniform L,V,window, t<1/1024. Actual transformed expansion only O_lattice(t²) in graph norm; generator depends on whole layer energies, not face-local, no disjoint-support higher-commutator estimate. No uniform actual auxiliary or physical gap, weak coupling or continuum result. Independent review open.

Tests: 51/51 exact rational clean cancellation, cyclic profile and budget assertions executed in JS isolate using identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-selective-square-dressing-test.mjs
    node yang-mills/winding-selective-square-dressing-cli.mjs budget 64 1920 1 2048
    node yang-mills/run-all.mjs

Next: bound higher commutators of global-energy-dependent S or seek genuinely quasilocal replacement. Do not equate reference separation with interacting auxiliary or physical gap.
