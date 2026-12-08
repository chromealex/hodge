# Stage 105 handoff

Parent 6eb653cd14c179c11d2cc86f426963db267cd88d. Scope yang-mills only.

Results: extend Stage104 to partial deterministic reveals of selected internal links and open segment products. For remaining private conflict-independent buffers, grouped S=sum eps_i<1, T=sum chi_i<1 give A=1-S, B=1/A, Xerr=T/(1-T). Bayes posterior law of all revealed internal links R given original three-slice exterior Z_0 and products X is between A^2 and A^-2 times Law(R|Z_0), uniformly in product values; conditional maximal correlation squared <=min(1,Xerr/A). Actual physical innovations g(Y,X) with E[g|Y]=0, Y retained including arbitrary revealed data, have spectral projection bound <=min(1,Xerr/(A r^2)). Explicit six-color vertex construction selects conflict-independent private links simultaneously across ALL 3 orientations, partition into segments of length b_i..2b_i-1, count K_i=floor(L_i/b_i) prod transverse extents and reserve floor((b_i-2)/6)-h_i after at most h_i reveals. Works for odd and mixed tori; open segment variables gauge covariant. Bounds vanish if min reserve/(4 beta+2)-log total segment count -> infinity; conditional on scale/length conditions, no proof of running scale. No bound on full internal complement or retained gap, no physical mass gap or continuum construction.

Tests: 20/20 exact arithmetic, finite geometry and Bayes-ratio assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. Independent analytic review open; dependencies Stages35,73,103,104.

Run:
    node yang-mills/all-direction-segment-buffers-test.mjs
    node yang-mills/all-direction-segment-buffers-cli.mjs geometry 19 20 21 8 9 10
    node yang-mills/all-direction-segment-buffers-cli.mjs plan 100 1 100000 100000 100000 100000 100000 100000 1 2 3 99 100
    node yang-mills/run-all.mjs

Next: actual collective retained-space spectral comparison or internal-buffer complement bound; do not identify path conditioning or small product innovations with a full physical gap.
