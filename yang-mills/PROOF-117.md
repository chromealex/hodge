# Stage 117 — exact periodic curvature coordinates and global holonomy coupling

Scope: actual spatial SU(2) Wilson lattice on a periodic rectangular three-torus, extents L0,L1,L2>=3. Exact nonperturbative tree coordinates extending Stage18's open-chart construction to ALL periodic links, with three independent winding variables. Spatial Wilson action and exact finite stationary path in these coordinates. Not a weak-coupling mass-gap proof. Independent analytic review required.

## 1. Full periodic triangular reconstruction

Write V=L0 L1 L2, x=(x0,x1,x2), using representatives 0<=xi<Li. Choose the open axial spanning tree consisting of all nonwrapping direction-0 links, all nonwrapping direction-1 links on x0=0, and all nonwrapping direction-2 links on x0=x1=0. Each vertex is reached from the root by traversing direction 2, then 1, then 0. The V-1 tree links are set to I by the exact tree transformation of Stage18, with one common root conjugation left unfixed. Conditional on the original tree links, the other 2V+1 links are independent Haar under the product Haar REFERENCE, not under the Wilson probability.

Define H_i as the wrapping direction-i link whose other coordinates are zero in this tree gauge. It is the rooted straight winding product (all other links of that line belong to the tree). For the positive oriented plaquette at x in directions i<j write

    Q_ij(x)=U_i(x) U_j(x+ei) U_i(x+ej)^-1 U_j(x)^-1.

In tree gauge this is the original plaquette transported to the root by the chosen tree path, transforming by common conjugation. All indices are periodic. Select the following ordered plaquettes, whose values together with H_i are the coordinates:

1. On x0=0, all 12 plaquettes with x1=0,...,L1-2, any x2. In increasing x1 they reconstruct U2(x1+1) by U2(x+e1)=Q_12(x) U2(x). This includes direction-2 wrapping links, starting from H2 at x1=0.
2. On x0=0, the 12 plaquettes with x1=L1-1 and x2=0,...,L2-2. They reconstruct direction-1 wrap links from H1 in increasing x2. For a seam plaquette in direction i, moving along j, the general formula is
       U_i(x+ej)=U_j(x)^-1 Q_ij(x)^-1 U_i(x) U_j(x+ei).
   Both transverse nonwrap links are already known here.
3. All 0j plaquettes j=1,2 with x0=0,...,L0-2, any x1,x2. In increasing x0 use U_j(x+e0)=Q_0j(x) U_j(x) since both 0-links are on the tree. This reconstructs every remaining transverse link.
4. On x0=L0-1, use 01 plaquettes at x2=0, x1=0,...,L1-2, then 02 plaquettes at every x1, x2=0,...,L2-2. These implement the same seam formula and reconstruct all direction-0 wrap links from H0 along an open transverse tree.

Every step adds exactly one previously unknown non-tree link; the other three factors are known. The selected faces are distinct. Their number is
    (L1-1)L2 + (L2-1) + 2(L0-1)L1 L2 + (L1-1)+L1(L2-1)
    =2V-2.
Together with the three roots and V-1 tree links this exhausts all 3V links. There is a globally defined inverse, with no small-field restriction or branch of a logarithm. At each step replacing the unknown independent Haar coordinate by the chosen plaquette is a left/right multiplication, possibly with inversion, with parameters in the previous coordinates. It preserves Haar conditionally, hence the reference law in the new coordinates is exactly product Haar. The original tree links can be integrated out in invariant quantities; no extra gauge-orbit density is needed in these rooted group variables. Physical functions are precisely the functions invariant under simultaneous conjugation of the new coordinates. In particular this gives exact completeness with all selected rooted plaquette matrices and the three H_i, not just their traces or a finite family of spatially local scalars.

## 2. Where global variables actually enter the nonlinear action

Fix all 2V-2 selected curvature coordinates Q. The triangular formula shows inductively:

* every nonwrapping link is independent of every H_i;
* each wrapping direction-i link has the form A_e(Q) H_i B_e(Q) with fixed unit quaternions A_e,B_e (no dependence on any other H);
* a center sign H_i -> -H_i flips exactly the wrapping direction-i links.

For the first two claims, the along-tree reconstructions multiply by known Q. The seam recursions use ONLY transverse nonwrapping links, so the left and right multipliers depend on Q only. Induct from the root wrap variables in the displayed order. This also proves the third claim directly.

Every spatial plaquette in directions i,j depends on H_i only if its i coordinate is the i seam and on H_j only if its j coordinate is the j seam. Thus in the conditional spatial action at fixed Q there are three one-variable potentials and three pair potentials, plus a Q-only term. There is NO term depending directly on all three H_i in the spatial action. The number of faces of orientation i,j involving both is exactly V/(L_i L_j)=L_k for the remaining direction k. There are V/L_i+V/L_j-2L_k single-seam faces of this orientation. These counts are upper bounds for actual dependence, since some selected face values are fixed Q. None of the selected faces is double-seam. The conditional spatial action is even in each H_i by the exact seam symmetry.

For distinct i,j, vary H_i,H_j along unit-speed round geodesics. A double-seam plaquette has two factors containing H_i and two containing H_j, including inversions. Each factor derivative has norm one; quaternion products and inversion are norm isometries. The mixed derivative of its half trace is the sum of at most four products each of absolute value <=1. Consequently the mixed Hessian of the spatial Wilson defect action is bounded by

    |partial_i partial_j S_sp| <= 4 L_k.

