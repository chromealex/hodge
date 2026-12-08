# Stage 138 — kinetic allocation and overlapping window compatibility

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, extents >=5, single odd direction i of length L. Test a uniform fractional allocation of transverse kinetic energies to neighboring layers, and replace single-layer conditional projections by overlapping cyclic windows of r layers. Compute exact leading frustration coefficients on a fixed finite lattice, and prove a uniform-in-transverse-area conditional spectral budget for the windows. The results are not a uniform-in-L interacting defect gap, and do not establish weak coupling or a continuum theory. Independent analytic review required.

## 1. Fractional transverse allocation does not remove frustration

Use Stage136 raw layer B_l, which consists of all positive links with longitudinal source l. Let A_i,l denote its longitudinal kinetic part and A_tr,l its transverse part. The actual diffusion parts are defined with the same weights on the gradients and on the logarithmic vacuum drift, so that they are selfadjoint in the conditional vacuum measure. For a constant allocation 0<=alpha<=1 define the weighted layer form from
    A_i,l + alpha A_tr,l + (1-alpha) A_tr,l+1.
The sum of these forms (and their actual vacuum drifts) is exactly the original physical gradient form, since each transverse layer receives total weight one. For a given block condition on the exterior of its positive-weight link set, and take the raw odd space under its own longitudinal plane flip. At alpha=0 or 1 omit the zero-weight links from that set. For fixed alpha the free minimum is 3 with exactly one fundamental longitudinal edge and no other positive-weight labels. The conditional free gap is strictly positive (at least 3 min(alpha,1-alpha) in the interior, and 3 at the endpoints). The corresponding actual spectral projections exist analytically near zero at each fixed finite lattice, by the weighted version of Stage137's fixed-volume conditional unitary and resolvent construction. No gap uniform in alpha near zero or one is asserted.

Let S_alpha(t) be the sum of the actual complementary low projections on the physical odd sector. At zero its kernel is the same straight band P0 as Stage137, since every raw link is in some positive-weight block. The free projections are diagonal and commuting, so the positive spectrum starts at least at one.

A face incident to a bare winding edge at layer l contributes only to the first-order drift of the source block l. Stage137's two orthogonal fusion channels u0,u2 have squared norms 1/16,3/16 and drift coefficients -1,1/3. In the source block the two transverse face edges receive weights alpha and 1-alpha, whose sum is one. The local free excesses thus remain 3 and 11. The source demands k=(1/3)u0-(1/33)u2. No other block demands this component, because its free input derivatives are on different original longitudinal edges. If 0<alpha<1, both neighboring blocks see a positive-weight additional transverse edge and classify the channel as high; if alpha=0 or 1 exactly one neighbor does. These neighboring blocks are distinct on L>=5. In total m=3 blocks in the interior and m=2 at the endpoints see the output as high. In all other blocks it remains low. The first-order projection identity is exactly the one in Stage137, with the weighted free A_l. The disjoint line/face/channel parities and labels ensure the same orthogonality used there.

For each such component the least-squares problem is ||v-k||²+(m-1)||v||²; its minimum is (m-1)||k||²/m. The minimizing v is k/m, and no other components are needed. Summing 4L incident faces per normalized straight line, then using the fixed-volume projection-sum Schur argument of Stage137, gives
    lambda_j(S_alpha(t)) = (31L/1089) ((m-1)/m) t² + O_lattice,alpha(t³),
    j=1,...,V/L.
In particular the coefficient in the interior is 4/3 times the endpoint coefficient 31L/2178. A small positive allocation is discontinuous at the endpoint in this perturbative statement because the zero-weight block excludes the corresponding link and the free low projector changes. There is no contradiction with continuity of the actual weighted energy forms. This proves an obstruction for THIS family of scalar allocations, not for all possible local decompositions.

## 2. Windows of r consecutive layers

