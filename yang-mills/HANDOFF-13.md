# Stage 13 handoff

Parent 7adeb5a3f0150834f4bc3993eb46ea156e447f24. Changes isolated in yang-mills/.

Files: PROOF-13.md, blocking.mjs, blocking-test.mjs, blocking-cli.mjs, run-all.mjs (updated), HANDOFF-13.md.
API: geometry(shape,b), blockLinks(G,U), conditionalHaar(G,V,random), geometryAudit(G), supportAudit(G,faces), patch(G,X,mu,nu), coarseCertificate(p,q,b,K,wp,wq), verifyCoarse(p,q,c), localTail(c,M), taylorRemainder(c,beta), patchKernel(beta,s,b,N,K). Coarse shape is four-dimensional, extents >=5, b=2..8 with explicit geometry budgets. Quaternion diagnostics are floating point; certificate arithmetic is exact BigInt rational.

Results: exact gauge-equivariant blocking and product conditional-Haar law; conditional polymer expansion and volume-independent single-coarse-link oscillation tail; complete-path/forest cancellation; for b=2 unique first nonconstant support is a 2-by-2 tiled plaquette, yielding exact leading coefficient beta^4/64 times the coarse scalar plaquette sum in log density; local Taylor remainder on the certified complex disk. Isolated disk character convolution with exact rational interval tail. No claim that the full blocked density stays Wilson, no iteration stability, no new physical gap bound or continuum result.

Verification: user-reported Mac Node.js Stage 01–12: 182/182 passed (HEAD 7adeb5a). Stage 13: 19/19 new test functions passed in the JavaScript tool runtime before generating the ES modules. Example KP runs:
{"radius":0.0005,"b":2,"certified":true,"kp":0.036785741727,"degree":44}
{"radius":0.001,"b":2,"certified":true,"kp":0.085992719228,"degree":44}
{"radius":0.00125,"b":2,"certified":true,"kp":0.117401468535,"degree":44}
{"radius":0.0014285714285714286,"b":2,"certified":false,"kp":0.143632224954,"degree":44}
{"radius":0.0005,"b":3,"certified":true,"kp":0.061208193409,"degree":68}
Example isolated disk runs (decimals rounded for display):
{"beta":1,"boundaryScalar":1,"centeredLower":0.013335255186,"centeredUpper":0.013335255186}
{"beta":2,"boundaryScalar":1,"centeredLower":0.143670428423,"centeredUpper":0.143670428423}
{"beta":4,"boundaryScalar":1,"centeredLower":0.880380926811,"centeredUpper":0.880380926811}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Exact rational witnesses, not rounded decimal values, are the source of the numerical inequalities.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/blocking-cli.mjs geometry 2 5 5 5 5
    node yang-mills/blocking-cli.mjs kp 1 1000
    node yang-mills/blocking-cli.mjs disk 2 1 1 1 2 12 32

Next: construct a precise norm on effective interactions and prove a multiscale iteration bound; audit higher induced non-Wilson interactions, and distinguish exact time decimation from spatial coarse-graining. Weak coupling and the continuum gap remain open.
