# QM-18 — probabilistic adjoint covariant-Laplacian coercivity and infinite-volume obstruction

Baseline 4adb49ae159f334f07d41e164f144c2c2fa13413, 2026-12-10. Follow QM-17. This step gives an actual non-Abelian quantitative bound on a random operator in the four-dimensional SU(2) Wilson ensemble, namely the adjoint covariant graph Laplacian. This is NOT the Yang-Mills physical Hamiltonian or the block heat-bath Hamiltonian. We explicitly separate the two limits and explain why the result alone cannot prove a physical mass gap.

## 1. Local incompatibility of color directions

On a periodic four-dimensional lattice with each side at least four, write positive links U_e as unit quaternions. Use the adjoint representation on imaginary quaternions R^3. For an arbitrary real vector field phi on sites define
    E_U(phi)=sum_(e=(x,y)) |phi(x)-Ad_(U_e) phi(y)|^2,
    L_U=D_U^* D_U,    <phi,L_U phi>=E_U(phi).
All positive unoriented edges are counted once. This is dimensionless, with a^-2 L_U the physical-dimension auxiliary Laplacian. The operator is gauge covariant; its eigenvalues are gauge invariant. It acts on site color vectors, not functions of all gauge configurations.

Let U,V be two based elementary plaquette holonomies in planes (1,2) and (1,3), and let u,v be their imaginary parts. For any w in R^3,
    |(Ad_U-I)w|^2=4|u cross w|^2.
Thus the positive matrix
    M=(Ad_U-I)^*(Ad_U-I)+(Ad_V-I)^*(Ad_V-I)
     =4[(|u|^2+|v|^2)I-u u^T-v v^T].
Put sigma=lambda_min(M), S=|u|^2+|v|^2. For S>0 the two eigenvalues of u u^T+v v^T on their span, padded by zero when collinear, are (S +/- sqrt(S^2-4|u cross v|^2))/2. Hence
    sigma=2[S-sqrt(S^2-4|u cross v|^2)]
         >=4|u cross v|^2/S.                          (1)
At S=0 put sigma=0. In particular if |u|>=|v| and u!=0 then sigma>=2|proj_(u perpendicular) v|^2, and conversely with the roles interchanged. This is a genuine non-Abelian local constraint; U(1) has trivial adjoint action. Do not mistake it for a physical singlet excitation bound.

## 2. Wilson conditional small-ball estimate

Use the single-link conditional tilt law exp(h dot q) Haar(dq)/Z with |h|<=6 beta for the action beta sum_p Re U_p. The plaquette pair has two private opposite edges (one per plaquette), neither appearing in the other plaquette. Given all links except these two, their laws can be coupled; no conditional independence is needed. Given also either private edge, the other plaquette quaternion is a rotated/inverted tilted S^3 variable, hence has an arbitrary tilt of norm <=6 beta.

The two-dimensional projection estimate proved in QM-9 applies to ANY fixed plane in R^4:
    Pr(|proj_plane q|<=r) <= min(1,C2(1+|h|) r^2),
    C2=4 C0, C0=3 pi^3 exp(1/2)/8.
Here C2=76.681061832... . This is inherited, not a new special-function theorem. In the case |u|>=|v|, condition on the private edge of U as well, so u is fixed. Apart from a null set u=0, (1) shows that sigma<=epsilon requires the projection of V to the two-plane in imaginary R^3 perpendicular to u to have norm <=sqrt(epsilon/2). Bound the probability by C2(1+6 beta)epsilon/2, dropping the ordering constraint. The opposite ordering is bounded by the same argument with the roles swapped. Therefore, conditional on ALL links except the two private ones,
    Pr(sigma<=epsilon | exterior)<= min(1,C2(1+6 beta)epsilon).   (2)
In particular with
    epsilon_beta=1/[16 C2(1+6 beta)]
the bad event sigma<=epsilon_beta has conditional probability at most 1/16, uniformly in the exterior. Compared with just a small group-commutator estimate, this controls both color directions at the scale 1/beta for the squared adjoint defect, without requiring a lower bound on both imaginary parts.

## 3. Simultaneous high-probability geometry on a finite torus

Let side lengths N_i be at least 2L (and >=4), L a positive integer. Partition each direction into intervals of between 2L and 4L-1 vertices: take floor(N_i/(2L)) intervals, all length 2L, and add the remainder to the last. Cartesian products give disjoint vertex cells. In each cell choose the L^4 anchor vertices at offsets 0,2,...,2L-2 in each direction from its lowest corner, and at each anchor use the two plaquettes in section 1. These plaquette pairs are contained in the cell and have disjoint edge sets across anchors. The two plaquettes of the same pair share one edge, and each has a private opposite edge. All events are measurable in their own plaquette pairs.

