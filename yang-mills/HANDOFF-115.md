# Stage 115 handoff

Parent 0560cf07d3bc0b191e02c5bb2709e9f84a5e6eea. Scope yang-mills only.

Results: reuse Stage31 return kernel J=K_GG+D*(I-R)^-1D for K=P^B, R=K_CC, harmonic extension T=(I-R)^-1D. NEW: actual Stage114 full-exterior conditional entry <=p gives repeated internal skeleton bad-event probability <=p^k even conditional on both complete endpoints. For harmonic extension f, q_K(f)=q_J(u); k-visit excursion energy e_k<=p^k q_(k+1)^K(f)<=(k+1)p^k q_J. Thus (1-s)_+ q_J<=q_G<=q_J, s=(1-p)^-2-1, and tail beyond n <=p^(n+1)[(n+2)/(1-p)+p/(1-p)^2] q_J. Stage31 and centered extension give (1-sqrt p) gamma_G<=d_full<=min(1,gamma_G/(1-s)) for s<1, relative rather than additive, p->0 suffices (no p=o(a) assumption). Exact shifted Schur counting with eta=1-p gives N_S(d)<=N_L(d)<=N_S(d(1-d)/(eta-d)), include vacuum, d<eta. Corresponding low return/full levels multiplicatively comparable; censor levels between (1-s) and 1 times return levels. Actual C is Stage113's all-parallel near-central bare winding event under its length/count conditions. No actual positive gamma_G, weak-coupling mass gap, running scale or continuum construction. Independent analytic review open; dependencies Stages31,104,113,114.

Tests: 20/20 exact arithmetic and finite reversible matrix assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. The finite model is not Wilson numerical data.

Run:
    node yang-mills/relative-return-excursions-test.mjs
    node yang-mills/relative-return-excursions-cli.mjs budget 1 16 1 10 1 1000 1 3
    node yang-mills/relative-return-excursions-cli.mjs level 1 16 1 4
    node yang-mills/run-all.mjs

Next: actual collective good-region coercivity/correlation, or an independent physical mechanism; the cost of the specified rare-set removal is no longer the primary obstacle. Do not equate return visits with fixed physical time.
