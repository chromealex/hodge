# Stage 07 — arbitrary-cutoff theta-graph spectral enclosure

Scope: same isolated open two-plaquette graph as Stage 06, with path lengths 1,3,3. No external field, no thermodynamic limit. This extends the finite-block calculation to every label triple below a chosen cutoff (implemented 1<=N<=5), rigorously bounds the infinite complement, and encloses the finite compressed spectrum using integer inertia. It is not a new continuum theorem, nor a novelty claim.

## 1. Complete orthogonal polynomial basis at a cutoff

Use A,B,C from Stage 06. A monomial m_(i,j,k)=A^i B^j C^k, with i,j,k nonnegative, has maximal possible path labels (a,b,c)=(i+j,i+k,j+k) because each factor uses a fundamental representation along its two paths. Products of fundamental matrix coefficients only contain irreps with labels <= the number of factors, and the same parity. Conversely every admissible triple (triangle inequalities, even sum) has the unique nonnegative inverse i=(a+b-c)/2, j=(a+c-b)/2, k=(b+c-a)/2. Each admissible sector has dimension one by Stage 05 and degree-two path constraints (Stage 06). All triples with max(a,b,c)<=N are enumerated exactly by i,j,k; no invariant sectors in the cutoff are dropped.

The monomials are linearly independent in L^2 of Haar: the joint law of A,B,C in Stage 06 has support with nonempty interior in R^3 (take A,B in (-1,1) and the imaginary-direction dot product in (-1,1)). Every nonzero polynomial is nonzero somewhere in this open set and hence has positive L^2 norm. All lower possible label triples are componentwise <= the maximum, and if different, their sum of labels is strictly smaller. They therefore appear earlier in the order of total monomial degree. Inductively, if the top projection of a monomial vanished, it would be in the span of earlier monomials (which by induction span their sectors), contradicting linear independence. Subtracting projections on earlier monomials leaves a nonzero vector precisely in the top sector. Different sectors of the same degree are orthogonal; their order is immaterial.

The code uses exact Gram–Schmidt with rational moments from Stage 06; the unnormalized polynomial for each sector has leading monomial coefficient one. Its norm is positive and rational. In particular the sector (2,1,1) reproduces D=AB-C/4 of Stage 06 with norm squared 3/64. Each polynomial is an eigenfunction of the normalized kinetic operator L with eigenvalue d_(a,b,c)=r_a r_b^3 r_c^3, where r_n=I_(n+1)(beta)/I_1(beta).

## 2. Sharp omitted kinetic bound

Let F_N be the complete sum of sectors with all three labels <=N. Since L preserves those sectors, the omitted norm is the supremum of d_(a,b,c) outside the cutoff. It is attained on the following finite set, not just approximately captured by finite enumeration. Put m=N+1. If a=i+j>=m, reduce i,j to nonnegative i',j' with sum m and each no larger than before, and put k'=0. The resulting triple (m,i',j') is componentwise dominated by the original. Monotonicity of r_n then bounds the original eigenvalue by the reduced eigenvalue. The same argument for b or c gives the boundary triples (i,m,m-i) and (i,m-i,m), for 0<=i<=m. Each is admissible and outside the cutoff. Hence exactly
    tau_N = max_{0<=i<=m} max(d_(m,i,m-i), d_(i,m,m-i), d_(i,m-i,m)).
Its computed upper enclosure uses the positive-series rational Bessel intervals of Stage 04/06. This bounds every omitted state at every label; there is no assumption of a finite-dimensional physical Hilbert space.

## 3. Full compression and rigorous eigenvalue enclosure

The full Wilson transfer has the same nonzero spectrum as the positive operator S=L^(1/2) exp(beta(A+B)) L^(1/2). For the polynomial basis f_i with norm squared g_i, the orthonormal-basis compression has entries sqrt(d_i d_j/(g_i g_j)) E[f_i f_j exp(beta(A+B))]. We compute Haar moments as in Stage 06, including the exponential Taylor tail. Signed polynomial coefficients use outward interval arithmetic. Raw moments are rounded outward to a dyadic grid with bits+40 fractional bits to avoid uncontrolled rational denominator growth. Square root intervals are obtained by integer square roots and outward rounding. Final matrix intervals are expressed in units of 2^-bits. The exact integer midpoint matrix H and row-wise worst-case absolute error e satisfy
    ||S_F - H/2^bits|| <= e/2^bits
