# QM-61 — gauge-invariant coherent posterior obstruction and positive-transfer slow mode

Baseline 87cc977cabc5cccba3f0b493b65e6194958c8c74, 2026-12-10, continuation of QM-60. Exact finite-cutoff no-go example for a broad class of gauge-invariant positive SU(2) transfers with the Wilson temporal kernel. The spatial half weight is deliberately NONLOCAL and is NOT the Wilson spatial half weight. No obstruction to the true Wilson mass gap is claimed. This stage identifies a necessary dynamical input rather than another local frame estimate.

## 1. Physical Ward projection in the actual Wilson model

As in QM-54 let G_U map vertex color vectors to orbit tangents, and let Q_U be the orthogonal projection onto ran G_U in the real product tangent metric, extended complex linearly. This is well-defined even at stabilizers (Moore-Penrose inverse may be used, but no bound on it is needed). Assemble the QM-60 components I and R over the six disjoint spatial colors, with their respective conditioning exteriors. Since g=Kk is invariant for invariant k, Q_U grad g=0. Thus

    Q_U R=-Q_U I,   (1-Q_U)R=grad g-(1-Q_U)I.

In particular the unweighted collective vertical remainder energy is <=||I||^2 <=6 beta^2 (||k||^2-||Kk||^2). This uses the unweighted QM-60 theorem; it does not assert that Q_U is a contraction in the inverse-frame weighted norm. Nor does it bound the individual color-restricted remainder's projection independently. All remaining difficulty is in the physical horizontal component. This conclusion needs only gauge invariance and is not in itself a specifically SU(2) dynamical result.

## 2. A gauge-invariant auxiliary tilt on the cubic lattice

Choose m vertex-disjoint elementary plaquettes p on an even cubic torus (m can grow with the volume). Denote f_p(V)=Re V_p in [-1,1]. For fixed 0<eps<1 define smooth positive invariant functions

    A_s(V)=product_p (1+s eps f_p(V)),   s in {+1,-1},
    A(V)=(A_+(V)+A_-(V))/2.

Other links have constant factors. At any fixed U let the auxiliary posterior be proportional to A(V) exp(beta sum_l U_l dot V_l) dV, beta>0. This has exactly the temporal kernel and gauge symmetry used for the Ward and score calculations, but an arbitrary nonlocal A instead of the true Wilson A=M Omega.

Write mu_beta,U for the normalized product of independent single-link tilted Haar laws without A. Its link mean is r U_l, where 0<r=r_beta<1: the one-dimensional radial density is proportional to sin(theta)^2 exp(beta cos(theta)); odd pairing proves positivity and the strict upper follows from nonconcentration. Independence, quaternion multiplication's multilinearity and conjugation's linearity give

    E_0 f_p(V)=r^4 f_p(U).

Choose U so each selected plaquette has f_p(U)=0 (take one pure imaginary link and the other three identity). The disjoint supports allow this simultaneously. Let D_p=grad f_p(U), in the full product tangent space. Its squared norm is 4: each of the four independent links enters through an orthogonal map of unit quaternions or their inverses, and the spherical gradient of a unit linear functional at value zero has norm one. D_p is horizontal by gauge invariance. The D_p have disjoint support and are mutually orthogonal.

At this U the two mixture components have equal normalizations and hence posterior probabilities 1/2. Within each, the plaquette blocks remain independent. For one block define Y_p=D_p dot V and b=E_0[f_p(V) Y_p]. Since D_p is tangent, E_0 Y_p=0. Differentiate the product tilted expectation identity in direction D_p (normalization derivative zero along tangent):

    beta b = r^4 D_p f_p(U)=4 r^4.

The two tilted block means of Y_p are therefore +eps b and -eps b. Let d=sum_p D_p/(2 sqrt(m)), a unit horizontal vector. The between-component variance alone gives

    Var(d dot V|U) >= eps^2 m b^2/4
                   =4 m eps^2 r^8/beta^2.

Equivalently the largest eigenvalue of the full conditional covariance restricted to the horizontal tangent space is at least this value. This grows linearly with m at any fixed beta>0, despite exact gauge invariance and the Ward identity. No arbitrary-tilt volume-uniform pointwise horizontal covariance bound follows from them.

Moreover the physical observable k(V)=m^(-1) sum_p f_p(V) has |k|<=1. At the selected U put s2=E_0 f_p(V)^2>0 (take identical selected plaquette configurations). Its conditional means in the two components are +/-eps s2. The unconditional conditional-on-U means of k and d dot V vanish. For the same block the averaged product E[f_p Y_p] is b (linear tilt terms cancel); for distinct blocks the averaged product is eps^2 s2 b by conditional independence. Thus

    Cov(k(V),d dot V|U)=b[1+(m-1)eps^2 s2]/(2 sqrt(m)).

The directional derivative of Kk is beta times this expression and diverges as sqrt(m) for fixed beta,eps. In fact Var(k|U)<=1 and the coherent mode couples to a bounded invariant observable, not just a gauge-variant test. This is pointwise at a chosen configuration, not an integrated low-band statement for the true Wilson vacuum. The auxiliary conditional product of the whole future color given its exterior need not hold because A is nonlocal; this is NOT a counterexample to the QM-60 conditional-innovation theorem.

