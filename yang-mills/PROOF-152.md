# Stage 152 — fixed-coupling open-cylinder density and the boundary gluing obligation

Scope: actual Stage45 vacuum of finite periodic spatial continuous-time SU(2) Hamiltonian at real 0<=t<=10^-6, fixed transverse torus of extents B,C>=5 and area A_perp=BC. Take the longitudinal length to infinity. Construct consistent conditional specifications on the infinite cylinder by the absolute local vacuum expansion, prove a boundary-energy oscillation estimate independent of segment length, and prove superadditivity and existence of a conditional open-segment energy density. Obtain a lower comparison for the actual periodic physical odd-sector energy density. This is NOT a periodic density equality, a transverse-area-uniform boundary bound, or a gap above the physical winding bottom. Independent analytic review required.

## 1. Conditional specification on a fixed transverse cylinder

Fix a direction i and use the raw layers of Stage136: all positive links with longitudinal base l, three links per transverse site. Use the infinite longitudinal cylinder Z times the finite transverse torus. This section does not require the existence of a normalized infinite-volume vacuum vector or a measure obtained by normalizing the exponential of an infinite sum.

Keep Stage45's individual order-n Fourier contributions to its zero-Haar-mean logarithm F, with declared connected unions of at most n elementary plaquette occurrences. Write a=64t/3 and x=128t/3. At order n the absolute per-link row majorant in the Stage45 norm is <=a x^(n-1), with the power of t included. In particular every term carrying a nontrivial representation label on raw link e contributes its nuclear norm times n_e times its total label size to that row. Covariant derivatives on inactive links are zero. Every nonconstant full term has total label size >=4, by the gauge and center constraints of Stage45. Each connected declaration has raw-link conflict diameter <=n (Stage128), and a conflict step changes longitudinal base coordinate by at most one (Stage143).

The rooted declarations of each fixed order have well-defined values on the cylinder: they are computed on the same local raw-link tensor factors as the finite tori, lifting only the longitudinal coordinates. For a finite torus with longitudinal length greater than 4n+2, the rooted longitudinal neighborhoods needed in the recursion inject into the cylinder. The transverse identifications are kept exactly the same, not unwrapped. The recursion (local derivative contraction, Haar projection and inverse Casimir on a nonconstant finite label) depends only on these rooted links; no inverse on a growing spatial Laplace matrix is involved. Thus for each fixed order the coefficients stabilize in longitudinal size. The same row majorant applies on the cylinder by taking sufficiently large finite tori at each order. The total label lower bound also persists for each such term. The order tail is summable in each rooted row; fixed higher derivatives converge by the finite polynomial label bound 4n and the geometric tail, as in Stage148.

For a finite interval I of r>=1 raw layers let W_I be its links. For an arbitrary exterior assignment xi, define F_I^xi on W_I by summing only those cylinder terms whose ACTUAL nonconstant support meets W_I, freezing outside arguments at xi. All other terms are constants with respect to the integrated links and are omitted. The sum converges absolutely and smoothly in the integrated variables, since there are finitely many inside links and each order has the stated anchored row bound; the bound on derivatives of any fixed order follows from the same label argument. Set the conditional probability mu_I^xi proportional to exp(2F_I^xi) times product Haar on W_I. This is a genuine probability on the finite block. It is invariant under every longitudinal plane flip in I and under vertex gauge transformations at vertices whose entire incident set lies in W_I, by the symmetries of the rooted terms (the vacuum recursion preserves them termwise).

The specification is consistent under conditioning on subintervals: from a larger I, freeze all variables outside J subset I. Terms meeting J remain the identical restricted terms; terms missing J become constants removed by normalization. Absolute convergence justifies regrouping. We use only this finite-block consistency, not a choice or uniqueness of an infinite-volume Gibbs law.

## 2. Open segment energy and uniform exterior oscillation

On W_I use the conditional diffusion H_I^xi=A_I-2 grad_I F_I^xi dot grad_I with form q_I^xi=integral |grad_I f|² dmu_I^xi. Its reducing subspace consists of functions odd under every longitudinal plane flip of I and invariant under internal vertex gauge transformations (layers 1,...,r-1 relative to the segment), with NO gauge constraints imposed on the two endpoint planes. This is precisely Stage151's open physical space. It is independent of xi as a space of functions; the Hilbert inner product varies with xi. Let lambda_r(xi) be its actual lowest dimensionless energy. Each finite conditional diffusion is elliptic with smooth positive density and compact resolvent, so this is a minimum eigenvalue. Write
    e_r=inf_xi lambda_r(xi)
on the cylinder. No attainment of the exterior infimum is required.

To compare two exteriors use the actual conditional ground-density multiplication as a unitary to Haar. The transformed expression is
    A_I + Delta_I F_I^xi + |grad_I F_I^xi|²,