The log weight -beta S_sp has mixed derivative bound 4 beta L_k. Integrating across geodesics of lengths <=pi gives log cross-difference <=4 pi^2 beta L_k (or <=64 beta L_k). Since the sign symmetry lets each H be represented up to sign, for functions of the adjoint holonomy the representative shortest distance modulo sign is <=pi/2; the same cross difference can then be bounded by pi^2 beta L_k (or <=16 beta L_k). This is a mixed bound on the ORIGINAL spatial weight at fixed Q, not on the vacuum marginal with Q integrated out. The code reports 16 L_k as the projective log-cross-odds coefficient and 4 L_k as the mixed-Hessian coefficient. The improvement is geometric: pair interaction counts are line length rather than seam area, but even this bound can grow under continuum scaling.

If all selected Q=I, the reconstruction gives all nonwrap links I and all wraps H_i, so the EXACT spatial action on this conditional family is

    S_sp = sum_(i<j) L_k [1-s(H_i H_j H_i^-1 H_j^-1)]
         = 2 sum_(i<j) L_k |Im H_i cross Im H_j|^2.

The identity follows from |H_i H_j-H_j H_i|=2|Im H_i cross Im H_j|. This is a compact non-Abelian quartic interaction with commuting valleys; it is not the homogeneous small-link chart of Stage64 and no kinetic reduction is assumed. A zero spatial action forces all selected Q=I and the H_i to commute, recovering Stage62's flat moduli. Conversely merely fixing the selected curvature coordinates to I does NOT force the H_i to commute. This shows an exact residual nonlinear interaction of the global variables even when the independent curvature variables are zero.

## 3. Actual physical path and sign decomposition

Apply the same spatial tree gauge at every time slice of the stationary restored finite Wilson window of Stage35. Transform the temporal links with the two endpoint tree gauges; conditional on the original spatial tree links this is a fixed left/right multiplication on each temporal link, preserving their product Haar reference. The transformation on all variables is triangular and gauge invariance gives the exact transformed Wilson weight with the same true boundary vacuum factors, evaluated in the new fields. No product approximation to those endpoint factors is used.

Condition on all curvature coordinates Q_t and all transformed temporal links, and fix the complete global variables at both endpoint slices of the finite window. In the interior, the conditional H_{i,t} density is an exact strip of three compact group variables per time: spatial one-variable and pair potentials from section2, and temporal factors coupling only H_{i,t} to H_{i,t+1} for the same direction i. Indeed every nonwrap temporal face is independent of the H variables; a wrap temporal face contains exactly one H_i from each of the two neighboring slices, with fixed left/right factors. Its temporal half trace is bilinear in the two unit quaternions (possibly with inversions). There are A_i=V/L_i such wrap temporal faces per direction and time bond. For fixed endpoints the vacuum factors are constants. This is an exact conditional representation of the ORIGINAL physical path, with local/global coupling contained in the Q-dependent coefficients; the joint stationary law of Q is not shown to factor.

One can further condition on the adjoint images of the H variables. Choose a measurable representative h_{i,t} of each projective class (no global continuous section is required), and write H_{i,t}=epsilon_{i,t} h_{i,t}, epsilon=+-1. Haar splits into uniform conditional signs and projective Haar. All spatial factors are sign-even. At a wrap temporal face the only sign factor is epsilon_{i,t} epsilon_{i,t+1}. Thus for fixed endpoint signs and the conditioned variables, the interior signs form exactly three independent inhomogeneous one-dimensional Ising chains, with bond weights

    exp(J_{i,t} epsilon_{i,t} epsilon_{i,t+1}),
    J_{i,t}=beta sum_(wrap temporal faces of i,t) s_p(h,Q,T),
    |J_{i,t}|<=beta A_i.

There are no site fields in this conditional sign law. Endpoint signs can be arbitrary; no tensorization after averaging correlated endpoints is claimed. Changing the measurable representatives is exactly absorbed by relabeling the signs. The conditional adjacent maximal correlation bound tanh(beta A_i) follows from Stage34; composition gives the usual powers along the conditioned chain. This is NOT a new odd-sector physical mass bound; the raw area bound is weak as noted in Stage59, and the curvature/projective variables and endpoint averaging carry collective correlations. It does give an exact separation of local curvature, noncentral global modes, and center signs without a Gaussian hypothesis or ignoring the vacuum.

## 4. Limits and next step

The new triangular construction extends Stage18's open-plaquette chart through the seams; it is not a reduction to a finite-dimensional effective quantum Hamiltonian. Although there are only three explicit global variables per slice, the remaining Q variables number 2V-2 and the physical transfer couples them. A relative collective coercivity estimate in these coordinates is missing. In particular root-transported selected plaquettes need not be local observables in the original metric, and the coordinate change is not claimed to have a uniform derivative norm as L grows. The pair potentials at fixed Q and the conditional sign chains cannot be used as if they were the unconditioned physical transfer. The prior fixed-volume rare-boundary analysis does not control this induced collective law. Next: derive actual conditional estimates for noncentral global variables, ideally using the exact seam intersection interaction and controlling the Q-dependent posterior and kinetic comparison, or establish a distinct nonperturbative collective estimate. No scale setting, continuum construction or positive weak-coupling mass gap is obtained.

## 5. Implementation

periodic-curvature-coordinates.mjs implements the ordered geometry, exact noncommutative rational quaternion forward/inverse coordinates, seam-support and center tests, face counts and the exact flat-selected-curvature action diagnostic. The tests verify finite algebra and geometry; the analytic identities and physical spectral consequences require independent review. No Wilson spectral integration or novelty claim.