## 3. Realization as a positive reversible transfer with an exponentially slow physical mode

The same auxiliary A defines an actual positive self-adjoint transfer. Set C(U,V)=exp(beta sum_l U_l dot V_l), F=C A, M=sqrt(A/F), and Omega=sqrt(A F), up to normalizing Omega. Then T=M C M has strictly positive smooth kernel, T Omega=Omega, and Omega is its unique positive top eigenfunction by the positive compact kernel theorem (eigenvalue 1). The positive semidefinite property of C follows by expanding the exponential in nonnegative tensor-power Gram kernels; multiplication by M preserves it. It is injective since all polynomial tensor moments determine a signed L^2 density on the compact product (polynomials dense), so the logarithmic Hamiltonian H=-log K/a exists by spectral calculus on the positive spectrum. Both M and Omega are invariant, and the stationary pair law is proportional to A(U)A(V) C(U,V) dU dV. The induced K is exactly the auxiliary posterior above and is reversible. M is nonlocal and generally not a Wilson spatial weight.

Introduce mixture labels s,t for U,V respectively. Under the reference pair law with A factors absent, U is product Haar and V|U is the independent tilted link law. On a selected block f_p(U) has Haar mean zero and variance 1/4 (product of independent Haar elements is Haar and S^3 coordinate variance is 1/4), and

    E_0 f_p(U) f_p(V)=r^4/4.

Thus the single-block normalization with labels s,t equals 1+st d0, d0=eps^2 r^4/4>0. Disjoint blocks factorize and the labels have joint probabilities proportional to (1+st d0)^m. In particular

    Pr(s!=t)=((1-d0)/(1+d0))^m / [1+((1-d0)/(1+d0))^m].

For matched labels s=t, the two slice block means are both

    E[f_p(U)|s,s]=E[f_p(V)|s,s]=s mu,
    mu=eps (1+r^4)/(4(1+d0))>0.

Expand the two linear factors; the cubic moment E_0[f_p(U)^2 f_p(V)] vanishes by simultaneous center flip of one link in U and V. Conditional on the labels, blocks are independent. Define the physical sign observable h(U)=sign(sum_p f_p(U)); the zero event has measure zero by absolute continuity and the Haar coordinate law. Simultaneously center-flip one link per selected plaquette in both U,V, which preserves C and swaps the two A-label terms while changing the sign of h. Thus h is centered and has unit norm in the auxiliary stationary measure. Hoeffding's inequality for independent variables in [-1,1] gives, for matched labels, probability of an incorrect sign on either slice <=2 exp(-m mu^2/2). Therefore

    <h,(I-K)h> = 2 Pr(h(U)!=h(V))
      <= 2[((1-d0)/(1+d0))^m + 2 exp(-m mu^2/2)] =: delta_m.

For m sufficiently large delta_m<1; the Rayleigh quotient on the physical centered space implies ||K||_centered>=1-delta_m and

    gap(H) <= -log(1-delta_m)/a.

At fixed beta,a this tends to zero exponentially in m. Hence even positivity, exact gauge symmetry, and the Wilson temporal convolution kernel do not ensure a volume-uniform physical mass gap without an assumption about the spatial weight. This family is not the isotropic local Wilson action; it has a deliberately engineered global latent mixture. It must not be used to infer slow modes or failure of confinement in actual Wilson SU(2). The bound addresses a genuinely physical centered sector of an auxiliary model, rather than only color covariance.

## 4. Consequence for the research route

The QM-60 exterior-mixture component cannot be bounded using gauge Ward identities alone. A dynamical estimate using the actual local spatial action and its eigenfunction equation is essential. Even ruling out this particular hidden-mixture mechanism in the actual vacuum would not suffice to prove the gap. A useful next target is a quantitative one-sided coarse physical decorrelation estimate derived from the locality of the Wilson spatial half weight, with explicit scale dependence and no assumed mixing. Do not equate this with the already proved local witness or conditional-fibre gap. No BP, IR, SSC or continuum gate closure.

## 5. Prior art, tests and handoff

The gauge invariance of plaquette traces is standard (see Implicit schemes for real-time lattice gauge theory, Eur. Phys. J. C, DOI 10.1140/epjc/s10052-018-6323-x, equations 104–108 inspected). The log-partition score identity is classical, as are the law of total covariance, mixture latent modes and Hoeffding's bounded-variable inequality (Hoeffding, Probability inequalities for sums of bounded random variables, JASA 58 (1963), 13–30). Candidate incremental material: the explicit smooth gauge-invariant plaquette mixture realizing both an extensive horizontal posterior score and an exponentially slow physical mode with exactly the Wilson temporal kernel, distinguishing the missing actual spatial-weight input. No exhaustive novelty audit or independent review; this is an obstruction, not a proof of the Millennium problem.

qm61-test.mjs: 37127 deterministic auxiliary controls PASS in isolated JS runtime, including 6000 quaternion gauge/gradient geometry examples, tilted Haar radial quadrature and mixture scaling arithmetic. Maximum scaled residual 5.78e-15 (rounded upward). These controls do not simulate the true Wilson vacuum, nor numerically diagonalize the auxiliary transfer. The inequalities in section 3 are analytic. Full repository suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm61-test.mjs. Reproduce geometry and arithmetic controls with node yang-mills/qm61-test.mjs.
