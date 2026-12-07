# Stage 12 — singular spin-foam contractions and forest gluing

Scope: pure SU(2) Wilson Euclidean lattice, centered plaquette polymer activity of Stage 10. The implementation uses finite distinct elementary face subsets of the infinite unit grid Z^4 (not wrapping tori). The arguments apply to finite cell complexes with distinct boundary links per face and the same incidence hypotheses. Real beta>0. These are exact local polymer bounds, including singular face sets; no new global KP interval or physical transfer gap is claimed. No novelty or Lean verification claim.

## 1. Edge selection rules

Use the uniformly absolutely convergent character expansion from Stage 04/10:
    f_p = sum_{n>=1} d_n r_n chi_n(U_p),
    d_n=n+1, r_n=I_(n+1)(beta)/I_1(beta)>0.
For a fixed label assignment to faces, the integrand is a product of characters of face holonomies. Expand each trace in matrix entries. At a link e incident to k faces, Haar integration of the tensor product of its k representation matrices (with inverses where oriented negatively) projects onto invariant tensors in the tensor product of the representations or their duals. All SU(2) irreps are self-dual. A necessary condition for a nonzero integral is that the sum of incident labels is even and twice the largest label is no larger than their sum.

For completeness, the SU(2) Clebsch–Gordan rule of Stage 05 implies that tensoring labels n_1,...,n_k produces all labels of the parity of their sum between a minimal label and the sum, in steps of two. The minimum equals max(2 max(n_i)-sum(n_i), sum(n_i) mod 2): this follows inductively by taking the union of the consecutive step-two intervals [|a-n_k|,a+n_k] as a ranges over the preceding step-two interval. If n_k lies within that preceding interval up to parity, the minimum is 0 or 1; if below/above it, the minimum is the endpoint distance. Thus a singlet exists exactly under the stated parity and polygon inequalities. At degree one it never exists for n>=1; at degree two it requires equal labels. The rules are local necessary conditions on a fixed face-label assignment; satisfying every rule does not imply the complete contracted amplitude is nonzero.

## 2. Degree-two components and Schur-tree contraction

Build a multigraph with a vertex for each selected face and an adjacency edge for each lattice link incident to exactly two selected faces. Components of this graph must carry a single common label n. Let their numbers of faces be m_1,...,m_c. For each component choose a spanning tree, including no edges outside it. Such a tree has m_j-1 distinct lattice links. These links occur in exactly two faces in the entire support, hence they never occur in a different component.

For a fixed permitted assignment, integrate only those tree links first. At every step, a tree edge merges two previously distinct contracted groups; otherwise its addition would make a cycle in the spanning tree. The two traces containing that link can be cyclically rotated, and either trace can be reversed if necessary since SU(2) characters satisfy chi_n(V^-1)=chi_n(V). The relevant identity is
    integral chi_n(A U) chi_n(U^-1 B) dU = chi_n(AB)/d_n,
by matrix-element Schur orthogonality. Other variables are kept fixed. Every merged group now has a single trace of the concatenated oriented word, with the integrated variable removed. One can retain the formal words without simplifying repeated remaining edges. A later tree link still occurs exactly once in each of two distinct traces. Thus a component of m_j faces yields a factor d_n^(-(m_j-1)) times one trace. All other link integrations can now be bounded by absolute value, using |chi_n|<=d_n and normalized Haar. Restoring the original face coefficients (d_n r_n)^m_j yields the bound d_n^2 r_n^m_j per component, rather than d_n^(2m_j) r_n^m_j from the independent facewise sup norm.

Consequently for a general support gamma with no singleton links,
    |z_gamma| <= sum over compatible n_1,...,n_c>=1 of product_j (n_j+1)^2 r_(n_j)^m_j.
Compatibility refers to the fusion inequalities at links of degree >=3, with repeated component labels included according to their actual incidence multiplicity. This is an upper bound, not an equality or a positivity assertion. It includes surfaces with non-manifold vertices and branching edges. In particular for one degree-two component the bound is the sphere-like sum sum_n d_n^2 r_n^F, without any orientability or Euler-characteristic assumption. In the special case of a checked spherical surface the bound equals its exact activity (Stage 10).

## 3. Exact representation truncation

For rational beta, the Stage 04/06 Bessel series gives exact upper intervals for every retained r_n, n<=N. For each group of size m, use
    W_m(n)=d_n^2 r_n^m,
    r_n <= (beta/2)^n/(n+1)!.
