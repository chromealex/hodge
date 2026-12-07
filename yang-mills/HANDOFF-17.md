# Stage 17 handoff

Parent b340acdd19ed5f20a323a720a70c132d3e7425bc. Changes isolated in yang-mills/.

Files: PROOF-17.md, uv-bridge.mjs, uv-bridge-test.mjs, uv-bridge-cli.mjs, run-all.mjs (updated), HANDOFF-17.md.
API: coefficients(K), piBounds(K), logBounds(x,K), uvCertificate(beta0,beta,D,K), verifyUV(...), finiteSpectrumBridge(r,epsilon,L), compressionBridge(r,tail,L), powerError(e,B), requiredOneStepError(B,budget), hiddenModeExample(N). Exact rational BigInt arithmetic; explicit remainder hypothesis and conditional spectral hypotheses. No actual running coupling or operator norm error is computed.

Results: conditional two-loop scale integral enclosure and dyadic time-level interval; exact temporal spectral scaling; sufficient full-space operator norm and complementary-compression bridges; hidden-mode counterexample; conditional semigroup limit preservation lemma. No new unconditional beta region, no proof of weak-coupling entrance, continuum existence or mass gap. No novelty claim.

Verification: user-reported Mac Node.js Stage 01–16: 256/256 passed (HEAD b340acd). Stage 17: 17/17 new test functions passed in the JavaScript tool runtime before generating the ES modules. Illustrative conditional flow examples (D=1 assumed, not established):
{"beta0":10,"beta":20,"assumedD":1,"logInverseSpacingRatio":[26.21389208319,27.036007853188],"dyadicLevelInterval":["38","40"]}
{"beta0":10,"beta":50,"assumedD":1,"logInverseSpacingRatio":[106.332360903867,107.647746135864],"dyadicLevelInterval":["154","156"]}
{"beta0":10,"beta":100,"assumedD":1,"logInverseSpacingRatio":[240.543510943304,242.023319329301],"dyadicLevelInterval":["348","350"]}
{"beta0":10,"beta":200,"assumedD":1,"logInverseSpacingRatio":[509.381281331551,510.943301294548],"dyadicLevelInterval":["735","738"]}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimals are truncated for display only; use exact rationals as witnesses.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/uv-bridge-cli.mjs flow 10 1 100 1 1 1
    node yang-mills/uv-bridge-cli.mjs bridge 1 4 1 8 2 1
    node yang-mills/uv-bridge-cli.mjs hidden 128

Next: attack an actual weak-coupling estimate, e.g. a gauge-covariant multiscale representation with controlled high/low-field sectors, or use a pinned continuum construction and derive a uniform spectral estimate. The current stage provides proof obligations, not their resolution. Independently audit all analytic lemmas.
