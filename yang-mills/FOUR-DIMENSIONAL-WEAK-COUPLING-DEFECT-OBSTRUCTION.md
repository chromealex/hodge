# Weak-coupling obstruction for the periodic four-dimensional Wilson cube seed

Baseline f4821e918537a25a2bc07961c4850c03f7b75246, 2026-12-09. Follow FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md. We analyze the actual untwisted four-dimensional periodic SU(2) Wilson integral at fixed lattice size, and track a crude uniform error for slowly growing lattice sizes. The result is negative for such seeds: their doubling defect grows at weak coupling. It neither proves nor refutes SEED on the physically tuned sequence, where the side grows far faster. No mass gap or new continuum gate closure.

## 1. Statement

Let N>=4, V=N^4, and use normalized Haar on every oriented positive link of the periodic lattice. Define
    S(U)=sum_p(1-Re U_p), Z_N(beta)=integral exp(-beta S(U)) dU,
    Delta_N(beta)=16 log Z_N(beta)-log Z_(2N)(beta).
There are absolute C,c>0 and a fixed power p (p=20 suffices after increasing C) such that for beta>=C(2N)^p,
    |log Z_N(beta)+(9V-3)/2 log beta-log log beta|
        <= C V log(2N).                              (1)
In particular at fixed N,
    Delta_N(beta)=(45/2) log beta+15 log log beta+O_N(1).
More quantitatively in the range beta>=C(2N)^p,
    |Delta_N(beta)-(45/2) log beta-15 log log beta|
        <= C' N^4 log(2N).                           (2)
Consequently Delta_N tends to infinity on any sequence beta->infinity with N^4 log(2N)=o(log beta), including every bounded sequence of N>=4. This excludes the small-defect seed on those sequences, not when beta=O(log N).

## 2. Tree gauge and a global comparison with four winding variables

Use the fundamental vertex cube with coordinates 0,...,N-1. Pick a spanning tree consisting of nonwrapping links, choosing for each nonzero vertex its parent by subtracting a unit coordinate from one nonzero coordinate, according to a fixed order. The root is zero. Tree paths have length <=4(N-1); paths to a coordinate-axis vertex lie along that axis. Conditional on the original tree links, the unique root-fixed tree gauge transforms all other links by fixed left and right multiplications. Their joint reference law remains independent normalized Haar, and the action is invariant. Thus the original integral equals the integral on the 3V+1 non-tree link variables with all tree links identity. There is no gauge-volume prefactor. Four of these non-tree variables A_i are the wrap links at the end of the positive root coordinate axes, exactly the based fundamental windings.

For arbitrary values of the A_i define a reference field W(A) with every nonwrapping link I and every positive wrap in direction i equal to A_i. On the chosen tree and the four selected links this agrees with the gauge convention. Write
    E(U)=sum_(other non-tree e) |U_e-W_e(A)|^2
             + sum_(i<j) |A_i A_j-A_j A_i|^2.
The chord norm is the real quaternion Euclidean norm. We show absolute polynomial comparisons
    c N^(-8) E(U) <= S(U) <= C N^2 E(U).             (3)

For the lower inequality, the rooted loop associated to any non-tree link (tree path to its tail, positive link, inverse tree path from its head) has holonomy U_e in tree gauge, length <=8N+1 and winding zero if nonwrapping or the unit winding in its direction if wrapping. In the latter case concatenate the inverse selected axis loop of length N, with holonomy A_i^(-1), making the total winding zero; in the former case do not append anything. Each of these resulting loops has length <=10N and zero total displacement in its lift to the infinite cubic lattice. Likewise the commutator of two selected axis loops has length 4N and winding zero.

For every such zero-winding loop of length l, interchange adjacent steps in distinct coordinate directions to group the coordinate directions (at most l^2 swaps). Each interchange compares the two paths around a single original elementary plaquette, possibly translated, inverted or conjugated; the difference of the full products in chord norm is exactly the plaquette chord from I. Cancel adjacent opposite steps of the same axis. Since each coordinate has zero signed displacement, after grouping the entire word cancels. All swaps project to legitimate elementary plaquettes on the original periodic lattice; the bound does not require distinct plaquettes. Hence the chord of the original loop holonomy from I is <=l^2 max_p |U_p-I|<=l^2 sqrt(2S). For the non-tree discrepancy this chord is |U_e-W_e(A)|; for the commutator it is |A_i A_j-A_j A_i|. Squaring and summing over at most 3V+7 terms proves E<=C N^8 S.

