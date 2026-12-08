# Stage 112 handoff

Parent ecab960cf0c6aff27eb640f3675a728c06f2d541. Scope yang-mills only.

Results: original actual Wilson full-spatial time slab, odd b>=15, direction length L>=4, transverse area A, N=L(b+1). For opposite central boundary signs, temporal geodesic transport along each winding line gives sum angles>=pi. Global supporting tangent for f(y)=1-cos y at delta=pi/N<=1/16 has quadratic slack >=(y-delta)^2/16 on all [0,pi]. Commuting interpolation attains exact minimum A N (1-cos(pi/N)); all minimizers have winding trace -cos(pi t/(b+1)) or +cos for reversed boundary. Deterministic single-line/mean profile squared deviation <=16 max(Lt,N-Lt) times corresponding excess energy (mean divided by A). Center-even midpoint squared trace Z=s(W)^2 distinguishes identity from either opposite boundary: wrong event requires excess g>=1/(32N). Product Haar cap r=min(1,g/(12M)), M=4Vb, gives wrong-event probability <=min(1,(32/r^3)^M exp(-beta g/2)); each neighboring block invariant neutral CORE influence >=max(0,1-2p), both ->1 at fixed torus/slab as beta->infinity. No growing-volume/physical-scale concentration, typical-exterior bound, retained-marginal estimate or physical spectral gap. Independent analytic review open; dependencies Stages35,111.

Tests: 20/20 exact arithmetic, normalized angle/Cauchy and rational sine/cosine interval assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/neutral-core-boundary-test.mjs
    node yang-mills/neutral-core-boundary-cli.mjs budget 10000000000 1 4 5 6 0 15
    node yang-mills/neutral-core-boundary-cli.mjs profile 4 5 6 0 15 8 1 100
    node yang-mills/run-all.mjs

Next: energy-weighted or typical-exterior correlation estimates and contractible spatial observables, with separate control of winding sectors and joint physical scaling. Do not equate worst-exterior neutral core transmission with absence of physical mass gap.
