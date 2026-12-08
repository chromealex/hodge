# Stage 121 handoff

Parent c4bbe96e72d0699c881defd68cc1726bedbe57b7. Scope yang-mills only.

Results: AUXILIARY compact model H_t=-sum round Delta_(S3)+t sum |Im q_i cross Im q_j|², exact Stage117 cubic Q=I potential but stipulated kinetic (not physical reduction). Spherical uncertainty using w=sum two perpendicular coords², Delta w=4-8w, |grad w|²=4w(1-w), gives kinetic+k²w>=2k-4 by square completion. Six ordered pair split yields H_t>=-Delta/2+sqrt(2t) sum |Im q_i|-6. Explicit radial product trial E0<=66 t^(1/3) for t>=64. Analytic min-max/IMS and tightness show in EACH fixed simultaneous-conjugation singlet parity sector t^-1/3 E_(j,chi)-> e_j of Stage64 noncompact quartic H0, multiplicities preserved. Even centered gap scales as t^(1/3)(e1-e0)>0. True compact vacuum multiplication identity and n=floor(t^(1/4)/16) nested cutoffs for t^(1/6)>=288 give mass r_i>=3/4 <=4^-n. Center-odd product of clipped scalar coordinates gives sector ground splitting <=4 k delta/(1-k delta), k active directions. Thus local fluctuation scale and tiny global splitting coexist in auxiliary compact model; no physical Wilson gap upper/lower, actual kinetic derivation, running scale or continuum proof. Independent analytic review open; dependencies Stages64,117.

Tests: 15/15 exact rational budget and square-completion assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual Wilson or auxiliary eigenvalue numerical integration.

Run:
    node yang-mills/compact-global-quantum-test.mjs
    node yang-mills/compact-global-quantum-cli.mjs budget 1000000000000000000 1 3
    node yang-mills/run-all.mjs

Next: derive an actual physical kinetic/measure and curvature-dependent effective energy comparison, or a new actual-transfer argument for center and neutral sectors. Do not equate this compact auxiliary model with the physical theory; small auxiliary odd splitting is not a physical counterexample.
