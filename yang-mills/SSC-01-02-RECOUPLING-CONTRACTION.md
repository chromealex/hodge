# SSC-01/02 — exact transfer interface and local non-Abelian recoupling contraction

Baseline 5fde64548ffe3d6a4b23882cf6f66e2201350aea, 2026-12-09. Start String Spectral Contraction (SSC), a parallel research route on research/yang-mills. Preserve BP-03 and its open status. The exact character/spin-foam duality is established prior art; do not claim a new string duality. This note gives a precise spin-network transfer interface and a quantitative local contraction on the full equal-spin four-leg intertwiner channel space AFTER dephasing. It also exhibits an explicit phase-invariant sign obstruction to turning coherent singlet recouplings into nonnegative scalar amplitudes. Neither a dephased physical transfer nor a collective infrared inequality is established.

## 1. SSC-01: interface to the actual Wilson transfer

For the finite spatial graph use the orthonormal spin-network basis of gauge-invariant L2(product Haar), constructed from Peter-Weyl matrix coefficients and orthonormal invariant tensors at vertices. It includes all edge spins j_e=0,1/2,1,... and all allowed intertwiner multiplicities. Write n_e=2j_e, and d_e=n_e+1.

Normalize the temporal convolution kernel by its one-edge constant Fourier coefficient:
    k_beta(g)=exp(beta Re g)/Z_1(beta),
    Z_1(beta)=2 I_1(beta)/beta,
    k_beta(g)=sum_(j>=0) (2j+1) I_(2j+1)(beta)/I_1(beta) chi_j(g).
The beta=0 case is the constant kernel. Character orthogonality and the positive Bessel series justify this expansion; at fixed beta its factorial tails make the character series absolutely and uniformly convergent. The repository already has characters.mjs with rational coefficient/tail enclosures, spin-networks.mjs with exact invariant multiplicities and Haar projectors, and spin-foam.mjs with support-component and fusion filtering. This is not a replacement of those tools.

Let K be the product temporal convolution on spatial links. It is diagonal on the full physical spin-network basis, with eigenvalue
    k_s=prod_e I_(n_e+1)(beta)/I_1(beta).
Let M_b multiply by b(x)=exp[(beta/2) sum_(spatial p) Re U_p(x)]. Up to the positive scalar Z_1(beta)^number_of_spatial_links, the exact stationary physical transfer is
    T=M_b K M_b.
If B denotes the matrix of M_b in the full orthonormal spin-network basis, then T_(s,t)=sum_r B_(s,r) k_r B_(r,t). This is an operator identity at finite cutoff; the sum is absolutely convergent for fixed matrix elements by Cauchy-Schwarz, since M_b is bounded at fixed lattice. K is positive and compact for beta>0, and all its spin-network eigenvalues are positive. Positivity of T is operator positivity, NOT entrywise positivity in the spin-network basis.

Expanding each spatial half-weight in characters and inserting the Haar projectors for all links yields the usual spin-foam contractions (representation labels on faces and intertwiners on edges/vertices, with boundary spin networks). A fundamental loop insertion changes each simple path edge label by n_e -> n_e +/- 1 when allowed and recouples the intertwiners; merely satisfying fusion inequalities does not determine the matrix elements. The exact representation and duality are standard: Oeckl and Pfeiffer, The dual of pure non-Abelian lattice gauge theory as a spin foam model, Nucl. Phys. B 598 (2001), 400–426, DOI 10.1016/S0550-3213(00)00770-7, https://arxiv.org/abs/hep-th/0008095 (abstract inspected). We do not assert an effective Nambu-Goto action, continuum string duality or an equivalence with a probabilistic gas of independent worldsheets.

The normalized full transfer gap remains the target. No restriction to a fundamental-representation truncation, planar surfaces, a few glueball probes or a fixed center sector is allowed to stand for the full physical Hilbert space.

## 2. SSC-02: equal-spin four-leg neutral intertwiner and recoupling