For the upper inequality, compare each plaquette holonomy to the one built from W by telescoping the four unit factors, using inversion isometry and product norm invariance. The squared chord difference is <=4 times the sum of squared edge discrepancies on that face. Each link belongs to six faces. In W all plaquettes are identity except faces in directions i,j crossing both seams, where the holonomy is a commutator (up to orientation); for each pair there are N^2 such faces. Thus sum_p |W_p-I|^2=N^2 sum_(i<j)|A_i A_j-A_j A_i|^2. The squared triangle bound and S=half the sum of squared plaquette chords prove the second part of (3). These comparisons hold globally for every configuration, not just in a chart near a regular flat connection.

## 3. Factorization of the comparison integrals

For t>0 put
    J(t)=integral_SU(2) exp(-t |q-I|^2) dq,
    I(t)=integral_SU(2)^4 exp[-t sum_(i<j)|A_i A_j-A_j A_i|^2] dA.
Given A, the remaining 3V-3 non-tree links are independent Haar in the comparison integral; translation by their respective W_e(A)^(-1) preserves Haar. Therefore
    integral exp(-t E(U)) dU = J(t)^(3V-3) I(t)
in tree gauge. In particular (3) brackets Z_N(beta) between this product at t=C N^2 beta (lower) and t=c N^(-8) beta (upper), using appropriate absolute constants. There is no assertion of independence under the actual interacting Wilson law.

The elementary cap estimate on S^3 gives J(t) comparable, with absolute positive constants, to t^(-3/2) for t>=2. For example in polar angle theta about I, the Haar radial density is (2/pi) sin^2(theta) on [0,pi], and |q-I|=2 sin(theta/2); comparison to a Gaussian on [0,pi/2] and an exponential bound on its complement give both inequalities. The four-variable integral needs a separate treatment because the commuting locus is singular.

## 4. A critical logarithmic integral for four compact SU(2) matrices

We prove with absolute constants, for t sufficiently large,
    c t^(-3) log t <= I(t) <= C t^(-3) log t.       (4)
Write A_i=a_i+v_i as unit quaternion, v_i imaginary, so
    |A_i A_j-A_j A_i|^2=4 |v_i cross v_j|^2.
The distribution of v_i in the unit ball has density pi^(-2)(1-|v_i|^2)^(-1/2), accounting for both scalar signs. On |v_i|<=1/2 this density is bounded above and below by absolute positive constants. Projection of the Haar quaternion onto any two real coordinate dimensions (in particular two imaginary coordinates) is uniform on the unit disk; this follows either by rotational symmetry of the two remaining coordinates or by the Gaussian representation of Haar S^3.

Upper bound: split according to which of the four |v_i| is largest, and by permutation symmetry multiply the bound for one such region by four. Fix the anchor v_1 of magnitude r. Drop the nonnegative interactions among v_2,v_3,v_4; their interactions with v_1 are 4r^2|z_j|^2, where z_j is their perpendicular two-coordinate projection. For r<=1/2, in the region |v_j|<=r, integrate their parallel coordinate over length <=2r and their perpendicular coordinate over a disk of radius r. By the bounded density their single-variable integral is <=C r min(r^2,1/(t r^2)). The anchor radial density is <=C r^2. Thus the integral over 0<r<=1/2 is bounded by
    C integral_0^(1/2) r^2 [r min(r^2,1/(t r^2))]^3 dr.
Split at r=t^(-1/4). Below this point the integrand is r^11 and contributes O(t^(-3)); above it the integrand is t^(-3)/r and contributes O(t^(-3) log t). If r>=1/2, the uniform disk projection bound gives each of the other three integrals <=C/t, even without the magnitude restriction; integrate the anchor against its full probability law. This contributes O(t^(-3)). The upper bound follows.

Lower bound: take anchor magnitudes r in [2t^(-1/4),1/4], nonempty for sufficiently large t, with arbitrary orientation. In the other three imaginary vectors write v_j=u_j v_1/r+z_j with z_j perpendicular to v_1. Restrict |u_j|<=r/4 and |z_j|<=1/(sqrt(t) r). Then all |v_j|<=1/2; indeed at the lower r threshold |z_j|<=r/4. The anchor interactions are <=1/t before the factor 4, and interactions between any two other vectors are <=C/t in squared cross norm, since
    |v_j cross v_k|<=|u_j||z_k|+|u_k||z_j|+|z_j||z_k|
                        <= C/sqrt(t).
