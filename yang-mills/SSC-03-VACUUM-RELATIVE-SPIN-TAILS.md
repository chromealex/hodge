# SSC-03 — vacuum-relative spectral-window spin tails and cutoff-free plaquette insertion

Baseline 7afc5ba1afc314a5d17b4c42c1bb4d89296b55d0, 2026-12-09. Follow SSC-03-COHERENT-PLAQUETTE-PARITY-REACHABILITY.md. Prove an operator-norm representation tail for the full vacuum-relative low-energy window of the actual Wilson transfer, including simultaneous high-spin tails on separated links. This is obtained by positive polynomial approximation of the original kernel and not by a truncation of signed spin-foam amplitudes. Then remove the assumed one-link cutoff from the local plaquette insertion estimate on this window. Neither result proves collective contraction or a mass gap.

## 1. Normalization and locality

On the finite periodic spatial cubic lattice with side lengths >=4 let H_raw=L2(product normalized SU(2) Haar). Let T_raw=M_b K M_b be the actual temporal-gauge transfer lift, with b(x)=exp[(beta/2) sum_p Re U_p(x)] and K the product normalized temporal convolution, beta>0. Its smooth kernel t(x,y) is strictly positive and the operator is compact, selfadjoint and positive. Its unique positive ground state psi is gauge invariant by symmetry, so the top eigenvalue lambda_0 is also the physical top eigenvalue. Set A=T_raw/lambda_0. Then ||A||=1 on the RAW space and it restricts to the physical transfer with norm one there. This raw lift is a single stationary step, not a global temporal gauge replacement on a periodic time circle.

Let E_tau be the physical spectral projection of A onto [tau,1], 0<tau<=1, including the vacuum unless explicitly removed; regard it as a projection on the raw space. Under the ground-state isometry f -> psi f, this is the physical window H_a<=-log(tau)/a. No lower bound on lambda_0 or psi is assumed.

Fix a spatial link e. With all other x variables and y fixed, the dependence of t(x,y) on q=x_e is proportional to exp(F_e dot q) with |F_e|<=3 beta: four spatial plaquettes in b(x), each with coefficient beta/2, plus one temporal product with coefficient beta. For any deterministic link set S with no pair sharing an elementary spatial plaquette, the joint dependence on all its x_e is a product of such factors, with fields depending only on the fixed exterior and y. This is an exact property of the original Wilson kernel, not an independence statement under the stationary vacuum.

## 2. Positive polynomial approximation with a relative Poisson tail

For H=3 beta and z in [-H,H], define
    p_N(z)=exp(-H) sum_(k=0)^N (z+H)^k/k!,
    r_N(z)=exp(z)-p_N(z).
The polynomial is nonnegative on this interval, and
    0<=r_N(z)/exp(z)=Pr(Poisson(z+H)>N)
                    <= delta_N:=Pr(Poisson(6 beta)>N).       (1)
Monotonicity of the Poisson tail follows, for example, by adding an independent Poisson variable. For N+1>=6 beta the elementary exponential Markov bound gives
    delta_N <= (6 e beta/(N+1))^(N+1).
The approximation is pointwise relative, so normalization by the unknown top eigenvalue does not introduce an exponential volume factor.

Let Q_(e,N) project onto spherical harmonics of degree n>N on link e (equivalently spin j=n/2>N/2); its complementary projection includes all coordinate polynomials of degree <=N restricted to S^3. For separated S, let Q_S=prod_(e in S) Q_(e,N). The projections commute, are gauge equivariant, and their product is an orthogonal projection. Expand each local exponential into p_N+r_N in the kernel of A. Applying Q_S in the x variables kills every term containing a polynomial factor on any e in S, because all other factors are independent of x_e. Only the product of remainders survives. Denote the corresponding positive integral kernel before projection by A_rem. By (1),
    0<=A_rem(x,y)<=delta_N^|S| A(x,y).
The pointwise inequality |A_rem g|<=delta_N^|S| A|g|, the raw norm ||A||=1, and orthogonal projection contraction therefore give
    ||Q_S A|| <= delta_N^|S|.                         (2)
Inverting A on ran E_tau yields the all-window bound
    ||Q_S E_tau|| <= tau^(-1) delta_N^|S|.             (3)
This also holds for S empty with the trivial projection bound. The factor tau^(-1) appears only once, not once per link. The proof does not estimate individual spin-network matrix elements, does not drop interference, and does not require the window to have any fixed dimension or be separated from other eigenvalues. All intertwiners are retained.

For an arbitrary deterministic S, a conflict-graph coloring with at most thirteen colors (a link shares one of four spatial plaquettes with at most twelve other links) yields a separated subset of size at least ceil(|S|/13), so its tail is at most tau^(-1) delta_N^ceil(|S|/13) by inclusion of the commuting projections. In particular for a normalized window state g, simultaneous link-spin measurements on a separated set I satisfy
    Pr(number of labels >N in I >=k) <= min(1, binom(|I|,k) tau^(-2) delta_N^(2k))
by a union bound over subsets. This is a joint orthant bound, not independence of the spin labels.

## 3. Global finite-box approximation and limitations

If there are m spatial links and Pi_N=prod_e (I-Q_(e,N)), then I-Pi_N<=sum_e Q_(e,N) as commuting projections. Consequently
    ||(I-Pi_N) E_tau|| <= min(1,sqrt(m) delta_N/tau).
Also ||(I-Pi_N)A||<=sqrt(m) delta_N, and selfadjointness gives
    ||A-Pi_N A Pi_N||<=2 sqrt(m) delta_N.                (4)
