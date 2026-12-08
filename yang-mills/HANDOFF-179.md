# Stage 179 handoff

Parent 559659e60ce7e8b946bf1fb61f94e913c39e325b. Actual star conditional exp(beta[A.q+sum(B_i.v_i+q.v_i)]), no leaf-leaf faces, |A|<=6-m, |B_i|<=5. If span(A,B_i)<=2, Stage178 log-concave disk and circle fiber yield C=800(1+(6-m)beta+5m beta²/4), score variance<=m by conditional leaf product, rho²<=Cm beta²/(1+Cm beta²); single-link star gap>=1/[2(1+Cm beta²)] via tensorization. Extra coplanarity condition essential. Actual four-link exterior: x links at 0 and three +transverse axes; all transverse links I; shared diagonals I; private neighbor triples sum to (3/4)J_i-2I, negative center neighbors sum to -(3/5)sum J_i (possible sums of three unit quaternions). A,B span3. Exact maxima q=+-I, v_i=+-(4/5)I+(3/5)J_i, Wmax=15/4. Concave g(u)<=Wmax-|u|²/20; event D=Re(q) Re(A+sum v)<=0 has loss>=1/64. Product cap h=1/3072 around maximum => pi(D)<= (8/h³)^4 exp(-beta/128). Center sign f variance1 by common real-coordinate reflection, only center heatbath energy, predict sign center field, gamma_star<=4pi(D). f restricts from actual invariant loop through fixed diagonal. Exponential all-exterior conditional gap upper rules out arbitrary-star polynomial lower, not global invariant stochastic or physical gap upper. Need actual energy-weighted exterior control or joint environment updates; no collective, scale or continuum gate closed. Independent review needed.

Tests 13/13 exact rational and periodic geometry diagnostics in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed; no numerical Wilson integration or independent analytic verification.

Run:
    node yang-mills/continuum-star-polynomial-obstruction-test.mjs
    node yang-mills/continuum-star-polynomial-obstruction-cli.mjs witness 100000 1
    node yang-mills/run-all.mjs
