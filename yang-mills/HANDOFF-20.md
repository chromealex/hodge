# Stage 20 handoff

Parent 1d3d152447d48c0ae241ab5c1c6880aa1d00bf45. Changes isolated in yang-mills/.

Files: PROOF-20.md, fluctuations.mjs, fluctuations-test.mjs, fluctuations-cli.mjs, run-all.mjs (updated), HANDOFF-20.md.
API: openCounts(shape), modeTerm(n,k,periodic,K,bits), openCertificate(shape,K,bits), hessianCertificate(shape,t,K,bits), gaussianCertificate(shape,a,K,bits), verifyOpen/verifyHessian/verifyGaussian, enumerateModes(shape,periodic), incidenceAudit(shape), hessianDiagnostic(shape,scale). Exact rational bounds use BigInt; geometry and finite differences are bounded floating-point diagnostics.

Results: complete open one-form quadratic spectrum modulo linear gradients, min positive eigenvalue = sum of two smallest 1D path Laplacian eigenvalues; periodic transverse and harmonic multiplicities; operator-norm Hessian perturbation <=96 t in bare exponential coordinates; exact free Gaussian transfer dispersion and residual GLOBAL color-singlet gap 4 asinh(sin(pi/L))/a with harmonics removed. Free model demonstrates the infrared obstruction, not gaplessness of interacting Yang-Mills. No nonlinear gauge slice existence, measure Jacobian control, arbitrary boundary estimate, spectral bridge or continuum proof. No novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS (HEAD b340acd). Stages 17–19: 17+22+19 test functions passed in JS runtime; no newer Mac log received in this conversation. Stage 20: 22/22 new functions passed in JS runtime before generating the ES modules. Combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed for Stage 17–20. Exact rational witnesses support the inequalities; decimal examples below are truncated for display:
{"L":"4","openEigenvalueLower":1.171572875253809,"openEigenvalueUpper":1.171572875253809,"strictChartRadiusApprox":0.012203884117227,"freeSingletGapUpperApprox":2.633915793849633,"convexityAt1eMinus5":true}
{"L":"8","openEigenvalueLower":0.304481869954852,"openEigenvalueUpper":0.304481869954852,"strictChartRadiusApprox":0.003171686145363,"freeSingletGapUpperApprox":1.495638803177611,"convexityAt1eMinus5":true}
{"L":"16","openEigenvalueLower":0.076858878387078,"openEigenvalueUpper":0.076858878387078,"strictChartRadiusApprox":0.000800613316532,"freeSingletGapUpperApprox":0.775494074841115,"convexityAt1eMinus5":true}
{"L":"32","openEigenvalueLower":0.019261093311212,"openEigenvalueUpper":0.019261093311212,"strictChartRadiusApprox":0.000200636388658,"freeSingletGapUpperApprox":0.391443469410086,"convexityAt1eMinus5":true}
{"L":"64","openEigenvalueLower":0.00481817517931,"openEigenvalueUpper":0.00481817517931,"strictChartRadiusApprox":0.000050189324784,"freeSingletGapUpperApprox":0.196192024429156,"convexityAt1eMinus5":true}
{"L":"128","openEigenvalueLower":0.001204725215183,"openEigenvalueUpper":0.001204725215183,"strictChartRadiusApprox":0.000012549220991,"freeSingletGapUpperApprox":0.098155063099743,"convexityAt1eMinus5":true}
{"L":"256","openEigenvalueLower":0.000301192643421,"openEigenvalueUpper":0.000301192643421,"strictChartRadiusApprox":0.000003137423368,"freeSingletGapUpperApprox":0.049084921240391,"convexityAt1eMinus5":false}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/fluctuations-cli.mjs open 16 16 16 16
    node yang-mills/fluctuations-cli.mjs hessian 1 100000 16 16 16 16
    node yang-mills/fluctuations-cli.mjs gaussian 1 1 64 64 64
    node yang-mills/fluctuations-cli.mjs audit 2 3 4 5

Next: controlled boundary-aware weak-field integration with nonlinear gauge and Jacobian estimates; explicitly separate physical low-energy modes and exceptional sectors. A bare Hessian or Gaussian approximation cannot substitute for the interacting spectral estimate.
