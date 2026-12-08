# Stage 76 handoff
Parent f01db2da45a3dd6d1923675966f5255a9f496c47. Scope yang-mills only.
Results: exact hybrid replacement density improves chain base gap from exp(-12b)/N to exp(-8b)/N; Stage75 overlap recursion gives open uniform conditional gap exp(-8b)/(4N0), slope 10b instead of 14b. Periodic seam relative comparison loses at most exp(-2b). Spatial strips of fixed cross-section have length-uniform WHOLE-layer heatbath lower. General factor graph single-site gap exp[-4 beta(C+d)]/M with cutwidth C and degree d. Actual spatial slice conditional geometry C<=min(3V,4(1+L0+L0 L1)+12) sorted extents, d=4; temporal slice chain with b=3 beta V gives actual full auxiliary single-link cyclic heatbath gap uniform in even temporal circumference >=4 at fixed finite spatial volume. Stage74 physical bridge valid but weak; no uniform spatial-volume estimate, no actual UV scale or continuum construction.
Tests 20/20 JS and emitted replay 20/20; prior 1495 reported functions. Combined Node runner not executed here, user's last confirmed full run Stage68. Independent analytic review open; finite binary diagnostics not Wilson spectrum.
Next: replace growing interface factor by actual marginal spatial mixing or a narrower physical-observable coercivity bound; do not identify fixed-volume lower with uniform mass gap.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/slab-coercivity-cli.mjs audit
    node yang-mills/slab-coercivity-cli.mjs chain 8 1 0
    node yang-mills/slab-coercivity-cli.mjs geometry 4 4 4
    node yang-mills/slab-coercivity-cli.mjs spacetime 1 10 2 2 2 1 1
