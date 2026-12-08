# Stage 102 handoff

Parent 23a3cccb4612095c3a6b512d58ed47f5e807e11a. Scope yang-mills only.

Results: neutral coordinate u=squared straight winding half-trace; on I=[1/4,3/4] all flat minima regular and u is a submersion on the flat manifold. Stage83–84 finite-chart Gaussian comparison in actual u coordinates, including product Haar bound on complement, gives actual uniform subinterval probability c_L |J|/log beta <= mu(u in J) <= C_L |J|/log beta, and joint bad-staple probability <=C_L beta^((9V-3)/2) exp(-3 beta)|J|/log beta. Disjoint C1 bump trial space on m intervals, centered variance lower and gradient upper by Stage41, control every linear combination. Stage98 and min-max give m-th positive center-even invariant heatbath eigenvalue <=K_L m^2/beta whenever RHS<1, with K_L independent of m but not L. Thus fixed a in (0,1) has at least floor(sqrt(a beta/K_L)) positive neutral modes at sufficiently large beta, at fixed torus. Dimension count gives low-band vectors orthogonal to any bounded-dimensional fixed-degree local test space (not necessarily eigenvectors nor orthogonal to its entire evolved span). No physical mass gap, joint-scale statement, continuum construction or matching stochastic lower. Independent analytic review open; depends on Stages41,83–84,98,101.

Tests: 20/20 arithmetic assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and combined runner not executed here. CLI requires externally certified interval probability bounds; arithmetic fixtures are not actual Wilson data.

Run:
    node yang-mills/neutral-holonomy-spectrum-test.mjs
    node yang-mills/neutral-holonomy-spectrum-cli.mjs intervals 4
    node yang-mills/neutral-holonomy-spectrum-cli.mjs budget 100000000 1 4 2 1 100 1 50 0 1 1 100
    node yang-mills/run-all.mjs

Next: review key analytic dependencies; pivot to actual physical transfer, center-even holonomy contribution and joint volume/scale control, not further fixed-volume stochastic upper bounds as a substitute for the mass gap.