For any k distinct anchors, the probability they are all bad is <=16^-k: condition on all links other than the two private ones of one anchor and use (2), because the other anchor events are measurable in that exterior. Iterate; no independence or mixing theorem for the Wilson measure is used. A union bound over subsets yields probability <=2^(L^4)16^(-L^4/2)=2^(-L^4) that at least half the anchors in a cell are bad. This is valid for odd counts by rounding the required number upward. The number of cells is <=N_sites=prod_i N_i. With probability at least
    1-N_sites 2^(-L^4),                                (3)
every cell has at least L^4/2 good anchors. All subsequent estimates are deterministic on this event, simultaneous for every phi, including fields chosen after seeing the entire gauge configuration.

## 4. Deterministic anchored energy comparison

Fix one cell with n vertices and k>=L^4/2 good anchors. Each cell has n<=(4L)^4, hence n/k<=512. Write E_cell for the covariant energy on its internal positive edges. For a based length-four loop, telescoping along the loop in orthogonal transported frames and Cauchy-Schwarz give
    |(I-Ad_U)phi(x)|^2 <=4 sum_(e in loop) |D_U phi(e)|^2.
An inverted edge gives the same residual norm as its positive orientation. Each pair counts any edge at most twice. Distinct anchor pairs are edge disjoint. Summing the local sigma lower at good anchors therefore gives
    epsilon_beta sum_(good x)|phi(x)|^2 <=8 E_cell.    (4)

Let g(x)=|phi(x)|, bar g its arithmetic cell mean, V=sum_x |g(x)-bar g|^2. The reverse triangle inequality gives |g(x)-g(y)|<=|D_U phi(e)|. The scalar Neumann graph Laplacian on a rectangular product of path graphs with side lengths <=4L has first positive eigenvalue at least 4/(4L)^2 (the one-dimensional eigenvalue is 4 sin^2(pi/(2n_side))>=4/n_side^2, and tensor sums give the minimum). Hence V<=4L^2 E_cell. Also
    k |bar g|^2 <=2 sum_good |g(x)|^2+2 V.
Combine with sum g^2=V+n |bar g|^2 and (4):
    sum_cell |phi(x)|^2 <= [(1+2n/k)4L^2+16 n/(k epsilon_beta)] E_cell
                       <= [4100 L^2+8192/epsilon_beta] E_cell.
Sum over the disjoint cells; all omitted cross-cell edge energies are nonnegative. By the variational principle and (3),
    Pr(lambda_min(L_U) >= [4100 L^2+131072 C2(1+6 beta)]^-1)
        >=1-N_sites 2^(-L^4).                         (5)

The constants are explicit, intentionally conservative, and independent of ambient volume except for the choice of L. For any target failure delta in (0,1), take
    L=ceil((log_2(N_sites/delta))^(1/4)),
if the side-length requirement holds. Along a sequence of fixed positive physical side lengths with a->0, beta(a)=O(log(1/a)) and delta=a^p (in fixed reference-length units, p>0), this requirement eventually holds and the denominator is O(log(1/a)). Thus with probability tending to one
    lambda_min(a^-2 L_U) >= c/[a^2 log(1/a)].
This divergence is a bare adjoint probe result, NOT a renormalized particle mass. Even at fixed beta the bound is only a high-probability finite-volume bound. It is not a uniform infinite-volume spectral lower.

## 5. Infinite-volume obstruction at fixed beta

In any infinite-volume Wilson Gibbs state satisfying the usual finite-set conditional specification at finite beta, every prescribed finite cube has strictly positive conditional probability, uniformly over its exterior, of having all internal links within chord distance eta>0 of identity. Indeed if F is its internal edge set, at most 6|F| plaquettes depend on F. The conditional density relative to product Haar is bounded below by exp(-12 beta |F|); multiply by the positive product Haar probability of the identity caps. This bound depends on cube size, eta and beta, not its position or the exterior. For arbitrarily many disjoint translates of a fixed cube, sequential conditioning on all links except the corresponding internal set gives probability at most (1-p)^(number of cubes) that none satisfy the condition. Therefore almost surely infinitely many such cubes occur for each fixed size and eta. A countable intersection allows simultaneous arbitrarily large sizes and a deterministic eta tending to zero.