Thus the integrand is bounded below by an absolute positive constant on this set. For each of the three other vectors the Haar volume is >=c r/(t r^2)=c/(t r); the anchor radial density is >=c r^2. Integrating gives >=c t^(-3) integral_(2t^(-1/4))^(1/4) dr/r >=c' t^(-3) log t for sufficiently large t. This proves (4). In particular ignoring the singular central commuting quadruples in an ordinary Gaussian expansion would miss the logarithmic factor. No exact multiplicative asymptotic constant is asserted.

## 5. Partition asymptotics and the actual defect obstruction

Combining (4) and the J bound yields
    log [J(t)^(3V-3) I(t)]
      =-[(3/2)(3V-3)+3] log t+log log t+O(V)
      =-(9V-3)/2 log t+log log t+O(V),
with an absolute O(V) bound for t sufficiently large. The upper and lower comparison parameters in section 3 satisfy |log t-log beta|<=C+8 log N. For beta>=C(2N)^20 with sufficiently large absolute C, both t are in the validity range and their log t are bounded above and below by fixed positive multiples of log beta. Thus log log t differs from log log beta by at most an absolute constant. The change in the leading term is O(V log(2N)), proving (1).

Apply (1) at N and 2N. The extensive leading -(9/2)V log beta cancels exactly under the factor 16 in Delta_N. The remaining +3/2 log beta has coefficient 16-1, as does log log beta. The errors sum to at most C' N^4 log(2N). This proves (2). In the slow-growth regime stated in section 1 the error is o(log beta) and the condition beta>=C(2N)^20 holds eventually. Hence Delta_N/log beta tends to 45/2 there. The result does not assume any spectral gap, any small-field approximation in the full lattice, or an order-of-limits exchange. It concerns the original Wilson partition functions in the precise normalization of the preceding cube-defect route. Changing the plaquette weight from exp[-beta(1-Re)] to exp(beta Re) only adds an extensive constant to log Z and cancels in Delta_N.

## 6. Consequence for research, and limits of this result

This is a genuine weak-coupling obstruction on fixed and very slowly growing periodic lattices. It excludes proving a uniformly small seed by first taking beta large at a fixed lattice size and then applying the earlier quadratic ascent in N. The asymptotic includes the nonextensive logarithmic contribution of the commuting winding variables; a bulk free-energy estimate that discards such terms is inadequate to control the cube defect.

However the actual proposed physical seed has beta of logarithmic order in N, with N growing at least exponentially in beta along a fixed positive physical length in the usual tuning. Our tree comparison errors of order N^4 log N are enormous on that sequence and the condition beta>=C(2N)^20 fails. No upper or lower useful there follows from this theorem. This is not a refutation of SEED in that regime or of a continuum mass gap. In particular it would be incorrect to insert N=N(beta) in the fixed-N asymptotic and ignore the N-dependent error. We have not proved the needed nonperturbative cancellation of finite-size free-energy contributions at physical scales, nor closed any of the six historical continuum gates. Keep this as a negative control for the next method, not as evidence of progress toward the gap itself. The next work must avoid fixed-size weak-coupling expansions and seek a volume-uniform interacting estimate of the actual defect.

## 7. Literature and handoff

The critical four-matrix zero-mode phenomenon is closely related to classical Yang-Mills matrix integral convergence work: P. Austing and J. F. Wheater, The convergence of Yang-Mills integrals, JHEP 02 (2001) 028, DOI 10.1088/1126-6708/2001/02/028 (the abstract reports that the SU(2) bosonic integral requires at least five matrices). A. Denbleyker et al., Series expansions of the density of states in SU(2) lattice gauge theory, Phys. Rev. D 78, 054503 (2008), DOI 10.1103/PhysRevD.78.054503, section discussing finite-volume weak-coupling coefficients and zero modes, treats related finite-volume corrections. V. Bonzom and M. Smerlak, Bubble divergences from twisted cohomology, arXiv:1008.1476, treats singular flat-connection loci in lattice heat-kernel regularized integrals. We inspected public abstracts and the relevant indexed finite-volume excerpts, not a complete specialist comparison of their derivations. Do not claim originality of the singularity mechanism. The candidate incremental result is the explicit global Wilson comparison (3), the compact four-holonomy estimate (4), and the controlled cube-defect consequence (2). Novelty and independent correctness review are open. No simulations, executable changes, full test run or numerical mass estimate performed. Archive the full candidate derivation in ORIGINAL-PROOFS.md as a negative result, not a numbered milestone or closed gate.
