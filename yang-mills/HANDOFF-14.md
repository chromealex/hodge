# Stage 14 handoff

Parent 8ece7a8789c42ffa6d0f4266ede901192ce122be. Changes isolated in yang-mills/.

Files: PROOF-14.md, multiscale.mjs, multiscale-test.mjs, multiscale-cli.mjs, run-all.mjs (updated), HANDOFF-14.md.
API: certificate(p,q,B0,wp,wq,K), verify(p,q,c), scaleBound(c,levels,M), summedScaleBound(c,levels), pathAddresses(shape,b,X,mu), composedAddresses(shape,b1,b2,X,mu), markedSupportAudit(G,F,marks), geometryMarkAudit(G). Exact rational BigInt arithmetic; scale 2^levels and large exponents symbolic. Geometry uses the Stage 13 bounded periodic lattice. Min-scale presets 2,4,8,16. Real probability conclusion for beta in the certified complex disk.

Results: composition of exact straight-path pushforwards; signed Haar path marks and exact factorization into augmented polymers; full-path and gauge-leaf cancellations; m>=(b-1)l and m>=4(b-1) for nonzero marked polymers; heterogeneous rooted-tree KP majorant uniform in b>=B0; local oscillation tail <=b/4 w^(-max(M,4(b-1))); full conditional-to-Haar TV <=epsilon_(b,0)/4 and same-boundary full-vs-truncated conditional TV <=epsilon_(b,M)/4 (reported separately); summability of exact-scale upper bounds. The B0=2 certificate with R=1/20000,w=2 covers all dyadic levels. No closure of arbitrary truncated effective interactions, new physical gap bound, continuum result or novelty claim.

Verification: user-reported Mac Node.js Stage 01–13: 201/201 passed (HEAD 8ece7a8). Stage 14: 19/19 new test functions passed in the JavaScript tool runtime before generating the ES modules. Disk examples:
{"radius":0.00005,"minB":2,"weight":2,"certified":true,"faceTreeUpper":0.007454458611,"faceKP":0.421700797378,"pathKPPerLink":0.112175199344}
{"radius":0.00008333333333333333,"minB":2,"weight":1.25,"certified":true,"faceTreeUpper":0.007765319904,"faceKP":0.421700797378,"pathKPPerLink":0.112175199344}
{"radius":0.0008,"minB":4,"weight":1.25,"certified":true,"faceTreeUpper":0.011616960464,"faceKP":0.347429389179,"pathKPPerLink":0.087303673647}
{"radius":0.002,"minB":8,"weight":1.25,"certified":true,"faceTreeUpper":0.014929289396,"faceKP":0.3768614231,"pathKPPerLink":0.098553838943}
{"radius":0.0025,"minB":16,"weight":1.25,"certified":true,"faceTreeUpper":0.014706067863,"faceKP":0.362215460836,"pathKPPerLink":0.102162983151}
Scale examples (decimals for illustration):
{"level":1,"b":"2","minimumFaces":"4","oscillationUpperApprox":0.03125,"conditionalTVUpperApprox":0.0078125}
{"level":2,"b":"4","minimumFaces":"12","oscillationUpperApprox":0.000244140625,"conditionalTVUpperApprox":0.00006103515625}
{"level":3,"b":"8","minimumFaces":"28","oscillationUpperApprox":7.450580596923828e-9,"conditionalTVUpperApprox":1.862645149230957e-9}
{"level":4,"b":"16","minimumFaces":"60","oscillationUpperApprox":3.469446951953614e-18,"conditionalTVUpperApprox":8.673617379884035e-19}
{"level":5,"b":"32","minimumFaces":"124","oscillationUpperApprox":3.76158192263132e-37,"conditionalTVUpperApprox":9.4039548065783e-38}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Exact rational witnesses, not rounded decimal values, are the source of the bounds.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/multiscale-cli.mjs disk 1 20000
    node yang-mills/multiscale-cli.mjs scale 1 20000 2 2 1 24 4
    node yang-mills/multiscale-cli.mjs disk 1 500 8 5 4

Next: local interaction-norm stability and propagation of truncation errors under repeated exact pushforwards. Weak coupling and the continuum gap remain open.
