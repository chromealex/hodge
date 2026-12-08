# Stage 120 handoff

Parent 26a2cab9c57db62fcaee40c3cde05d3f964c65ec. Scope yang-mills only.

Results: actual Stage35 temporal sign law given all spatial and projective temporal data is signed Ising on each bond, independent across bonds under this conditioning only (Stage60 related graph expansion reused in context). For cut N with X=sum crossing temporal half traces and u>0, flip gives disjoint image weight ratio >=exp(2 beta u), hence conditional Pr(X<=-u)<=1/(1+exp(2 beta u)). Pairwise disjoint crossing-face sets imply exact subgroup-orbit factorization into 2 cosh(beta X_l) and product logistic bound for simultaneous bad cuts. Overlapping cuts not assumed independent. Connected vertex sets through root size s <=36^(s-1), so extensive improving domain X<=-kappa |N|, size>=m, has uniform conditional tail <=(36 exp(-2 beta kappa))^m/(1-36 exp(-2 beta kappa)) when ratio<1, with root/time union count. Dyadic certificate d=floor(2 beta kappa)>6. Full sign-orbit optimizing excess tail <=min(1,2^(V-1) exp(-beta x)); entropy remains. All conditional event bounds give relative full physical q_(B,D)<=p q_B, since endpoint increments measurable in fixed data. Reflection-symmetric deletion gives reversible holding reference, no PSD or gap claim. No collective neutral lower, continuum construction or running scale. Independent review open; dependencies Stages35,60,119.

Tests: 19/19 exact rational orbit, probability budget and geometry assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/temporal-sign-cut-integration-test.mjs
    node yang-mills/temporal-sign-cut-integration-cli.mjs cut 100 1 1 2 4
    node yang-mills/temporal-sign-cut-integration-cli.mjs domains 100 1 1 2 10 1000000000 100
    node yang-mills/run-all.mjs

Next: independently control joint continuous spatial fields and collective neutral energy, rather than continue sign-bound refinements alone. Do not equate absence of improving cuts with a physical correlation estimate.
