# Stage 142 handoff

Parent edce54c269ad0c988fbb6488b8dcb95b408d5577. Scope yang-mills only.

Results: actual Stage45 mu and Stage136 layer operators H_l on raw plane-odd space (physical single-odd subset). b=3-1700t², K_l=H_l-b>=0, E=q-bL norm². Mixed Hessian block majorant M_lm<=24t(1/16)^(ceil(d/2)-1) via Stage45 absolute row and connected support; rows sum M<=104t, sqrt M<=32 sqrt t, dM<=224t. Exact mixed derivative identity Re<H_l f,H_m f>=||grad_l grad_m f||²-2 Re HessF cross. For T_l=K_l+delta, conditional resolvent integral gives ||[grad_m,sqrt(T_l)]f||<=M/sqrt(delta) sqrt(q_l). Raw odd conditional coercivity on sqrt(T_l) f, choose eta=delta=sqrt M and symmetrize: Re<K_l f,K_m f>>=-(2sqrt M+1.5M)(e_l+e_m)-12M norm². Nonnegative normalized window convolution c_lm in [0,1], diagonal1, so actual D_(w,b)>=sum||K_l f||²-132sqrt(t) E-1300Lt norm²; also >=4 sum||Q_l f||² minus same errors. Unit recovery independent of window but extensive additive cost, lower center; shift to Stage140 trial zeta adds excess loss <=3720t² E/s2. Free sharper lower still 18. Polarized mixed identity cancels second derivatives in form commutator, |<Hf,H_u g>-<H_conj(u) f,Hg>|<=448t Lip(u) sqrt(q(f)q(g)), and actual separated spectral ranges transition bound <=448t Lip(u) sqrt(E_I E_J)/g0 for known gap g0. No circular inference of gap. t<=1e-6,L>=16, arbitrary transverse extents>=5. No matching centered interacting complement lower or weak coupling/continuum result. Independent review open.

Tests: 23/23 exact rational and cyclic overlap assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-mixed-layer-recovery-test.mjs
    node yang-mills/winding-mixed-layer-recovery-cli.mjs budget 64 1 1000000 1 1000 1 8 1 1
    node yang-mills/run-all.mjs

Next: target the actual centered mixed-product cost; consider whether resolving high/low layer energies with a bounded smooth filter rather than delta regularization can reduce the extensive t background. Do not equate unit recovery with a physical gap.
