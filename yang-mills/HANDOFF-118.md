# Stage 118 handoff

Parent c1e6e7a85db53efd178201ffac50aa7a1b3900af. Scope yang-mills only.

Results: in exact Stage117 Q,H coordinates, fixed-Q global site spatial weight is quadratic in the unit quaternion, temporal bonds bilinear. Actual four-slice conditional law with Q=I, H_j=3/5+4e1/5, H_k=e2, H_i endpoints=e1, central temporal I, outer temporal seam-source signs producing h=2L_j-(A mod 2), A=L_j L_k. Two free q,v have W=h(q1+v1)-U(q)-U(v)+A q·v, U=K1 q1²+K2 q2²+(K1+K2) q3², K1=2L_j,K2=32L_k/25. Exact two maxima q=v=(±sqrt(1-c²),c,0,0), c=h/(2K1), not antipodal. Exact completed-square excess; g=min(L_j,L_k)/32 separates sign disagreement and nonplateau. With D=h+2(K1+K2)+A,r=min(1,g/(4D)), p<=min(1,(32/r³)^2 exp(-beta g/2)). Neutral invariant sign of s(H_i)s(H_j)(Im H_i·Im H_j) has conditional correlation >=1-2p; projective pair heatbath gap <=2p when p<1/2, round-gradient gap upper <=36p/(1-p). At comparable growing transverse lengths the two-variable cap entropy is O(log l) while barrier grows as l, so obstruction holds even in explicit growing regimes; no probability lower for exterior, no unconditional physical spectral estimate. Choose excluded C direction k with half trace zero: witness survives good region. Not a statement about joint full pair refresh, physical kinetic form, or mass-gap failure. Independent review open; dependencies Stages35,111,113,117.

Tests: 17/17 exact rational coefficient, geometry and completed-square/reflection assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/global-projective-wells-test.mjs
    node yang-mills/global-projective-wells-cli.mjs budget 100 1 100000 100000 100000 0 1
    node yang-mills/global-projective-wells-cli.mjs geometry 3 4 5 0 1
    node yang-mills/run-all.mjs

Next: joint curvature/global posterior dynamics, not uniform worst-exterior fast global elimination. In particular test whether coupling global moves to curvature/temporal data bypasses conditional barriers and identify the actual physical collective estimate. Do not equate conditional reference gap upper with physical gap upper.
