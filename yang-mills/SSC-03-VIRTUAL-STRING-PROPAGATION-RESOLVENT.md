# SSC-03 — actual transfer weights suppress virtual propagation of long bare strings

Baseline 2776d9ab22ebaf5cd7fa321ce6b07ee2af454604, 2026-12-09. Continue after SSC-03-FUNDAMENTAL-SHARED-STRING-FUSION.md, retaining the remote merge. Commit rebased onto a1e8c49d, preserving the concurrent PHYS-6 correction and Hamiltonian QM route. The preceding equal-time fusion has a nonzero spin-zero contact channel, but did not include propagation or energy denominators. Here we prove bounds for both with the actual vacuum-normalized Wilson transfer. They distinguish contact fusion from propagation and provide an explicit obstruction to obtaining a finite infrared interaction from a fixed pair of unrenormalized long-loop insertions alone. No collective mass-gap inequality.

## 1. Setting and one-ended transfer estimate

Use the actual finite spatial SU(2) Wilson transfer in the preceding note, beta>0, spatial periods at least four, product Haar raw space, A=T_raw/lambda_0 the normalized positive selfadjoint contraction. Restrict to the physical invariant subspace throughout the spectral analysis. The top eigenvalue is one and its positive normalized ground state is psi. A is injective at finite cutoff: temporal product convolution has strictly positive Peter-Weyl coefficients for beta>0, and the spatial multiplication b is boundedly invertible there. No uniform bound on b or lambda_0 is assumed.

For a fixed lattice spacing a>0 define H_a=-log(A)/a by spectral calculus on the physical space. It is positive selfadjoint, possibly unbounded, with A=exp(-a H_a). Fix an energy cutoff E0>0, tau=exp(-a E0), E=1_[tau,1](A), and Q=I-E on the physical space. Thus H_a restricted to Q is >=E0. E includes the vacuum, and Q commutes with A and H_a.

Let W_B and W_C multiply by normalized fundamental loop traces w_B,w_C with a shared path alpha and return paths avoiding the selected k>=1 separated, singly traversed links of alpha, precisely as in the preceding note. They are selfadjoint contractions. Put r=4 beta/(4 beta+1), epsilon=r^k, d=epsilon/tau. Section 1-2 of the preceding note proves the stronger raw sandwich inequality, before compression,
    ||A W_i A|| <= epsilon, i=B,C.                    (1)
Indeed the middle-slice expectation of the loop, with endpoints fixed, is bounded by epsilon by conditional independence and fundamental character integration, and the sandwich kernel is dominated in absolute value by epsilon A^2. The raw top norm is one. This argument concerns the original positive Wilson kernel, not absolute values of its signed spin-network matrix entries.

Since A is invertible on E with inverse norm at most tau^(-1), (1) gives
    ||A W_i E|| <= d,   ||A Q W_i E|| <= d.            (2)
In addition ||Q W_i E||<=1. No spectral gap of A is used. These are one-ended bounds with the full physical outgoing spectrum, not merely E W_i E bounds.

The same assertions for Q W_i E hold with each W_i centered by its actual vacuum expectation, since Q E=0. If the two loops have different separated reservoirs, one may replace epsilon by epsilon_i and d by d_i in the corresponding estimates.

## 2. Positive-time virtual propagation and discrete resolvent

Write V_i=Q W_i E, and let A_Q be A restricted to Q. It is a positive contraction of norm <=tau<1. The actual complement propagation between two insertions after n lattice time steps is the operator on E
    K_n=V_B^* A_Q^n V_C, n>=0.
The preceding note proved a contact fusion formula:
    ||K_0 - (1/4) E v_BC E|| <= c0,
    c0=3 epsilon/(4 tau^2)+epsilon^2/tau^4,           (3)
where v_BC is the trace of the residual contour. In particular for B=C, K_0 is positive and its quadratic form on E is at least (1/4-c0)I_E. This is inherited, not reproved here.

For n=1, Cauchy-Schwarz in the positive operator A_Q gives
    ||A_Q^(1/2) V_i||^2 = ||V_i^* A_Q V_i||
                         <= ||V_i|| ||A_Q V_i|| <= d.
