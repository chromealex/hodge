# Stage 44 handoff

Parent 0d73c0652b0a9fd800c51b441f2abbbff36de60e; changes isolated in yang-mills/.
Files: PROOF-44.md, propagated-blocks.mjs, propagated-blocks-test.mjs, propagated-blocks-cli.mjs, run-all.mjs, HANDOFF-44.md.
API: kineticPlan(bt,kind), verifyKinetic, weightedBudget(bs,ell,delta,p,m), anisotropic(bs,bt,a,kind,K), verifyAnisotropic, hamiltonian(kappa,lambda,K), verifyHamiltonian, binaryLocal, coverFn. Exact rational and symbolic integer arithmetic.

Results: kinetic mixing at ceil(6 beta_t) for beta_t>=1 and ceil(2 beta_t) for beta_t>=100; localized spatial response beta_s*n*q^floor(|t-j|/ell); weighted row <=(24 beta_s ell+2 ell/m)/(p-q), q<=delta+4 beta_s ell. Actual finite-spacing gap >=-log(delta+28 beta_s ell)/(ell*a_t) when the combined budget <1. At fixed spatial lattice use Stage 43 time limit: kappa*lambda<3/224 => gap >=-log(1/4+56 kappa lambda)/(2 kappa), uniform across finite spatial tori. At product<=1/80 gives >=1/(40 kappa). This is not a spatial continuum or weak-spatial-coupling theorem. Prior proof dependencies re-read internally, no independent review or formal verification.

Verification: Stage 43 remote HEAD and handoff confirmed (23/23 prior runtime tests); Mac Node Stage 01–16 previously reported 256/256 PASS. Stages 17–43: 589 functions reported passed in JS runtime. Stage 44: 21/21 functions passed; emitted-module replay 21/21 PASS. Initial test helper scope error (missing nonnegative) fixed by declaring coverFn directly in the module. Full Node.js runner and CI not executed here for Stage 17–44. No external novelty or Millennium solution claim.
Hamiltonian sufficient estimates with kappa=1 (display truncated):
{"product":0,"certified":true,"gap":0.69314718}
{"product":0.001,"certified":true,"gap":0.592085088}
{"product":0.005,"certified":true,"gap":0.317439136}
{"product":0.01,"certified":true,"gap":0.105360515}
{"product":0.012,"certified":true,"gap":0.040605027}
{"product":0.013,"certified":true,"gap":0.011122804}
{"product":0.014,"certified":false,"gap":null}
Finite anisotropic examples beta_s beta_t=1/320, a_t beta_t=1:
{"bt":"1","ell":"6","budget":0.749668318,"gap":0.048020735}
{"bt":"10","ell":"60","budget":0.749668318,"gap":0.048020735}
{"bt":"100","ell":"200","budget":0.425,"gap":0.427833055}
{"bt":"1000","ell":"2000","budget":0.425,"gap":0.427833055}
{"bt":"1000000000000","ell":"2000000000000","budget":0.425,"gap":0.427833055}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/propagated-blocks-cli.mjs hamiltonian 1 1 1 80
    node yang-mills/propagated-blocks-cli.mjs block 1 100000 1000 1 1 1000
    node yang-mills/propagated-blocks-cli.mjs kinetic 100 1

Next: improve the actual Hamiltonian strong-coupling criterion using gauge-invariant multi-link excitations or a rigorous spatial renormalization rather than repeatedly optimizing temporal constants. A uniform weak-coupling gap, nontrivial continuum scale and reconstruction remain separate open problems.
