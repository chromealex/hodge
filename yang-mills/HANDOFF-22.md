# Stage 22 handoff

Parent d172cb704635884eb8d3cfaf171d4ed7a46d83e9. Changes isolated in yang-mills/.

Files: PROOF-22.md, fluctuation-integration.mjs, fluctuation-integration-test.mjs, fluctuation-integration-cli.mjs, run-all.mjs (updated), HANDOFF-22.md.
API: derivativeCertificate(shape,t), verifyDerivative(...), spectrumSplit(shape,mu,K,bits), certificate(shape,beta,t,mu,rLow,rHigh,K,bits), verify(...), makeDiagnostic(shape), localPotential(D,X,beta), twoModeDiagnostic(beta,t,rHigh,points), derivativeDiagnostic(beta,t). Exact rational bounds use BigInt. The imaginary divergence-free slice and positive FP chart are inherited from Stage 21; t<=1/2, eta=t^2+2Lt<1, fixed orthogonal product balls fitting in t. High subspace must have H0 eigenvalues >=mu. Numerical diagnostics have explicit geometry and quadrature budgets.

Results: bare imaginary-coordinate Hessian error <=240t; negative FP log determinant convex with trace/Hilbert–Schmidt Hessian upper bound avoiding a full orbit-dimension multiplier; Haar Hessian; high conditional strong convexity; exact marginal derivative identity and variance correction min(Dmix^2/m_h,r_h^2 Dmix^2); asymmetric effective low Hessian comparison. Restricted local integration only, not the full periodic measure. No arbitrary-boundary estimate, global chart, multiscale weak-coupling closure, physical gap improvement or continuum result. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–21: 17+22+19+22+23 tests passed in JavaScript runtime. Stage 22: 21/21 functions passed in JavaScript runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–22. Examples below are rounded displays of rational budgets (not measured Yang-Mills spectra):
{"L":"2","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":144.00876079088553,"lowEigenvalueLower":3997599854.991239,"strictLowConvexity":true}
{"L":"4","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":144.0318067583807,"lowEigenvalueLower":1169172730.222003,"strictLowConvexity":true}
{"L":"8","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":144.12402619812266,"lowEigenvalueLower":302081724.8308268,"strictLowConvexity":true}
{"L":"16","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":144.49333688436656,"lowEigenvalueLower":74458732.89374131,"strictLowConvexity":true}
{"L":"32","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":145.97641517521578,"lowEigenvalueLower":16860946.33479728,"strictLowConvexity":true}
{"L":"64","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":151.99352807448952,"lowEigenvalueLower":2418022.1857823543,"strictLowConvexity":true}
{"L":"128","beta":"1000000000","t":"1/100000","highCutoff":1,"highConvexityLower":997599999,"covarianceUpper":177.3558557966143,"lowEigenvalueLower":-1195453.1406726774,"strictLowConvexity":false}
One-high-mode restricted quadrature diagnostic: {"beta":100000,"t":0.0001,"rHigh":0.00005,"points":32,"lowNorm":1,"highNorm":1,"overlap":0,"lowDivergence":0,"highDivergence":0,"lowH0":4,"highH0":6,"crossH0":0,"effectiveSecondDerivative":400000.8089633411,"referenceSecondDerivative":400000,"scope":"numerical midpoint integration of one selected high mode with other directions frozen; not full spectral integration"}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/fluctuation-integration-cli.mjs derivatives 1 10000 2 2 2 2
    node yang-mills/fluctuation-integration-cli.mjs split 5 1 2 2 2 2
    node yang-mills/fluctuation-integration-cli.mjs integrate 100000 1 1 10000 5 1 1 20000 1 20000 2 2 2 2
    node yang-mills/fluctuation-integration-cli.mjs diagnostic

Next: estimate the full measure outside the product chart, include boundary terms and prove a multiscale effective interaction estimate. Address the infrared modes with a nonperturbative argument rather than interpreting a finite-chart Hessian as physical mass.
