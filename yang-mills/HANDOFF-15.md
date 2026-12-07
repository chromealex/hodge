# Stage 15 handoff

Parent 62a252964315134a3d0e6eab9df0ee1cfaa875d4. Changes isolated in yang-mills/.

Files: PROOF-15.md, rg-stability.mjs, rg-stability-test.mjs, rg-stability-cli.mjs, run-all.mjs (updated), HANDOFF-15.md.
API: interactionBudget(terms), discrepancyBound(alpha,eta), marginalBound(d,count), referenceBudget(c,levels), stepBound(c,levels,M), scheduleBound(c,cutoffs,finalSupport), verifyStep(p,q,c). Exact rational BigInt arithmetic. Geometry and disk hypotheses inherited from Stage 14. Materialized levels 1..10, tail exponent <=4096. Schedule explicitly marks additional assumptions on actual per-step perturbations.

Results: interaction support-weighted influence norm; uniform reference comparison with no uniqueness condition on perturbed law; explicit reference row alpha_b <= ap b sup_{m>=4(b-1)} (m/(b-1)-1) w^-m; unconditional local marginal TV comparison for direct truncation of exact coarse measures; exact-blocking Lipschitz bound in normalized local marginal distance and conditional error recurrence. No verified closure for arbitrary sequential approximate actions, no weak-coupling extension, no new physical gap or continuum result.

Verification: user-reported Mac Node.js Stage 01–14: 220/220 passed (HEAD 62a2529). Stage 15: 14/14 new test functions passed in the JavaScript tool runtime before generating the ES modules. Reference examples:
{"level":1,"b":"2","alpha":0.046875,"tailCutoff":"8","conditionalPerturbation":0.00048828125,"localMarginalError":0.0005122950819672131}
{"level":2,"b":"4","alpha":0.0003662109375,"tailCutoff":"16","conditionalPerturbation":0.000003814697265625,"localMarginalError":0.000003816094761265112}
{"level":3,"b":"8","alpha":1.1175870895385742e-8,"tailCutoff":"32","conditionalPerturbation":1.1641532182693481e-10,"localMarginalError":1.1641532312797745e-10}
{"level":4,"b":"16","alpha":5.204170427930421e-18,"tailCutoff":"64","conditionalPerturbation":5.421010862427522e-20,"localMarginalError":5.421010862427522e-20}
{"level":5,"b":"32","alpha":5.64237288394698e-37,"tailCutoff":"128","conditionalPerturbation":5.877471754111438e-39,"localMarginalError":5.877471754111438e-39}
Updated combined Node.js runner, CI, formal Lean and independent mathematical review have not yet been performed. Decimals illustrate exact rational certificates.

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/rg-stability-cli.mjs step 1 20000 3 32
    node yang-mills/rg-stability-cli.mjs schedule 1 20000 4 8 16 32

Next: actual perturbation stability for iterated effective interactions, independent review and formalization. Weak coupling and the continuum gap remain open.
