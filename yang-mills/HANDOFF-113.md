# Stage 113 handoff

Parent e2c415073f736a8e9d2e4d387be7eac83ad0e291. Scope yang-mills only.

Results: reflection-symmetric gauge-invariant B-step path event D gives selfadjoint positivity-preserving kernel K_D with <f,K_D g>=E[conj(f0)1_D gB], not necessarily PSD. Repeated consecutive event probabilities <=p^n imply ||K_D||<=p by even moments and bounded-vector domination. Exact endpoint identity E[1_D|psi0|²]=Re<psi,K_D psi>+E[1_D|psiB-psi0|²]/2 <=p||psi||²+<psi,(I-P^B)psi>. Band weight <=min(1,p+BaE). Stage53 stationary extension to temporal-face intervals via bounded gauge-integrated interval insertion and trace limit; symmetric disjoint weighted face sets give p<=exp[-(7beta x/64-(12 B_ent+1)W)_+]. Independent Stage104 all-parallel winding selection m=floor(L/3), k transverse area: if m/(4beta+2)>=6 (or beta=0), uniform conditional Pr(all |half trace|>=1/2)<= (7/8)^k<=2^-floor(k/8), no k*s(q) smallness needed. Repeated slice bound and Stage61 give band mass <=min(1,exp(aE)p_C), hence near-central bare coherent boundary events of Stage111–112 are negligible along the specified growing long-loop scaling. Not all bad boundaries, not dressed fields, not fixed-volume beta->infinity, no relative exceptional increment energy lower/upper or full physical correlation bound. No mass gap or continuum proof. Independent analytic review open; dependencies Stages27,35,37,53,61,73,104.

Tests: 20/20 exact arithmetic and finite reversible switch-event model assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/path-event-spectral-weight-test.mjs
    node yang-mills/path-event-spectral-weight-cli.mjs center 100 1 100000 100000 100000 0 1 1000 1 1
    node yang-mills/path-event-spectral-weight-cli.mjs defect 1000 1 5 1 1 1 1 1 1 1000 1 1 1
    node yang-mills/run-all.mjs

Next: energy-relative exceptional path comparison, or collective good-region estimate controlling actual retained-history correlation. Do not equate small endpoint event weight with small relative increment energy or mass-gap proof.