Take V_j of dimension d=2j+1, j>0. Its invariant tensor space H_j=Inv(V_j^tensor4) has dimension d. Indeed V_j tensor V_j decomposes multiplicity-free into spins k=0,...,2j, and two such factors can form a singlet precisely when their intermediate spins agree. Each coupling scheme A=(12)(34), B=(13)(24) gives a full orthonormal singlet basis a_k,b_l, k,l=0,...,d-1, with phases immaterial for the following result. This is an actual allowable SU(2) invariant space used in spin-network/spin-foam contractions, not an isolated probability model assumed to be the original transfer.

Write U_(k,l)=<a_k,b_l>, unitary, and R_(k,l)=|U_(k,l)|^2. R is doubly stochastic. Its first row is exactly
    R_(0,l)=(2l+1)/d^2 = q_l.                         (1)
Here is an elementary proof independent of phase conventions. The state a_0 is the product of the normalized singlets on pairs 12 and 34. Each single leg has reduced density I/d by irreducibility (or the explicit invariant tensor). The cross pair 13 therefore has reduced density I/d^2, because its two legs come from independent singlets. The probability of finding spin l on pair 13 is its subspace dimension (2l+1) divided by d^2. On the total singlet space the corresponding projection is the rank-one projector onto b_l. This proves (1). Equivalently the squared overlaps are
    R_(k,l)=(2k+1)(2l+1) {j j k; j j l}^2
in the usual Wigner 6j notation. The recoupling formula and zero-spin row are standard (NIST DLMF sections 34.4, 34.5, inspected web text).

## 3. Quantitative local contraction without a spin-channel cutoff

Use the uniform probability on d labels. For a real or complex vector v, with mean zero under this uniform law, let M=R^*R. It is a positive symmetric stochastic matrix. By (1),
    M_(l,m) >= q_l q_m >= d^(-2) q_m.
The quadratic form of I-M satisfies
    <v,(I-M)v>_unif
       = (1/(2d)) sum_(l,m) M_(l,m) |v_l-v_m|^2
       >= (1/d) Var_q(v)
       >= d^(-2) Var_unif(v).
The final inequality uses q_l>=1/d^2 and the minimizing-constant representation of variance. Thus
    ||R||_(centered) <= sqrt(1-d^(-2)).                (2)
This is a nontrivial gap on the full d-dimensional channel-label space at every j>0, not just the spin-0/1 truncation. It deteriorates at worst polynomially with the external representation dimension. It does NOT prove a spin-independent lower for j tending to infinity. In the fundamental case d=2 the matrix is exactly
    R=[[1/4,3/4],[3/4,1/4]],
and the centered norm is 1/2, better than (2).

The statement also has a basis-independent operator form. On End(H_j) with Hilbert-Schmidt inner product let E_A and E_B be the orthogonal projections that erase off-diagonal matrix elements in the a and b bases respectively. Their common range consists only of scalar multiples of I: a centered element in both ranges would have norm preserved by R, contradicting (2). The matrix of their mutual projection between the two diagonal subspaces is R (or its transpose, according to direction). On the traceless space,
    ||E_A E_B|| <= sqrt(1-d^(-2)),
    (I-E_A)+(I-E_B) >= [1-sqrt(1-d^(-2))] I
                   >= (1/(2d^2)) I.                 (3)
For the sum inequality, the synthesis map from the direct sum of the two centered diagonal subspaces to their Hilbert-Schmidt ambient space has norm squared <=1+r, r=||E_A E_B||; subtract the projection sum from 2I. This is the elementary two-projection inequality already used in BP-03. In a one-dimensional Abelian representation there is no internal traceless intertwiner space and no such nontrivial recoupling mixing mechanism.

Equations (2)-(3) concern dephasing (conditional expectation on the operator algebra in different bases), not the coherent recoupling U on amplitudes, which is unitary and has norm one. The distinction is essential. The actual Wilson spin-foam contraction has not been shown to implement E_A or E_B, let alone to dominate their Dirichlet form after normalization by the true vacuum.