Hence ||K_1||<=d. For n>=2 factor a full A_Q through each endpoint to obtain
    ||K_n|| <= d^2 tau^(n-2).                         (4)
For distinct d_i the bounds are sqrt(d_B d_C) and d_B d_C tau^(n-2), respectively. These hold for all incoming superpositions and retain the coherent sign of the inserted operators; the estimates do not identify individual intermediate matrix elements.

The discrete resolvent on Q is well-defined by the norm-convergent geometric series. Define
    R_disc=V_B^* (I_Q-A_Q)^(-1) V_C.
Summing (4) and using (3) yields
    ||R_disc-K_0|| <= d+d^2/(1-tau),
    ||R_disc-(1/4) E v_BC E||
        <= c0+d+d^2/(1-tau).                        (5)
Thus the unweighted discrete sum including n=0 retains the contact channel, even while the strictly positive-time part vanishes in the regime described below. The sum multiplied by a, as in a Riemann-sum prescription for a time integral, vanishes there. It is not identical to the Hamiltonian inverse; using it as that inverse without controlling the contact term is invalid.

## 3. Spectral energy localization and actual Hamiltonian inverse

For 0<eta<tau, let R_eta=1_[eta,tau)(A) restricted to Q. From (2) and the bounded inverse of A on this interval,
    ||R_eta V_i|| <= d/eta.                          (6)
For an incoming unit state g in E, the squared norm of the component V_i g at energies E0 < H_a <= -log(eta)/a is at most (d/eta)^2. This is an upper on spectral weight, not a lower of every energy in the support. For B=C the contact norm is at least 1/4-c0, so its component at H_a > -log(eta)/a has squared norm at least 1/4-c0-(d/eta)^2.

Let H_Q be H_a on Q. For a real z<E0 the bounded inverse (H_Q-z)^(-1) defines the weighted virtual interaction
    R_H(z)=V_B^* (H_Q-z)^(-1) V_C.
Split its spectral support at eta. On R_eta the inverse has norm <=1/(E0-z); on the remaining A<eta part its norm is <=1/(-log(eta)/a-z). Apply (6) on the first part, and ||V_i||<=1 on the second:
    ||R_H(z)|| <= 1/(-log(eta)/a-z)
                      + d^2/[eta^2 (E0-z)].          (7)
For different d_i the last numerator becomes d_B d_C. The estimate is valid also if Q contains eigenvalues arbitrarily close to zero in transfer units; H_a has no difficulty on that part, and the spectral inverse is bounded for z<E0. No unknown physical gap is used, because Q is explicitly above the chosen cutoff.

Put L=log(1/epsilon)>0. If sqrt(epsilon)<tau (equivalently L/(2a)>E0), choose eta=sqrt(epsilon), so
    ||R_H(z)|| <= a/(L/2-a z)+epsilon/[tau^2 (E0-z)].  (8)
For z=0 this is 2a/L+epsilon/(tau^2 E0). This gives a controlled energy denominator for the actual unperturbed Wilson Hamiltonian, not an effective string tension.

For completeness a bounded external loop perturbation can be treated by the standard Schur complement. This is a separate operator problem, not an assertion that the original Hamiltonian contains such an additive term. Let H_g=H_a+g W with W one of these selfadjoint norm<=1 insertions and real |g|<Delta, where z<=E0-Delta, Delta>0. The Q block H_Q+g Q W Q-z is strictly positive; after sandwiching by (H_Q-z)^(-1/2), its resolvent relative form is bounded by (1-|g|/Delta)^(-1) times that of (H_Q-z)^(-1). Indeed the middle bounded selfadjoint perturbation has norm <=|g|/Delta, so its shifted identity is invertible and its inverse satisfies that upper. The exact Schur complement for H_g-z on E is
    E(H_a-z)E+g E W E
       - g^2 V^* (H_Q+g Q W Q-z)^(-1) V.