where the last two terms are multiplication functions. This follows by the same weighted-diffusion identity as Stage137 and preserves the reducing subspace because the multiplier has the specified symmetries. The kinetic domain and Haar symmetry subspace are the same for all exteriors. Thus the min-max difference of the bottoms is bounded by the supremum of the difference of these potentials.

For a link e in relative layer l put d=min(l+1,r-l)>=1. Any term that depends nontrivially on e and on an exterior link has at least d face occurrences, by the longitudinal diameter bound. Freezing different exteriors contracts nuclear coefficients and differences cost at most twice their original derivative majorants. For the gradient at e, the absolute row bound and total label>=4 give
    |grad_e F_I^xi|<=a/[4(1-x)],
    |grad_e(F_I^xi-F_I^eta)|<=a x^(d-1)/[2(1-x)].
For the round Laplacian, n_e(n_e+2)<=3 n_e²<=3 n_e L(n) for n_e>=1, so
    |Delta_e(F_I^xi-F_I^eta)|<=6a x^(d-1)/(1-x).
There are at most two layers at each depth and 3 A_perp links in each. Using the difference-of-squares inequality for the gradient potential, the difference of the two conditional multiplication potentials is at most
    6 A_perp [6a/(1-x)^2 + a²/(4(1-x)^3)]
       <=900 A_perp t.                                      (1)
The rational last inequality holds throughout t<=10^-6, by bounding denominators and a/t at that endpoint. At zero all differences vanish. It follows that
    e_r <= lambda_r(xi) <= e_r+900 A_perp t
for EVERY exterior and EVERY r, with fixed transverse torus. This is additive in energy, not an extensive density-ratio bound. The factor A_perp is explicit and is not removed.

## 3. Comparison with actual finite periodic conditional energies

For clarity control the approximation that transfers the cylinder result back to the original finite-volume physical problem. Let L>=5, r<L, and set
    K=min(floor((L-r-1)/2), floor((L-3)/4))>=0.
For any finite periodic exterior on the complement of an r-layer window choose a cylinder exterior agreeing on the K layers immediately before and the K layers immediately after the window. These prescribed exterior intervals are disjoint on the finite torus because r+2K<L; fill all more distant cylinder variables arbitrarily. Conversely any cylinder exterior gives a finite one agreeing on those same intervals. For each rooted term of order n<=K with a derivative in the window, its declaration is contained in the matched neighborhood by its longitudinal diameter, and the rooted finite and cylinder terms agree by 4n+2<L. In particular there is no alias between a frozen outside variable and an integrated variable in these matched terms. Their inside-variable functions, including derivatives, agree. The comparison uses the full common rooted expansion and keeps the transverse periods unchanged.

The remaining order n>K tail gives the same derivative difference estimates as section2, with x^K instead of x^(d-1), now for EVERY one of the 3r A_perp inside links. The individual gradient bound remains a/[4(1-x)] in each geometry. Thus the conditional Haar-transformed multiplication potentials differ by at most
    3r A_perp [6a/(1-x)+a²/(4(1-x)^2)] x^K
       <=450 r A_perp t x^K.                               (2)
Use x^0=1 also at t=0. Again the min-max bound applies on the identical integrated symmetry subspace; the Haar product variables of the windows are identified link by link. This yields for the infimum e_{L,r} of the actual finite periodic conditional bottoms over exteriors
    |e_{L,r}-e_r|<=450 r A_perp t x^K.
No comparison of the normalized global vacuum measures is used. At fixed r and transverse torus the right side tends to zero as L tends to infinity. Also for simultaneous r,L with K tending to infinity, the error divided by r tends to zero at fixed A_perp. Neither assertion allows unbounded transverse area without further estimates.

For every finite periodic conditional exterior, Stage136's lower for each raw plane-odd layer can be applied by further conditioning on all the other links of the window, then integrated and summed. Internal gauge invariance is not needed for this lower. This gives lambda_{L,r}(xi)>=r(3-1700t²) for any r<L. Pass to the cylinder with (2) at fixed r, obtaining the same bound there. The elementary normalized quaternion coordinates of one straight open product give the opposite bound: pointwise their four squared norms sum to 4, and the sum of their gradient squares over the r original longitudinal links is 12r, since left/right multiplication by unit quaternions is an isometry of round S³. These functions are admissible internal-gauge-invariant and plane-odd. The ratio of their summed energy to their summed norms is exactly 3r under ANY conditional density. At least one of the four individual Rayleigh quotients is <=3r. Therefore
    r(3-1700t²)<=e_r<=lambda_r(xi)<=3r.
For r>=3 and t<=1/[512(r+1)], Stage151's sharper lower also passes to the cylinder by (2). All bounds refer to the actual vacuum specification and actual conditional energies.

## 4. Superadditivity at fixed coupling

