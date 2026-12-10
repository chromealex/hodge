# QM-62 — actual Wilson deformation response: collective transfer sum rule and temporal correlations

Baseline 9e1a9b0ef7c69454e6f7ffacc28aa8ea8dfcfc69, 2026-12-10, continuation of QM-61. Actual finite-cutoff isotropic Wilson SU(2) transfer, periodic cubic spatial lattice n>=4. This stage uses the explicit local spatial half weight and temporal kernel to derive an exact double-commutator sum rule and a volume-uniform summable temporal correlation bound for a gauge-invariant two-slice deformation response. This is not a gap bound for general physical observables or for the QM-60 exterior remainder.

## 1. Gauge-equivariant divergence-free deformation and true local action

Use the positive Haar-space transfer P=T/lambda0, vacuum Omega of unit norm, nu=Omega^2 dU, and stationary ground-state Markov operator K from QM-44. On physical invariant states P=exp(-a H_a). Discarding constant factors, T(U,V)=exp[beta(S(U)+S(V))/2+beta U dot V], where S is the sum of spatial plaquette real traces.

Choose the QM-55 real vector field X=X_c with XU_l=c_l xi_l(U) U_l, where xi_l is the imaginary part of the based perpendicular plaquette and c_l are fixed real numbers. X is smooth, Haar-divergence-free and gauge equivariant, hence skew-adjoint in the formal Haar integration-by-parts sense and its complete flow preserves Haar. Its action on invariant smooth functions is invariant. We only use X on smooth functions and kernels, not a claim about an unbounded commutator domain. Set C=sum_l c_l^2. The deterministic bounds of QM-55 are

    sum_l |XU_l|^2<=C,   sum_l |X^2 U_l|<=D=9 C,
    |X^2 S(U)|<=B=48 C.

In sections below the argument works for any such smooth gauge-equivariant divergence-free field with uniform constants C,D,B, including the regularized commutator fields of QM-57/58 with their respective constants. All derivatives along X include its configuration-dependent acceleration.

Define the simultaneous two-slice differential operator Y=X_U+X_V, and the real symmetric kernel response

    J_X(U,V)=Y log T(U,V)
            =W_X(U)+W_X(V)+B_X(U,V),
    W_X(U)=(beta/2) XS(U),
    B_X(U,V)=beta [(XU) dot V+U dot (XV)].

Each term is invariant under simultaneous spatial gauge transformation, since the field is equivariant. The temporal correction B_X is essential: it need not vanish for adaptive fields. For X_c above, skew-adjointness of left multiplication by imaginary quaternions gives

    B_X=beta sum_l c_l <(xi_l(U)-xi_l(V)) U_l,V_l>
    |B_X|<=beta sum_l |c_l| |xi_l(U)-xi_l(V)| |U_l-V_l|.

The second inequality uses orthogonality of an imaginary left generator to U_l itself. The holonomy difference is bounded by the sum of its four factor differences, by quaternion telescoping. Thus B_X is a local sum of quadratic temporal discrepancies. This pointwise estimate alone is not a volume-uniform bound on its squared sum; spatial correlations could align the terms.

## 2. Transfer commutator and exact sum rule

Let pi(dU,dV)=Omega(U)P(U,V)Omega(V)dU dV be the stationary pair probability. Differentiating a smooth integral kernel and using Haar divergence zero on the integration variable gives

    [X,P](U,V)=J_X(U,V) P(U,V),
    [X,[X,P]](U,V)= [(Y^2 log T)(U,V)+J_X(U,V)^2] P(U,V).

The second equation is just the product rule. Evaluate the first on the vacuum, put d=X Omega and s=d/Omega. Since P Omega=Omega,

    [X,P]Omega=(I-P)d,
    j_X(U):=E_pi[J_X(U,V)|U]=(I-K)s(U).

In particular E_pi J_X=0 because E_nu s=integral Omega X Omega dU=0. All expressions are well-defined at finite cutoff by positivity and smoothness of Omega on the compact product. Symmetry of J_X is necessary for the correlation formula below.

