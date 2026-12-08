# Stage 109 handoff

Parent cc090a8b8b7ea0d38fd120f7a77e1932e7cf946c. Scope yang-mills only.

Results: use actual Stage35 retained path window W_n with ||f0-E[f0|W_n]||²<=q(f)/c. For T=(Y,X), B=(Z,X), V=T join W_n, exact B_post-H_n=R_n-B_int where H_n=||(E_V-E_T)f0||², R_n<=q/c and B_int<=2q. Thus posterior differs from retained-history information gain by [-2q,q/c]; neither is proved small. Shift G=E[f0|W_n] into positive retained window [0,2n+1], F=S^n G, JF=E[F|V0]. Exact reflected/separated window correlation <JF,P^ell JG>; rho is maximal correlation over ALL centered invariant retained window functions, not a finite list. On centered deficit band <=d, projection orthogonality gives Re<f,JF>>=r^n-epsilon-sqrt(2(1-r^n)epsilon), epsilon<=d/c, hence >=1-(2n+3/(2c))d. Full gap criterion Delta_phys >=(1-rho)/[a(ell+4n+3/c)] and converse rho<=(1-d_gap)^ell. For a n,a/c->0 and a ell->tau>0, uniform gap equivalent to uniform rho<1; no actual such correlation upper. Explicit window n=1+h 2^k,c=(3/4)2^-k,k=ceil(2beta/(69/100)),h=ceil log2(max(1,4beta|F|)), compatible conditionally with Stage17 and log|F|=O(beta). No Markov coarse assumption, physical gap proof, scale law or continuum construction. Independent analytic review open; dependencies Stages27,35,37,73,108.

Tests: 22/22 exact arithmetic and finite hidden-observation path assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. The binary example is not Wilson spectral data; rho input requires an independent certificate.

Run:
    node yang-mills/retained-history-correlation-test.mjs
    node yang-mills/retained-history-correlation-cli.mjs budget 1 1000 3 1 4 1000 1 2
    node yang-mills/retained-history-correlation-cli.mjs plan 10 1 1000 1 1000000000000 1000000000000 1 2
    node yang-mills/run-all.mjs

Next: actual retained-history correlation suppression at a fixed physical separation; investigate an induced action/transfer comparison that controls all centered observables. Do not equate marginal holonomy decoupling with this full correlation bound.
