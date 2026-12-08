# Stage 65 handoff
Parent 434e420b70ea09feca8564e4460f7f854f191dd9. Scope yang-mills only.
Results: actual homogeneous-background hard transverse action relative error <=6rL+13r^2 L^2+(4/3)hL^2 on ordinary divergence-free mean-zero variations. Exact rational noncommuting Hessian checks. Auxiliary fast Gaussian derivative norm <= sum||K'||_HS^2/(32m^4). Conditional coupled model gap >=min((1-eps)g-eps e0-AD,2m-e0-AD/eps). Eight-chart graph Laplacian exact characters, full reference gap min(local gap, center-character gap), zero if disconnected. Conditional relative full-form comparison subtracts 2eta e0+2delta from (1-eta)g. No actual quantum fast/slow operator reduction, vacuum subtraction, interchart hopping or weak-coupling gap proved.
Tests 23/23 JS and emitted replay 23/23; post-review signed coefficient correction replayed below with the same test count; prior 1268 reported functions. Combined Node runner/CI not executed here. Independent proof review open; tests are arithmetic and exact finite quaternion diagnostics.
Next: actual non-Gaussian hard-mode integration and energy-subtracted comparison on a controlled near-flat chart; track physical cutoff scaling and the center-sector coupling. Do not equate classical action error with quantum spectral error.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/soft-hard-coupling-cli.mjs hard 2 2 2
    node yang-mills/soft-hard-coupling-cli.mjs local 4 1 256 1 1024
    node yang-mills/soft-hard-coupling-cli.mjs fiber 1 1 10 1 1 100 2 1 1 1 1 10
    node yang-mills/soft-hard-coupling-cli.mjs gaussian 3 1 2 1
