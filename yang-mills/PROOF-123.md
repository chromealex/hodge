# Stage 123 — complete fundamental winding band, vacuum cancellation and exact leading transverse hopping

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian of Stages43–45, with round link kinetic operator on the gauge-invariant Haar Hilbert space, all three periodic extents >=5. Strong-spatial-coupling expansion at each fixed lattice. Stage122's root-only compression has a resonant complement at the free winding energy; here retain the entire lowest free band in one nonzero center sector. Compute the exact vacuum-subtracted second-order energy and the first nonzero off-diagonal Schur coefficient by a ribbon and Catalan identity. No uniform weak-coupling estimate or continuum construction. Independent analytic review required.

## 1. Complete band and legitimate resolvent

Write V=L0 L1 L2, M=sum_p s_p with s_p the fundamental plaquette half trace, F=3V, A=-sum_e Delta_e, and dimensionless Hamiltonian K(t)=A-2t M, t=kappa lambda. The defect convention of Stage122 adds 6Vt I to K, irrelevant for excitation gaps. Round SU(2) Casimirs are n(n+2). Choose a physical center character odd in direction i ONLY, and set L=L_i. Stage59 implies that each transverse plane has odd total fundamental label parity. Therefore the free energy is >=3L. Equality forces exactly one label-one positive i-link per plane and no other nonzero labels. Vertex gauge invariance excludes a vertex of degree one, so these edges form one straight winding line with fixed transverse position. Its invariant contraction is unique. Thus the COMPLETE free eigenspace at 3L in this sector has Haar-orthonormal real basis f_x=2s(W_x), indexed by the A_perp=V/L transverse positions x. Products on different lines have zero Haar mean by independent link integration. Each norm equals one because a winding product of independent Haar variables is Haar.

Let Pi project onto this entire band, Q=I-Pi within this center sector. Every free Casimir is integer, so Q A Q>=3L+1 (a deliberately weak but sufficient bound). This matters: retaining just the three root holonomies of Stage122 leaves other straight loops at exactly 3L in the complement. Its free inverse at that energy does NOT exist. The present complete-band projection removes this resonance without discarding other states from Q.

For complex |z-3L|<=1/4 and |t|<=1/(24V), the free complementary resolvent norm is <=4/3 and ||2t M||<=1/4. The Neumann series for R(t,z)=(Q K(t) Q-z)^-1 converges with ratio <=1/3. The exact finite-band Schur matrix is

    (3L-z) I - 2t Pi M Pi - 4t^2 Pi M Q R(t,z) Q M Pi.

It gives the exact eigen-equation near 3L by solving the complement, not a Markovization or projection onto only one chosen loop. For real sufficiently small t, the entire band remains isolated (bounded perturbation/min-max). Pi M Pi=0 by individual-link parity, as a plaquette has transverse edges whereas a pair of straight loops has only i-edges. The finite lattice vacuum is also isolated and analytic near t=0. All remainder statements below are at FIXED lattice; the displayed sufficient disk shrinks with V. The scalar z is the energy variable in the dimensionless Hamiltonian, not an already vacuum-subtracted energy.

## 2. Exact second-order vacuum cancellation

Each face touches at most one edge of a specified straight winding line because the two parallel edges are on different transverse lines. Exactly 4L faces touch the line: four faces incident to each edge, and no duplicates. The other F-4L faces are edge-disjoint from it. For each face p the product M f_x contribution is 2s_p s(W_x). It belongs to Q. Distinct p contributions to the second-order diagonal are orthogonal even with the free resolvent inserted: their individual-link center parities differ, and A preserves those parities.

For a disjoint face the squared norm is 1/4 by private Haar integration, with Casimir 3L+12. For a face sharing one edge, integrate that edge using the Haar second moment. The label-zero-on-shared-edge projection is (1/2) s(W_deformed)=f_deformed/4, with the six-edge analogue of Stage48 now a loop of length L+2. Its squared norm is 1/16 and its Casimir is 3L+6. The total squared norm is 1/4, by integrating a private edge in each of the two loops; all remaining contribution has label two on the shared edge by fundamental fusion. Thus the other squared norm is 3/16, Casimir 3L+14. These claims are exact: every other edge appears with label one, and on the shared edge the tensor product of two fundamentals decomposes into labels zero and two. The trace contraction for the zero component uses int q_a q_b=delta_ab/4, equivalently normalized SU(2) trace multiplication with one Haar link. No estimate of the interacting vacuum is used here.

