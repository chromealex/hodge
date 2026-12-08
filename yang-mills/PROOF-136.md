# Stage 136 — conditional layer coercivity and a uniform quadratic lower for the odd winding energy

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K=A-2t M of Stages43–45, periodic extents >=5, single odd center direction i of length L, real 0<=t<=1/128. Use the actual Stage45 vacuum, not the tilted trial measure of Stage135. Obtain a lower bound for EVERY state in the odd sector with a quadratic error per unit winding length, and a conditional defect form. No claim that these conditional projections have a uniform global complement gap. Strong spatial coupling only; independent analytic review required.

## 1. Disjoint raw layers and exact conditional forms

Write A=-sum_e Delta_e, H=A+D for the dimensionless vacuum-subtracted Hamiltonian in L2(mu), where mu is the actual Stage45 normalized h^2 Haar, h=exp F. Its quadratic form is
    q(f)=int sum_e |grad_e f|^2 dmu.
Partition all positive raw links into L disjoint sets B_l, consisting of ALL three orientations whose source coordinate in direction i equals l. Each B_l contains the i-directed plane edges and both transverse orientations in that source layer. With transverse area A_perp=V/L, its size is 3 A_perp. In particular a face incident to an i-edge in that plane contains exactly TWO i-edges and ONE transverse edge in B_l, with its remaining transverse edge outside. The layer is not just the set of i-edges. This extra transverse edge is essential to the first-order cancellation below.

Condition on all raw links outside B_l. Let mu_l denote the actual conditional density proportional to exp(2F restricted to B_l) against independent Haar there. It is smooth, positive, and invariant under flipping all i-edges in B_l by the center sign, because F is invariant under that precise plane flip. For a physical function odd in direction i, Stage59 identifies its character under every longitudinal plane flip as odd. Thus each conditional restriction is odd under this layer involution, for almost every exterior. This does not impose any separate gauge invariance on the conditional functions: we will estimate the entire raw conditional odd space, which is larger than the restrictions of physical functions.

The conditional weighted operator is
    H_l=A_l+D_l,
    A_l=-sum_(e in B_l) Delta_e,
    D_l=-2 sum_(e in B_l,j) (X_(e,j) F) X_(e,j).
It is a selfadjoint elliptic diffusion in L2(mu_l), annihilates constants on the full raw block, and preserves its odd subspace. Its form is the conditional gradient energy on the links of B_l. Summing this conditional form over the disjoint blocks and integrating their exterior marginals recovers q(f) EXACTLY. There is no factor due to overlapping link energies, no independence assumption on the full mu, and no global comparison of mu with Haar.

## 2. Uniform Fourier drift after freezing arbitrary exterior

Use the absolute Fourier/nuclear coefficient norm of Stage45/47 on the product of groups in B_l. Restriction of a raw matrix-coefficient term to fixed outside quaternions is contractive in the absolute sum of nuclear norms. To see it for one matrix coefficient, identify the representation space with the tensor product of its inside and outside spaces, evaluate the outside tensor representation at the fixed group variables (a unitary matrix), and take the partial trace of the corresponding coefficient matrix after multiplying by this unitary. The trace norm of this partial trace is at most the initial trace norm, by duality with test operators of operator norm at most one tensored with identity. This also follows by a Schmidt decomposition of coefficient vectors and Cauchy-Schwarz. The inside labels are the original inside labels; different exterior labels that collapse into the same inside label can only decrease the norm by the triangle inequality. Therefore for e in B_l the absolute per-link derivative coefficient bounds of Stage45 persist after arbitrary conditioning. In particular for the restricted F and its series tail F-tF1,
    sum_m m_e a(F_m^restricted) <=rho/4,
    sum_m m_e a((F-tF1)_m^restricted) <=(rho-a)/4,
where a=64t/3, rho=1-sqrt(1-128t/3), and rho-a=rho^2/2. These bounds use the FULL vacuum's invariant label condition sum_e m_e>=4 before restriction. No such condition is asserted for the restricted labels themselves.

For any conditional input Fourier component n let L(n)=sum_(e in B_l)n_e and C(n)=sum n_e(n_e+2). The same derivative and product norm bounds as Stage47 give
    ||D_l f_n||_Fourier <=(3rho/2) L(n) a(f_n).
