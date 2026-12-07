# Stage 49 handoff

Parent a0d836c09c05e7b9b3bae720c4bc6a5492c94571; changes isolated in yang-mills/.
Files: PROOF-49.md, multi-excitation.mjs, multi-excitation-test.mjs, multi-excitation-cli.mjs, run-all.mjs, HANDOFF-49.md.
API: ranks(shape), pairSectors(kind), threshold(epsilon), bands(kappa,lambda,shape,bits), verifyBands, params(), sixSubbands(...), verifySix, geometryAudit(), resonanceAudit(), cycles(len), flips(path), haarLoops(paths).

Results: all free nonvacuum physical Casimir sectors <=26 on extents >=9 are 12,18,24,26, ranks 3N,22N,binom(3N,2)+219N,18N. Adjacent normalized plaquette product weights 1/4 and 3/4 at 18 and 26. Actual isolated cluster counts, all four for t<13/3888 on even tori. C18 below twice first gap for t<9/784 (finite volume, not scattering/binding theorem). Exact first-order six-loop block: chair/twisted hopping -1/2, Gram diagonal6/off2, slopes -sqrt3,-1,0,+1,+sqrt3 with multiplicities 1,3,14,3,1 per site. Uniform quadratic errors and exact subband counts at t<=T^2/128, T=45/8192. C24 resonance from two edge-disjoint plaquettes to eight-edge strip loop -1/4. No weak-coupling or spacetime continuum result.

Verification: Stage 48 remote HEAD confirmed. Stage 01–16 previously reported 256/256 PASS on Mac. Stages 17–48: 701 functions reported passed in JS runtime. Stage 49: 21/21 functions passed; emitted-module replay 21/21 PASS. Initial diagnostic-output BigInt serialization error corrected before commit. Full Node.js runner and CI not executed here for Stage 17–49. Independent mathematical review and formal verification remain open.
Examples (rounded):
{"t":0,"allFour":true,"bands":[{"C":"12","rank":"3000","isolated":true,"range":[6,6]},{"C":"18","rank":"22000","isolated":true,"range":[9,9]},{"C":"24","rank":"4717500","isolated":true,"range":[12,12]},{"C":"26","rank":"18000","isolated":true,"range":[13,13]}],"separation":3}
{"t":0.001,"allFour":true,"bands":[{"C":"12","rank":"3000","isolated":true,"range":[5.935302369,6.06469763]},{"C":"18","rank":"22000","isolated":true,"range":[8.902953554,9.097046445]},{"C":"24","rank":"4717500","isolated":true,"range":[11.870604738,12.129395261]},{"C":"26","rank":"18000","isolated":true,"range":[12.8598218,13.140178199]}],"separation":2.773558293}
{"t":0.0025,"allFour":true,"bands":[{"C":"12","rank":"3000","isolated":true,"range":[5.835489375,6.164510624]},{"C":"18","rank":"22000","isolated":true,"range":[8.753234063,9.246765936]},{"C":"24","rank":"4717500","isolated":true,"range":[11.670978751,12.329021248]},{"C":"26","rank":"18000","isolated":true,"range":[12.643560314,13.356439685]}],"separation":2.424212815}
{"t":0.005,"allFour":false,"bands":[{"C":"12","rank":"3000","isolated":true,"range":[5.660826939,6.33917306]},{"C":"18","rank":"22000","isolated":true,"range":[8.491240408,9.508759591]},{"C":"24","rank":"4717500","isolated":false,"range":[11.321653878,12.678346121]},{"C":"26","rank":"18000","isolated":false,"range":[12.265125034,13.734874965]}],"separation":1.812894286}
{"t":0.01,"allFour":false,"bands":[{"C":"12","rank":"3000","isolated":true,"range":[5.271563338,6.728436661]},{"C":"18","rank":"22000","isolated":true,"range":[7.907345007,10.092654992]},{"C":"24","rank":"4717500","isolated":false,"range":[10.543126676,13.456873323]},{"C":"26","rank":"18000","isolated":false,"range":[11.421720566,14.578279433]}],"separation":0.450471684}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/multi-excitation-cli.mjs geometry
    node yang-mills/multi-excitation-cli.mjs ranks 10 10 10
    node yang-mills/multi-excitation-cli.mjs bands 1 1 1 400
    node yang-mills/multi-excitation-cli.mjs six 1 1 1 10000000
    node yang-mills/multi-excitation-cli.mjs resonance

Next: construct full C24 multichannel first-order operator including shared-vertex intertwiners; investigate higher-order motion and scattering with explicit uniform errors. No Millennium solution or novelty claim.
