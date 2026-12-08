# Stage 93 handoff
Parent 2cb05c0564a874618255ec34e06aed8770807b73. Scope yang-mills only.
Results: finite-size spectral comparison for actual full 4D Wilson conditional projection sum. Uniform all-exterior box gap gamma at side ell and pair angle rho imply global gap >=(h gamma S1-rho(12D1+3D2))/S2 for tapered weights w=h+distance to boundary. Exact incidence 3 same-base,12 unit,3 diagonal pairs; exact shell and overlap sums. h=ceil sqrt ell reduces sufficient positive threshold from O(ell^-1) to O(ell^-3/2), with decreasing transfer factor O(ell^-1/2). Actual conservative bounded-density and Stage42 local inputs only certify strong coupling; no actual local lower meeting the weak-coupling target. No proof of mass gap or continuum. Tests 20/20 JS and emitted replay 20/20; prior 1814 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite toy PSD checks not Wilson spectra.
Next: actual nonperturbative local conditional gap or alternative collective estimate, no more conditional arithmetic unless it delivers genuinely new information. 
Run:
    node yang-mills/run-all.mjs
    node yang-mills/weighted-finite-size-cli.mjs audit
    node yang-mills/weighted-finite-size-cli.mjs weights 1024
    node yang-mills/weighted-finite-size-cli.mjs wilson 16 8 1
