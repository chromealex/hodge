# Stage 34 handoff

Parent 9fec149058e6de307c1c0b894d175a47705c4e49; changes isolated in yang-mills/.
Files: PROOF-34.md, relative-spectrum.mjs, relative-spectrum-test.mjs, relative-spectrum-cli.mjs, run-all.mjs (updated), HANDOFF-34.md.
API: fiberCertificate(beta,m,K,bits), verifyFiber(...), bandCertificate(beta,m,a,E,K,bits), uvBand(beta0,beta,D,m,E,a0,K,bits), verifyUV(...), relativeBridge(gamma,eta,rho,L,bits), verifyBridge(...), memoryBudget(eta,kappa,sigma,n,bits), finiteMemoryAudit(P,coarse,gamma,eta,rho,steps,bits), oddsAudit(table,bits). Exact BigInt rationals; outward root/log enclosures and symbolic dyadic coefficients.

Results: actual joint-law cross-odds bound for Wilson retained-link fibers, I-P^2>=sech^2(beta*m)(I-Pi), actual fiber gap>=1-tanh(beta*m), low-energy residual <=2*a*E*exp(2*beta*m); one-link residual vanishes conditional on Stage 17 UV scaling, not for simultaneous extensive removal by this estimate. Exact projected transfer memory recurrence and positive tail; conditional relative memory/Schur full-spectrum lower with gamma,eta,rho; automatic actual but degenerating memory margin for a fixed fiber. No proof of actual uniform coarse gap or uniform collective memory fraction, continuum theorem or novelty. Finite matrix and joint-table audits are examples, not Wilson spectra.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–33: 368 functions passed in JS runtime. Stage 34: 22/22 functions passed in JS runtime before generating the ES modules. Combined Node.js runner and CI not yet executed here for Stage 17–34; independent mathematical review and Lean verification remain open. Conditional UV examples (beta0=8,D=1,E=a0=1; not actual trajectory data):
{"beta":"100","fiberExponent":"289","singleFiberLogUpper":-44.895925104,"singleFiberDyadicExponent":"44","twoFiberLogUpper":155.104074895}
{"beta":"1000","fiberExponent":"2886","singleFiberLogUpper":-666.387690023,"singleFiberDyadicExponent":"666","twoFiberLogUpper":1333.612309976}
{"beta":"10000","fiberExponent":"28854","singleFiberLogUpper":-6890.802101198,"singleFiberDyadicExponent":"6890","twoFiberLogUpper":13109.197898801}
Hypothetical relative-memory examples gamma=eta=a:
{"rho":0,"physicalGapLower":1}
{"rho":0.25,"physicalGapLower":0.5}
{"rho":0.75,"physicalGapLower":0.133974596}
{"rho":0.99,"physicalGapLower":0.005012562}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/relative-spectrum-cli.mjs fiber 10 1 1
    node yang-mills/relative-spectrum-cli.mjs uv 8 1 1000 1 1 1 1 1 1
    node yang-mills/relative-spectrum-cli.mjs bridge 1 1000 1 1000 1 4 1 1000
    node yang-mills/relative-spectrum-cli.mjs memory 1 2 1 8 3 16 2

Next: prove actual relative memory and collective retained deficit at physical scales, or another uniform physical spectrum estimate; separately establish nonperturbative scaling and continuum construction. Do not equate conditional budgets with proved physical quantities.
