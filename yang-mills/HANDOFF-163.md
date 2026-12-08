# Stage 163 handoff

Parent 52e7601f66c3bd71c55c1afb9b4c8c0df1cec267. Continuum-first route.

Actual spatial flow grad W, W=sum half traces. w(x)=exp(-periodic vertex distance/R), w_p,w_e at bases. |grad_e s_p|²<=2d_p; ratio difference squared /w_e<=2w_p/R²; four spatial faces per link, four edges per face. Weighted derivative S_w'+D_w/2<=32 S_w/R², integral D_w<=2 exp(32T/R²)S_w(0), normalized force time average at T=cR²<=min(16,4exp(32c)/(cR²)), all-field and all |f|² reweightings. Actual stationary translation-invariant mu, flow equivariant, global dissipation gives expected weighted average force<=d_*/T with Stage18 actual unconditional defect upper (rectangular stationary time limit first); random-time event probability<=d_*/(T eta). Sharper vacuum input not assumed for arbitrary reweighted states. Not pointwise terminal force or curvature/sensitivity estimate. Exact stationary SU(2) flux: theta=2pi/b², U_x=exp(theta y J), y seam U_y=exp(-theta Ly x J), others I, lengths multiple b. Every xy face exp(-theta J), other faces I, gauge-tangent derivatives cancel in full color space. Flow stationary for all time; max defect<20/b⁴, first coarse x link at origin with x-first connectors has mean b-th root sum zero. No typicality or probability of neighborhoods claimed. Thus force dissipation cannot ensure positive mean or uniform curvature removal at physical diffusion scale. No entrance, relative posterior, scale, mass gap or continuum gate closed. Independent review required.

Tests: 14/14 exact rational and modular geometry diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson flow or physical spectrum.

Run:
    node yang-mills/continuum-local-flow-dissipation-test.mjs
    node yang-mills/continuum-local-flow-dissipation-cli.mjs budget 128 512 1 1 100
    node yang-mills/run-all.mjs

Next: direct actual collective probability/relative variance estimate, not further deterministic smoothing by assumption.
