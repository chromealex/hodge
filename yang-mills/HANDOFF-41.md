# Stage 41 handoff

Parent 439d81adfe0cd2e30f555a33437f2023f9d96744; changes isolated in yang-mills/.
Files: PROOF-41.md, tilted-diffusion.mjs, tilted-diffusion-test.mjs, tilted-diffusion-cli.mjs, run-all.mjs (updated), HANDOFF-41.md.
API: tiltGap(H,bits), verifyTilt(...), feasibleSlope(H,c), potentialAt(...), mixtureCertificate(H0,R,m,K,bits), verifyMixture(...), wilsonLocal(beta,kind,H0,m,K,bits), latentBudget(Hmin,Cfield,bits), collectiveBudget(beta,a,Astationary,Atransition,K,bits), uvAudit(beta0,beta,D,E,a0,K,bits), verifyUV(...), antipodalCertificate(R,K,bits), tiltDiagnostic, antipodalDiagnostic. BigInt rational and symbolic dyadic arithmetic, numeric quadrature explicitly diagnostic only.

Results: all-field S^3 tilted diffusion gap >=max(3,H-3) via radial/angular supersolutions; arbitrary product tilt mixture C<= [1+2m R^2 min(1/4,1/lambda) exp(mR)]/lambda; actual one-link Wilson stationary and transition conditional constants <=1/3+(2/3)beta^2 exp(2 beta), <=1/3+beta^2 exp(beta)/6 respectively, independent of surrounding volume. Product color mixture costs remain explicit; conditional latent Poincare estimate. Antipodal mixture lower exp(R)/(192R^3) demonstrates generic exponential cost. Conditional Stage 25 physical bridge with actual full approximate tensorization constants A_mu,A_nu and UV allowance. No proof of these collective constants or actual weak-coupling full/reference gap, actual physical scale, continuum theorem or novelty claim.

Verification: last user-reported Mac Node.js Stage 01–16: 256/256 PASS. Stages 17–40: 522 functions passed in JS runtime. Stage 41: 22/22 functions passed; emitted test module replay 22/22 PASS. Combined Node.js runner and CI not yet executed here for Stage 17–41; independent mathematical review and Lean verification remain open.
Tilted diffusion rational witness examples:
{"H":"0","gapLower":3,"poincareUpper":0.333333333}
{"H":"1","gapLower":3.120770138,"poincareUpper":0.320433724}
{"H":"3","gapLower":3.902205763,"poincareUpper":0.256265317}
{"H":"10","gapLower":9.055512754,"poincareUpper":0.110429969}
{"H":"100","gapLower":97.277843249,"poincareUpper":0.010279833}
{"H":"1000","gapLower":997.028696527,"poincareUpper":0.00100298}
Conditional UV examples beta0=8,D=1,E=a0=1:
{"beta":"100","logACmuUpper":-36.46461184,"logACnuUpper":-137.66395022,"logCollectiveProductAllowanceLower":25.867977107}
{"beta":"1000","logACmuUpper":-653.248028158,"logACnuUpper":-1654.845702567,"logCollectiveProductAllowanceLower":638.046223239}
{"beta":"10000","logACmuUpper":-6873.411284861,"logACnuUpper":-16874.831953145,"logCollectiveProductAllowanceLower":6853.604309756}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/tilted-diffusion-cli.mjs tilt 100 1
    node yang-mills/tilted-diffusion-cli.mjs stationary 10 1
    node yang-mills/tilted-diffusion-cli.mjs transition 10 1
    node yang-mills/tilted-diffusion-cli.mjs uv 8 1 1000 1 1 1
    node yang-mills/tilted-diffusion-cli.mjs antipodal 50 1

Next: independently control collective variance/field mixing for the actual stationary and transition laws, or another full-spectrum estimate. Do not equate improved local diffusion bounds with a proof of the collective physical gap. Audit analytic dependencies, actual UV construction and continuum reconstruction separately.