Hence the winding diagonal second coefficient in the dimensionless Schur equation is

    -4 [(F-4L)/(4*12) + 4L(1/(16*6)+3/(16*14))]
      = -F/12 - L/21.

The vacuum coefficient is -F/12, as also in Stage45/48: M has squared Haar norm F/4 and lies in the free Casimir-12 band; first-order vacuum shift is zero. At second order the winding matrix has no off-diagonal entries, as shown by the stronger selection rule below. Thus every eigenvalue in the isolated winding band satisfies

    E_wind(t)-E_vac(t) = (3L - (L/21)t^2 + O_lattice(t^3))/(2 kappa).

This is a genuine vacuum-subtracted coefficient; the disconnected contribution proportional to V cancels. It is not a bound for finite large t or a uniform remainder in volume.

## 3. Topological selection rule for every finite Schur order

Expand the Schur term by the free complementary resolvent and multiplication by plaquettes. Each monomial at order n involves exactly n plaquette half traces; all intervening free resolvents and projections preserve individual-link center parity. For a matrix element between distinct straight lines x,y to survive, the mod-2 sum of the plaquette boundaries must equal the two winding lines' mod-2 edge sum. For each longitudinal plane coordinate a in direction i, identify the i-directed edges based at coordinate a with vertices of the transverse two-dimensional periodic graph. A plaquette of orientation i,j based at that coordinate induces one transverse edge joining the two i-links; plaquettes not involving i contribute nothing. Thus at EACH of the L planes the mod-2 chain of such transverse edges has boundary {x,y}. It contains a path joining x,y and has at least d(x,y) edges, where d is the transverse graph distance on the torus. Repeated plaquette occurrences cannot lower this count. Summing over the disjoint plane sets yields

    n >= L d(x,y).

Consequently every Schur off-diagonal coefficient below that order vanishes, at any fixed z in the free-resolvent disk. For nearest transverse neighbors, equality n=L forces exactly one plaquette on each plane, namely the unique edge joining the two positions (extents >=5 ensure no parallel edge ambiguity). The set is precisely the one-plaquette-wide periodic ribbon of L faces between the two loops. There are no other minimal plaquette sets, and each occurs once. This argument uses parity to exclude terms, not to infer positivity of arbitrary higher-order spin-network weights.

## 4. Exact ribbon coefficient, including every intermediate denominator

At minimal order for a nearest-neighbor transition, order the L distinct ribbon faces by any permutation. A proper subset S of processed faces corresponds to the straight initial loop with detours around the selected cyclic runs, producing a single simple deformed winding loop. If S is nonempty and proper, its length is L+2 c(S), where c(S) is the number of connected runs on the longitudinal cycle. This follows by replacing the longitudinal edge of each processed plaquette by its parallel neighbor, and inserting a transverse edge at each boundary between processed and unprocessed faces. Every step toggling a face shares a connected segment of one, two or three edges with the previous deformed loop; the shared segment is contiguous on both the face and the loop. The other edges are new.

For clarity, in a minimal ribbon term each edge that occurs in both the current path and the newly multiplied face, and is thereby removed from the parity path, cannot be touched by any later face. An original longitudinal edge is used only by its unique ribbon face. A transverse edge occurs on the two neighboring ribbon faces, so its removal occurs at the second one. A nonzero label-two component on such a removed edge is orthogonal to the final target and all subsequent multiplications act trivially on that edge. Free resolvents preserve its label. Thus only the zero-label projection on the removed segment can contribute. All remaining path edges have label one, and the invariant contraction on a simple loop is unique. This is a selection of the contributing component of the matrix element, NOT a claim that the full intermediate vector has no other channels.

For the surviving channel the exact amplitude of multiplication by the next s_p, followed by the required projections, is 1/4 between normalized loop states. Indeed the shared segment is a product of one, two or three independent Haar links. Choose consistent orientations, reversing a loop if needed since its trace is real. Integrating the shared product gives int s(AU) s(U^-1 B) dU = s(AB)/4 by the Haar quaternion second moment. The segment may contain several links, but its product is itself Haar, so the factor is 1/4, not a power depending on segment length. The resulting trace is exactly the simple boundary path after the face change. Intermediate normalization by 2 is the same at every step. Since all proper nonempty S have c(S)>=1, the intermediate free Casimir is 3L+6 c(S)>3L and the vector is indeed in Q. Thus none of the contributing minimal paths is removed by a premature projection onto the retained band.

