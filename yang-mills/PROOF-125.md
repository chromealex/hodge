# Stage 125 — extensive first-order dressing obstruction and a length-uniform winding variational bound

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K(t)=A-2t M of Stages43–45, with t=kappa lambda, periodic extents >=5, single nonzero center bit i and L=L_i. We test the proposed replacement of total Casimir by excess Casimir in Stage124's vacuum-relative Neumann argument. Obtain an exact first-order dressing norm, a divergence of the bare excess-resolvent drift in the SAME coefficient norm as Stage124, and an independent actual sector-bottom variational bound per unit length at fixed t in the Stage45 disk. The analytic radius is not made length-uniform. No weak-coupling, physical continuum or mass-gap theorem. Independent analytic review required.

## 1. Exact first-order drift on the complete winding band

Use A=-sum Delta_e, M=sum_p s_p, and the actual vacuum h=exp(F(t)) from Stage45, with F1=M/6. As in Stage124 the vacuum-relative operator is A+D(t), D1=-(1/3) sum_e grad_e M dot grad_e. On any A-eigenfunction f of Casimir C the product rule gives the exact identity

    D1 f = (A-C-12)(M f)/6.                              (1)

Here A M=12 M, and the product rule for the negative Laplacian has cross term -2 grad M dot grad f. The odd sector contains no constant. The operator is selfadjoint in the actual vacuum-weighted space for real t, not in Haar L2; the following norms are HAAR norms of its Taylor coefficients, not physical eigenvector norms.

Let f_x=2s(W_x) be a normalized straight winding loop of length L and Casimir a0=3L. For the F-4L plaquettes with no common edge the product Casimir is a0+12, so they give zero to (1). For each of the 4L incident faces use the exact Stage123 fundamental fusion: the label-zero-on-shared-edge piece of s_p f_x has squared Haar norm 1/16 and C=a0+6, the label-two piece has squared norm 3/16 and C=a0+14. Identity (1) multiplies the first by -1, the second by 1/3. Consequently its contribution has squared norm 1/16+1/48=1/12. Contributions from distinct faces are orthogonal by individual-link parity, preserved by A. For distinct initial winding lines x,y their images are also orthogonal: equality of parities would require a two-face boundary between those lines, excluded by Stage123's n>=L d(x,y), L>=5.

Thus with Pi the complete winding band and Q its complement within this odd sector, as operators on Pi in the unweighted Haar Hilbert space,

    (D1 Pi)* (D1 Pi)=(L/3) Pi,
    [ (A_Q-a0)^-1 Q D1 Pi ]* [ (A_Q-a0)^-1 Q D1 Pi ]
        = (13 L/1764) Pi.                                (2)

The second constant is 4L[(1/16)/6^2+(1/48)/14^2]. There is no retained first-order term. For any analytic momentum branch of Stage124 normalized to have prescribed Pi component u, its lifted vector has high-coordinate derivative - (A_Q-a0)^-1 Q D1 u at t=0, from the exact complementary equation. Equivalently a first-order dressed trial u-t(A_Q-a0)^-1 Q D1 u cancels the order-one residual at energy a0. This dressing is local along the winding line in its declared plaquette support, but its Haar norm is sqrt(13L)/42 for unit u. A uniformly bounded analytic family of such normalized lifts on a fixed complex disk, in this same Haar norm, would contradict Cauchy's derivative estimate as L grows. This does NOT rule out analytic eigenvalues per unit length, a different normalization/dressed representation, or a many-body resummation.

## 2. A scalar vacuum or string-energy subtraction does not make the bare drift excess-relative

Fix one straight line in direction i. Deform its link at longitudinal coordinate zero by the positive transverse j plaquette detour (three edges replacing one). The resulting simple loop f_d=2s(W_d) has length L+2 and C=a0+6. It lies in Q, has Haar norm one, and has exactly two orientation changes when its signed edge directions are read cyclically (one backward transverse edge).

