# Stage 74 handoff
Parent 9b14b1157f52cfe8922f235fa2f1819eb781741c. Scope yang-mills only.
Results: ordered local projection sweep loss >=gamma/(d^2+gamma) Var given local heatbath sum gap gamma; sum ORIGINAL independent color deficits >=loss/4. Actual auxiliary temporal-gauge even cyclic Wilson geometry d<=14, 2k colors, k<=13. Fixed-volume stationary limit yields Stage73 B>=b0 on centered physical states, b0=gamma/[4k(196+gamma)]. Applying same comparison to temporal sums gives B>=b0 (I+P)/(I-P) on centered states, hence physical Delta>=sqrt(b0)/a from B<=I-P^2. Sufficient gamma target O(a^2) at fixed E, not an actual weak-coupling estimate. Stage42 strong-coupling gamma input is actual within its analytic interval; physical bound weaker than Stage43, reference mechanism is new to this chain of stages. No actual scale-uniform weak-coupling gap or continuum construction.
Tests 20/20 JS and emitted replay 20/20; prior 1456 reported test functions. Combined Node runner not executed here; user last confirmed full run Stage68. Independent review open; finite toy diagnostics not Wilson spectrum.
Next: investigate multiscale space-time heatbath or block-update coercivity and whether the physical invariant sector can meet the O(a^2) target. Do not equate this conditional target with a proof.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/collective-sweep-gap-cli.mjs audit
    node yang-mills/collective-sweep-gap-cli.mjs strong 1 5 1 1
    node yang-mills/collective-sweep-gap-cli.mjs target 1 1 1 1000
    node yang-mills/collective-sweep-gap-cli.mjs binary 999 1000 128