## 4. A phase-invariant obstruction to positive scalar string recoupling

For equal spin j let n=2j, d=n+1, and use the real invariant matrix J of the singlet, with J_(a,n-a)=(-1)^a for a=0,...,n, zero otherwise. Then JJ^T=I and J^T=(-1)^n J. Define the three unit pair-singlet tensors
    A_(a,b,c,e)=J_ab J_ce/d,
    B_(a,b,c,e)=J_ac J_be/d,
    C_(a,b,c,e)=J_ae J_bc/d.
Direct contraction using J orthogonality gives
    <A,B>=1/d,   <B,C>=1/d,   <C,A>=(-1)^n/d.
The cyclic overlap (equivalently the trace of the product of the three rank-one projectors) is
    Tr(P_A P_B P_C)=(-1)^n/d^3.                       (4)
It is invariant under independent phases of A,B,C. For half-odd-integer spin this number is negative; for j=1/2 it is -1/8. In particular no choices of phases make all three pairwise singlet overlaps nonnegative real. This is a local coherent sign obstruction in these prescribed pairing channels. It does NOT establish that every spin-foam representation has unavoidable sign problems in all possible bases/regroupings. Nor is the trace of this isolated product asserted to be the full amplitude of a Wilson lattice configuration. Positivity of the whole Wilson integral is entirely compatible with (4).

The known literature on signs in non-Abelian spin-foam amplitudes already rules out naive blanket positivity; see the discussion in Positivity of relativistic spin network evaluations, Adv. Theor. Math. Phys. 6 (2002), 827–844, indexed concluding excerpt inspected. Our local cyclic calculation is an elementary diagnostic of why replacing recoupling amplitudes by their squares is a different dynamics. No novelty is claimed for the singlet tensor identity.

## 5. SSC continuation and acceptance conditions

SSC-01 representation interface: recorded, relying on established duality and existing project modules. SSC-02 local neutral equal-spin recoupling: quantitative contraction (2)-(3) and sign test (4) proved. Neither is a new numbered continuum gate. SSC-03 must establish an actual Wilson transfer comparison or controlled coherent resummation in which a nontrivial recoupling contraction survives. A candidate would be a relative quadratic-form comparison to a sum or bounded product of intertwiner dephasings, on the full vacuum complement, with verified treatment of amplitudes and signs, unequal incident spins, representation tails, vacuum normalization and spatially overlapping contractions. Such a comparison is NOT available here. Local recoupling cannot cover states encoded in edge labels alone or modes outside the equal-spin four-leg sector without additional argument. SSC-04 sign control and SSC-05 effective tension are open, as are SSC-06 full physical spectrum and SSC-07 continuum limit. BP-03 remains open. Do not equate confinement/string tension of external charges with the neutral mass gap.

Prior art and originality: character duality, Peter-Weyl, Wigner recoupling and singlet overlaps are known. The candidate incremental estimate is the explicit all-channel polynomial contraction (2)-(3) as a local SSC diagnostic and its explicit coherent-sign limitation, not a claim of a novel SU(2) recoupling theorem or new string dual. No exhaustive novelty search or independent correctness review.

Diagnostics actually executed in a local Python environment (fractions, SymPy, NumPy): 2869 exact rational recoupling entries for dimensions d=2..20; 209 exact row/column and zero-spin-row checks; 2869 exact entries of the rank-one lower for R^*R; 203 independent SymPy Wigner-6j comparisons for d=2..8; 19 exact singlet sign-cycle checks; 19 numerical SVD checks of (2). All passed. These checks cover isolated representation algebra, NOT a Wilson spin-foam sum, actual transfer spectral calculation or the full repository suite. Optional reproduction script ssc-recoupling-check.py requires numpy and sympy; no changes to the existing runner. Archive this candidate increment and its limitations in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
