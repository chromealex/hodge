# Stage 122 — actual lattice kinetic form in rooted holonomy coordinates and exact compression obstruction

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian of Stages43–45, with round raw-link kinetic form, finite periodic rectangular spatial extents >=3. Use the exact Stage117 periodic coordinate change. This derives actual kinetic identities and the exact Haar orthogonal Hamiltonian compression to the three root winding products, not a reduction of the isotropic Wilson transfer or an effective Hamiltonian after integrating curvature. Independent analytic review required.

## 1. Three distinct kinetic problems

Write V=L0 L1 L2, A_i=V/L_i, and use the exact Stage117 coordinates (Q,H) in tree gauge. In this proof the Hamiltonian is written in the nonnegative defect convention

    H_phys = (1/(2 kappa)) (-sum_e Delta_e) + lambda S_sp,

where kappa>0, lambda>=0, S_sp=sum_p(1-s_p). This differs from the Stage45 convention by the constant 3V lambda; the excitation gaps are identical. Its Hilbert space is gauge-invariant L2 of normalized raw product Haar. The physical ground-state representation is a DIFFERENT weighted inner product. The exact coordinate change preserves reference Haar, not the physical ground-state probability.

First, hold the selected rooted curvature variables Q fixed and vary H_i by left unit imaginary tangents z_i: H_i(t)=exp(t z_i)H_i. By Stage117 every direction-i wrap link is A_e(Q) H_i B_e(Q) with both factors independent of H. In raw left link tangent coordinates the variation is

    (W z)_e = Ad_(A_e) z_i on direction-i wraps, 0 elsewhere.

The three supports are disjoint and every adjoint action is orthogonal. Hence W*W=diag(A_i I_3), exactly, at ALL fields. This is the RAW covariant metric of the chosen fixed-Q motion, not the inverse kinetic coefficient of a holonomy-only quantum state.

For a smooth physical observable F, write its ordinary raw gradient in left coordinates as G_F. Let d_H F denote the three left derivatives with Q fixed. Then d_H F=W*G_F. Orthogonal projection onto the range of W gives the pointwise lower

    sum_e |grad_e F|^2 >= sum_i (1/A_i) |partial_(H_i) F|^2.       (1)

This holds for arbitrary curvature dependence, including all cross terms. It is not an equality and says nothing about the energy of the remaining derivative components. Integrating gives an actual lower on the unweighted kinetic quadratic form; it also gives a weighted gradient lower for any positive measure, including the actual ground-state probability. It does NOT give a lower on the vacuum-subtracted full Hamiltonian simply by discarding the other derivatives or potentials.

## 2. Exact gauge-horizontal refinement

At a representative U let D be the vertex-to-link infinitesimal gauge map in left coordinates,

    (D xi)_e = xi(source)-Ad_(U_e) xi(target).

It is the derivative of U_e -> g_source U_e g_target^-1. Let Pi=I-D(D*D)^+D*, the orthogonal projection onto (ran D)^perp, with + the finite-dimensional Moore-Penrose inverse. The formula works at reducible configurations, since no inverse on a gauge kernel is required. Invariance of F gives D*G_F=0. Therefore for the fixed-Q directions

    d_H F=(Pi W)* G_F,   C=W* Pi W.

The quadratic form of C is exactly

    z*C z = inf_xi ||W z-D xi||^2.                             (2)

It is the Gram matrix of horizontal representatives of these motions, positive semidefinite and <=diag(A_i I_3). It need not be invertible; residual root conjugation can make some motions vertical. The derivative d_H F lies in ran C, by the finite-dimensional range identity for (Pi W)*. The minimum-norm horizontal vector with the specified derivative is Pi W C^+ d_H F; subtract it from G_F and use orthogonality to obtain the exact pointwise decomposition

    ||G_F||^2 = (d_H F)* C^+ (d_H F)
              + ||G_F-Pi W C^+ d_H F||^2.                     (3)

For complex F apply to real and imaginary parts. This is an actual kinetic comparison, not a smooth global Riemannian quotient assumption. At points where C has a kernel, the pseudoinverse is used only on the compatible derivatives. No claim of uniform smoothness of the pseudoinverse near singular strata is made.

