# Stage 43 handoff

Parent e8fc847773ea9b6708330f65164d7bea737aea55; changes isolated in yang-mills/.
Files: PROOF-43.md, anisotropic-transfer.mjs, anisotropic-transfer-test.mjs, anisotropic-transfer-cli.mjs, run-all.mjs (updated), HANDOFF-43.md.
API: weightedRow(bs,bt,r,bits), weightedCertificate(bs,bt,a,bits), verifyWeighted(...), damping(beta,n), kineticBlock(bt), anisotropic(bs,bt,a), verifyAnisotropic(...), hamiltonianCertificate(kappa,lambda), verifyHamiltonian(...), resolventTail(bt,kappa,n,z), coverAudit(ell,N), binaryBridgeAudit(...), kineticDiagnostic(...). Exact BigInt rationals; outward root/grid bounds; numerical trial diagnostic only.

Results: weighted coordinate Lipschitz spectral rate arcosh((sqrt12-12 beta_s)/(2 beta_t)) in the strict anisotropic row region, improves Stage 42 isotropic rate but not endpoint; actual ell=ceil(12 beta_t) SU(2) kinetic pointwise mixing at beta_t>=1, overlapping temporal-column updates with normalized response row <1/2 if beta_s ell<=1/1024. Sufficient beta_s beta_t<=1/13312 yields volume-uniform physical lattice gap >=1/(416 a_t beta_t). Fixed-spatial-volume norm-resolvent Hamiltonian time limit at beta_t=kappa/a_t, beta_s=a_t lambda, transfers the uniform lower >=1/(416 kappa) when kappa lambda<=1/13312. No spatial continuum limit, isotropic weak-coupling mass gap, actual physical scale, or external novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–42: 566 functions passed in JS runtime. Stage 43: 23/23 functions passed; emitted test module replay 23/23 PASS. Combined Node.js runner and CI not yet executed here for Stage 17–43. Independent mathematical review and Lean verification remain open.
Isotropic rational witnesses (rounded display):
{"beta":0.1,"ratioUpper":0.044254128,"dimensionlessGapLower":0.955745871,"previousStage42RationalLower":0.953791448}
{"beta":0.1511,"ratioUpper":0.092305573,"dimensionlessGapLower":0.907694426,"previousStage42RationalLower":0.899253342}
{"beta":0.2,"ratioUpper":0.195106669,"dimensionlessGapLower":0.80489333,"previousStage42RationalLower":0.768545739}
{"beta":0.24,"ratioUpper":0.523486012,"dimensionlessGapLower":0.476513987,"previousStage42RationalLower":0.302531608}
{"beta":0.2474,"ratioUpper":0.955974071,"dimensionlessGapLower":0.044025928,"previousStage42RationalLower":0.002023444}
Anisotropic examples with a_t beta_t=1 and beta_s beta_t=1/13312:
{"betaTemporal":"1","betaSpatial":"1/13312","blockLength":"191","rowUpper":0.846968762,"physicalGapLower":0.002617801,"universalGapLower":0.002403846}
{"betaTemporal":"10","betaSpatial":"1/133120","blockLength":"1919","rowUpper":0.84623411,"physicalGapLower":0.002605523,"universalGapLower":0.002403846}
{"betaTemporal":"1000","betaSpatial":"1/13312000","blockLength":"191999","rowUpper":0.846154647,"physicalGapLower":0.00260418,"universalGapLower":0.002403846}
{"betaTemporal":"1000000","betaSpatial":"1/13312000000","blockLength":"191999999","rowUpper":0.846153846,"physicalGapLower":0.002604166,"universalGapLower":0.002403846}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/anisotropic-transfer-cli.mjs weighted 2474 10000 2474 10000
    node yang-mills/anisotropic-transfer-cli.mjs block 1 13312000 1000 1 1 1000
    node yang-mills/anisotropic-transfer-cli.mjs hamiltonian 1 1 1 13312
    node yang-mills/anisotropic-transfer-cli.mjs kinetic 1000 1
    node yang-mills/anisotropic-transfer-cli.mjs resolvent 1000 1 1 1 10

Next: independently audit the Stage 41/42 and Stage 43 paper arguments. Improve the Hamiltonian strong-spatial-coupling criterion or obtain a collective estimate reaching weak spatial coupling and genuine spatial coarse graining. The four-dimensional continuum problem remains open.