The corresponding bound for D_l-tD_(l,1) replaces rho by rho-a. Consequently
    ||D_l A_l^-1||<=eps=rho/2
on the odd coefficient space and its kinetic domain. These are uniform in the number of layer links and in the fixed exterior. The inverse exists there because the free odd minimum is positive. The conditional F is smooth by the actual finite-volume vacuum construction, and actual conditional eigenfunctions are smooth by ellipticity. As in Stage47 they belong to the absolute Fourier domain at each fixed block size. Conversely the domain controls two derivatives by the representation bounds, so an algebraic Schur lift gives an actual conditional eigenfunction. No uniform equivalence of the Fourier norm to stationary L2 is assumed.

## 3. Complete conditional free band and absence of linear retained drift

The conditional plane flip multiplies by (-1)^(sum of i-edge labels in the block). In the odd sector the minimum free Casimir is three, attained exactly by a SINGLE label-one i-edge and all other labels zero. Its unrestricted raw matrix-coefficient block has dimension four. Hence the complete free lowest conditional eigenspace P has dimension 4 A_perp, and its complement Q has Casimir >=6. This is attained by a fundamental on one i-edge and another fundamental on a transverse edge. These are raw conditional levels, not the global physical free winding multiplicities.

Let D_(l,1)=-(1/3) sum_(e in B_l) grad_e M dot grad_e, from F1=M/6. An input in the free minimum block depends on just one i-edge e. Only faces incident to that edge can contribute. Each has exactly two i-edges and a transverse edge in B_l (section1). Its restricted half trace, with arbitrary fixed outside edge, is odd under flipping any of those THREE individual inside links. Invariant derivatives preserve these sign parities. The input has odd parity on e only, so the drift product is odd on the OTHER i-edge and on that transverse edge. Every element of P has odd parity on only one i-edge and even parity on all transverse edges. The resulting Fourier projection into P is zero, including any tensor-component or exterior dependence. Thus
    P D_(l,1) P=0
for EVERY fixed exterior. This would not hold if B_l contained only the i-edges: the first-order parity could then connect single-edge fundamental blocks. The transverse energy allocation is what removes the linear correction.

## 4. Conditional spectral lower and quadratic budget

For any real conditional eigenvalue z in the odd sector, the absolute Fourier argument of Stage47 locates it in some free interval [C(1-eps),C(1+eps)], with C an allowed free Casimir. For completeness, project the eigen-equation onto each label and sum the nuclear norms; the inequality sum |C-z| a(f_n)<=eps sum C a(f_n) forces at least one occupied label into such an interval. Actual eigenvalues are real by weighted selfadjointness. If eps<1/3 then [3(1-eps),3(1+eps)] is separated from every high free interval, whose left endpoints are >=6(1-eps). Along the real t path from zero use the same uniform eps bound and a fixed separator; for each fixed exterior the conditional operators are unitarily equivalent (multiplication by the conditional square root density) to A_l plus a bounded smooth real potential, depending continuously on t. Compact resolvent and min-max continuity then preserve the exact low count 4 A_perp. The potential is bounded at each fixed block size and exterior by the smooth F construction; we do not use a volume-independent bound on its norm. This establishes that all low eigenvalues lie in the stated first interval, and all other eigenvalues are >=6(1-eps).

For a low eigenvalue z, put b=1-z/6 >=(1-eps)/2. The exact complementary Fourier inverse exists since b>eps, with ||A_Q (A_Q+D_QQ-z)^-1||<=1/(b-eps) by Stage47's Neumann factorization. The Schur correction on the low block is
    P D P - P D Q (A_Q+D_QQ-z)^-1 Q D P.
Using L(n)=1 for every P input and the first-order cancellation, its norm is bounded by
    w = (3/2)(rho-a) + 6 eps^2/(1-3eps)
      = 3rho^2/4 + (3rho^2/2)/(1-3rho/2).
