# SSC-03 — coherent high-spin insertion suppression in the physical low-energy window

Baseline e0aa043e6d7223462b8765fc73e8e1488d5c3810, 2026-12-09. Follow SSC-03-VACUUM-RELATIVE-SPIN-TAILS.md. Test outgoing low-energy retention of coherent string insertions. Prove an operator-norm selection estimate for high representation insertions on the complete physical low-energy window, exploiting the actual separated joint spin tails. Show that unnormalized characters can retain a uniform full insertion norm while their low-window compression vanishes. This is a UV exclusion and a warning against interpreting total insertion strength as infrared transitions; it does not resolve fundamental-spin collective mixing.

## 1. Setup and exact two-end selection rule

Use the normalized raw and physical Wilson transfer A and its physical spectral projection E_tau on [tau,1] from the preceding note, beta>0, 0<tau<=1. E_tau includes the vacuum. Write L_e=I-Q_(e,N) for the Haar Peter-Weyl cutoff at label N=2j, and Q_e=Q_(e,N) for its high complement. Inherit
    ||(prod_(e in B) Q_e) E_tau|| <= tau^(-1) delta^|B|,
    delta=Pr(Poisson(6 beta)>N),                       (1)
for each nonempty separated subset B, i.e. no pair sharing a spatial plaquette. For the empty subset the projection norm is at most 1. The proof of (1) uses the positive polynomial approximation of the original kernel and exact vacuum normalization; we do not reprove or independently certify it here.

Let W be any bounded multiplication operator whose dependence on each selected link e in a separated set S lies entirely in the Peter-Weyl representation with label n_e>2N, with all other variables fixed. For example take a normalized character W_n=chi_n(U_gamma)/(n+1) of a closed loop gamma, with n=2j and chi_n the character of dimension n+1, and select links occurring exactly once (possibly inverse) in that loop. The dependence in each selected link is a linear combination of matrix coefficients of the single representation n. Assume W is gauge invariant when using it as a physical operator.

The Clebsch-Gordan decomposition of the product of matrix coefficients with labels n_e,k contains only labels l with |n_e-k|<=l<=n_e+k and the appropriate parity. Thus if k<=N and n_e>2N, every output has l>N. In operator form
    L_e W L_e=0,  or equivalently W L_e=Q_e W L_e.     (2)
Inversion of a group variable replaces a representation by its dual, which is equivalent for SU(2); fixed interleaved factors do not affect (2). This rule is coherent, not a rule for squared amplitudes. Reference for the standard matrix-element multiplication rule: New basis for Hamiltonian SU(2) simulations, Phys. Rev. D 109 (2024), 074501, Eq. (58), DOI 10.1103/PhysRevD.109.074501, indexed excerpt inspected; and Exponential Improvements in the Simulation of Lattice Gauge Theories Using Near-Optimal Techniques, Eq. (11), indexed excerpt at https://escholarship.org/uc/item/95h7t9dc .

## 2. Joint suppression inside the full spectral window

For B subset S set
    J_B=(prod_(e in B) Q_e)(prod_(e in S minus B) L_e).
These orthogonal commuting-product projections sum to I. For every g,v in ran E_tau, equation (2) implies
    <v,W J_B g>=<(prod_(e in S minus B) Q_e)v,W J_B g>.
Indeed J_B has low input on the complement, so the entire output is high on each of those links. This statement remains true with the other variables arbitrary: the projections on different links commute, and multiplication's dependence on each selected link satisfies the exact one-link selection rule.

Writing k=|S|>=1 and applying (1) to the two disjoint high sets in each term gives
    |<v,Wg>| <= ||W|| sum_(B subset S)
        ||Q_(S minus B) v|| ||J_B g||
    <= ||W|| tau^(-2) (2 delta)^k ||v|| ||g||.          (3)
For the empty factors use 1, which is no larger than tau^-1. A slightly sharper coefficient for k>=1 is delta^k[2/tau+(2^k-2)/tau^2], obtained by retaining that empty-factor convention. For k=1 this is 2 delta/tau. All sums here are over finitely many masks of edge labels, not absolute values of individual spin-foam amplitudes. No assumptions about the independence of link labels or the dimension of the spectral window are used.

For a normalized character ||W_n||<=1, hence
    ||E_tau W_n E_tau|| <= min(1,(2 delta)^k/tau^2).    (4)
The unnormalized character has the additional factor n+1. For a simple loop of length L, a greedy coloring of the link conflict graph gives k>=ceil(L/13), as in BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md. At fixed physical length and logarithmic coupling, choose N+1>=12 e beta and N=O(log(1/a)) (with a sufficiently large constant). The inherited Poisson bound makes delta<=2^(-N-1), so (4) tends rapidly to zero for a macroscopic loop. For a single plaquette k may be one; the bound then still tends to zero if N grows sufficiently. This requires HIGH inserted labels n>2N, not the fundamental Wilson loop. In a product of loop insertions, the hypothesis on the selected link's actual Fourier degree must be rechecked; fusion can create a low component if multiple insertions share a link. The result is not a statement about all strings.

