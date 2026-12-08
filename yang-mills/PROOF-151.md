# Stage 151 — internal-gauge open-segment energy and matching quadratic winding density

Scope: actual Stage45 vacuum of finite periodic spatial continuous-time SU(2) Hamiltonian, all extents >=5, single odd direction i of length L. An independent physical energy comparison after Stage150's non-summable absolute normal-form recurrence. Use conditional windows but NOT the auxiliary squared operator. Impose exactly the gauge constraints at internal vertices, compute their conditional second energy coefficient for every exterior, and bound the actual remainder uniformly in transverse area. Deduce the matching quadratic coefficient of the true winding-sector bottom in a simultaneous strong-coupling/long-line limit. No fixed-coupling winding band gap, continuum mass gap, or convergence of the normal form is asserted. Independent analytic review required.

## 1. Physical conditional open segments

Use dimensionless H=A-2 grad F dot grad in the actual vacuum space L2(mu) of Stage45. Here A is the round link Casimir and F the actual zero-Haar-mean log vacuum. Use Stage136 raw layers B_l containing all positive links with longitudinal source l. Fix 3<=r<L, and condition on all raw links outside W_a, the union of r consecutive B_l. Relabel the longitudinal coordinates in the window as 0,...,r-1. Let H_W=A_W+D_W be the actual conditional weighted diffusion. The physical single-odd sector restricts into the functions odd under each of these r plane flips, as in Stage138.

There is an additional exact restriction that was not imposed in Stage138's raw-fiber calculation: impose vertex gauge invariance at every vertex of longitudinal coordinate 1,...,r-1. All links incident to such vertices are INSIDE the window, including the incoming longitudinal links. No exterior variable is transformed. The conditional measure and operator commute with these internal gauge actions, and every restriction of a global physical function is invariant under them. No gauge constraint is imposed at the two boundary planes 0,r, even if some incident links there are in the window. Work on this reducing conditional subspace for each fixed exterior. Sum the conditional forms over a and divide by r to recover the full physical gradient form exactly. This uses no conditional independence.

The minimum free Casimir is C=3r: each of the r layers has exactly one longitudinal fundamental edge, all other labels zero. Internal gauge invariance forces these edges to form one straight OPEN segment, since an isolated fundamental end at any interior vertex has no singlet. For each transverse position x the only remaining internal intertwiner is the ordered fundamental product U_0...U_(r-1); its four matrix coefficients form the irreducible endpoint representation for the two independent boundary gauge groups. Equivalently take its four real quaternion coordinates times 2, orthonormal in product Haar. Thus the free low rank is exactly 4 A_perp, not (4 A_perp)^r. Every other allowed free energy is at least 3r+3: each nonzero deviation from the raw plane minimum costs at least three. No equality claim about that next level is needed. The free low projector P is the Peter-Weyl label truncation restricted to this internal-gauge-invariant subspace, so it and Q=I-P are contractive in the absolute Fourier norm of Stage45/47. The coefficient norm on each four-dimensional open block is its inherited nuclear norm; no equivalence constant to Haar norm is used.

## 2. Analytic Schur budget independent of transverse area

Freezing exterior variables contracts the Fourier nuclear sums, exactly as proved in Stage136. The complex absolute vacuum series gives
    ||D_W(t) A_W^(-1)||_Fourier <= eps= (1-sqrt(1-128|t|/3))/2.
Here eps is a real majorant at the complex radius, not an actual complex square root. Internal gauge averaging and plane symmetries commute with the series, so the bound applies on the reducing space. Set
    R=1/[128(r+1)], u=|t|/R.
For |t|<=R, eps<=64|t|/3<=1/[6(r+1)], using 1-sqrt(1-x)<=x. For |z-C|<=1 the free high energies E>=3(r+1) satisfy |E-z|/E>=2/[3(r+1)]=b. The complementary Neumann inverse of Q(H_W-z)Q thus exists in the Fourier kinetic domain, with energy-weighted norm <=1/(b-eps). The Schur correction is
    G(t,z)=P D_W P-P D_W Q [Q(H_W-z)Q]^(-1) Q D_W P.
The low drift norm is <=C eps, so
    ||G(t,z)||<=C eps [1+eps/(b-eps)]<=2/3.
All these estimates hold for EVERY fixed exterior with the same constants. The analytic domain argument is precisely Stage136/138's absolute-coefficient resolvent argument: smooth real conditional eigenfunctions are in the absolute Fourier domain by finite-volume smooth elliptic regularity; conversely the kinetic coefficient domain controls the differential expression. No uniform norm equivalence with weighted L2 is assumed.

