# Stage 228 — reflection-positive finite-rank reference by temporal-star integration

Baseline 4e8d883e5ba4566dee2b7301f6d2492b9f2691ea. Actual untwisted SU(2) Wilson theory on a finite periodic spatial three-torus of even extents >=4, at any beta>=0. This is a different temporal-link elimination from the spatial-link decimation of Stages226–227. Construct a FIXED positive finite-rank reference transfer, with a normalized all-level spectral error controlled independently of the vacuum and of temporal circumference. This addresses a specific missing reference-transfer property in Stage227, not its missing independent collective contraction. No physical scale, mass gap or continuum theorem is claimed. Independent analytic review required.

## 1. Bipartite temporal-star factorization

Write V_s for the number of spatial vertices, E=3 V_s for the number of positive spatial edges, and w(U)>0 for the usual Wilson spatial half-action weight. On raw spatial-link space X=(SU(2))^E with normalized Haar, use the Stage27 physical kernel
    K(U,V)=w(U)w(V) int_G prod_e exp(beta U_e dot (g.V)_e) dg.
Here G=SU(2)^(V_s), and (g.V)_e=g_x V_e g_y^-1 for e=(x,y); a harmless common kinetic normalization is omitted from both exact and reference transfers. The temporal vertex gauges in this integral correspond to the actual temporal links on one bond of the restored Wilson path (Stage35).

Color the spatial vertices by the parity of the sum of their coordinates. Even periods make every spatial edge join opposite colors, also across the seams. The m=V_s/2 even vertices therefore give a partition of ALL E edges into stars of six edges incident to an even vertex. Every temporal plaquette has exactly one selected temporal edge. At fixed odd vertex gauges the even vertex integrals are independent. For an even vertex x the six temporal traces are linear in the unit quaternion g_x, with six unit ambient coefficients, since inversion on SU(2) is linear conjugation in R^4 and the other factors have unit norm. Write H_x for their sum, h_x=|H_x|<=6. Integrating g_x gives exactly z(beta h_x), with z(t)=int exp(t q0) dHaar and z(0)=1. Thus
    K(U,V)=w(U)w(V) int_(odd gauges) prod_(even x) z(beta h_x) dg_odd.       (1)
The half weights contain every original spatial plaquette. This is the full physical kernel, not an effective straight-path transfer on a reduced spatial orbit space. In particular no spatial state or center sector is dropped by (1).

## 2. Positive polynomial weight and its uniform pointwise error

For integer M>=0 put
    z_M(t)=sum_(k=0)^M (t^2/4)^k/[k!(k+1)!].
The exact even series of z follows by integrating the scalar Haar density as in Stage227. Let K_M be (1) with z_M in place of z. All terms are nonnegative for real t and z_M>=1. Put n=2M+1. Since z_M is also the Haar integral of the exponential Taylor series through degree 2M, and |t q0|<=6 beta,
    0<=z(t)-z_M(t)<=sum_(j>=n) (6 beta)^j/j!.
For n>=max(1,72 beta), the factorial lower n!>=(n/e)^n (from sum log j >= int_1^n log x dx), and e<3, give (6 beta)^n/n!<=4^-n. Subsequent successive ratios are <=1/2. Hence the error is <=2*4^-n<=2^-n. At beta=0 all formulas are exact. Since z(t)>=1, this also proves
    (1-2^-n) z(t)<=z_M(t)<=z(t).
Choose 0<epsilon<1 and n=2M+1>=max(1,72 beta,log_2(m/epsilon)).
Multiplication, the elementary inequality (1-u)^m>=1-mu, and integration of the remaining positive factors give the ALL-field bound
    (1-epsilon) K(U,V)<=K_M(U,V)<=K(U,V).                 (2)
No high-field exceptional sets or assumptions about typical staples enter. For spatial sizes of order L, beta=O(log L) and epsilon=L^-p with any fixed p>0, the sufficient degree 2M is O(log L). This is an approximation of the positive WEIGHT, not Stage227's logarithmic potential; no claim that its logarithm is a low-degree polynomial is made.

## 3. Proof of positivity, finite rank and exact physical symmetries

Pointwise positive kernels need not be positive operators. We prove the stronger operator property explicitly. Before temporal gauge integration define
    b_x(U,V)=sum_(e incident to even x) U_e dot V_e,
    f_M(s)=sum_(k=0)^M (beta s)^(2k)/(2k)!,
    k_M_raw(U,V)=w(U)w(V) prod_(even x) f_M(b_x(U,V)).
For each x, b_x is the Euclidean scalar product of two 24-component vectors of the six link quaternions. Every integer power b_x^j is a positive semidefinite kernel: it is the scalar product of the j-fold tensor powers of these vectors. Products of such kernels are tensor-product feature kernels; their sums with nonnegative coefficients are positive semidefinite. Multiplication by the real positive w on both arguments preserves this property. Thus k_M_raw defines a positive selfadjoint finite-rank operator S_M.

The exact raw kernel is w(U)w(V) prod_x exp(beta b_x). Subtracting the truncated product leaves a convergent expansion with nonnegative coefficients in products of powers of b_x, since all retained monomials are a subset of the full exponential series. Each omitted monomial is a positive kernel in the operator sense (its values may have either sign for odd powers). Uniform absolute convergence on the compact field product implies convergence in operator norm. Hence 0<=S_M<=S_exact as quadratic forms. Both kernels are invariant under simultaneous vertex gauges (left/right actions are orthogonal on each quaternion), so both operators commute with the orthogonal Haar gauge projection Pi.