Fix an integer 1<=r<L. For each longitudinal start a, let W_a be the union of r consecutive B_l, with periodic indices. Use the actual conditional vacuum measure with all outside links fixed, and the sum of the unweighted gradient forms of the layers inside W_a. Restrict its raw fiber to functions odd under EACH of its r longitudinal plane flips. The global physical single-odd sector restricts into this fiber by Stage59. The free conditional minimum is 3r: each layer has precisely one fundamental i-edge, all other links zero. Its unrestricted conditional rank is (4 A_perp)^r. The next free energy is 3r+3 (one additional transverse fundamental). Let P_a(t) be the orthogonal spectral projection onto the conditional low group continued from 3r in that joint-odd space, Q_a(t)=I-P_a(t). They are globally assembled as fiberwise projections. For a fixed finite lattice and r they are bounded analytic near zero after the unitary identification of Stage137, with no uniform operator-norm radius asserted. Gauge and center equivariance preserve the physical sector.

Define the normalized sum S_r(t)=(1/r) sum_a Q_a(t). This normalization also makes the sum of window gradient forms divided by r exactly the full physical gradient form: each B_l is counted r times. At zero the projections are diagonal. Every free label pattern outside the straight band has at least one defective layer, and that layer belongs to r windows. Therefore
    S_r(0)>=I-P0,
with kernel exactly P0. Equality of the positive threshold to one follows from the same disjoint transverse-plaquette single-layer defect witness as Stage137. This gap is a defect-count comparison for the free projection sum, not a physical excitation energy.

## 3. Exact window least-squares coefficient

For a fixed incident face of a normalized straight trace, its source layer l and target l+1 both fail the original free minima in both fusion channels (Stage137). Exactly r-1 windows contain BOTH, one contains source only, one target only, and the others neither. This count follows by cyclic interval intersection and also holds for r=L-1. Thus the channel is high in exactly r+1 windows. The first-order source-only request is
    a0=1/3, a2=-1/33,
on u0,u2. For a window containing both layers the entire global free excess is included (6 and 14), while the drift still acts only on the original line edge in layer l. Its request is
    b0=1/6, b2=-1/42.
These are exactly the actual global Hamiltonian first-order lift coefficients of Stage125. The target-only request is zero. Windows containing neither have no projection of this channel into their complement. All first-order derivatives on the bare straight band are sums of just these mutually orthogonal channel vectors; this follows from the locality of D1 and the same face parity and fusion calculation as Stage137.

For each channel, factoring out its squared norm, the optimal first-order defect in the normalized sum is the minimum over a coefficient v of
    (|v-a|²+|v|²+(r-1)|v-b|²)/r.
Here the same formula applies to vector components orthogonal to the displayed fusion vector, with zero requests; they cannot lower the minimum. Completing the square gives
    v_r=(a+(r-1)b)/(r+1)
       =b+(a-2b)/(r+1),
    d_r(a,b)=[(a-b)²+b²-(a-2b)²/(r+1)]/r.
The result is exact, with all coefficients real. For label zero a0=2b0, so v_r=b0 for every r. For label two v_r tends to b2 with deviation (4/231)/(r+1).

Summing all faces and channels, the minimal quadratic form on the free straight band is L c_r times its norm squared, where
    c_r=4[(1/16)d_r(a0,b0)+(3/16)d_r(a2,b2)]
       = (C-D/(r+1))/r,
    C=1/72+(3/4)(1/154²+1/42²),
    D=(3/4)(4/231)².
The orthogonality of the different line and face channels follows from Stage123's plane-wise two-face exclusion for distinct lines and Stage137's parity argument. All optimizing corrections are physical vectors, so this is not merely a restricted ansatz minimization. The density-identification derivative adds a common image of the free defect map and does not change the least-squares infimum, as in Stage137.

At each fixed finite lattice the bounded analytic family S_r(t), in Haar-unitary coordinates, has an isolated finite group of V/L eigenvalues continued from zero. Apply Stage137's direct-sum defect-map Schur calculation, now with the factor 1/sqrt(r) in each component. The free complement is >=1, the leading Schur form is the least-squares minimum above, and all low levels are O_lattice,r(t²). Hence
    lambda_j(S_r(t))=L c_r t²+O_lattice,r(t³), j=1,...,V/L.
