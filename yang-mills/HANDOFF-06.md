# Stage 06 handoff

Parent 3b39cf89446a7138990c52a7bce0add020a1dca5. All changes isolated in yang-mills/.

Files: PROOF-06.md, two-plaquettes.mjs, two-plaquettes-test.mjs, two-plaquettes-cli.mjs, updated run-all.mjs, HANDOFF-06.md.
API: J(a,h), moment(i,j,k,moment1), rawMatrix(which), intervalMatrix(observable,beta,K), spectralCertificate(p,q,K,bits), verify(p,q,c). Rational pairs [numerator,denominator] use BigInt. Five-state orthogonal kinetic basis, exact signed rational moments, certified exponential and Bessel tails, dyadic square-root upper bounds. The bound accounts for the infinite complement of the retained five states on the isolated theta graph.

Results: AB=C/4+D with shared-edge spin-1 component D; exact multiplication matrices and a certified full interacting spectral ratio on an open two-plaquette graph, including beta=1 and beta=2. Does not extend to an arbitrary block boundary or infinite lattice, and is not a novelty or continuum claim.

Verification: user reported local Mac Node.js run-all.mjs for Stage 01–05: 70/70 passed. Stage 06: 17/17 new functions passed in the JavaScript tool runtime before serializing modules. Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed here.
Reproduce:
    node yang-mills/run-all.mjs
    node yang-mills/two-plaquettes-cli.mjs matrix V
    node yang-mills/two-plaquettes-cli.mjs 2 1 32

Next: enlarge the retained physical representation sectors, sharpen spectral complement bounds, and treat external boundary fields explicitly. Isolated block gap is insufficient for a global gap.