Now apply Pi in the second kernel variable. At fixed odd gauges, integrating an even g_x sends b_x to H_x dot g_x. The even Haar moments give int f_M(H_x dot q)dq=z_M(beta |H_x|), since int q0^(2k)=(2k)!/[4^k k!(k+1)!]. Therefore the projected kernel is precisely K_M defined above. Its physical restriction T_M is positive selfadjoint, and
    0<=T_M<=T                                                 (3)
on the FULL physical Hilbert space, with T the actual transfer. The projected kernel is separately gauge invariant, symmetric, continuous and strictly positive (the integrand is >=1 and w>0). Thus it has a simple positive top eigenvalue and a strictly positive vacuum by the same compact positivity argument as Stage27. Center seam flips acting simultaneously on U,V preserve every b_x and w, so all physical center sectors remain reducing subspaces. No comparison assumes a neutral-sector gap or removes neutral excitations.

The feature dimension is finite. A polynomial in a 24-vector of degree at most 2M has at most binom(2M+24,24) monomial features. Because the even stars partition the spatial edges, the raw kernel has rank at most
    R_M=binom(2M+24,24)^m.
Multiplication by w and gauge projection cannot increase rank. This bound is enormous at large spatial volume; it is not an efficient diagonalization algorithm and does not provide a useful thermodynamic dimension bound. But T_M is a single fixed transfer for the chosen beta,L,M, independent of temporal circumference. Its cyclic positive kernels define a reference path with the usual ground-state transform and transfer reflection positivity (positive transfer); we do not claim a positive transfer for the Stage227 log-polynomial approximation.

## 4. All-level normalized spectral control without comparing vacuum wavefunctions

Let lambda_0=||T||>0 and let lambda_j (j>=0) be the ordered physical eigenvalues with multiplicity. Let lambda_(M,j) be the corresponding ordered reference eigenvalues, extended by zeros beyond its rank. By (3), the difference T-T_M is positive semidefinite. By (2) its kernel is nonnegative pointwise and bounded by epsilon K. For a physical L2 function f,
    0<=<f,(T-T_M) f>
      <= epsilon <|f|,T |f|> <= epsilon lambda_0 ||f||^2.
The modulus is again gauge invariant. The same proof holds for complex f using absolute values. Thus
    0<=T-T_M<=epsilon lambda_0 I.
In particular min-max gives simultaneously, including the vacuum,
    max(0,lambda_j-epsilon lambda_0)<=lambda_(M,j)<=lambda_j.
These inequalities also apply on each center sector separately, still with the full lambda_0 normalization. With r_j=lambda_j/lambda_0 and r_(M,j)=lambda_(M,j)/lambda_(M,0), use lambda_(M,0) in [(1-epsilon)lambda_0,lambda_0] to obtain
    max(0,r_j-epsilon)<=r_(M,j)<=min(1,r_j/(1-epsilon)).      (4)
Consequently |r_j-r_(M,j)|<=epsilon/(1-epsilon) for every j. In particular for integer B>=1,
    |r_j^B-r_(M,j)^B|<=B epsilon/(1-epsilon).                 (5)
This controls normalized eigenvalues (not eigenvectors or common-vacuum stationary densities) and uses no lower bound on the unknown gap. At fixed physical time represented by B polynomial in L, taking epsilon=L^-p with p large enough gives vanishing all-level blocked spectral errors at degree O(log L) when beta=O(log L). The statement is conditional only as to identifying this B and beta sequence with an actual physical scale, which remains open.

The reference ground-state transform has maximal correlation at separation B equal to r_(M,1)^B, because it is a reversible positive Markov contraction unitarily equivalent to (T_M/lambda_(M,0))^B. If an independent bound r_(M,1)^B<=q<1 were available, (5) with B epsilon/(1-epsilon)<1-q would imply an actual physical bound on r_1^B. Conversely an actual sequence r_1^B->1 and vanishing error forces reference contraction to degenerate as well. This is a spectral bridge for the full spatial state space; the fixed transfer does not require the stationary path approximation of Stage227 with a degree growing with temporal circumference. It is not a demonstration of the hypothesized reference contraction.

## 5. Handoff and next acceptance test

The new result is a different exact temporal-star integration and a positive finite-rank reference with volume-controlled approximation, an exact proof of operator positivity after gauge projection, and a normalized spectral comparison for every level. Earlier Stage24 used individual representation cutoffs; the present group polynomial construction instead gives an all-field relative bound on the physical bond kernel and a positive finite-rank approximation by partitioning all temporal plaquettes. Stage227's Chebyshev log action and Stage218's genuinely reduced spatial-temporal observations are separate constructions. No assertion of their automatic equivalence or of a spatial RG contraction.

The essential remaining estimate is still an independent collective contraction at bounded physical time. Finiteness of rank, positivity, and small kernel approximation error do not imply a cutoff-uniform gap; the finite-rank reference retains a number of modes growing rapidly with spatial volume. Do not iterate polynomial-degree refinements as progress on the mass-gap gate. A meaningful continuation must exploit additional structure of the physical reference or a genuinely different collective mechanism to establish a uniform bound, or explicitly rule it out. No numerical evaluation of T_M, Wilson spectrum, or full tests was performed. No independent proof verification, novelty claim or Millennium solution. All six global continuum gates remain open.
