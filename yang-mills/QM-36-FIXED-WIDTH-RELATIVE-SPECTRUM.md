# QM-36 — arbitrary fixed-width invariant strip spectrum and width obstruction

Baseline 97adb2e6a3a139c645830d8d22532c9eb57d729b, 2026-12-10; mathematical predecessor QM-35 at 97adb2e6. Extend the actual special conditional coupled-strip model of QM-34/35 to arbitrary FIXED width m>=2. Derive its exact weak-coupling invariant-sector spectral limit and its subsequent large-width behavior. This is not a joint logarithmic-cutoff limit, a general tilted bridge comparison, or a full 4D physical mass-gap theorem.

## 1. Exact quotient transfer at finite beta

Use QM-34's m-strip geometry, with all temporal seam parameters equal to identity, and normalized Haar on each row quaternion. Let f_beta(g)=exp(beta Re g)/Z(beta), where Z is the one-link Haar partition function. The symmetric transfer on SU(2)^m has kernel
    M(q) product_i f_beta(q_i^-1 q'_i) M(q'),
    M(q)=exp[(beta/2) sum_(i=1)^(m-1) Re(q_i^-1 q_(i+1))].
It is compact, selfadjoint, positive semidefinite and strictly positive pointwise. It commutes with simultaneous left and right multiplication of the row. Its simple positive top eigenfunction is invariant by uniqueness.

Take first the common-left invariant subspace. Put h_1=I, h_i=q_1^-1 q_i for i>=2. The quotient measure is normalized product Haar on h_2,...,h_m, since q_i=q_1 h_i has unit Haar Jacobian. The quotient kernel, normalized by exp(-beta(m-1)), is exactly
    W_beta(h) W_beta(h') integral dg product_(i=1)^m f_beta(h_i^-1 g h'_i),
    W_beta(h)=exp[-(beta/2) sum_i (1-Re(h_i^-1 h_(i+1)))].
Common right invariance now means simultaneous conjugation of the h_i. All kernel operators and coordinate maps below respect this symmetry. No local gauge invariance of the full 4D system is identified with this smaller global row symmetry.

## 2. Fixed-width Hilbert-Schmidt limit on the quotient

For each i>=2 take h_i=exp(x_i/sqrt(beta)), x_i in R^3 with |x_i|<pi sqrt(beta); set x_1=0. Haar in these coordinates has density j_beta(x)=c beta^(-3/2)[sin(|x|/sqrt(beta))/(|x|/sqrt(beta))]^2, c=1/(2 pi^2). The chart omits a Haar-null point, and the multiplication by sqrt of the density gives a unitary map to ordinary L2 of the chart. Extend the dilated operator by zero to the fixed space L2(R^(3(m-1))). The omitted complement contributes only zero eigenvalues. All maps intertwine simultaneous quaternion conjugation with simultaneous SO(3) rotation on x.

