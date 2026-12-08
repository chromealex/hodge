# Stage 86 handoff
Parent 03a3aeeab8d521a59da1493db17e561130e63dcd. Scope yang-mills only.
Results: exact regrouping of successive eliminated sets by original conflict components; original faces counted once, retained supports may overlap. Actual arbitrary-component W=-log Z satisfies 0<=W-beta min S<=|C|[log16+1.5 log max(1,24beta)] by compact minimizer, geodesic second derivative and Haar cap. Uniform per deleted link, not small global density distortion or relative action estimate. Positive Taylor component integration: after cancellation of unaffected factors, conditional density ratio in [1-2^-j,1+2^-j] with degree depending on affected original faces only. Requires exact positive polynomial integration; no general expander. Geometry audits actual greedy color merges and rational toy verifies Fubini and normalization. No uniform bound on component size across scales, collective infrared estimate, physical scale or continuum construction.
Tests 21/21 JS and emitted replay 21/21; prior 1698 reported functions. Combined Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite tests not Wilson spectra.
Next: investigate a genuine coarse-variable map with bounded local block geometry and gauge-covariant retained data, rather than eliminating all colors indiscriminately; collective coercivity remains missing.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/component-decimation-cli.mjs audit
    node yang-mills/component-decimation-cli.mjs geometry 4 4 4 4
    node yang-mills/component-decimation-cli.mjs conditional 100 1 4 16 2 3
