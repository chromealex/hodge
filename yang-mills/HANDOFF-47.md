# Stage 47 handoff

Parent a5884bad7dc46d69d2ace62d1a121694e8bc89ce; changes isolated in yang-mills/.
Files: PROOF-47.md, dynamic-hamiltonian.mjs, dynamic-hamiltonian-test.mjs, dynamic-hamiltonian-cli.mjs, run-all.mjs, HANDOFF-47.md.
API: spectrumCertificate(kappa,lambda,shape,bits), verifySpectrum, eliminationBudget(epsilon,lowMax,highMin,z,order), verifyElimination, firstBand(kappa,lambda,shape,order,bits), verifyBand, plaquetteParityAudit, finiteAudit, toy.

Results: actual ground-transformed drift D=-2 grad F dot grad, Fourier coefficient relative bound epsilon=rho/2; all physical energies lie in free Casimir intervals C +/- (3rho/2)L. Volume-uniform gap >=3*g*(1-rho/2)/(2kappa), g spatial girth. Exact energy-dependent Schur reduction below (1-epsilon)*H_min, norm Neumann and lift remainder bounds in Haar Fourier coefficient space (NOT stationary L2). Extents >=6, t<3/200: first physical band of rank 3|Lambda| isolated, first-order retained drift zero by plaquette parity, width <=min(12epsilon,6(rho-64t/3)+36epsilon^2/(1-5epsilon)) in dimensionless energy z=2kappa(E-E0). Keeps fine plaquette modes lost by static marginal RG. No actual computation of all effective entries, dispersion relation, local recursive dynamical RG, weak coupling or spacetime continuum theorem.

Verification: Mac Node Stage 01–16 previously reported 256/256 PASS. Stages 17–46: 656 functions reported passed in JS runtime. Stage 47: 22/22 functions passed; emitted-module replay 22/22 PASS. Combined Node.js runner and CI not executed here for Stage 17–47. All analytic arguments require independent review, no formal verification or external novelty claim.
Examples kappa=1, extents >=6 (display truncated):
{"t":0,"gapLower":6,"firstBand":[6,6],"nextEnergyLower":9}
{"t":0.001,"gapLower":5.935302369,"firstBand":[5.997090209,6.00290979],"nextEnergyLower":8.902953554}
{"t":0.005,"gapLower":5.660826939,"firstBand":[5.900644714,6.099355285],"nextEnergyLower":8.491240408}
{"t":0.01,"gapLower":5.271563338,"firstBand":[5.271563338,6.728436661],"nextEnergyLower":7.907345007}
{"t":0.014,"gapLower":4.903680645,"firstBand":[4.903680645,7.096319354],"nextEnergyLower":7.355520968}
{"t":0.015,"gapLower":4.8,"firstBand":null,"nextEnergyLower":null}
{"t":0.02,"gapLower":4.148912529,"firstBand":null,"nextEnergyLower":null}
{"t":0.023,"gapLower":3.40987803,"firstBand":null,"nextEnergyLower":null}

Reproduce:
    cd ~/Projects/hodge
    git fetch origin
    git switch research/yang-mills
    git pull --ff-only origin research/yang-mills
    git rev-parse --short HEAD
    node yang-mills/run-all.mjs
    node yang-mills/dynamic-hamiltonian-cli.mjs spectrum 1 1 23 1000
    node yang-mills/dynamic-hamiltonian-cli.mjs band 1 1 1 1000 6 6 6
    node yang-mills/dynamic-hamiltonian-cli.mjs eliminate 1 10 12 18 12 1 8
    node yang-mills/dynamic-hamiltonian-cli.mjs toy 8

Next: derive actual spatial locality and dispersion of the effective plaquette-band operator, including the second-order coefficient and a justified finite-range error. Do not equate extensive low-Casimir compression with full spatial Hamiltonian RG. Genuine weak coupling, physical scale and continuum construction remain open.