The first omitted majorant at n=N+1 is d_n^2 [x^n/(n+1)!]^m, x=beta/2. Successive ratios of this majorant are ((n+2)/(n+1))^2 [x/(n+2)]^m, decreasing for n>=1. If the first ratio is <1, the geometric remainder bounds the entire omitted sum. Denote the retained upper sum S_m and the tail upper T_m. The sum of all terms where at least one group label exceeds N is bounded by
    product_j(S_j+T_j) - product_j S_j.
This follows by expanding the products and retaining all nonempty subsets of tail factors; monotonicity of the resulting positive polynomial in the actual finite and tail sums justifies using their upper bounds. It is not a subtraction of upper bounds on arbitrary quantities.

When N^c is within an explicit enumeration budget, the code checks every retained assignment by the branch fusion inequalities and sums only allowed majorant terms. Otherwise it uses the full product of retained upper sums, with no silent dropping of terms. Add the above tail. Also compute the independent-face sup norm bound [sum_n d_n^2 r_n]^F by the same upper intervals, and take the smaller valid bound. All arithmetic is rational BigInt, with strict geometric-tail checks. The code reports an exact zero only for the proven singleton cancellation, not for failed truncation or fusion enumeration with an omitted tail. There is no bound here on the count of all large compatible supports sufficient to improve the Stage 10 KP criterion.

## 4. Forest-separator factorization, even with branching edges

Let a finite distinct face set be partitioned into two nonempty subsets A and B. Let S be the common lattice links occurring in both sets. Suppose the unoriented graph formed by those shared links is a forest. Write the activity as integral F_A(U_A) F_B(U_B) over their link variables, with F_A=product of centered plaquette factors. Integrate the private links of each side first, obtaining functions g_A(U_S), g_B(U_S). Each function is invariant under the full vertex gauge action on the shared links: apply the same gauge transformation to all links of that side, use gauge invariance of each factor and Haar invariance of the integrated variables. The gauge group acts transitively on forest link assignments, by choosing a root in each tree and recursively gauging every link to identity. Hence g_A and g_B are constant, equal respectively to the individual integrated activities. Therefore
    z_(A union B) = z_A z_B.
This proof does not depend on signs or on beta being small; it applies whenever the centered factors are well-defined. It is stronger than disjoint-link factorization; the two subsets may share one or several edges, as long as their common edge graph is acyclic. A common closed cycle cannot be gauged away this way, so this argument does not assert factorization there.

For a partition into multiple subsets, it suffices to find a sequence peeling off one subset at a time whose intersection with the remaining links is a forest. The algorithm checks a supplied partition and repeatedly finds such a subset, using union-find on common edge endpoints; if it gets stuck it reports no certificate for that partition. It does not assert nonfactorization. In the case where every part is a connected orientable closed surface with valid vertex links, Stage 10 gives a positive activity for each part; multiply its exact interval bounds to enclose the total activity. General face subsets can satisfy the abstract factorization even when the code cannot evaluate each part; the numerical factorizedActivity function requires checked closed surfaces.

Example: two distinct elementary cubes in the (0,1,2) coordinate subspace, with bases (0,0,0,0) and (0,-1,-1,0). Their surfaces intersect in exactly one edge, with four incident faces on that edge. The 12-face union is not a manifold surface, but it has two six-face degree-two components, and
    z_double_cube = [sum_(n>=1) d_n^2 r_n^6]^2.
Both the general component bound and the factorized interval independently recover the same upper bound for this example. This is a genuine singular polymer, not the disjoint product of compatible polymers in the hard-core partition (the two supports share a link and are incompatible as separate polymers).

## 5. Relation to mass gap and next stage

The new results control specified singular supports and may help organize improved polymer counting and renormalization. They do NOT automatically imply that summing over arbitrary supports converges at larger beta, nor that physical correlation bounds improve. In particular high-incidence regions can have many degree-two components of size one; a uniform combinatorial/activity estimate is still required. Stage 09's certified full-transfer strong-coupling interval and Stage 11's marked KP bound are unchanged. The continuum trajectory beta(a)->infinity remains inaccessible by these bounds.

Next: define a genuine gauge-covariant blocking map and show what effective interactions it generates, with quantitative control of the discarded representations and volume dependence. No claim that exact blocking closes on the Wilson single-plaquette action. All derivations require independent mathematical review and formal verification.

References: Stage 04 PROOF-04.md (character coefficients and Schur orthogonality); Stage 05 PROOF-05.md (fusion); Stage 10 PROOF-10.md (centered polymer identity and manifold activities); Stage 11 PROOF-11.md (marked correlation bridge).
