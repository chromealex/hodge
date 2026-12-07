# Stage 07 handoff

Parent b3bbf64ccfb349e7b28b096c6fefe28959d7b3d7. Changes confined to yang-mills/.

Files: PROOF-07.md, theta-spectrum.mjs, theta-spectrum-test.mjs, theta-spectrum-cli.mjs, run-all.mjs (updated), HANDOFF-07.md.
API: sectors(N), polynomialBasis(N), ratioIntervals(beta,N,K), tailUpper(r,N), compression(B,r,beta,K,bits), positiveCount(matrix,t), eigenBracket(matrix,k), certificate(p,q,N,K,bits), verifyCertificate(p,q,c). Rational BigInt pairs and integer outward matrix bounds. Complete path-label cutoff (1<=N<=5), no physical truncation error left unaccounted for in the isolated graph. Implementation bounds are explicit.

Math: orthogonal monomial-sector construction; exact boundary maximization formula for omitted kinetic eigenvalues; interval matrix enclosure and exact inertia; improved full excited eigenvalue upper bound from positivity and min-max. The full interacting gap certificates are only for an open isolated two-plaquette graph, not arbitrary boundary conditions or large lattice.

Verification: user-reported Mac Node.js Stage 01–06 run-all: 87/87 passed. Stage 07: 14/14 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example runs:
{"beta":3,"N":2,"dimension":11,"certified":true,"ratioUpper":0.05158276008,"gap":2.964567769297535}
{"beta":4,"N":3,"dimension":23,"certified":true,"ratioUpper":0.051387202322,"gap":2.968366119584454}
{"beta":5,"N":3,"dimension":23,"certified":true,"ratioUpper":0.088853506998,"gap":2.4207662541643753}
{"beta":6,"N":4,"dimension":42,"certified":true,"ratioUpper":0.057110158795,"gap":2.8627732657979372}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed here. Approximate decimal output above is for illustration; exact rational witness is the source of the certified inequality.

Reproduce:
    node yang-mills/run-all.mjs
    node yang-mills/theta-spectrum-cli.mjs 3 1 2 28 32
    node yang-mills/theta-spectrum-cli.mjs 4 1 3 28 32

Next: explicit external boundary interactions and uniform conditional estimates for overlapping blocks. No new spatial-volume uniform interval or continuum solution, and no novelty claim.