The compressed operator is understood as extended by zero to the full space. Pi_N preserves physical invariance and the center-flux grading. At a fixed finite volume it has finite rank. The compact positive operator min-max principle bounds each ordered physical eigenvalue error (including multiplicities) by the right side of (4), with eigenvalues extended by zeros for the compressed operator. This compares to the full vacuum normalization lambda_0, not to an independently assumed approximate vacuum. If a desired error epsilon>0 is given, choosing N+1>=12 e beta and N+1>=log_2(2 sqrt(m)/epsilon) suffices for (4) <=epsilon by (1).

At a logarithmically tuned beta=O(log(1/a)) and a fixed physical spatial box, m grows as O(a^-3); a cutoff N=O(log(1/a)) suffices for any chosen power-law accuracy by increasing the constant. This is a controlled representation truncation of the exact one-step transfer in a finite box. The size of the compressed Hilbert space is still enormous. The global error bound explicitly depends on m and does NOT give an operator-norm compression uniform on arbitrarily large tori with N fixed at each beta. In particular this is not a uniform thermodynamic spectral estimate. The local and separated-set estimates (2)-(3), in contrast, have no explicit ambient volume factor.

## 4. Cutoff-free local insertion on the entire vacuum-relative window

Differentiate the positive kernel in the output link e, using the product unit-S^3 metric. The preceding local field representation implies |grad_e A(x,y)|<=3 beta A(x,y). For g in ran E_tau let w=A^(-1)g on that window; differentiation under the smooth integral is valid at finite cutoff. The triangle inequality and pointwise kernel comparison imply
    |grad_e g(x)|<=3 beta (A|w|)(x),
    ||grad_e g||_Haar <= (3 beta/tau)||g||_Haar.         (5)
This bounds the actual Haar wavefunction (psi times the vacuum-relative function), not the gradient of f alone in vacuum coordinates.

Use the same elementary single-sphere integration identity as in the preceding SSC note for a fundamental plaquette trace t_p and any of its four links e:
    ||g||^2-4||t_p g||^2
       = -2 Re integral t_p conjugate(g) grad_e t_p dot grad_e g.
The bound |grad_e t_p|<=1 and (5) give
    ||t_p g|| >= [sqrt((3 beta/tau)^2+4)+3 beta/tau]^(-1) ||g||. (6)
The ground-state isometry commutes with multiplication by t_p, so this is also a lower bound in the actual vacuum measure on the corresponding physical window. No a priori spin cutoff remains. Since |sinh x|>=|x|,
    ||sinh(beta t_p/2) g|| >= (beta/2) times the coefficient in (6) times ||g||.
For beta>=1 and tau>=1/2, this last coefficient is at least 1/28: use sqrt(D^2+4)<=D+2 and D=3 beta/tau<=6 beta. This is the norm of the parity-changing part of one spatial plaquette factor, acting on the incoming window, without projecting the outgoing state back into that window. It does NOT prove that the outgoing state remains low energy, or that its image under the normalized full transfer has a lower norm. The physical low-energy projection need not commute with individual link-parity projections. No such commutation is used.

## 5. Decision and next acceptance test

The new results (2)-(3) and (5)-(6) treat arbitrary coherent low-window states of the original transfer, with exact vacuum normalization. They allow representation tails to be controlled before using a spin cutoff and avoid an uncontrolled replacement of the true wavefunction by a band-limited ansatz. They do not prove any lower on the transfer gap, and do not give a collective transition estimate. In particular a nonzero norm of a local insertion is not a lower of its connected, vacuum-subtracted or low-band-projected component. The kernel approximation has Abelian counterparts and is not in itself the required non-Abelian infrared mechanism. Next target: a vacuum-relative collective inequality controlling coherent recoupling and label changes after projection to the relevant physical spectral window (or an explicit obstruction to that comparison), rather than merely refining cutoff bounds. SSC-03 remains open, SSC-04 through SSC-07 and BP-03 remain open. No historical continuum gate closure.

Prior art: local electric representation truncation is an established research topic; Tong, Albert, McClean, Preskill and Su, Provably accurate simulation of gauge theories and bosonic systems, Quantum 6, 816 (2022), arXiv:2110.06942; Ciavarella, Hariprakash and Halimeh, Truncation uncertainties for accurate quantum simulations of lattice gauge theories, Quantum 10, 2216 (2026), DOI 10.22331/q-2026-09-24-2216; Liang, Low-energy spectral-window truncation for compact U(1) lattice gauge theory, arXiv:2611.14188 (2026). Abstracts/metadata inspected; the latter addresses a compact U(1) Hamiltonian, not the SU(2) Wilson transfer in this note. Positive exponential Taylor approximation, Poisson tails and the single-sphere identity are elementary. Candidate technical contribution is their combination in the actual vacuum-normalized Wilson kernel, giving the separated joint operator tail and cutoff-free insertion. No priority claim or independent correctness review.

Diagnostics actually executed in this turn, reproduced by ssc-vacuum-spin-tail-check.py: 75 operator norm checks on a three-coordinate finite positive symmetric weighted control kernel with two separated coordinates, 5 beta values, 5 polynomial degrees and 3 link subsets; 2525 scalar relative Taylor tail checks. All 2600 passed with no numerical operator bound violation (minimum slack approximately 6.22e-16). This is a finite discrete scalar control of (1)-(2), not a Wilson integration, numerical verification of (6), or actual physical spectrum. The analytic proofs above are independent of the diagnostics. Existing full repository suite not run. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
