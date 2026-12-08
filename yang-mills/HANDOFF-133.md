# Stage 133 handoff

Parent c74898746a64b3bfdb263f99427ac116fb421fa4. Scope yang-mills only.

Results: actual continuous-time K=A+tV1. Stage132 first local conjugation second coefficient W=(1/2)[V1+Vres,S], sum ordered overlapping face pairs, each norm<=16. Clean pair has <=2 chosen unit edges, no flags. Distinct faces: six-edge parity symmetric difference, gain>=6, shared label cannot decrease by two; no resonance. Identical pair: local zero/single-fundamental block preserved by parity and Casimir, scalar by independent endpoint gauge irreducibility. Scalars -1/12 and -2/21 via fusion increments6/14 and weights1/4,3/4. Subtract per-face background -1/12-1/84 times chosen-edge count; sum -V/4-L/21 on all odd patterns. Difference supported on flagged pair unions, <=104 per flag, b<=N/3, local norm<=17; hence form ±600N around scalar background. Actual second local skew T_pq of W_pq via period sawtooth, norm<=32; U1 U2 with U2=exp(t² T) gives A+tVres+t²Wres+R2. Explicit connected commutator counts ||R2||<=2e6 F t³=6e6 V t³ for t<=1/16. Reference equals c=3L-t²(V/4+L/21) on straight band, complement >=c+6 alpha, alpha=1-8t/3-600t². For alpha>0 actual separation >=max(0,6-16t-3600t²-12e6 V t³), raw center not actual vacuum-subtracted, gap unaffected. At fixed transverse area sufficient real coupling scale L^-1/3, not analytic disk or fixed-t full gap. No weak coupling or continuum result; independent review open.

Tests: 17/17 exact rational and finite geometry/parity/normal-form assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues.

Run:
    node yang-mills/winding-second-normal-form-test.mjs
    node yang-mills/winding-second-normal-form-cli.mjs budget 64 5 6 0 1 10000 1 1
    node yang-mills/run-all.mjs

Next: all-order connected local subtraction and actual fixed-coupling residual control; do not identify finite-order resonant reference with the full physical operator.