At the central flat configurations Q=I, H_i=+-I, all adjoint transports are I and all A_e=I. For any z=(z_i), choose the explicit sawtooth vertex field xi(x)=sum_i x_i z_i/L_i in the standard periodic coordinate representatives. Its gauge derivative is -z_i/L_i on nonwrapping i-links and (1-1/L_i) z_i on wrapping i-links. Thus Wz-Dxi is the constant field z_i/L_i in direction i. The constant field has zero discrete divergence, so it is orthogonal to ran D and is exactly Pi W z. Hence

    C = diag((V/L_i^2) I_3)                                  (4)

at the central flat configurations. In particular on the whole three-direction tangent there the horizontal cometric is diag(L_i^2/V). This recovers the appropriate flat-orbit scaling of Stage62 but at the central point for ALL nine real imaginary variations, not just commuting-angle directions. It is a pointwise fact; the central flat locus has Haar measure zero and (4) alone gives no uniform neighborhood or effective kinetic approximation.

For arbitrary fields one can use the same sawtooth test in (2) as an exact upper rather than assume (4). In tree gauge, write W0 for the identity seam variation and D0 for the ordinary difference. Then

    sqrt(z*Cz) <= sqrt(sum_i V |z_i|^2/L_i^2)
                 + ||(W-W0)z|| + ||(D-D0)xi||.

Each difference on a link is directly bounded by the appropriate adjoint rotation norm. This is valid without selecting a gauge-horizontal smooth frame. It identifies exactly the error terms a quantitative weak-field metric comparison would have to control, without asserting that they are small on the actual low-energy states.

## 3. Exact holonomy-only kinetic action

The three H_i of Stage117 are the rooted straight coordinate winding products in the ORIGINAL raw links, along the lines through the origin. They share the root but NO edges. For any smooth simultaneous-conjugation invariant function f(H_0,H_1,H_2), regard F=f(H) as a physical raw function. For a single link in the ith loop, holding the others fixed, the map to H_i is left/right multiplication by fixed group elements, hence a round isometry. It follows at every raw field that

    sum_e |grad_e F|^2 = sum_i L_i |grad_(H_i) f|^2.           (5)

The same isometry gives the actual Laplacian identity

    (-sum_e Delta_e) F = [sum_i L_i (-Delta_(H_i)) f](H).

Links outside the three loops have zero derivative. Under product Haar the H_i are independent Haar (disjoint loop edges), consistently with Stage117. Thus the closed holonomy-only space U is reducing for the free kinetic operator A=-sum Delta_e, and its restricted operator is precisely the weighted product rotor on simultaneous-conjugation singlets. This is NOT the fixed-Q inverse metric (1) nor the horizontal inverse in (4): in direction i the three coefficients are L_i, 1/A_i and L_i^2/V respectively. The ratio L_i/(1/A_i)=V and L_i/(L_i^2/V)=A_i, so choosing the wrong kinetic problem changes the scale by large volume factors. No contradiction: a holonomy-only function has a prescribed derivative also in the other raw directions, while (2) minimizes the norm of a tangent modulo gauge, and (3) leaves the complementary gradient free.

## 4. Haar Hamiltonian compression is a free rotor plus a constant

Let Pi_H be the orthogonal projection onto U in the actual Haar Hilbert space, given by conditional expectation on the three H variables for invariant functions. Write M=sum_p s_p (3V distinct positive spatial faces). For each plaquette in directions i,j, at most ONE of its two i-links lies on the ith root winding line: their transverse j coordinates differ by one on a cycle of length >=3. The same holds for the two j-links. Hence each face has at least TWO raw links outside the union of root loops.

Choose one such pivot, and integrate its independent Haar variable with all other raw links fixed. H is fixed and the plaquette product is a left/right translate of that pivot or its inverse. Its half trace has Haar mean zero and second moment 1/4 (one coordinate of a uniform S^3 point). By the tower property,

    E_Haar[s_p | H]=0,    E_Haar[s_p^2 | H]=1/4.

Distinct elementary spatial faces share at most one unoriented link on these extents: for equal orientation the only possible common side is a single parallel edge, and for unequal orientation the common direction gives at most one edge. Thus, for p!=q choose a pivot of p outside the root loops AND outside q. The same integration gives E_Haar[s_p s_q | H]=0. Consequently, exactly,

    E_Haar[M | H]=0,     E_Haar[M^2 | H]=3V/4.               (6)