At fixed x,y, set g=exp(w/sqrt(beta)). The compact Laplace limit for the one-link normalizer is Z(beta)~c exp(beta)(2 pi/beta)^(3/2), obtained from the same polar chart and 1-cos(theta)>=2 theta^2/pi^2. The first-order quaternion multiplication yields
    beta[1-Re(h_i^-1 g h'_i)] -> |w+y_i-x_i|^2/2,
    W_beta(h) -> exp[-sum_i |x_i-x_(i+1)|^2/4].
These limits hold at fixed x,y,w. For the g integral, after extracting the normalization powers, the factor for i=1 equals exp[-beta(1-Re g)] and supplies an integrable Gaussian bound in w by the cosine inequality; every other deficit factor is <=1. The scaled Haar density is bounded. Dominated convergence therefore applies to the g integral at fixed x,y. All constant powers of c and beta from the chart Jacobians and normalization cancel. Integrating the three-dimensional Gaussian in w gives the limit kernel in pinned coordinates:
    (2 pi)^(-3(m-1)/2) m^(-3/2) *
    exp[-(1/4) sum_i(|x_i-x_(i+1)|^2+|y_i-y_(i+1)|^2)
        -(1/2) sum_i |(x_i-y_i)-mean(x-y)|^2].
In the sums of differences of neighboring variables i=1,...,m-1; the last sum is i=1,...,m. The mean is over all m coordinates, including the first pinned zero.

For a separate global Hilbert-Schmidt domination, integrate the i=1 density in g and bound the other m-1 normalized densities by their supremum <=C beta^(3/2) (beta>=1, fixed universal C). The product of chart Jacobian square roots contributes at most c^(m-1) beta^(-3(m-1)/2). Moreover
    sum_i |h_i-h_(i+1)|^2 >= (1/m^2) sum_i |h_i-I|^2,
by telescoping each path from h_1 and Cauchy-Schwarz, with 1-Re(h_i^-1 h_(i+1))=|h_i-h_(i+1)|^2/2. For the principal chart |h_i-I|>=2|x_i|/(pi sqrt(beta)). Thus the absolute rescaled kernel is <=C_m exp[-c_m(|x|^2+|y|^2)] for positive constants depending on fixed m. This is square integrable, including the zero extension. Dominated convergence proves Hilbert-Schmidt and hence operator-norm convergence on the common-left invariant space, and on its reducing simultaneous-conjugation invariant subspace. No rate uniform in m is obtained; in particular this argument does not permit m growing like 1/a while beta grows only logarithmically.

## 3. Exact limiting normal modes and scalar sector

Map pinned x to z=x-mean(x) in the Euclidean mean-zero subspace of (R^3)^m, with its orthonormal Lebesgue measure. The Gram matrix of this linear map for one color in pinned coordinates is I-11^T/m, determinant 1/m, so its Jacobian in three colors is m^(-3/2). The unitary coordinate change cancels the prefactor m^(-3/2) in the preceding kernel. The resulting limit on the mean-zero space is
    (2 pi)^(-3(m-1)/2) exp[-|z-z'|^2/2
         -( <z,L z>+<z',L z'> )/4],
where L is the path-graph Laplacian acting separately on each color. Its nonzero eigenvalues are
    l_j=4 sin^2(pi j/(2m)), j=1,...,m-1.
For example normalized cosine vectors cos(pi j(i-1/2)/m), i=1,...,m, diagonalize the path Laplacian including the endpoint conditions. The constant mode is absent. Each of the m-1 modes has three colors.

For a scalar normal mode l>0 the Gaussian kernel is
    (2 pi)^(-1/2) exp[-(2+l)(u^2+v^2)/4 + uv].
Completing the square gives its positive Gaussian ground state, with eigenvalue sqrt(r_l) and Hermite eigenvalues sqrt(r_l) r_l^k, k>=0, where
    r_l=exp[-arcosh(1+l/2)]=(2+l-sqrt(l(l+4)))/2.
This follows from the Mehler formula (NIST DLMF 18.18.28). The product ground eigenvalue is product_j r_(l_j)^(3/2); every normalized eigenvalue is a product of the r_j raised to oscillator degrees in the corresponding modes and colors. Each oscillator degree space is invariant under simultaneous SO(3), because the oscillator frequencies are identical across the three colors of each mode.

In the fully invariant sector, the degree-one space is a direct sum of ordinary 3D vector representations and has no invariant vector. Any state orthogonal to the ground in the invariant sector has total oscillator degree at least two (the oscillator decomposition commutes with the rotation projection). Since 0<r_j<=r_1<1, its eigenvalue ratio is <=r_1^2. Equality is realized by the radial degree-two excitation of the first mode, (|z_1|^2-constant) times the product Gaussian ground state in normal-mode coordinates, with the constant chosen for orthogonality. This degree-two state is invariant, independent of the other modes except for their ground factors. Compact norm convergence and the min-max principle on the fixed invariant Hilbert space therefore give the exact fixed-m limit:
    lim_(beta->infinity) lambda_1/lambda_0 = r_1^2,
    lim_(beta->infinity) gamma_rel(m,beta)
       = 1-exp[-2 arcosh(2-cos(pi/m))].
This recovers QM-35 at m=2. The full common-left invariant (not necessarily conjugation invariant) space instead has first excitation ratio r_1. No assertion about the gap outside the common-left invariant sector is made.

## 4. Width behavior and the noncommuting-limit warning

Define the ordered-limit dimensionless scalar excitation E_m=2 arcosh(2-cos(pi/m)). Equivalently E_m=4 asinh(sin(pi/(2m))). Thus
    E_m <= 2 pi/m,
    E_m=2 pi/m + O(m^-3),
    gamma_m=1-exp(-E_m)=2 pi/m+O(m^-2).
The strictly positive fixed-width weak-coupling gap from QM-35 therefore does NOT stay positive uniformly in width in the iterated limit. If one formally assigns physical width W=ma and divides E_m by a, the Gaussian limiting excitation approaches 2 pi/W; increasing W sends this to zero. This last statement is about the explicit Gaussian limit only, not a simultaneous limit of the original Wilson strip at beta=O(log(1/a)). The product top eigenvalue also decays with width, so even an absolute operator-norm error would have to be compared with its shrinking scale before concluding a uniform ratio estimate. Our fixed-m dominated convergence provides no such relative error. Neither a uniform positive physical gap nor a physical massless limit for the original interacting strip or the full 4D theory has been established.

The next acceptance target is a genuinely joint-width interacting estimate, preferably on normalized transfer/conditional angles, rather than a further Gaussian spectrum calculation. The model in QM-34 remains a special frozen-exterior family with only global row rotations; no comparison covering arbitrary physical block fibres or all physical states is proved. No BP, IR, SSC or historical continuum gate closure.

## 5. Provenance and diagnostics

The Mehler diagonalization is classical; inspected NIST DLMF 18.18.28 (https://dlmf.nist.gov/18.18). Fourier path spectra, compact operator spectral convergence and Gaussian elimination are standard. Candidate technical contribution is the fixed-width Hilbert-Schmidt convergence of the exact coupled Wilson conditional quotient transfer, the invariant scalar degree-two spectral limit and its width obstruction. No exhaustive prior-art audit or independent review, no scientific novelty claim.

Executed deterministic JS controls: 3068 path-mode eigenvector/mean/Mehler-ratio and width arithmetic assertions over m=2,3,4,5,8,16,32,64,128,256,512 (including the m=2 identity and energy upper), plus 600 scalar completion-of-square identities over six widths. 3668 PASS. These check the algebra and limiting formulas only, not the analytic operator convergence or actual finite-beta spectra for growing m. No Wilson Monte Carlo or full repository suite run. qm36-test.mjs reproduces these controls.
