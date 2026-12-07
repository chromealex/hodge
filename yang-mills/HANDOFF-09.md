# Stage 09 handoff

Parent 95717b12f25715927cad21d46b2cd99514d81567. Changes isolated in yang-mills/.

Files: PROOF-09.md, overlap.mjs, overlap-test.mjs, overlap-cli.mjs, run-all.mjs (updated), HANDOFF-09.md.
API: cover(shape), improvedIncidence(p,q,K,bits), inverseOnes(x), rowBudget(x,r), certificate(p,q,K,bits), verify(p,q,c). Rational BigInt pairs, exact Taylor majorant and dyadic lower density bound, exact cover-normalized weighted row and ratio certificate. Geometry enumeration requires extents >=4 and <=100000 sites; mathematical estimates have no upper volume bound.

Results: sharpened per-incidence SU(2) TV influence x(beta)=beta(1/2-(3/40)exp(-6 beta-(9/2)beta^2)); a genuine overlapping-block comparison with 14-fold normalized coverage, including measurable approximate conditional couplings and temporal comparison. Uniform physical fixed-spacing transfer bound a Delta>=acosh(1/(2x)-6) for 14x<1. The endpoint moves from 1/7 to approximately 0.151118 (exact witness at 1511/10000). The same linear comparison cover with unchanged incidence coefficient cannot improve the threshold. No continuum result or novelty claim.

Verification: user-reported Mac Node.js Stage 01–08: 117/117 passed (HEAD 95717b1). Stage 09: 15/15 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example runs:
{"beta":0.1,"x":0.0460650309342,"unweighted":0.644910433078808,"certified":true,"ratioUpper":0.104119801213666,"gapApprox":2.262213108061725}
{"beta":0.14,"x":0.065849722260584,"unweighted":0.921896111648189,"certified":true,"ratioUpper":0.352967019669986,"gapApprox":1.0413806551104963}
{"beta":0.14285714285714285,"x":0.06728068722967,"unweighted":0.941929621215381,"certified":true,"ratioUpper":0.407178031422105,"gapApprox":0.8985047655398378}
{"beta":0.15,"x":0.070866526359494,"unweighted":0.992131369032918,"certified":true,"ratioUpper":0.717705643157181,"gapApprox":0.33169576174132404}
{"beta":0.151,"x":0.071369459907732,"unweighted":0.999172438708251,"certified":true,"ratioUpper":0.897959572025257,"gapApprox":0.1076302317097864}
{"beta":0.1511,"x":0.071419765195144,"unweighted":0.999876712732016,"certified":true,"ratioUpper":0.959306173872647,"gapApprox":0.041544991368826}
{"beta":0.1512,"x":0.071470072640582,"unweighted":1.000581016968149,"certified":false,"ratioUpper":null,"gapApprox":null}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimal examples are illustrations only; exact rational witnesses are the source of the certified inequalities.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/overlap-cli.mjs 1511 10000
    node yang-mills/overlap-cli.mjs 189 1250
    node yang-mills/overlap-cli.mjs cover 4 5 6

Next: cancellation-aware physical comparison or rigorous cluster expansion; investigate which observables and norms close under coarse graining. The weak-coupling continuum gap remains open.