These are conditional moments under the REFERENCE Haar law, not under the Wilson Gibbs law or vacuum measure. The invariant conditional expectation agrees with the full Haar projection restricted to invariant functions by root-conjugation covariance.

The kinetic identity in section3 and S_sp=3V-M now give the actual compressed Hamiltonian (as an operator on its natural rotor domain, or as a quadratic form)

    Pi_H H_phys Pi_H |U =
       (1/(2 kappa)) sum_i L_i (-Delta_(H_i)) + 3V lambda I_U.   (7)

This has NO direct commutator potential. In particular at Q=I the classical spatial action is the Stage117 commutator polynomial, but integrating the OTHER variables against Haar instead of fixing Q produces the constant (7). The two operations are not interchangeable. The potential energy of the true interacting ground state is not computed by either operation.

Furthermore the off-diagonal block B=(I-Pi_H)H_phys Pi_H is bounded as a map from U into the full complement, because the free kinetic operator reduces U. For any u in U it is exactly -lambda M u, since the conditional mean of M vanishes. By (6), for arbitrary u,

    ||B u||^2 = (3V lambda^2/4) ||u||^2,
    B*B=(3V lambda^2/4) I_U.                              (8)

By polarization this is an operator identity, not a bound for one selected state. In particular for lambda>0 the holonomy-only space is not invariant under the full Hamiltonian; this off-diagonal coupling is not small in absolute operator norm as V grows at fixed lambda. Its norm squared is the same for every unit vector in U, including the constant. It therefore does NOT imply an extensive EXCITATION error after subtracting the true vacuum, nor that an effective potential is large or small. A resolvent of the complement, not just B*B, is required to derive an effective energy-dependent Schur term. No uniform separation of that complement is available here.

## 5. Ground-state weighted form and limitations of direct projection

At fixed lattice let phi>0 be the normalized physical ground state of H_phys and E0 its actual eigenvalue, with mu=phi^2 dHaar. Compact ellipticity and positivity give a unique gauge-invariant ground. For smooth physical f, the exact multiplication identity is

    <phi f,(H_phys-E0) phi f> =
           (1/(2 kappa)) int sum_e |grad_e f|^2 dmu.

It follows from testing the ground equation and integrating by parts; extend by the usual form closure. For f depending only on the three bare holonomies, (5) gives the exact ground-subtracted form

    (1/(2 kappa)) int sum_i L_i |grad_(H_i) f|^2 dmu_H,

where mu_H is the actual pushforward of mu onto the three root winding products. Centering and variances use mu_H, NOT Haar. This weighted rotor is a genuine restricted variational form with the exact unknown vacuum marginal. Its gap, if known, is only an upper variational bound on the full physical gap, not a lower without a proven complement estimate. For arbitrary f(Q,H) the horizontal formula (3) also holds inside this weighted form. Neither the distribution mu_H nor the orthogonal residual energy is controlled by (7)–(8). The coordinate derivatives at fixed Q are not assumed equivalent to derivatives under conditional expectation with respect to the vacuum.

The substantive result is an exact actual-lattice kinetic and Haar-compression audit of the Stage121 auxiliary model. It shows why its round kinetic with fixed-Q quartic potential cannot simply be interpreted as the physical effective Hamiltonian. A next step must derive the actual ground-state-weighted or resolvent correction from curvature fluctuations (and its vacuum-subtracted variation), not arbitrarily choose the kinetic coefficient or identify Q=I with an integrated quantum sector. No actual weak-coupling gap, nonperturbative running, isotropic-transfer equivalence in the spatial continuum limit or continuum construction follows.

## 6. Implementation

rooted-holonomy-kinetics.mjs computes exact rational metric/cometric coefficients and actual Haar compression and coupling norm budgets. It checks finite periodic face and root-loop incidences, the central horizontal sawtooth projection and divergence cancellation by exact integer/rational arithmetic, and the Haar pivot moments by a signed coordinate-axis quadrature exact for linear/quadratic polynomials on S^3. These checks do not calculate the true Wilson vacuum or eigenvalues or independently verify the analytic proofs. No novelty or formal verification claim.