This follows by solving the Q component of the eigenvalue equation (H_a has no off-diagonal blocks across its spectral projection). Its second-order term in norm is bounded by g^2/(1-|g|/Delta) times the right side of (7) for B=C. The first-order compression is <=|g| epsilon/tau^2 by the preceding note. This only treats a fixed bounded perturbation, not an extensive sum or a cutoff-dependent coupling that violates the assumption. It gives no comparison of the unknown unperturbed gap to a known gap. The Feshbach-Schur construction is classical; see Dusson, Sigal and Stamm, The Feshbach-Schur map and perturbation theory, arXiv:2105.02058, DOI 10.4171/ECR/18-1/5 (abstract inspected).

## 4. Physical scaling and interpretation

On a fixed positive physical-length simple shared segment choose a separated reservoir of size k>=c/a by the conflict-graph bound in the preceding note. Assume beta=O(log(1/a)) (dimensionless ratios with respect to a fixed reference length), and keep E0>0 fixed. Then
    L=k log(1+1/(4 beta)) >= k/(4 beta+1).
In particular epsilon goes to zero faster than any power of a, tau tends to one, and d has the same rapid decay. Since 1-tau is of order a E0, the positive-time sum in (5) tends to zero, while its contact term tends in norm to (1/4) E v_BC E (the changing operators are compared at the same lattice in norm; no common limiting Hilbert space is asserted). For identical loops K_0 approaches (1/4)I_E in norm. At every n>=1 the propagating contribution tends to zero uniformly in n by (4).

Using eta=sqrt(epsilon), the energy threshold of (6) is L/(2a)>=k/[2a(4 beta+1)]. This is at least of order 1/[a^2(1+beta)] on the chosen geometry. For identical loops at least 1/4-o(1) squared norm of the insertion on every unit window state lies above this threshold. Thus the finite contact coefficient can be accounted for by genuinely diverging physical energies, without assuming any nonzero mass gap for the original theory. For fixed z separated below E0, (8) gives ||R_H(z)||=O(a^2(1+beta)) with constants depending on the shared physical length and z,E0. In particular it vanishes. The equal-time product, discrete sum including the contact term, and Hamiltonian inverse have distinct scaling.

These conclusions concern a FIXED pair of bounded bare loop insertions and the specified common-segment geometry. A renormalization multiplying the insertions by divergent factors changes every bound. A growing coherent family or an extensive sum can also change the result; no coefficient Gram bound for arbitrary trunks or collective lower is supplied. Short loops, smeared or renormalized fused observables, and nonlinear collective dynamics are not controlled. The mechanism also has Abelian analogues. It cannot itself generate a mass and does not exclude other genuine non-Abelian string interactions.

Next research target: a collective renormalized small-loop/fused-string observable with a nontrivial physical-scale connected spectral form, or an independent dynamical inequality that survives the massless-singlet control. Do not equate the contact coefficient or vanishing bare-string resolvent with a confining tension or close SSC-03. SSC-03 through SSC-07 and BP-03 remain open. No historical continuum gate closure or Yang-Mills mass gap.

Prior art: familiar perimeter suppression of Wilson-loop expectations is Simon and Yaffe, Phys. Lett. B 115 (1982), 145-147, DOI 10.1016/0370-2693(82)90815-2 (abstract inspected). The shared-string bridge and contact estimates are inherited from the preceding SSC note, and the spectral splitting, resolvent factorization and Schur complement are standard tools. Candidate technical contribution is their combination giving the actual all-window propagation and energy-weighted estimates (2), (4)-(8), distinguishing the equal-time fusion coefficient from virtual propagation, and the explicit bounded perturbation consequence. No exhaustive novelty audit or independent correctness review.

Diagnostics actually run in the current turn using Python/NumPy, reproduced by ssc-virtual-propagation-check.py: 144 seeded finite spectral controls over tau=.4,.7,.95,.99 and three coupling scales. 288 one-ended norm checks, 720 positive-time checks, 144 discrete-resolvent difference checks, 664 spectral cutoff checks, 864 Hamiltonian-resolvent checks and 144 contact triangle checks, total 2824. All passed, maximum value/bound ratio .965672112979649 and minimum bound-value slack 1.4914201320888389e-15. The contact control uses its actual discrepancy from an artificial target; it does not independently verify the inherited Wilson contact coefficient. These are finite selfadjoint operator controls, not Wilson simulation, a proof of the analytic estimates, or a full repository suite. The optional bounded perturbation consequence is analytic only. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
