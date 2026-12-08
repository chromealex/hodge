# Stage 63 handoff
Parent c56bc025f630001aa9bd13c994dd5de3e5d18550. Scope yang-mills only.
Results: transverse oscillator sum at flat backgrounds, nonnegative heat winding expansion and exact central minima. Gaussian fixed rectangular physical-box limit (2 v vol/pi^2) sum (1-cos(2 n.theta))/|R n|^4, with small/large heat-time domination; agrees with known van Baal–Koller one-loop potential at C=2 theta. Exact rational half-twist enclosure and tail 13 vol/(R_min^4 J) for v=1. Constant charged modes cause a cusp and unbounded Gaussian variance near central holonomies; nonzero momentum Hessian >=4/L_max^2 in central chart. Auxiliary rotor sector upper 1008/(RN) for epsilon=N^-3, h=N^-1: no inference on actual Yang-Mills gaps. No interacting effective Hamiltonian, uniform remainder, actual scale, continuum quantum construction or mass gap proved.
Tests 22/22 JS and emitted replay 22/22. Prior 1228 functions reported. Combined Node runner/CI not executed here. Arithmetic and exact integer diagnostics plus floating-point Gaussian sums; independent analytic review open.
Numerical fixed-unit-box half-twist diagnostics (not interval certified):
{"N":4,"dimensionlessCubicGaussianPotential":3.4549570246492998}
{"N":8,"dimensionlessCubicGaussianPotential":3.2536113299950147}
{"N":16,"dimensionlessCubicGaussianPotential":3.2202949080284444}
{"N":32,"dimensionlessCubicGaussianPotential":3.2128850526561203}
{"N":64,"dimensionlessCubicGaussianPotential":3.2110796959729564}
Next: retain noncommuting constant modes with quartic commutator action, gauge constraint and actual spectral comparison; do not integrate soft modes as independent normalizable oscillators.
Run:
    node yang-mills/run-all.mjs
    node yang-mills/holonomy-gaussian-cli.mjs half 1 1 1 1 1 1 1 8
    node yang-mills/holonomy-gaussian-cli.mjs lattice 32 32 32 1.5707963267948966 0 0
    node yang-mills/holonomy-gaussian-cli.mjs walk 4 3 2 6 1
    node yang-mills/holonomy-gaussian-cli.mjs rotor 1 1 1000000 1