Evaluate the second commutator in Omega. Haar integration by parts twice, X skew and P self-adjoint yield

    <Omega,[X,[X,P]]Omega>=-2 <d,(I-P)d>.

Consequently

    E_pi J_X^2 + 2 <d,(I-P)d>
       = -E_pi Y^2 log T.                                 (1)

The local spatial second derivative contribution has absolute value <=beta B. The temporal second derivative is

    beta[(X^2 U) dot V+2 (XU) dot (XV)+U dot (X^2 V)],

with absolute value <=beta(2D+2C), by the unit-link bounds and Cauchy-Schwarz for the middle term. Thus

    E_pi J_X^2 + 2 <d,(I-P)d> <= beta(B+2D+2C)=68 beta C.   (2)

The two nonnegative terms are bounded collectively, for arbitrary deterministic supports of c. There is no spatial-volume multiplier. This uses the actual spatial half weight; an arbitrary nonlocal M of QM-61 has no such curvature budget. It is not a bound for W_X or B_X separately.

An additional vacuum derivative bound follows from QM-55 weighted integration by parts with g=1, or directly from log Omega^2=beta S+2 log F+constant, F(U)=integral A(V)exp(beta U dot V)dV and A=M Omega. Let v_X(U)=Var((XU) dot V|U). Then

    X^2 log Omega^2 = beta X^2 S+2 beta^2 v_X+2 beta m dot X^2 U
                   >=2 beta^2 v_X-beta(B+2D).

Since integral X^2 log Omega^2 dnu=-integral |X log Omega^2|^2 dnu, one obtains

    ||d||_Haar^2=||s||_nu^2<=beta(B+2D)/4=(33/2) beta C.    (3)

No pointwise vacuum derivative bound or physical gap is assumed.

## 3. Exact stationary temporal correlations and zero-frequency budget

On a stationary chain U_n with transition K, define J_n=J_X(U_n,U_(n+1)). For each integer n>=1, the Markov property and reversibility, together with the symmetric edge response, give

    E[J_0 J_n]=<j_X,K^(n-1) j_X>_nu
              =<d,(I-P)^2 P^(n-1)d>_Haar.                 (4)

For n=1 the two edges meet at U_1, and conditional on that slice the past and future are independent with the same posterior; for n>1 insert the intervening K^(n-1). The conditional means at either endpoint agree by symmetry. Gauge invariance of d makes its spectral measure physical. P is positive, so each correlation in (4) is nonnegative. It is not a claim of nonnegative correlation for every two-slice observable.

By the spectral theorem and monotone convergence, summing over n>=1 gives exactly

    sum_(n>=1) E[J_0 J_n]=<d,(I-P)d>.

This is valid without a uniform gap: the scalar series sum_(n>=1)(1-r)^2 r^(n-1)=1-r for r in [0,1], with zero at r=1. Stationarity gives equal positive and negative lag correlations. Combining (1) with this identity,

    sum_(n in Z) E[J_0 J_n]=-E_pi Y^2 log T<=68 beta C.      (5)

This is the zero-frequency correlation budget for the combined spatial/temporal deformation response. It is an exact finite-cutoff Green-Kubo-type identity for this particular edge observable, not an exponential clustering result.

Using (3) and maximizing the scalar multiplier in (4) also gives, for n>=1,

    0<=E[J_0 J_n]<= (33/2) beta C * 4/(n+1)^2,
    sum_(n>=N) E[J_0 J_n]<= (33/2) beta C/N,  N>=1.

For the first inequality use max_(0<=r<=1)(1-r)^2 r^(n-1) <=4/(n+1)^2; n=1 is immediate and n>1 has maximum at r=(n-1)/(n+1). For the second sum use max (1-r)r^(N-1)<=1/N. For normalized C=1 and physical separation tau>0 with n>=tau/a, the point correlation upper is O(beta a^2/tau^2) and the one-sided tail is O(beta a/tau). These limits are for the unrenormalized response at the specified scaling and do not imply a nontrivial continuum field or a mass gap.

