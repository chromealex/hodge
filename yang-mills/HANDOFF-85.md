# Stage 85 handoff
Parent f3cf2773a35a3397af085cbf7f4ab51c7734c8b1. Scope yang-mills only.
Results: exact independent-color 4D Wilson link integration Phi_e=log z(6beta)-log z(beta R), classical D=6-R, pair-distance identity. Pointwise relative action comparison max(0,1-A_beta/(6beta)) beta S_min<=Phi_eff<=beta S_min, A_beta=log16+1.5log(1+6beta), uniform in volume. Gamma radial reweighting proves mean defect <=3/(2H) and one-link normalizer Gaussian factor in [max(0,1-3/(4H)),1], aligned R>=3 correction<=D/2. Actual Stage53 untwisted exact retained marginal bad-staple orthant base min(1,6 exp(-R_bad)), induced star graph degree<=90 and connected-set bound; expected entropy correction per link O(1/beta) under stated conditional scaling. No uniform normalized density or spectral comparison, no repeated-decimation closure, physical scale or continuum construction.
Tests 21/21 JS and emitted replay 21/21; prior 1677 reported functions. Full Node runner not executed here, last user confirmation Stage68. Independent analytic review open; finite arithmetic/geometry diagnostics not Wilson spectra.
Next: investigate induced multi-link interaction structure and controlled next-scale integration; independent collective infrared estimate still missing.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/local-color-decimation-cli.mjs audit
    node yang-mills/local-color-decimation-cli.mjs action 100 1
    node yang-mills/local-color-decimation-cli.mjs defect 5000 1 4 4 4 4
