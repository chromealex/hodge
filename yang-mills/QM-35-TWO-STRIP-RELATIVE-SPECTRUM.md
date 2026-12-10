# QM-35 — two-strip invariant relative transfer: exact radial kernel and weak-coupling gap limit

Baseline 730127aabe33460d1cbb5b9a77fd58f252e4484a, 2026-12-10; mathematical predecessor QM-34 at 730127aa. This is a genuine spectral limit in a restricted conditional strip transfer model, not the four-dimensional physical transfer Hamiltonian. Width m=2 is fixed in lattice units and shrinks in physical units. No arbitrary seam-tilt angle or width-uniform estimate is claimed.

## 1. Exact invariant relative transfer

Use QM-34's actual Wilson conditional geometry with two adjacent strips and untwisted temporal seam A_i=B_i=I. On a time row (q_0,q_1) in SU(2)^2 the rung factor is exp(beta Re(q_0^-1 q_1)). Normalize the two kinetic factors by Z(beta)^2, where Z is the one-link Haar partition function. The symmetric transfer is M(C tensor C)M, with M=exp(beta Re(q_0^-1 q_1)/2) and C the central convolution with exp(beta Re g)/Z(beta). It is compact, positive semidefinite and has a strictly positive continuous integral kernel. The simple positive top eigenfunction belongs to the subspace invariant under simultaneous left and right multiplication of the two row variables: the transfer commutes with these transformations, so the normalized positive ground state is invariant by uniqueness.

On that subspace a function depends only on the conjugacy class of h=q_0^-1 q_1. Indeed a common left multiplication eliminates q_0 and a common right multiplication conjugates h. The norm is exactly class-function Haar L2(SU(2)), with angle theta in [0,pi] and measure (2/pi) sin^2(theta) dtheta. The invariant basis is chi_d(h), d=1,2,..., orthonormal by character orthogonality. Using chi_d(q_0^-1 q_1) as the sum of products of matrix coefficients of the two variables, each convolution contributes lambda_d=I_d(beta)/I_1(beta). Thus the restricted transfer is exactly
    T_beta=M_beta C_beta^2 M_beta,
    M_beta(theta)=exp(beta cos(theta)/2),
    C_beta chi_d=lambda_d chi_d.
This is the untwisted transfer on the invariant relative sector, not the general twisted partition kernel R(L,B) of QM-34. No claim is made that this subspace exhausts that kernel's relative responses. These global row symmetries are not the complete local gauge symmetry or physical observable Hilbert space of the full 4D theory.

## 2. Exact Bessel kernel and operator convergence

Multiply class functions by sqrt(2/pi) sin(theta) to obtain the unweighted L2(0,pi) realization. Its basis becomes sqrt(2/pi) sin(d theta). The kernel of e^(-beta) T_beta in this realization is
    exp[beta(cos(theta)+cos(phi)-2)/2] *
    [I_0(2 beta cos((theta-phi)/2))-I_0(2 beta cos((theta+phi)/2))]
       /[2 pi I_1(beta)^2].
To verify, expand C_beta^2 in the sine basis and use sin(a)sin(b)=(cos(a-b)-cos(a+b))/2 and
    sum_{d in Z} I_d(beta)^2 exp(i d u)=I_0(2 beta cos(u/2)).
The last identity follows by integrating exp(beta cos v)exp(beta cos(v+u)) over v with normalized angular measure and Fourier orthogonality. This also fixes the normalization without a truncated sum.

Use the unitary dilation x=sqrt(beta) theta and zero-extend the dilated operator to L2(0,infinity) (zero on the orthogonal complement of L2(0,pi sqrt(beta))). The rescaled kernel k_beta(x,y) is the displayed kernel divided by sqrt(beta), with theta=x/sqrt(beta), phi=y/sqrt(beta), and zero if either argument is outside the rescaled interval. For each fixed x,y>0, the fixed-order Bessel large-positive-argument asymptotic I_j(z)~exp(z)/sqrt(2 pi z) and the cosine Taylor expansion yield
    k_beta(x,y) -> k_inf(x,y)
      = exp(-(x^2+y^2)/4) *
          [exp(-(x-y)^2/4)-exp(-(x+y)^2/4)]/(2 sqrt(pi)).
For domination, I_0(z) is even and increasing for z>=0 by its series. The absolute difference of the two I_0 terms is at most 2 I_0(2 beta). The ratio I_0(2 beta)/(sqrt(beta) I_1(beta)^2) is bounded for beta>=1 by its finite asymptotic limit sqrt(pi) and continuity. On [0,pi], 1-cos(theta)>=2 theta^2/pi^2. Consequently |k_beta(x,y)|<=C exp(-(x^2+y^2)/pi^2) for beta>=1, including the zero extension. This dominating function is square integrable on the quadrant. Dominated convergence gives Hilbert-Schmidt norm convergence, hence operator-norm convergence of compact selfadjoint positive operators. No finite-width Gaussian approximation is substituted for the Wilson conditional integral: this is a limit of its exact invariant transfer kernels. We do not obtain a rate uniform in width or an explicit analytic finite-beta error constant.