## 3. Full coherent insertion norm need not disappear

The small compressed norm can coexist with a nonvanishing full norm on every incoming low-window state. We show this for one unnormalized character of a loop with at least one link occurring exactly once. Fix such a link e and let w=L_e g for g in the window. At almost every exterior w as a function of the selected quaternion belongs to the sphere harmonics of degrees <=N. Transform that variable by the orthogonal Haar isometry taking it to the full loop holonomy (left and right fixed multiplication and possibly inversion). The degree cutoff is preserved.

Write the holonomy as (cos theta, sin theta omega), omega in S^2, 0<=theta<=pi. Let F(cos theta) be the normalized S^2 angular average of |w|^2 at the fixed exterior. This is a nonnegative polynomial in cos theta of degree <=2N: w is a restriction of a coordinate polynomial of degree <=N; odd total degrees of the imaginary angular components average to zero, while an even degree 2r yields a factor (1-cos^2 theta)^r. The assertion holds for complex w as well.

The Haar radial measure is (2/pi) sin^2 theta dtheta, and chi_n=sin((n+1)theta)/sin theta. For n>=N,
    integral |chi_n w|^2 dHaar
       = (2/pi) integral_0^pi F(cos theta) sin^2((n+1)theta) dtheta
       = (1/pi) integral_0^pi F(cos theta) dtheta
       >= (1/2) integral |w|^2 dHaar.                 (5)
The middle identity holds since F(cos theta) has a cosine expansion of degree <=2N, orthogonal to cos(2(n+1)theta). The last inequality uses F>=0 and sin^2 theta<=1. Integrate the exterior to get the same inequality in the full Haar space. Equation (5) is a uniform lower of the complete multiplication output, not of its compression back to a spin cutoff.

For unit g in ran E_tau put eta=min(1,delta/tau). Then ||Q_e g||<=eta, ||w||>=sqrt(1-eta^2) and ||chi_n||_infty=n+1. The triangle inequality and (5) give
    ||chi_n g|| >= [sqrt((1-eta^2)/2)-(n+1)eta]_+.      (6)
For n>2N the one-link compression estimate gives
    ||E_tau chi_n E_tau|| <= 2(n+1)delta/tau.           (7)
More generally use (3) if the loop has multiple separated private links. Since the window projection is orthogonal, for unit g the squared norm OUTSIDE the window is at least the positive part of the square of the lower in (6) minus the square of the upper in (7).

For example set n=2N+1, take N->infinity with N+1>=12 e beta, and assume tau bounded below. Then (6) is at least 1/sqrt(2)-o(1), while (7) tends to zero. This also applies to the actual vacuum g=psi. For the vacuum subtract its scalar insertion expectation c=<psi,chi_n psi>; since psi belongs to the window, |c| is bounded by (7). The centered insertion still has a nonvanishing full norm and a vanishing low-window projection (bounded by twice (7), or by (7) when projecting to the centered window). Its component outside the window is unchanged. For normalized characters the full lower is divided by n+1, but the ratio of the compressed upper to the unnormalized full lower still tends to zero. These statements exclude high-representation character insertions as a sufficient source of low-energy mixing. They are not a high physical energy lower for every eigenstate, nor do they show that fundamental or renormalized small-spin collective observables are blind.

## 4. Decision and remaining SSC target

The previous SSC insertion lower controlled the FULL norm and did not control the low-energy component. Equations (3)-(7) provide a rigorous counterexample to inferring retention from a full norm alone, within a specified family of actual coherent Wilson insertions along the original vacuum-normalized transfer. Large spin labels can be removed from candidate low-window transition mechanisms in this sense. This does not address the previously requested fundamental plaquette insertion after connected subtraction; its collective compressed matrix elements remain unknown. The next genuine target should be small-spin coherent fusion and splitting inside the vacuum-relative window, or a collective bound on the connected matrix elements that distinguishes interacting SU(2) from the free controls. Do not iterate high-spin cutoffs as a mass mechanism. SSC-03 through SSC-07 and BP-03 remain open, no historical continuum gate closure or mass gap.

Prior art: Clebsch-Gordan multiplication and character orthogonality are standard; the representation-tail result is inherited from the preceding SSC note. The candidate technical extension is the separated two-end selection estimate (3) and its comparison with the full insertion lower (5)-(6) on actual Wilson low-window states. No priority claim, exhaustive novelty audit or independent correctness review.

Diagnostics actually run in the current turn using Python/NumPy/SciPy, reproduced by ssc-low-window-insertion-check.py: 975 integer fusion-selection checks, 728 single-sphere quadratures on random complex band-limited radial functions (minimum squared norm ratio .52, maximum relative identity error 8.76e-14), and 192 finite synthetic complex operator mask checks of the separated suppression (maximum ratio to the upper bound .755083). All 1895 passed. These controls are not Wilson integrals or numerical estimates of its physical spectrum; the analytic argument is separate. Full repository suite not run. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
