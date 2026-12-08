# Stage 64 handoff
Parent b335e0434598be9b71d02acb46c90d3d6c52939d; changes isolated in yang-mills/.
Results: exact homogeneous SU(2) commutator defect and quartic relative comparison; reduced bosonic H0=-Delta+sum |Xi cross Xj|^2 >= -(1/2)Delta+sqrt(2)sum |Xi|, compact resolvent, positivity-improving simple invariant ground, positive singlet and full gaps. Gaussian trial bounds E1<=12 full, E1_singlet<=20. Explicit conservative reduced gap >=2^-126478 via localized balanced-sign heat kernel comparison; exact scaling factor (lambda_sp/(2 kappa^2 V))^(1/3). Not a numerical estimate of true reduced eigenvalues and NOT a full lattice spectral bound. Known quantum confinement mechanism, no novelty claim.
Tests 18/18 JS and emitted replay 18/18; prior 1250 reported functions. Combined Node runner/CI not executed here. Independent analytic review open; rational tests do not formally prove the theorems.
Next: actual hard-mode/soft-mode comparison, including the eight center charts and vacuum-energy subtraction; do not identify the reduced gap with the full quantum gap.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/constant-modes-cli.mjs gap
    node yang-mills/constant-modes-cli.mjs moments
    node yang-mills/constant-modes-cli.mjs homogeneous 12
    node yang-mills/constant-modes-cli.mjs scale 1 1 1 1 64
