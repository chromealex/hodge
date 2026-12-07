# Stage 05 — SU(2) spin networks, exact vertex projectors and local selection rules

Scope: fixed finite loop-free oriented multigraph (parallel edges allowed), same pure SU(2) as Stage 04. Labels n=2j are nonnegative integers. Standard Peter–Weyl and finite-dimensional SU(2) representation theory are mathematical dependencies. This is a construction of physical representation sectors and local selection rules, not an interacting spectral gap theorem. No novelty or Lean verification claim.

## 1. Exact fusion and physical-sector dimension

Write V_n=Sym^n(C^2), dimension n+1. The SU(2) Clebsch–Gordan rule is
    V_a tensor V_b = direct sum of V_c, c=|a-b|, |a-b|+2, ..., a+b.
Starting with multiplicity m_0(0)=1 and fusing one leg at a time gives exact nonnegative integer multiplicities. In particular d_v=m_final(0) is the invariant dimension at a vertex. Incoming and outgoing legs may be treated as V_n rather than its dual for dimension counting, since each SU(2) irrep is self-dual. This replacement is an intertwining identification, not an identification of all oriented matrix entries.

For fixed edge labels n_e the Peter–Weyl sector is the tensor product of V_(n_e) tensor V_(n_e)^* over edges. Regroup its endpoint factors by vertices. The vertex gauge groups act independently on the corresponding factors; integrating each group gives the tensor product of their invariant projectors. Therefore the exact physical dimension of the sector is product_v d_v, with isolated vertices contributing 1. Different edge-label sectors are orthogonal. Cutting off n_e<=N and summing these products counts the dimension of that physical truncated space. The enumeration is exponential and intentionally bounded; it is not a scalable solver.

Examples: two legs have a singlet iff their labels agree. Four fundamental legs have two singlets; six have five; eight have fourteen. For 2m fundamental legs the number is binomial(2m,m)-binomial(2m,m-1), the Catalan number, by subtracting weight-two multiplicity from weight-zero multiplicity. Parity alone is insufficient: labels (1,1,1,5) have even sum but no singlet. For four parallel fundamental edges between two vertices, each vertex has dimension 2 and the physical sector has dimension 4.

## 2. Exact orthogonal Haar projector without irrational Clebsch–Gordan coefficients

Use the polynomial model for V_n with basis x^(n-k)y^k, k=0,...,n. Choose the invariant Hermitian metric induced from the symmetric tensors of C^2, so the squared norm of this monomial is 1/binomial(n,k). Indeed the symmetric average of the corresponding n-factor elementary tensor contains binomial(n,k) orthogonal words, each with coefficient 1/binomial(n,k). The monomials are orthogonal. On a tensor product the metric G is the product of these diagonal weights.

With H=x partial_x-y partial_y and E=x partial_y, a tensor monomial k=(k_1,...,k_d) has H-weight sum n_i-2 sum k_i. On weight zero, E raises the weight by two, taking k_i to k_i-1 with coefficient k_i and summing over legs. All matrix entries of E are integers. Odd total n gives no weight-zero space and hence a zero invariant projector.

In each nontrivial even-label irrep V_{2m} with m>0 the weight-zero vector is mapped nontrivially by E to weight two; odd-label irreps have no weight-zero vector. In V_0, E vanishes. By direct-sum decomposition, the kernel of E restricted to weight zero is exactly the invariant subspace. Thus solve the rational homogeneous system E B=0 by row reduction to obtain columns of a basis B of all singlets. This also covers zero legs (one trivial vector) and zero singlet dimension.

The Haar average of the unitary representation is the unique orthogonal projector onto invariants. It annihilates all nonzero-weight spaces (which are orthogonal to the invariant subspace), and its weight-zero matrix is
    P = B (B^T G B)^(-1) B^T G.
