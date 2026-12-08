# Stage 137 handoff

Parent 77fe50311e17cc0919ec28ef3c843af259484bb0. Scope yang-mills only.

Results: Stage136 conditional raw layers B_l and actual vacuum low/high projections. At t=0 global Q_l commute, common low intersection is straight winding P0 (rank V/L), S0=sum Q_l has gap exactly1 (disjoint transverse plaquette at one layer witness). At fixed lattice actual fiber projections analytic near zero in norm after unitary density multiplication; gauge/plane covariance preserves physical odd space. On each face incident to a bare winding edge in source l, fusion channels label0/2 with norm²1/16,3/16, conditional source excess 3/11 and target l+1 excess3; D1 coefficients -1,1/3. First-order source low lift requires 1/3,-1/33, target requires zero of those same channels. Distinct (line,face,channel) blocks orthogonal by parity and labels. Least-squares minimum over all physical v of sum ||Q_l^0 v-P_l'(0)f||² = (31L/2178)||f||², optimum half source request; actual Hamiltonian global lift 1/6,-1/42 differs in label2. Bounded analytic projection-sum S_mu(t) has isolated free zero cluster; T(t)=(transformed Q_l), Schur at z=O(t²) yields effective t² least-squares form; common density multiplication derivative absorbed in v. Actual lowest V/L eigenvalues of S_mu(t)=(31L/2178)t²+O_lattice(t³), so common kernel absent for sufficiently small nonzero t at FIXED lattice. No uniform remainder, no global complement gap or physical Hamiltonian eigenvalue claim. Conditional defect sum is frustrated; its own extensive energy and physical threshold must be controlled, not presumed zero. Independent review open; dependencies Stages45,59,123–125,136.

Tests: 20/20 exact rational and finite layer/fusion geometry/least-squares assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-layer-frustration-test.mjs
    node yang-mills/winding-layer-frustration-cli.mjs coefficients 64
    node yang-mills/winding-layer-frustration-cli.mjs geometry 5 6 7 0
    node yang-mills/run-all.mjs

Next: quantify the actual defect-projection sum above its nonzero dressed background, or choose compatible local energy allocation; do not identify free compatibility or local conditional gaps with a physical gap.