## 4. Physical force relation and low-band suppression

Define the integral operator E_X(U,V)=B_X(U,V) P(U,V), symmetric and bounded at each finite cutoff. The first commutator equation gives

    (I-P)d=(I+P) W_X Omega+E_X Omega.

The effective force vector

    F_X=W_X Omega+(I+P)^(-1)E_X Omega
       =(I-P)(I+P)^(-1)d=tanh(a H_a/2)d

is invariant and orthogonal to the vacuum. This is an exact spectral relation. For a physical energy band projector Q_Lambda onto [0,Lambda],

    ||Q_Lambda F_X||^2 <= (33/2) beta C tanh^2(a Lambda/2),
    ||Q_Lambda Omega j_X||^2
       <= (33/2) beta C (1-exp(-a Lambda))^2.

Both are O(beta a^2 Lambda^2) for fixed physical Lambda and small a. The factor (I+P)^(-1) is harmless as a bounded operator (norm <=1), but it does not make the correction E_X Omega small separately. The bound is on the vacuum-to-band transition amplitudes of the combined force. No lower bound on the matrix elements of d or on a spanning family of low-energy states follows.

For a fixed (nonadaptive) independent left link rotation, the temporal kernel is exactly invariant, so B_X=0 and the identity reduces to the ordinary spatial-force commutator relation. But a deterministic fixed color generator does not in general preserve the physical invariant sector, so one must not interpret that special case as a bound for a nonzero gauge-invariant physical force. For the equivariant adaptive fields used here the temporal correction cannot be dropped.

## 5. What this does and does not establish

The theorem uses the actual local spatial plaquette action rather than an arbitrary invariant tilt. It supplies a collective time-correlation estimate for a special gauge-invariant response, even at arbitrarily large beta and volume. The response is a spectral coboundary: its conditional mean has a built-in (I-K) factor. A family of such suppressed observables can coexist with arbitrarily slow modes in other directions. The proof uses local curvature, reversibility and symmetry, and admits Abelian analogues. It is not an exclusively nonabelian mass mechanism.

In particular no bound on the full horizontal covariance of the QM-60 exterior mixture follows: extracting the uncorrected force or proving a uniform physical frame of responses that sees every low-energy excitation would require additional dynamics, not just summability of the coboundary. The appropriate next target is a quantitative comparison between physical coarse observables and these response directions with a scale-independent inverse, or a proof that such comparison fails (e.g. due to soft modes). No BP, IR, SSC or continuum gate is closed.

## 6. Prior art, tests and handoff

The Wilson transfer and positivity are classical: M. Luescher, Construction of a Selfadjoint, Strictly Positive Transfer Matrix for Euclidean Lattice Gauge Theories, Commun. Math. Phys. 54 (1977), 283–292, DOI 10.1007/BF01614090 (DESY abstract inspected, https://bib-pubdb1.desy.de/record/396349); M. Creutz, Gauge fixing, the transfer matrix, and confinement on a lattice, Phys. Rev. D 15 (1977), 1128 (publisher abstract inspected, https://journals.aps.org/prd/abstract/10.1103/PhysRevD.15.1128). Double-commutator energy-weighted sum rules, conditional Markov correlations and spectral calculus are standard. The candidate incremental result is the explicit finite-transfer edge-score identity with adaptive gauge-equivariant link directions, actual Wilson curvature budget, and its volume-uniform temporal summability and low-band estimates. No exhaustive novelty search, priority claim or independent review.

qm62-test.mjs: 28864 deterministic auxiliary controls PASS in isolated JS runtime, including ten circle transfer models with constant rotation, eigenvector iteration, commutator and double-commutator identities, effective-force solve, 12000 quaternion temporal-defect examples and scalar spectral arithmetic. Maximum scaled numerical residual 1.02e-13 (rounded upward). The test does not simulate the interacting SU(2) vacuum or independently test the analytic temporal series theorem; full repo suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm62-test.mjs. Reproduce auxiliary controls with node yang-mills/qm62-test.mjs. No prior proof rewritten.