At z=3L the first off-diagonal term of the effective operator (the Schur matrix without -zI) is therefore

    - (2t)^L (1/4)^L 6^[-(L-1)]
       sum_(permutations pi) prod_(k=1)^(L-1) [1/c(S_k)],

where S_k is the first k ribbon faces. The sign is negative: expand (A_Q-z-2t Q M Q)^-1 as its positive-power Neumann series with the leading overall -4t^2 in the Schur formula. All surviving denominators in this term are positive. This expression does not require an arbitrary interacting-resolvent sign assumption.

The combinatorial sum has a closed form. For a proper subset S define W(S)=sum over its orderings of the product of reciprocal run counts including the final S, with W(empty)=1. Then W(S)=c(S)^-1 sum_(v in S) W(S minus v). If the runs have lengths r1,...,rc, induction gives W(S)=prod C_(rj), where C_r=(1/(r+1)) binomial(2r,r) is the Catalan number, C_0=1. In fact summing over deletion of a vertex in a run of length r splits it into lengths a and r-1-a; the sum over positions gives C_r by the Catalan recurrence, and the sum over runs cancels the 1/c(S). This includes a run wrapping across the longitudinal seam by viewing the proper subset cyclically. The last vertex in a full ordering can be any of L choices, each leaving a single run of length L-1. Thus the desired sum is L C_(L-1)=binomial(2L-2,L-1).

The resulting exact nearest-neighbor coefficient is

    - J_L t^L,   J_L = binomial(2L-2,L-1)/(2^L 6^(L-1)) >0.

The formula is for the first nonzero off-diagonal Schur coefficient at z=3L, not for the full interacting hopping at arbitrary coupling. At other z in the disk the leading denominators are 3L+6c(S)-z; they depend analytically on z. Substituting an energy branch z(t)=3L+O(t^2) preserves the leading coefficient. The geometry/recurrence calculations in the code are exact finite checks, while the path and induction proofs above establish the formula for all stated lengths.

## 5. Leading transverse dispersion and interpretation

The exact Schur matrix commutes with transverse translations, because the whole band and complement are invariant under them. Its diagonal is common at each (t,z); hence the Fourier characters on the transverse torus diagonalize it. Let d(t,z) denote its common interaction diagonal (zero at t=0). The implicit scalar equation 3L-z+d(t,z)=0 has a unique analytic root z_diag(t) near 3L, since the z derivative at t=0 is -1. By the selection rule, off-diagonal entries to non-neighbors start at least at order 2L, and nearest-neighbor entries have the just-computed leading coefficient. Reflection/axis symmetries or the explicit identical ribbon computation give the same coefficient for all four neighboring transverse displacements. At each fixed lattice the actual winding energy branches thus have dimensionless dispersion

    z_p(t)=z_diag(t)-2 J_L t^L [cos(p_j)+cos(p_k)] + O_lattice(t^(L+1)),

where j,k are the transverse axes and p_j=2pi n_j/L_j, p_k=2pi n_k/L_k. The implicit derivative factor differs from one only at higher order, since d=O(t^2). The common vacuum shift does not alter this transverse splitting. Degenerate momenta may remain equal; no claim of simple spectrum. The result gives a concrete mechanism by which local curvature moves a global winding excitation: a sequence of plaquette interactions spanning its entire length, not an assumed direct commutator potential on the three rooted holonomies.

Neither this hopping coefficient nor the second-order cancellation proves that the true winding excitation energy is positive uniformly in the necessary weak-coupling limit. In the dimensionless convention t=kappa lambda, this calculation is local to t=0; the actual scale matching and isotropic-to-Hamiltonian spatial limit are unproved. It concerns a specific odd center sector, not the full neutral spectrum. The next obligation is a volume-uniform, vacuum-relative control of higher-order connected ribbon corrections or a nonperturbative replacement, with independent control of all low-energy modes and the continuum scale. Repeated finite-order calculations alone will not solve the Clay problem. No novelty or formal verification claim.

## 6. Implementation

winding-band-ribbon.mjs computes the exact second-order coefficients and binomial hopping coefficient, a conservative finite-volume resolvent radius, periodic winding/ribbon geometry and a rational Catalan subset recurrence diagnostic. The latter is a finite combinatorial check, not a numerical eigenvalue calculation; the analytic recurrence proves all lengths. The shared-link Haar moment diagnostic uses the exact signed-coordinate quadrature for degree two. Tests verify arithmetic and geometry, not independent review of the analytic spectral claims or Wilson spectrum integration.