For real t in this interval the spectral inclusion of Stage136 locates all eigenvalues in free relative intervals. The low interval lies within |z-C|<=C eps<1/2, and all high intervals start above C+1. The conditional selfadjoint elliptic diffusion in its weighted space is identified with a smooth bounded-potential perturbation of A_W in Haar for each fixed window and exterior; min-max continuity preserves exactly 4 A_perp low eigenvalues on this path from zero. This applies also to the internal-gauge reducing space, since multiplication by the conditional square root density preserves its symmetries. All other eigenvalues are higher. The actual low eigenvalues solve (z-C) f=G(t,z) f with nonzero P coordinate f.

At order one, P D_(W,1) P=0: a derivative on the free input requires one of its original longitudinal links, and every incident face contains at least one transverse edge INSIDE W, whose individual sign parity is toggled. The low space is independent of every transverse link. Consequently the constant and linear Taylor coefficients of G vanish identically in z. We next compute its second coefficient at z=C.

## 3. Exact conditional second coefficient

The Stage45 series has F1=M/6, where M=sum_p s_p, and F2 is a sum of declared terms with at most two connected face occurrences (Stage45 section3). A face incident to an original open-line link in source layer l<r-1 is fully integrated in W. A face incident to the last link at l=r-1 has three integrated links and one fixed exterior transverse edge. Write C_p for the Casimir of the restricted face multiplier s_p: 12 for a full face and 9 for a last-layer face. The restriction of each inside fundamental coefficient is still a pure fundamental on each such link, regardless of fixed outside group elements. Thus on a free input of energy C,
    D_(W,1),p f=(A_W-C-C_p)(s_p f)/6.
This follows from the round negative-Laplacian product rule and F1=M/6. All other faces annihilate the bare input derivative. After one fusion the two intermediate labels on the shared original link are zero and two. Full-face excesses are 6 and 14; boundary-face excesses are 3 and 11. Both channels are high.

For completeness the squared fusion norm matrices on each open-line quaternion block are (1/16) I and (3/16) I in its normalized Haar coordinates, just as for closed traces in Stage123. To check this with arbitrary exterior, choose a reserve original line link distinct from the face's shared link. Integrating it makes the product of any fixed unit quaternions on its left and right uniformly Haar, since Haar is bi-invariant; the four real normalized quaternion components have covariance identity. This reduces the pairing for the two projected channels to the squared norm of the local replacement quaternion times the identity. On the shared link write s_p=Re(U S^-1), with staple S a unit quaternion independent of U (one of its factors may be fixed outside). The label-zero projection of s_p U is S/4 by Haar second moments; the full squared norm of s_p U integrates to 1/4; thus the label-two remainder has squared norm 3/16. The same reserve argument yields cross-component orthogonality. Each face term is gauge invariant at internal vertices, so both label projections stay in the reducing space. This calculation does not average the exterior.

For the second Schur coefficient the return drift into P from a channel of excess d is (-d-C_p)/6 times the projected same multiplier. The first coefficient is (d-C_p)/6 and the complementary lift is its negative divided by d. Distinct faces cannot contribute to the return on the same line: their restrictions have different sign supports (each forward face contains at least three inside links, distinct elementary faces share at most one raw link). The required parity change for distinct open lines involves two different longitudinal links in EACH of the r layers; two face occurrences can touch longitudinal links in at most two layers, so for r>=3 no such off-diagonal term exists. This also applies to the order-two direct drift, since each declared term has at most two faces. These exclusions are exact for the proper cyclic window, including r=L-1.

There is no retained direct order-two drift. Indeed D_(W,2) f=(A_W-C)(F2 f)-(A_W F2)f by the product rule. Projection onto energy C kills the first term. For a diagonal open-line block and any one declared term of F2, choose a reserve original line link outside its support: at most two original line links can occur, while r>=3. Its Haar integration gives the identity covariance of the normalized open quaternion components, independent of all remaining variables. The matrix of multiplication by A_W F2 is then the Haar average of that function times the identity. That average is zero by integration of a Laplacian on the window, including fixed exterior. This proves P D_(W,2) P=0 by the preceding off-diagonal exclusion. Projection here is free Haar label projection, not the interacting weighted projection.

The actual second Schur coefficient, from -P D1 Q(A_Q-C)^(-1) Q D1 P, is consequently the sum of the following scalar contributions:
    full face: (-3)(1/6)(1/16)+(-13/3)(-1/42)(3/16)=-1/84,
    last-layer face: (-2)(1/3)(1/16)+(-10/3)(-1/33)(3/16)=-1/44.
