# Stage 114 handoff

Parent 4d5497fe4a412f9c3a1613dc9ac8fdfb9d9cd6ad. Scope yang-mills only.

Results: use the ACTUAL uniform full-exterior conditional entry p for Stage113's all-parallel near-central bare winding C (m=floor(L/3), m/(4beta+2)>=6 or beta=0), hence P^j1_C<=p for j>=1. Bad interior event gives q_{B,D}<=p q_B; union of h interior observations <=h p q_B; both endpoints C gives <=4p q_B for B>=2 by splitting at interior t. Endpoint union cannot have small all-space relative coefficient (f=1_C); band absolute upper <=2(p/r+p), r=exp(-aE), by positive compression Q_C P Q_C<=p. Actual censored good G=C^c transition rejects C destinations. With certified centered good deficit gap gamma_G at lag B, full gap max(0,min(gamma_G-p,(1-p)/2))<=d_B<=min(1,gamma_G+p); proof via G-G and cross energies and zero extension. For one step p=o(a), gamma_G=O(a), physical gap error vanishes. No lower on gamma_G obtained. Switch event on positive binary transfer proves repeated rarity p^n alone can contain ALL energy even at bounded physical E. No bound of all defects by uniform entry, all bad exteriors, continuum or mass-gap proof. Independent analytic review open; dependencies Stages35,61,73,104,113.

Tests: 19/19 exact arithmetic and finite reversible model assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/rare-set-censoring-test.mjs
    node yang-mills/rare-set-censoring-cli.mjs center 100 1 100000 100000 100000 0
    node yang-mills/rare-set-censoring-cli.mjs gap 1 1000000 1 1000 1 1000 1
    node yang-mills/run-all.mjs

Next: actual coercivity/correlation on G (or alternative independent spectral mechanism); do not infer it from rarity of C or from supplied illustrative gamma_G.
