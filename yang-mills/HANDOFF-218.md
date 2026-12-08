# Stage 218 handoff

Parent 975b24d2186ee278ed65a552efee6078c5ce275b. Base shifted Stage217 cells b even>=4, h=b/2. Merge in spatial B-cubes (B multiple b): long n even columns [nB,(n+1)B], odd [nB+h,(n+1)B-h]; short n odd [nB-h,nB+h]. Label original closed cells, retain link iff incident base cells have >=2 group labels. Every plaquette lies in common base cell => hidden edges all same group; exact original Wilson conditional factors. B|D gives label coarsening and nested I_D subset I_B, exact Fubini. Retained fraction <=10/B by superinterfaces <=3/B, spatial cuts <=3/B, fine interfaces in short band <=3(b+1)/(bB). Reflection and period B; boundary winding/plaquettes preserved. At t=h hidden spatial links all long0 groups within [0,B], X0 outside those hidden groups. Reveal outside long0 W; conditional moments of f(X_h) depend only on retained boundary Y_B+, so E Var(f(X_h)|Y_B+)<=<f,(I-P^b)f>. Analog center0 short groups within [-h,h], use X_h. J_B positive-window channel => I-J_B J_B*<=6(I-P^b), independent B. T_B,k=J_B*P^(kB)J_B; all spectral errors <=6/(1+k B/b), calculator conservative 6/(k+1). Fixed physical B a, b a->0, fixed k: vanishing observation error and retained fraction. Large boundary dimension remains, no independent centered correlation upper, no scale/continuum/global gates closed. Stage219 assess genuine retained-boundary collective estimate or obstruction. Independent review required.

8/8 exact finite geometry/arithmetic diagnostics executed in JS isolate. Full Node runner and CLI not executed; no Wilson integral, actual spectrum or independent verification.

Run:
    node yang-mills/continuum-nested-stepped-skeleton-test.mjs
    node yang-mills/continuum-nested-stepped-skeleton-cli.mjs 4 1024 2 1 1000000000
    node yang-mills/run-all.mjs