In detail the first term bounds the retained drift; the second bounds the memory by ||D_PQ A_Q^-1||<=eps, the energy-weighted inverse <=1/(b-eps), and ||D_QP||<=3eps. Since A_P=3I, every low eigenvalue obeys |z-3|<=w. The correction need not be Hermitian in the Haar coefficient norm; the norm inequality on its kernel equation suffices. The exact conditional odd bottom is therefore >=3-w, with the complementary spectral levels >=6(1-eps).

On 0<=t<=1/128, rho<=24t<=3/16 (square 1-24t>=0 and check 576t<=16/3). Hence eps<=3/32, 1-3eps>=23/32, and
    w <= 576(3/4+48/23)t^2 <1700 t^2.
The high level is at least 87/16. The constants are deliberately outward and volume independent. At t=0 all formulas reproduce the free conditional odd minimum 3 and next 6. This proof uses the actual convergent vacuum series; no formal finite-order spectral expansion is extrapolated to a growing layer.

## 5. Whole odd-sector lower and a conditional defect energy form

Let P_l^mu(exterior) be the orthogonal spectral projection in the actual conditional L2(mu_l) onto its lowest 4 A_perp odd eigenvalues, and Q_l^mu the complementary projection within the conditional odd space. These may be assembled as fiberwise orthogonal projections on globally plane-odd functions. Their measurability follows, for example, from the continuous fixed-exterior Schrödinger potential after unitary density multiplication and a spectral contour in the uniform separating interval. The projections depend on the outside raw variables; no commutation between different l is claimed.

For every physical f odd in direction i, the conditional min-max estimate gives
    int_(B_l) sum_(e in B_l)|grad_e f|^2 dmu_l
      >= (3-w)||f||_(mu_l)^2
            + [6(1-eps)-(3-w)] ||Q_l^mu f||_(mu_l)^2.
The bracket is >=2 throughout the stated interval. Integrating the exterior and summing the disjoint layer forms gives the ACTUAL physical quadratic-form inequality
    q(f) >= L(3-w)||f||_mu^2 + 2 sum_l ||Q_l^mu f||_mu^2
         >= L(3-1700t^2)||f||_mu^2.                    (1)
The second sum is a conditional defect measure, not a count of the actual interacting global kinks. It holds for arbitrary superpositions and high spins by applying the full raw conditional odd lower, not by assuming an ansatz on the winding line. Divide by 2 kappa for physical Hamiltonian energies.

In particular let z_min be the actual dimensionless vacuum-relative bottom of the global odd sector. Then
    z_min/L >=3-w>=3-1700t^2.
This improves the previous Stage59/125 bound 3(1-rho/2), whose error is linear at t=0. It is independent of every spatial extent at fixed t. Together with Stage127's actual variational upper, on the common interval 0<=t<=1/10000,
    3-1700t^2 <= z_min/L <=3-t^2/21+2e9 t^3.
The lower quadratic coefficient is not sharp and not matched to the exact fixed-lattice second coefficient -1/21. At t in the small Stage135 disk, the lower also bounds the liminf of the actual sector energy density as all extents grow, while that stage's convergent trial density bounds its limsup. We do not prove existence of a common exact sector-density limit.

The new positive term in (1) isolates a precise remaining problem. To turn it into a length-independent gap above the true interacting winding background requires control of the mutual alignment of the conditional low projections, their common approximate low space and the discrepancy between the summed lower threshold and the true winding energy. The conditional operators have rank 4 A_perp in each fiber, not global rank A_perp. Even if their individual gaps are uniform, their projections need not commute; a global complement coercivity does not follow. Nor does an error proportional to L t^2 suffice to isolate a global winding band with O(1) excitation spacing. We make no such inference.

## 6. Implementation and limits

winding-layer-coercivity.mjs implements the exact rational bounds using rho_upper=24t, conditional Schur and defect budgets, finite layer incidence and parity audits, and a finite tensor restriction Cauchy-Schwarz diagnostic. These check arithmetic and selected combinatorics, not numerical Wilson eigenvalues or independent proof verification. The physical result remains in the Stage45 strong-spatial-coupling disk, not weak spatial coupling or the required isotropic spacetime continuum. No neutral mass gap, continuum existence, running scale, or equivalence of spatial and spacetime continuum limits is proved. Independent analytic review required; no novelty or formal verification claim.