All entries are rational. G is positive diagonal, B has full column rank, and the Gram matrix is positive definite. The formula gives P^2=P, P^T G=G P, E P=0 and trace P=dim ker E. The code uses real rational matrices, extended complex-linearly. In an orthonormal basis the entries may instead contain square roots; this is why the nonorthonormal polynomial basis is used. To obtain an oriented spin-network tensor one must also apply the specific self-duality map V_n^* -> V_n at dual legs (not yet implemented).

The code returns only the weight-zero block, its basis, metric and raising matrix; all other weights project to zero. A 128-vector per weight-space budget limits the exact rational elimination. The algorithm is not a general full tensor-space matrix builder.

For example, the weight-zero basis of V_1 tensor V_1 is (x tensor y, y tensor x). Its singlet is their difference, and the projector is [[1,-1],[-1,1]]/2. In V_2 tensor V_2 the corresponding singlet vector in the weight-zero monomial basis is (1,-2,1), with metric diag(1,1/4,1). The latter projector is not symmetric in the Euclidean coordinate metric, but is G-self-adjoint.

## 3. Plaquette insertion: selection rules, not full matrix elements

Let C be a simple cycle with distinct edges (parallel-edge length-two cycles allowed), and let W_C=s(U_C)=chi_1(U_C)/2. Multiplying any matrix coefficient of an edge by a fundamental matrix coefficient decomposes by V_n tensor V_1=V_{n+1} plus V_{n-1} if n>0. The dual case obeys the same label rule. Therefore multiplication by W_C maps any fixed physical label sector into a direct sum of sectors with n'_e=n_e +/- 1 on C and n'_e=n_e outside C, restricted to nonnegative labels and positive physical sector dimension. This follows by expanding the loop trace in fundamental matrix coefficients and applying the edgewise tensor-product rule. Multiplication by the gauge-invariant loop commutes with vertex gauge transformations. The candidate list is a necessary support bound; some matrix elements can still vanish by recoupling. It is not a list of certified nonzero amplitudes.

On a graph consisting solely of a single cycle, the physical Hilbert space is the class functions of its holonomy: by gauge transformations along a spanning tree all but one edge become identity, and the remaining gauge group acts by conjugation. Product Haar integration makes the remaining holonomy Haar. The orthonormal basis is the characters chi_n. Here the exact loop multiplication operator is
    W_C chi_n = (chi_(n+1) + chi_(n-1))/2,
where chi_(-1)=0. Thus the exact matrix has off-diagonal entries 1/2 and zero diagonal. This is an exact interacting observable on a one-cycle graph only, not a plaquette insertion matrix on the full cubic lattice with overlapping cycles.

## 4. Kinetic truncation bound (paper result)

Let Q_N project onto edge labels <=N in the physical space, and L be the normalized kinetic transfer of Stage 04. Q_N commutes with L and the gauge projector. Any omitted sector has some n_e>=N+1, and all other eigenvalue factors are <=1. Stage 04's monotonicity r_n implies
    ||L - Q_N L Q_N|| <= r_(N+1).
This bound is independent of the graph volume for the normalized kinetic operator. Its character coefficient can be enclosed with Stage 04's rational certificate. No analogous uniform bound for the full interacting transfer w L w follows just by commuting Q_N through w: they generally do not commute. An absolute bound using ||w||^2 is exponentially volume-dependent. The next step is to control the exact oriented local matrix elements and tails of interaction insertions before trying to bound the interacting spectrum.

## 5. Status

The uniform strong-coupling bound from Stage 03 remains the best established full-transfer bound in this branch. The current result extends the exact algebraic infrastructure, not the allowed interval of beta for the full theory. The weak-coupling, infinite-volume and continuum gap remains open. Tests certify finite arithmetic and algebraic identities, not the continuum problem. No claim of novelty or independent review is made.

References: Stage 04 PROOF-04.md (Peter–Weyl and r_n); standard SU(2) Clebsch–Gordan and symmetric-power representation theory; Clay problem statement https://www.claymath.org/millennium/yang-mills-the-maths-gap/
