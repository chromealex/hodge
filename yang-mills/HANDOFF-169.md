# Stage 169 handoff

Parent c1f76b15762193c2ab2491903978a74f00a191f6. Unconditioned Stage168 retained fine windows [0,4]. J=actual conditional expectation onto full X0; adjoint J* is conditional on window. Reconstruction of X2 plus stationary distance X0-X2, triangle and best approximation yield all-function 0<=I-JJ*<=6(I-A), A=P². Actual T_k=J* A^k J, positive compact; B_k=A^(k/2) JJ* A^(k/2) on original space shares positive eigenvalues incl multiplicity. Congruence gives 0<=A^k-B_k<=6 A^k(I-A) and norm error <=6/(k+1). All ordered eigenvalues r_j^k-theta_j between zero and this bound; relative lower theta_j>=r_j^k(1-6(1-r_j))_+ by min-max on top j subspace, no commutation assumed. At tau=2ak, all physical energies E_j<=E give relative loss <=12aE, observed energy error <=24aE/tau when 12aE<=1/2; counting brackets. No independent collective q_k upper obtained; conditional refreshes do not prove collective mixing. No actual spectrum calculated, no global continuum gate closed. Further comparison constant improvement not priority. Independent analytic review required.

Tests 16/16 exact rational diagnostics in JS isolate with identical emitted function bodies. Full Node runner and CLI not executed here.

Run:
    node yang-mills/continuum-staggered-full-spectrum-test.mjs
    node yang-mills/continuum-staggered-full-spectrum-cli.mjs 1000 1 2000 2 1
    node yang-mills/run-all.mjs
