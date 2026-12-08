# Stage 70 handoff
Parent 15d9730ea169bcd2f3f95ec14b2da0408756c390. Scope yang-mills only.
Results: shifted Schur S<=S_z<=(1+z/c)S; direct energy-weighted Chebyshev moments and positive coefficient resolvent expansion, error theta=(1+z)(tau+epsilon)/z relative to H_z. Stable inversion gives l S<=Shat<=u(1+z/c) S for theta<min(1,z), exactly preserves vacuum given exact centered moments. Absolute H error alternative; corrected symbolic degree/precision budget charges z^-2. No actual certified Wilson moment evaluation or retained gap. Tests 17/17 replayed after correcting symbolic precision budget, prior 1376 reported test functions. Full Node runner not executed here; prior Mac confirmation through Stage68. Independent analytic review open; finite rational diagnostics not formal proof.
Next: actual moment bounds using positivity or variational certificates, and actual retained spectral coercivity. No weak-coupling gap, nonperturbative scale or continuum construction.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/stable-schur-moments-cli.mjs audit
    node yang-mills/stable-schur-moments-cli.mjs plan 24 16
    node yang-mills/stable-schur-moments-cli.mjs budget 1 2 16 1 1000000 1 8