For each unchanged longitudinal link at coordinate m=2,...,L-2, attach one more detour in the remaining transverse direction k, either sign. These 2(L-3) plaquettes each share exactly one edge with the deformed input, and each resulting simple loop has length L+4, with Casimir a0+12 and exactly four orientation changes. Their new vertices are at k=+1 or -1, distinct from the original path at k=0, and the chosen longitudinal edges have forward neighbors on both sides. These statements also hold for L=5 and periodic seams since all extents >=5. The output loops have different link parity patterns; no other face of M can contribute to one of these patterns from f_d, because the face boundary uniquely determines the elementary face.

For each such output, the Haar projection of s_p f_d onto the simple new loop is f_new/4, by integrating the common edge as in Stage123. Formula (1) gives coefficient -1/4 because its Casimir increment is six. These outputs all remain in Q. In Haar L2, therefore,

    || Q D1 Q (A_Q-a0)^-1 ||^2 >= 2(L-3)/576.             (3)

This is a norm lower witnessed by the single input f_d and its distinct orthogonal output components.

For the Fourier coefficient norm of Stage47/124 we can obtain a stronger lower. For a simple fundamental loop of length n with 2b cyclic changes between forward and backward traversal relative to the raw positive orientations, the nuclear norm of the coefficient of its FULL trace (2s) is exactly 2^(n-b). Here is a direct proof. Replace each inverse factor U^-1 by the transpose of the dual representation, then identify the dual with the fundamental by fixed unitary matrices, which do not affect nuclear norm. In the trace expansion the delta contraction at each vertex identifies two matrix indices. If successive traversal signs agree it pairs one row and one column; at sign changes it pairs two row or two column indices. There are b row-row pairs, b column-column pairs and n-2b crossing pairs. Each index participates once. Independent permutations of row and column tensor axes put the coefficient matrix into a tensor product of n-2b two-dimensional identities and b each of the column and row vectors vec(I), up to unitary factors. The identities have nuclear norm 2 and the vectors have Euclidean norm sqrt(2). Multiplicativity of singular-value sums for tensor products gives 2^(n-2b)2^b=2^(n-b). This also verifies why blindly treating every loop coefficient as a unitary permutation matrix, regardless of inverse factors, would be incorrect.

The input detour has norm 2^(L+1), the double-detour outputs norm 2^(L+2), so each coefficient -1/4 gives a norm ratio 1/2. They lie in distinct tensor-label blocks. The absolute coefficient norm sums their contributions and the Casimir denominator of the input is six. It follows that

    ||Q D1 Q (A_Q-a0)^-1||_Fourier >= (L-3)/6.            (4)

The same lower holds if any scalar multiple of the identity is subtracted from D1, because the displayed output patterns are different from the input. In particular a scalar analytic string-energy counterterm does not repair this first-order problem. A uniformly bounded analytic excess-resolvent Neumann perturbation on a fixed disk with a0 fixed at t=0 would have a bounded first derivative by Cauchy, whereas (4) diverges. We are NOT asserting failure of the actual high inverse for all t in a fixed disk: that would require more than this norm obstruction. Nor do we prove that the correct analytically dressed high block cannot have a length-uniform bound.

## 3. Actual long winding trial in the true vacuum, at fixed small t

There is a positive result that avoids isolating the entire band at large L. Use the actual normalized vacuum probability mu=h^2 Haar from Stage45 on the full finite raw-link manifold, real 0<=t<3/128. Set

    a=64t/3, rho=1-sqrt(1-128t/3),
    ||F||_*<=rho, ||F-tF1||_*<=rho-a=rho^2/2.

The per-link gradient bounds of Stage45 give |grad_e F|<=rho/4 and |grad_e(F-tF1)|<=(rho-a)/4. These are pointwise and volume-independent. The normalized ground-state transform is a weighted diffusion, so E_mu[(A+D)g]=0 for every smooth g (stationarity or integration by parts).

For one straight loop W let s=Re W and use the adjoint character g=chi_2(W)=4s^2-1. It is a gauge-invariant smooth class function, center even. Because every raw loop edge acts by isometric multiplication on the product, A g=8L g and |grad_e g|<=4 on that loop (the derivative of 4s^2 is bounded by 8|s|sqrt(1-s^2)<=4), zero off it. Write D=t D1+D_rest. Then

    |D_rest g| <= 2L (rho-a).                             (5)