On a good cube with L0 vertices per side, choose the Dirichlet scalar sine ground state g(x)=prod_i sin(pi x_i/(L0+1)), x_i=1,...,L0, zero outside, times a fixed unit color vector. Its scalar Rayleigh quotient on the full lattice is 16 sin^2(pi/(2(L0+1)))<=4 pi^2/(L0+1)^2. For internal links ||Ad_U-I||<=2 eta, so
    |g(x)w-g(y)Ad_U w|^2<=2|g(x)-g(y)|^2+8 eta^2 |g(y)|^2.
Boundary edges with one zero endpoint need no closeness assumption and have exactly the scalar energy. Each vertex is the terminal vertex of at most four positive internal edges. Thus the covariant Rayleigh quotient is <=8 pi^2/(L0+1)^2+32 eta^2. Taking L0->infinity, eta->0 proves
    inf spec L_U=0 almost surely on the infinite lattice at fixed finite beta.   (6)
The bounded selfadjoint graph operator on ell^2 is nonnegative, so compactly supported trial functions suffice for this conclusion. This is compatible with (5), which takes a different limit and allows the bound to deteriorate with volume. It is not a statement about the physical Yang-Mills transfer spectrum.

## 6. Relevance and limits for the mass-gap program

The local adjoint constraint (1)-(2) is a genuinely non-Abelian mechanism that quantitatively excludes covariantly constant bare color fields on finite tori with high probability. The resulting bound is stronger than merely having no exact stabilizer: it controls all bare adjoint site fields on the event in (3). But L_U is also the quadratic norm of infinitesimal gauge-orbit variations in the product link metric. Physical gauge-invariant observables have zero derivative in those vertical directions. A positive lower bound for this orbit metric does not give a lower bound on the horizontal, gauge-invariant fluctuation energy or on the Wilson transfer/heat-bath spectrum. In particular an observable can be a color singlet while the adjoint orbit metric is positive. No inequality comparing physical H to L_U in the needed direction has been proved. A rare-event bound under the Gibbs measure is not automatically a bound under arbitrary low-energy state weights either. The divergence of the bare auxiliary scale and the fixed-cutoff infinite-volume zero bottom underscore this distinction.

Next acceptance target: find a genuinely gauge-invariant horizontal energy estimate (for instance on covariant curl variations, with explicit control of the curvature terms and gauge-orbit projection) that survives logarithmic tuning and controls the actual physical conditional angle. A bare adjoint-Laplacian lower alone is not that estimate. Do not claim closure of QM-8/QM-16 good-fibre gaps, BP, IR, SSC or any continuum gate.

## 7. Prior art and diagnostics

Prior art actually inspected in this turn: Greensite, Olejnik, Polikarpov, Syritsyn and Zakharov, Localized eigenmodes of covariant Laplacians in the Yang-Mills vacuum, Phys. Rev. D 71, 114507 (2005), DOI 10.1103/PhysRevD.71.114507 and arXiv:hep-lat/0504008 (abstracts); the authors' higher-representation study arXiv:hep-lat/0510097 (abstract); Bandeira, Singer and Spielman, A Cheeger Inequality for the Graph Connection Laplacian, SIAM J. Matrix Anal. Appl. 34 (2013), DOI 10.1137/120875338 (publisher abstract). Covariant Laplacians, holonomy frustration, Dirichlet trial states, scalar Poincare comparison and finite-energy conditioning are standard tools. The candidate incremental result here is the explicit Wilson conditional pair small-ball bound (2) combined with the finite-torus all-field probability estimate (5) and the opposite order-of-limits statement (6). The cited numerical localization literature is relevant but is not a verification of these estimates. Novelty is unconfirmed; no exhaustive prior-art audit or independent review.

The script qm18-test.py was actually executed in a local Python/NumPy/SciPy container with OPENBLAS_NUM_THREADS=1, exit code zero. Output: PASS, 818 checks = 200 local adjoint matrix checks, 567 tilted-Haar disk density grid checks, 9 four-dimensional anchor geometry checks, 36 deterministic anchored energy checks on independent Haar control configurations, and 6 exact flat-box scalar trial checks. C2=76.6810618320355. These are algebraic, integral-grid and finite deterministic controls, NOT Monte Carlo of the Wilson Gibbs law, a proof of the analytic probability bound or an independent certificate. Full repository suite not run. Archive the candidate separately without incrementing the continuum proof-progress counter.
