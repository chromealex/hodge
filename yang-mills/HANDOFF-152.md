# Stage 152 handoff

Parent ca052c0b7017a28431f6b820d5eed1c20b92d4ee. Scope yang-mills only.

Fixed transverse torus B,C>=5, t<=1e-6. Construct consistent finite conditional cylinder specifications from stabilized Stage45 rooted local terms; no global infinite density normalization. a=64t/3,x=128t/3. Depth d to exterior: grad difference<=a x^(d-1)/[2(1-x)], Laplacian difference<=6a x^(d-1)/(1-x), grad bound a/[4(1-x)]. Haar conditional unitary potential comparison and <=6 A_perp links per depth give all-exterior energy oscillation <=900 A_perp t, independent r. Finite periodic vs cylinder match K=min(floor((L-r-1)/2),floor((L-3)/4)), fixed transverse periods, identical rooted terms through K, tail potential difference <=450 r A_perp t x^K, |e_{L,r}-e_r| same. Internal-gauge open conditional minimum e_r=inf exterior lambda_r; bounds r(3-1700t²)<=e_r<=lambda_r<=3r, upper via four open quaternion trial coordinates. Exact disintegration consistency and relaxation of seam gauge constraints imply e_{r+s}>=e_r+e_s. Fekete gives fixed-t sigma_open=lim e_r/r=sup, conditional exteriors uniform difference<=900 A_perp t/r at fixed transverse torus. Actual periodic odd Z_L/L>=e_{L,r}/r, hence liminf>=sigma_open by fixed-r then sup. Stage151 lower and Stage127 upper squeeze sigma_open=3-t²/21+O(t^(7/3)) as t→0. No reverse periodic upper at fixed t, no convergence rate e_r/r to sup, no area-uniform boundary bound. Endpoint gluing obstruction: different seam sites average to zero; same site Haar contraction delta_jk(UV)_il/2. Need matched-charge norm/energy estimate. No fixed-coupling physical band gap, weak coupling or continuum result; independent review open.

Tests: 21/21 exact rational and combinatorial diagnostics executed in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-open-cylinder-additivity-test.mjs
    node yang-mills/winding-open-cylinder-additivity-cli.mjs budget 100 12 5 6 1 1000000
    node yang-mills/run-all.mjs

Next: matched endpoint gauge-charge sector and bounded-cost gluing, or direct physical periodic upper. Do not equate conditional density existence with true periodic winding density or continuum mass gap.