## 3. Exact limiting spectrum and gap

Let the full-line Gaussian operator G have kernel
    (2 sqrt(pi))^-1 exp(-(x^2+y^2)/2+xy/2).
It commutes with parity. Under the odd-extension isometry from the half-line (extend with factor 1/sqrt(2) and odd sign), its restriction to odd functions has exactly kernel k_inf. The Gaussian ground function exp(-c x^2) has c=sqrt(3)/4, by completing the square. The corresponding eigenvalue is 1/[2 sqrt(1/2+c)]=sqrt(r), where r=2-sqrt(3). The Mehler formula, equivalently integrating the Hermite generating function, diagonalizes G in the oscillator basis with Gaussian parameter c and eigenvalues sqrt(r) r^j, j=0,1,...; the coefficient ratio is (1/2)/(2(1/2+c))=r. The odd functions have degrees j=1,3,5,... . Thus the half-line eigenvalues, in decreasing order, are
    mu_j=r^(2j+3/2), j=0,1,...
All are positive, and mu_0 is simple. By compact selfadjoint eigenvalue perturbation under the established operator-norm convergence, for every fixed j,
    e^(-beta) lambda_j(T_beta) -> mu_j.
Here lambda_j(T_beta) denotes the eigenvalues of the restricted transfer, not the one-link character multipliers. In particular the normalized invariant-sector spectral gap is
    1-lambda_1(T_beta)/lambda_0(T_beta) -> 1-r^2 = 4 sqrt(3)-6
       = 0.928203230275509...
This supplies a strictly positive beta-uniform lower for all sufficiently large beta (for example 0.9, with existence but no certified numerical threshold). The associated stationary ground-state Markov transfer on this invariant sector has correlation contraction ratio lambda_1/lambda_0 per fine temporal step. Its limiting dimensionless energy is -log(r^2)=2 log(2+sqrt(3)). If divided by fine spacing a, this energy diverges at beta(a)->infinity: it is a microscopic fixed-width relative excitation, not a finite nonzero physical particle mass. Even though the full conditional row transfer has its top eigenfunction in this sector, other symmetry sectors may contain eigenvalues closer to the top. No lower bound for the full row transfer gap follows. Nor does a stationary spectral bound establish the worst tilted bridge angle (QM-17).

## 4. Decision and remaining scale problem

Unlike a flat action Hessian, this is a spectral result about the actual positive conditional transfer of a coupled two-strip system, after projection onto its specified invariant sector. The mechanism also has a radial oscillator interpretation and is not by itself a specifically non-Abelian proof of mass generation. To advance toward the original physical problem requires control of all relevant relative modes at width m proportional to 1/a, arbitrary exterior fluctuations, and a comparison to actual physical-block/transfer dynamics. The fixed-width operator convergence does not justify exchanging the beta and m limits. The special frozen exterior and untwisted seam assumptions remain essential to the stated calculation. No BP, IR, SSC or historical continuum gate closure.

Prior art actually consulted: NIST DLMF sections 10.32 (Bessel integral), 10.44 (addition formulas), 10.40.1 (large-argument asymptotic), 18.18.28 (Mehler formula), https://dlmf.nist.gov/10.32, https://dlmf.nist.gov/10.44, https://dlmf.nist.gov/10.40, https://dlmf.nist.gov/18.18. Peter-Weyl, oscillator diagonalization and norm convergence of compact spectra are standard. Candidate technical contribution is their combination for the exact conditional Wilson two-strip invariant transfer, including the explicit gap limit and its precise scale restriction. No exhaustive novelty audit or independent review.

## 5. Diagnostics

Executed deterministic JS midpoint-quadrature matrix control with grid 160 on [0,12], scaled Bessel evaluation by power series below argument 50 and a 12-term asymptotic approximation above it, and deflated power iteration. Limiting top eigenvalues 0.1387007082420295, 0.009958262810276789, 0.000714971101845405; ratio 0.07179676972449088. Nine finite-beta models beta=2,5,10,20,50,100,200,500,1000; their sampled Hilbert-Schmidt difference decreased over this list. Ratios at beta=2,10,100,1000 respectively 0.10037281023042421, 0.07724724873003133, 0.07228520710999492, 0.07184511815149984. Grid HS difference at beta=1000 about 0.00013252723842485697. All coded checks PASS (2 limiting spectrum identities, 9 convergence-trend checks, 1 final ratio check; 12 assertions). The finite matrices and approximate Bessel evaluations are diagnostics, not rigorous spectral enclosures or an analytic convergence rate. An initial JS exponent syntax error was corrected before the successful run. No Wilson Monte Carlo or full repository suite run. qm35-test.mjs reproduces the controls.