by the symmetric maximum absolute row-sum bound. No numerical eigensolver is used as evidence.

For integer t, the number of eigenvalues of H strictly greater than t equals the positive inertia of H-tI by Sylvester's law. Symmetric fraction-free elimination computes this inertia by congruence: with nonzero pivot p and preceding pivot p_prev (initially 1), the trailing Bareiss update is (p A_ij - A_ik A_kj)/p_prev. At each step the true Schur complement is represented by the stored matrix divided by p_prev, so the sign contribution is sign(p/p_prev). Divisibility is the fraction-free determinant identity; code also checks every division exactly. A simultaneous row/column permutation selects a nonzero diagonal pivot. If all diagonals vanish but an off-diagonal element is nonzero, replace a basis vector e_i by e_i+e_j, an invertible integral congruence yielding a nonzero diagonal. A zero remaining matrix contributes no positive eigenvalues. These transformations operate only on the trailing subspace and preserve inertia; fraction-free divisibility continues to hold because the same integral congruence may be applied to the uneliminated coordinates of the original matrix.

Using integer row-sum bounds to bracket the spectrum, bisect the threshold t to adjacent integers for eigenvalues 0 and 1 (descending, counting multiplicity). The lower endpoint is strictly below the eigenvalue and the upper endpoint at least it; equality at an integer is handled by the strictly-positive count. Weyl's eigenvalue perturbation inequality then subtracts/adds the interval norm error. The ground lower bound can additionally use the constant trial vector. All steps are integer/rational arithmetic, not float estimates.

## 4. Stronger infinite-complement estimate using positivity

Let X=P_F S P_F and Y=(I-P_F) S (I-P_F). The latter has norm <= exp(2 beta) tau_N, since multiplication by exp(beta(A+B)) has norm <=exp(2 beta) and L commutes with P_F. The old Stage 06 estimate added a crude cross-block norm. Instead, since S>=0, its sesquilinear form satisfies Cauchy–Schwarz:
    |<x,S y>| <= sqrt(<x,S x><y,S y>).
Restrict x in F to the orthogonal complement of a top eigenvector of X; let y in F^perp. Then
    <x+y,S(x+y)> <= (sqrt(lambda_1(X))||x|| + sqrt(||Y||)||y||)^2
                  <= (lambda_1(X)+||Y||)(||x||^2+||y||^2).
The last step is the ordinary two-dimensional Cauchy–Schwarz inequality. This is a codimension-one subspace of the full space. By min-max,
    lambda_1(S) <= lambda_1(X)+exp(2 beta) tau_N,
    lambda_0(S) >= lambda_0(X).
The interval enclosure from section 3 and the exact rational exponential upper bound give a spectral ratio upper witness R. R<1 certifies a Delta >= -log R >= 1-R on this isolated graph. The exact reported rational gap is 1-R; a decimal logarithm is for presentation only. This argument controls the infinite complement of the full interacting operator, not just the spectrum of a truncated matrix.

At fixed beta and fixed graph, tau_N tends to zero by the factorial bound for r_n. The implementation is bounded in N, Taylor order and precision; a failed witness is not evidence of gap closure. The existence of a strictly positive finite-volume transfer gap was already established at Stage 01; the goal here is tighter, computable spectral certificates.

## 5. Boundaries and continuum limitations

This result is still for the isolated two-face theta graph. It does not bound conditional block distributions with exterior gauge fields or prove that gluing blocks preserves the gap. It does not extend the volume-uniform Stage 03 strong-coupling interval. Finite-block positivity at larger beta is not a resolution of the weak-coupling continuum problem. The next step is explicit arbitrary boundary dependence and overlapping-block comparison. No independent proof review or Lean formalization has been performed.

References: PROOF-04.md (Bessel monotonicity, kinetic representation), PROOF-05.md (fusion), PROOF-06.md (two-plaquette Haar moments and transfer equivalence), standard Sylvester inertia, min-max and Weyl perturbation principles.
