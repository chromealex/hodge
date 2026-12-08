# Stage 111 handoff

Parent 0f66dd6879be0a48bbab2a425788380c160a304d. Scope yang-mills only.

Results: original actual stationary restored Wilson law, full spatial time slabs b>=15 with outgoing temporal links. Exterior identity vs changing all direction-i links at exactly left or right boundary slice to exp(n pi/L) gives central winding sign -I. Gauge-covariant telescoping chord bound (A/L)(1-sigma G_other)<=S_interface<=S_B for mean winding half-trace G on adjacent interior slice. Explicit commuting interpolation trial costs <=8(A/L)/(b+1)<= (A/L)/2. With M=4Vb, radius r=min(1,(A/L)/(24M)), product Haar cap lower (r^3/32)^M and action budget give wrong sign probability <=p=min(1,(32/r^3)^M exp[-beta A/(4L)]). Actual invariant-event conditional TV influence from each neighboring slab >=max(0,1-2p), both ->1 at fixed box/slab as beta->infinity; row >=2 max(0,1-2p), exceeding one for p<1/4. This obstructs the specific worst-exterior full-spatial time-slab block Dobrushin route even for invariant tests. No estimate on induced retained law after nonempty F, contractible blocks, interior cores, typical boundaries, joint scaling or physical transfer gap. Independent analytic review open; Stage35 stationary density is explicit dependency.

Tests: 17/17 exact arithmetic, finite geometry and quaternion assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/slab-boundary-transmission-test.mjs
    node yang-mills/slab-boundary-transmission-cli.mjs budget 10000000 1 4 5 6 0 15
    node yang-mills/slab-boundary-transmission-cli.mjs geometry 4 5 6 0 15
    node yang-mills/run-all.mjs

Next: boundary-to-core or energy-weighted collective estimates in the actual retained law; separate winding and local sector requirements and physical scaling. Do not equate conditional extreme-exterior boundary transmission with unconditional correlations or absence of mass gap.
