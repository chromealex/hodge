# Stage 57 handoff

Parent d58dcace9157bedabaf978058ae5e297e1e94513; changes isolated in yang-mills/.
Files: PROOF-57.md, covariant-low-modes.mjs, covariant-low-modes-test.mjs, covariant-low-modes-cli.mjs, run-all.mjs, HANDOFF-57.md.

API: rankBudget(ell,shape), layout(shape,ell), approximation, lowCapture, smoothStability, averageBudget(beta,ell,T,delta,t0,K), verifyAverage, mesoscopic(m,K), randomTimeTail, covariantBlock, heatAudit, resolventAudit.

Results: arbitrary-connection open-block covariant heat domination and rank <=30 per adjoint field, <=90 per three curvature components at cutoff ell^-2. Sharp residual squared <=ell^2 K; injective retention of global covariant low sector lambda<ell^-2 (not physical Hamiltonian). Smooth R=(I+ell^2 L)^-1 residual <=ell^2 K/4, Tr R^2<=15 per field, difference norm <=min(1,4ell delta); parallel modes exactly preserved. Stronger unweighted K(b)<=||grad S||^2+4Q3+75Q4. Actual stationary Wilson time-averaged fast residual per base face on any specified block <=ell^2[epsilon/(T-t0)+(8delta+150delta^2)epsilon+1232 p_bad], epsilon an upper on initial mean defect, not actual mean. Mesoscopic beta=m^24, T=m^4, delta=m^-6, ell=m, t0=T/2 gives relative-to-epsilon residual tending to zero, uniformly in surrounding volume. No fixed-positive-physical-time theorem; no quantum spectral coverage, actual physical scale, weak-coupling gap or continuum construction.

Verification: prior user Mac Stage 01–16 256/256 PASS. Stages 17–56: 881 test functions reported passed in JS runtime. Stage 57: 25/25 functions passed; emitted-module replay 25/25 PASS. Combined Node.js runner and CI not executed here for Stage 17–57. Analytic arguments require independent review. Exact rational small-block diagnostics, not Wilson simulations.
Examples (relative to certified initial upper; display truncated):
{"m":"16","beta":"79228162514264337593543950336","T":"65536","rankPerBlock":"<=90","positiveHistoryRate":false,"relativeFastUpper":2,"relativeSmoothUpper":2}
{"m":"64","beta":"22300745198530623141535718272648361505980416","T":"16777216","rankPerBlock":"<=90","positiveHistoryRate":true,"relativeFastUpper":0.000488758087,"relativeSmoothUpper":0.000122189521}
{"m":"128","beta":"374144419156711147060143317175368453031918731001856","T":"268435456","rankPerBlock":"<=90","positiveHistoryRate":true,"relativeFastUpper":0.000122100114,"relativeSmoothUpper":0.000030525028}
{"m":"1024","beta":"1766847064778384329583297500742918515827483896875618958121606201292619776","T":"1099511627776","rankPerBlock":"<=90","positiveHistoryRate":true,"relativeFastUpper":0.000001907355,"relativeSmoothUpper":4.76838e-7}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/covariant-low-modes-cli.mjs rank 128
    node yang-mills/covariant-low-modes-cli.mjs heat 2 2 2 3
    node yang-mills/covariant-low-modes-cli.mjs resolvent 2 2 1 2 parallel
    node yang-mills/covariant-low-modes-cli.mjs meso 128

Next: construct and analyze actual renormalized correlations of retained variables and/or a quantitative quantum low-energy observability criterion. No claim of a closed effective Hamiltonian from this spatial mode decomposition.