There are four incident faces per original line edge, with r-1 interior edges and one last edge. Hence, for EVERY exterior, the second coefficient of G(t,C) on the entire free conditional low group is
    g2 I = -[(r-1)/21+1/11] I.
In particular g2/r=-1/21-10/(231r). The boundary asymmetry is due to the raw source-layer allocation; no boundary gauge assumption or exterior Haar average is needed. This is a genuine conditional energy coefficient, not a projection incompatibility penalty or a variational ansatz.

## 4. Explicit actual remainder

For |z-C|<=1, write G(t,z)=sum_(j>=2)(t/R)^j G_j(z). Cauchy's inequality gives ||G_j(z)||<=2/3. Thus ||G(t,z)||<u² for u<=1/4. The actual low root has |z-C|<=u²; the Taylor tail at z=C is <=(2/3)u³/(1-u)<=u³. On the disk |z-C|<=1/2 Cauchy's derivative estimate in the z variable bounds ||partial_z G||<=2u², since the norm bound u² holds throughout the unit disk. Therefore
    ||G(t,z)-g2 t² I||<=u³+2u^4<=2u³.
Using the exact root equation yields, for each of the actual lowest 4 A_perp conditional eigenvalues and every exterior,
    |z-[3r-((r-1)/21+1/11)t²]| <=2 (128(r+1)t)^3,
    0<=t<=1/[512(r+1)].                            (1)
The spectral rank and all error bounds are uniform in the exterior and transverse area. They are NOT uniform at fixed t as r grows without the stated restriction. The higher conditional spectrum is outside the low interval as above.

## 5. True winding energy density

Let Z_L(t) be the actual dimensionless vacuum-relative bottom of the global physical single-odd sector, with arbitrary transverse extents >=5. The conditional Rayleigh lower in (1), integrated over every exterior and summed over all cyclic windows with weight 1/r, gives the actual all-state energy-density lower
    Z_L(t)/L >=3-t²/21-10t²/(231r)-2(128(r+1)t)^3/r.    (2)
There is no use of a global perturbation radius in L or transverse volume. Stage127's actual dressed straight trial provides the complementary upper
    Z_L(t)/L <=3-t²/21+2e9 t³
for 0<=t<=1e-4. The lower is new: Stage136 has a coefficient 1700 rather than the matching asymptotic coefficient.

For 0<t<=1e-6 choose r=min(L-1,floor(t^(-1/3))). Then r>=3 for L>=5 and u=128(r+1)t<=128(t^(2/3)+t)<1/4. The error per length in (2) divided by t² is bounded by
    10/(231r)+1e7 t r² <=10/(231r)+1e7 t^(1/3),
since (r+1)^3/r<=64r²/27 for r>=3 and 2*128³*64/27<1e7. In particular along ANY sequence t down to zero and L to infinity, with arbitrary transverse extents>=5, r goes to infinity. The upper divided error 2e9 t also tends to zero. Squeeze gives the simultaneous limit
    lim [(Z_L(t)/L-3)/t²] = -1/21.
If L>=floor(t^(-1/3))+1, then r=floor(t^(-1/3))>=t^(-1/3)/2. The lower error is O(t^(7/3)) with an explicit constant 1.1e7; the upper error is O(t³). Thus the actual bottom matches the quadratic winding coefficient in the long-line strong-coupling asymptotic. This statement does not require the thermodynamic density at a fixed nonzero t to exist, does not assert such existence, and does not isolate a band of excitations above this bottom. At fixed small t the method yields an error per length, not an O(1) bound on the total energy. Divide dimensionless energies by 2 kappa for the original Hamiltonian units.

## 6. Implementation and limits

winding-open-segment-density.mjs checks both face fusion channels, their exact scalar contributions, window-boundary density correction, complex Schur constants and the optimized rational window selection. It computes the finite-volume bounds with exact rationals; the actual eigenvalues are not computed numerically. These tests are arithmetic checks of the analytic derivation, not independent validation of its hypotheses or proof.

The result is an independent physical energy-density theorem, not a solution of Stage150's convergence problem. It shows a way to control the leading extensive physical background without taking a finite-order local normal form to infinite order. The remaining major tasks are a uniform bound above the actual winding bottom, a fixed-coupling sector-density limit or stronger relative comparison, and the neutral weak-coupling/continuum theory. No fixed-coupling length-uniform physical winding gap, weak-spatial-coupling mass gap, continuum existence, running scale or isotropic Wilson continuum equivalence has been proved. Independent analytic review required; no novelty or formal verification claim.