This is the actual conditional projection-sum spectrum at fixed lattice, not a formal projection pairing only. In particular c_1=31/2178, c_r>0 for every proper window, and c_r is strictly decreasing to zero with asymptotic C/r. For example monotonicity follows by writing c_r=C/r-D/[r(r+1)], noting C>D>0 and comparing successive terms. Thus the obstruction can be reduced at the LEVEL OF THE LEADING COEFFICIENT by increasing the overlap length, while the free normalized defect gap remains one. For r=L, all windows would instead be the whole physical problem (not the same conditional construction); that tautological choice is excluded. No uniform error in r,L or t follows from the Taylor computation, and taking r to infinity at fixed t in this formula is unjustified.

## 4. Actual conditional window energy bounds

There is a separate finite-t estimate for the actual window conditional spectra, uniform in transverse area but with a shrinking sufficient interval as r grows. Write rho=1-sqrt(1-128t/3), a=64t/3, eps=rho/2. Stage136's restriction argument is valid for any window: freezing the exterior contracts each coefficient nuclear norm, and the per-link gradient row bounds of the full actual vacuum remain valid. Thus the relative conditional drift norm is <=eps in the absolute Fourier norm on its kinetic domain. The first-order drift retained in the free low block vanishes: every nonzero first-order term differentiates one of the selected longitudinal edges, and its face contains at least one transverse edge INSIDE the window, whose sign parity becomes odd. All raw free low vectors have zero transverse labels. This argument also applies if the face's other transverse edge lies outside the window. The order-one retained projection is therefore zero at every exterior.

For 0<=t<=1/[128(r+1)], rho<=24t and eps<=3/[32(r+1)]. The free low interval [3r(1-eps),3r(1+eps)] is separated from all high intervals starting at 3(r+1)(1-eps), since (2r+1)eps<3/16. The Stage47 coefficient-space spectral inclusion and the Stage136 fixed-exterior continuity argument give the actual conditional low count (4 A_perp)^r. The complementary Neumann bound for a low eigenvalue z uses
    b=1-z/[3(r+1)] >= (1-r eps)/(r+1).
The retained drift is bounded by (3rho²/4)r (Stage136 derivative row bound and the free low total label r). The high Schur memory is bounded by 3r eps²/(b-eps). Consequently all conditional low energies lie within w_r of 3r, with
    w_r=3r rho²/4 + 3r(r+1)eps²/[1-(2r+1)eps]
        <=1000 r(r+1)t².
The inequality follows using rho<=24t, eps<=12t and denominator>=13/16. The high threshold is >=3(r+1)(1-eps), and its difference from 3r-w_r is >2 on the interval. These are uniform conditional estimates for EVERY exterior, not eigenvalues of an independently assumed global window model. Summing the window gradient forms with weight 1/r gives the actual physical form
    q(f) >= L(3-w_r/r)||f||² + 2 <f,S_r(t)f>_mu.
Here S_r is exactly the actual conditional projection sum above, whose low projectors agree with the fixed-volume analytic continuations for small t. The bound is generally weaker for the extensive scalar term than Stage136's r=1 bound; it is not a new improved physical lower. Its sufficient t interval shrinks with r. To use the reduced leading frustration at large r would require sharper uniform estimates, and a relative global gap above the actual bottom of S_r(t), not simply its free compatibility gap.

## 5. Conclusion and implementation

Fractionally allocating the transverse kinetic form to the two neighboring blocks worsens the leading incompatibility of the unweighted projection sum. Proper overlapping windows reduce that coefficient explicitly as 1/r, with a matching first-order dressing as r grows and free normalized compatibility gap one. This is a concrete alternative to the single-layer scheme; it does not yield a common interacting kernel, a uniform Taylor remainder or a length-independent physical complementary gap. The next obligation is a volume-uniform comparison of the *centered* window defect sum and the physical energy threshold, or a method avoiding that auxiliary frustrated operator. All results remain in the strong-spatial-coupling regime. No weak-coupling mass gap, continuum construction or running-scale proof. Independent analytic review required.

winding-window-compatibility.mjs computes exact rational coefficients for both allocations, finite cyclic window incidence, the least-squares identity, and conditional energy budgets. These are arithmetic and combinatorial diagnostics, not numerical Wilson eigenvalues or independent proof verification.
