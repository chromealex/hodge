# Stage 140 handoff

Parent 58b52479b5925876079f88a85d646659931e1bcf. Scope yang-mills only.

Results: actual Stage45 H=sum layer H_l, normalized weights w, s2=sum w², d2=sum adjacent differences², H_a=sum_l w_(l-a) H_l. Auxiliary closed square form D=(1/s2)sum ||(H_a-zeta)f||², no spectral inversion, free zeta=3 gives D>=sum n_l²>=3N>=18(I-P0), N=A-3L, and Cauchy global residual comparison. Stage127 individual dressed f, Stage130 tilt nu and a_l. New c_l insertion: H_target X_l single plus shared derivative pair, exact weighted residual sum u_l Tr(a_l product V)+sum (u_(l+1)-u_l) Tr(c_l product V). A_target Y=3Y, c bound<=8t, c truncated tail<=4t x0^(k-2); same support as a. Stage130 scalar covariance and imaginary tensor trace row sums<=2e11 M² for M=t² (a), t (c), giving weighted norm <=8e12 M² sum coeff². Center zeta=3+nu Re a_l (common all translates); difference coeff sum zero cancels c scalar mean. Each actual window residual²/g<=16e12(t⁴ s2+t² d2). Thus actual individual trial D/(L g)<=16e12(t⁴+t² d2/s2); squared tent ratio<=48/r² gives <=8e14(t²/r²+t⁴), uniform real t<=1e-6,L>=16,1<=r<L, transverse area arbitrary. No projection gap denominator, not a Taylor-only bound. Exact fixed-lattice trial coefficient (13/196)(d2/s2); least-squares leading optimum using k=sum adjacent weights/s2, min per channel d² dt²(1-k²)/(ds²+dt²+2ds dt k), total between ratio/16 and 13 ratio/196. No interacting complement lower, no arbitrary-superposition claim, squares not physical energy decomposition; bulk t⁴ remains. No weak coupling or continuum result; independent review open.

Tests: 28/28 exact rational and free convolution/least-squares budget assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson eigenvalues or independent proof verification.

Run:
    node yang-mills/winding-squared-window-test.mjs
    node yang-mills/winding-squared-window-cli.mjs budget 64 8 1 1000000 tent
    node yang-mills/run-all.mjs

Next: interacting centered square-form lower or alternative local conjugation, and physical energy comparison. Do not equate the trial upper or free lower with an interacting complement gap.