For D1 g only the 4L incident faces contribute, each gradient contraction bounded by 4/3 in absolute value after the factor 1/3. Importantly every such term is odd under a flip of one of the face's three private raw links outside W. The invariant derivative commutes with that flip, the fundamental face trace is odd, and g is unchanged. For ANY such odd bounded function G, Haar symmetry and pairwise grouping under the flip give

    |E_mu G| <= tanh(pi rho/4) E_mu |G| <= rho E_mu |G|.   (6)

Indeed F changes by at most pi rho/4 along a single-link geodesic between q and -q, so the two density weights h^2 have log ratio of absolute value <=pi rho/2. On their two-point orbit the imbalance ratio is <=tanh(pi rho/4). Integrate the absolute paired contribution; pi<4. No conditional independence of the interacting vacuum or expansion of its global normalizer is assumed.

Using (5)-(6) in E_mu[(A+D)g]=0 gives the new bound

    |E_mu chi_2(W)| <= delta
      = (2/3)t rho + (rho-a)/4
      = (2/3)t rho + rho^2/8.                            (7)

This is uniformly O(t^2) at small t, independent of L and transverse volume. It is not a Haar limit at fixed nonzero t as L grows. It also does not evaluate the true second-order coefficient of this marginal; it is an absolute upper. Its proof uses the actual vacuum and the private-link flip, not a classical Wilson spatial Gibbs weight.

Now use f=2s(W) as a physical test in the sector odd only in direction i. The vacuum is center even, so f has zero stationary mean. Its norm squared in mu is 1+m with m=E_mu chi_2(W), and its full gradient squared integral is L(3-m) by the isometric multiplication identity of Stage122. The exact ground-subtracted form gives a Rayleigh quotient in dimensionless energy

    z_trial = L (3-m)/(1+m).

Consequently if z_min is the actual bottom of this entire odd sector relative to the vacuum, Stage59's existing volume-free lower and the new variational upper yield

    3(1-rho/2) <= z_min/L <= (3+delta)/(1-delta).          (8)

At every t in the stated disk delta<1 (rho<1,t<3/128), so the bound is meaningful. This compares the actual sector energy per link at FIXED t with the free value 3, uniformly for arbitrarily large spatial tori. In physical Hamiltonian units divide by 2 kappa. The lower in (8) was already known from Stage59; the new upper with a uniform quadratic error is the result here. In particular it does not assert a two-sided quadratic error for the sector bottom, existence of a thermodynamic limit of string tension, or isolation of the lowest winding band in a fixed analytic disk. It is an upper variational estimate, not the energy of the dressed state from section1.

## 4. Consequence and next obligation

The Stage124 length-shrinking perturbation criterion cannot be made length-uniform by the formal substitution A -> A-3L or a scalar string-energy counterterm in its existing coefficient-space norm. Equations (2)–(4) show actual growing off-diagonal coefficients, not just a loose upper bound. An appropriate construction would have to reorganize local dressings along the full line, subtract their extensive energy in a way that also changes the complement dynamics, and control remaining defect interactions. Equation (8) independently controls the leading energy density at fixed small t, but does not produce that analytic resummation or prove a weak-coupling string tension. There is no result on the weak-coupling neutral mass gap, physical running scale or spacetime continuum. Do not equate this fixed-spatial continuous-time Hamiltonian estimate with an estimate for the isotropic Wilson transfer in the required limit.

## 5. Implementation

winding-excess-dressing.mjs computes exact rational first-order norm identities, the excess-inverse lower budgets and the actual variational density bound with conservative rho_upper=128t/3, delta_upper=(2/3)t rho_upper+rho_upper^2/8. The finite geometry audit constructs both detours, checks simple loops, distinct supports and orientation changes. These are arithmetic and combinatorial diagnostics, not actual Wilson eigenvalues or independent proof verification. No novelty or formal verification claim.
