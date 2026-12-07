# Stage 51 handoff

Parent 150fb87de6baa915986351c9c9c5142c1433e36c; changes isolated in yang-mills/.
Files: PROOF-51.md, spatial-flow.mjs, spatial-flow-test.mjs, spatial-flow-cli.mjs, run-all.mjs, HANDOFF-51.md.

API: spatialGeometry, spatialAction, force, flowStep, flow, stepCertificate, locality(s,R), requiredRadius(s,target), verifyLocality, heatTail(s,R), physicalHeat(a,t,r), linearAudit, filteredTail(a,n0,n,E,M,g), verifyFiltered, overlap(r,t,E), tightness(loss,t,E), finiteFilterAudit.

Results: complete gauge-equivariant spatial Wilson gradient flow on finite tori, force<=4, Hessian norm<=16, Lie-Euler geodesic descent coefficient h(1-8h). Uniform incidence-graph locality tail exp(4s) sum_(k>R)(12s)^k/k!, fixed-lattice periodic extension limit; bound insufficient at fixed physical nonlinear flow time. Exact curvature heat equation in the linearization, physical diffusive tail, exact integer cochain audit. Full flowed algebra invertible at finite cutoff; slice-preserving reflection positivity; no reduced observable completeness claim. Positive-time filtering gives high-energy squared tail <=exp(-2(n-n0)a E) C(2n0), conditional nonzero spectral measure limit from bounded earlier positive-time norm and convergent shifted moments with positive norm. No actual moment bounds, nonlinear physical smoothing, weak-coupling gap, nonperturbative scale or spacetime continuum theorem.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–50: 745 functions reported passed in JS runtime. Stage 51: 24/24 functions passed; emitted-module replay 24/24 PASS. Initial finite-difference test used mismatched tangent axes; corrected and now checks all three. Full Node.js runner and CI not executed here for Stage 17–51. Floating-point flow tests are diagnostics, not exact numerical integration. Independent mathematical review and formal verification remain open.
Physical flow illustration tau=1, radius=20 (same units; not simulated Wilson ensemble):
{"inverseSpacing":"10","latticeFlowTime":"100","physicalRadius":20,"linearExponent":50,"sufficientNonlinearRadiusLinks":"7199","sufficientNonlinearRadiusPhysical":719.9}
{"inverseSpacing":"100","latticeFlowTime":"10000","physicalRadius":20,"linearExponent":50,"sufficientNonlinearRadiusLinks":"719999","sufficientNonlinearRadiusPhysical":7199.99}
{"inverseSpacing":"1000","latticeFlowTime":"1000000","physicalRadius":20,"linearExponent":50,"sufficientNonlinearRadiusLinks":"71999999","sufficientNonlinearRadiusPhysical":71999.999}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/spatial-flow-cli.mjs flow 3 3 3 1 4 16 913
    node yang-mills/spatial-flow-cli.mjs linear 3 4 5
    node yang-mills/spatial-flow-cli.mjs physical 1 100 1 1 20 1
    node yang-mills/spatial-flow-cli.mjs filter 1 10 10 20 10 1 2 1 1 1

Next: actual nonlinear flowed-observable estimates and positive-time moments, then spectral completeness; the two-loop scale assumption and full continuum problem remain open.