Split an interval of r+s layers at its internal seam. Every admissible function on the longer interval restricts, after conditioning on the complementary subinterval, to an admissible open function on either subinterval: each of the required plane signs and internal gauge actions is inherited, and the shorter subinterval imposes FEWER gauge constraints because it does not impose the seam vertex transformations. For smooth admissible vectors this follows directly from symmetry; extend to the form domain by approximation or disintegration. Consistency from section1 identifies each shorter conditional density exactly with its own specification, with the larger exterior and the other subinterval fixed. Apply the conditional lower e_r and e_s to the respective gradients and integrate. The original form is the sum of these disjoint layer-gradient forms, so
    q_{r+s}^xi(f)>=(e_r+e_s)||f||²
for every exterior xi. Taking the two infima yields
    e_{r+s}>=e_r+e_s.                                    (3)
This is exact superadditivity; no error growing with the length or with the number of cuts is introduced. It proves only the lower gluing inequality. It does not construct an admissible long trial from two independent optimizing short ones.

Since e_r/r is bounded between 3-1700t² and 3, elementary superadditivity gives
    sigma_open(t;B,C)=lim_(r->infty) e_r/r=sup_(r>=1) e_r/r.
For completeness, write r=km+j, 0<=j<m, define e_0=0, and use (3) repeatedly to get e_r>=k e_m+e_j. Taking liminf with m fixed gives >=e_m/m, then take the supremum. The upper limsup is bounded by that same supremum by definition. Thus the limit exists at fixed nonzero t. By (1),
    sup_xi |lambda_r(xi)/r-e_r/r|<=900 A_perp t/r,
so all conditional exteriors have the same limiting density, uniformly over their assignments for the FIXED transverse torus. This controls the exterior oscillation, NOT the rate at which e_r/r tends to its supremum. We have no reverse additive inequality for e_{r+s} with a bounded interface error.

## 5. Lower comparison for the true periodic physical winding sector

Write Z_L(t;B,C) for the actual dimensionless vacuum-relative bottom of the physical sector odd ONLY in direction i in the periodic torus. For every physical f, apply each length-r conditional lower of Stage151 (with internal gauge constraints) and sum over all cyclic windows divided by r. This exactly counts each raw layer gradient once. Taking the physical infimum,
    Z_L/L>=e_{L,r}/r>=e_r/r-450 A_perp t x^K.
Hold r fixed and send L to infinity at fixed transverse torus and t, then take the supremum over r using (3). This proves
    liminf_(L->infty) Z_L(t;B,C)/L >= sigma_open(t;B,C).
The Stage127 trial upper gives limsup Z_L/L <=3-t²/21+2e9 t³. Also Stage151 and section3 give the corresponding lower of sigma_open for any admissible r>=3. Choosing r=floor(t^-1/3) for positive t<=10^-6 shows sigma_open=3-t²/21+O(t^(7/3)) as t goes to zero, using that physical limsup upper. The constants in this final asymptotic squeeze are independent of fixed transverse extents, but the exterior oscillation and the finite-cylinder approximation bounds have an area factor. No limit at fixed t with transverse area going to infinity is proved here.

## 6. Why the reverse gluing inequality is not automatic

The minimizing conditional eigenvectors need not carry the same endpoint gauge charges or the same exterior assignment. Even at t=0, if two open straight products terminate and originate at DIFFERENT transverse sites on the common seam, averaging their product over independent gauge transformations at these sites gives zero: a single unpaired fundamental has no singlet. If the sites agree, for matrix elements of the adjacent open products U,V the seam Haar projection is
    integral (U g^-1)_(ij) (g V)_(kl) dg
        = delta_(jk) (UV)_(il)/2.
This follows from the fundamental Haar orthogonality identity. Thus suitable matched endpoint indices can be glued, but unmatched ones vanish. At positive coupling the conditional ground spaces may involve many endpoint representations; taking a product and projecting to physical invariants need not retain a norm bounded below, or preserve its Rayleigh upper. The true exterior densities also differ when two independently optimized blocks are joined. The boundary potential oscillation (1) controls the energy change of a SINGLE block under exterior variation; it does not by itself control the compatibility of the optimizing wavefunctions at the seam.

Accordingly we have not proved Z_L/L converges to sigma_open, nor a uniform O(1) bound on the periodic background, nor a spectral gap above it. A useful next obligation is a bounded-cost endpoint matching theorem, or a comparison using a specifically matched boundary-charge sector with a nonvanishing glue estimate. No weak-spatial-coupling mass gap, continuum existence, running scale or isotropic Wilson continuum equivalence has been proved. Independent analytic review required; no novelty or formal verification claim.

## 7. Implementation

winding-open-cylinder-additivity.mjs checks the rational derivative/potential majorants, boundary layer counts, finite-cylinder tail cutoff, Stage151 conditional bounds, finite superadditivity examples and the seam index identity. The calculator evaluates bounds, not actual eigenvalues or the limiting density numerically. Its finite sample superadditivity check is not the analytic proof of (3).
