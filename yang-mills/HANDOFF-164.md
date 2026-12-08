# Stage 164 handoff

Parent 455a1d12ea068bb1e50a02ba98bedd2fab071efa. Continuum-first route.

Actual three-slice conditional tilted Haar fields <=6 beta. Max density <=16(1+6 beta)^1.5 via Haar cap at maximizing direction radius(1+6 beta)^-1/2. Arbitrary cap of radius h<=1/2 probability <=min(1,16(1+6 beta)^1.5 h³). Raw xy block event C_b: mean defect<=20/b⁴, contains Stage163 stationary flux and a neighborhood. Even b>=8, b³ faces partitioned by y,z parity into four classes m=b³/4, x base edges conflict independent, unique free link per plaquette. At least half the faces have defect<=40/b⁴ (chord<=9/b²), hence some class has >=m/2 such faces. Conditional product and union bound yield uniform exterior probability p_b=min(1,4(4u)^(m/2)), u=min(1,16(1+6 beta)^1.5(9/b²)^3). If u<=1/16, p_b<=4*2^-m; beta=O(log b) yields log bound -Omega(b³ log b). P1_C<=p_b and Stage160 weighted Schur yields physical band mass<=min(1,p_b/r), r=exp(-a E); Stage114 relative interior event increment <=p_b full increment. Raw event only, not preimage under long gradient flow; no inference for typical smoothed fields, flux basin, remaining neutral gap, scale, entrance, reconstruction. All gates open, independent review needed.

Tests: 13/13 exact rational and finite geometry diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson spectrum.

Run:
    node yang-mills/continuum-raw-flux-rarity-test.mjs
    node yang-mills/continuum-raw-flux-rarity-cli.mjs budget 1024 100 1
    node yang-mills/run-all.mjs

Next: direct collective spectral comparison or control of actual physically rescaled probability, with no transfer of the raw cap estimate to flowed fields without proof.
