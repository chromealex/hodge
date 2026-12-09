# BP-01/02 — sharp-order Maxwell block gap and Gaussian color-singlet obstruction

Baseline 35606b4eae07c0b4bc26811ad89f6c80f5d5d811, 2026-12-09. Follow TEN-IDEAS-TRIAGE.md and the user's selection of block Poincare (idea 07). We prove a two-sided sharp-order benchmark for the exact noncompact Gaussian curvature law, including its globally color-invariant sector. These are control results, not estimates of the interacting compact Wilson law. BP-03 onward and the quantum gap remain open.

## 1. Precise comparison model and conditioning

Let Lambda=(Z/NZ)^4, N>=4, and 2<=n<=N/2 integers. Real positive edge cochains A have four components at each base, and real face cochains have six components. Write (dA)_(ij)(x)=A_j(x+e_i)-A_j(x)-A_i(x+e_j)+A_i(x), i<j. All norms are unweighted Euclidean sums over oriented positive edges or faces. Let H=im d in the face space. The Gaussian Maxwell law is the probability on H with density proportional to exp[-beta ||F||^2/2], beta>0. Equivalently use potentials modulo ker d, which removes pure gauges and harmonic potentials. We do not include compact holonomy or quantized flux sectors. This is the free noncompact zero-flux model, not an equality of this model with the compact U(1) Wilson law at finite beta.

For each translated half-open n^4 cube B of link bases let L_B be the space of edge cochains supported on those positive links. Put H_B=d L_B and let P_B be the orthogonal projection in H onto H_B, Q_B=I-P_B. The retained exterior in the quotient model is precisely the potential restricted outside B modulo the restrictions of ker d. In detail the map from the quotient potentials to exterior potentials modulo those restrictions is well-defined; its kernel consists of classes having a representative supported on B. Under the isomorphism [A]->dA its kernel is H_B. Hence conditioning on that exterior is equivalent to conditioning on Q_B F (the quotient by H_B). This choice avoids imposing an artificial nonlocal gauge-fixing constraint on individual exterior potential coordinates. It also equals conditioning on all linear functionals of exterior potentials invariant under the removed null directions. Other conditioning conventions must be checked separately. For three colors take three independent copies, with the same removal of null directions per color.

Define E_B f=E[f | Q_B F] and
    D(f)= n^(-4) sum_B ||f-E_B f||_2^2.
The normalized block constant omega is the infimum D(f)/Var(f) over nonconstant square-integrable functions. This is the same translation-sum normalization as the main Wilson BP target, not a random-scan normalization dividing by N^4.

## 2. Exact reduction of the entire Gaussian gap to first chaos

Rescale F by sqrt(beta), so it is standard Gaussian in H. Write X_h=<h,sqrt(beta) F> for h in H. Its variance is ||h||^2; its projection on the exterior is X_(Q_B h), and its conditional variance is ||P_B h||^2. The independence of P_B F and Q_B F follows from orthogonality and the isotropic Gaussian law. Thus the first-chaos Dirichlet operator is
    M=n^(-4) sum_B P_B,
with first-chaos gap lambda_min(M).

For completeness all higher chaoses have at least the same gap. The real Gaussian L2 space decomposes orthogonally into homogeneous Hermite chaoses, with the degree-k chaos isometrically identified with the symmetric k-fold tensor power of H up to a common normalization. This follows by choosing an orthonormal basis and products of one-dimensional Hermite polynomials. Conditional expectation onto the Q_B subspace on chaos k is Q_B^(tensor k): choose a basis adapted to the projection, in which integrating a positive-degree Hermite factor in a removed coordinate gives zero. This also follows from the Gaussian exponential generating function. For k>=1, on the full tensor product
    I-Q_B^(tensor k) >= P_B tensor I^(tensor(k-1)),
since the range of Q_B^(tensor k) is contained in the range of Q_B tensor I. Restrict its quadratic form to symmetric tensors. Summing B yields a lower by lambda_min(M) times the squared norm of every positive-degree chaos vector. Summing the orthogonal chaoses, using boundedness of the finite sum of conditional expectations at fixed N, gives the lower on all centered L2 functions. First chaos attains equality by choosing a minimal eigenvector. Hence
    omega= lambda_min(M).                            (1)
This classical Gaussian sampler mechanism is not asserted original.

## 3. Upper bound: exact long-wave flux test

Let h be the unit face cochain with only component 12 nonzero,
    h_12(x)=sqrt(2)/N^2 cos(2 pi x_1/N).
It belongs to H: solve the periodic forward difference of a direction-2 potential depending only on x_1, possible because the cosine has zero mean. Its norm is one because the sum of cosine squares over Lambda is N^4/2.

Every u in H_B has u_12 supported on the union of B, B-e_1, B-e_2 (face bases), of cardinality <=3 n^4, and sum_x u_12(x)=0 by telescoping the periodic differences. On this union the x_1 coordinate has a lift to an interval of n+1 consecutive integers even for a wrapping block. Subtract the value of h_12 at one endpoint of that interval in its inner product with u_12; the subtracted constant contributes zero. The remaining pointwise amplitude is <=sqrt(2)/N^2 * 2 pi n/N. Thus for every u in H_B
    |<h,u>| <= sqrt(24 pi^2 n^4/N^4) (n/N) ||u||.
By orthogonal projection,
    p_B=||P_B h||^2 <= 24 pi^2 (n^4/N^4)(n/N)^2.
Summing the N^4 translated cubes with normalization n^(-4), (1) gives
    omega <=24 pi^2 (n/N)^2.                         (2)
This is the discrete Stokes obstruction, including wrap cubes and quotient conditioning. It has no beta dependence.

## 4. Lower bound: stable decomposition into supported potentials

For any F in H choose the unique minimum-norm potential A solving dA=F, namely A perpendicular to ker d. On nonzero Fourier momentum k, the differential is exterior multiplication by the complex forward-difference vector v_i=exp(2 pi i k_i/N)-1. Orthogonality to its kernel for edge vectors is v* A=0. The elementary exterior-product identity gives ||dA(k)||^2=|v|^2||A(k)||^2. The constant mode of A vanishes. Since |v|^2>=4 sin^2(pi/N)>=16/N^2 at all nonzero momenta,
    ||A||^2 <= N^2/16 ||F||^2.                       (3)

Construct an explicit partition of unity over all translated n^4 cubes. On the cyclic one-dimensional coordinate let t(j)=min(j+1,n-j) on j=0,...,n-1 and zero elsewhere. Set b(j)=t(j)/sum_j t(j). The denominator >=n^2/4, max t<=n, and successive differences (including boundary) have magnitude <=1. Therefore sum b=1, sum b^2<=4/n, and sum_j |b(j+1)-b(j)|^2<=32/n^3: there are at most n+1<=2n nonzero differences. For a cube based at z define chi_z(x)=prod_(i=1)^4 b(x_i-z_i). Then chi_z is supported on that cube and sum_z chi_z(x)=1. Translation invariance gives at every x
    sum_z chi_z(x)^2 <=4^4/n^4,
    sum_z |chi_z(x+e_i)-chi_z(x)|^2 <=32*4^3/n^6.     (4)

Set A_z(x,i)=chi_z(x) A_i(x) and F_z=dA_z. Each F_z lies in H_B for B based at z, and sum_z F_z=F exactly. The discrete product rule on a positive ij face is
    (F_z)_ij(x)=chi_z(x) F_ij(x)
      +[chi_z(x+e_i)-chi_z(x)] A_j(x+e_i)
      -[chi_z(x+e_j)-chi_z(x)] A_i(x+e_j).
Squaring by the three-term inequality, summing over z and faces and using (4) gives
    sum_z ||F_z||^2
       <=3*4^4 n^(-4)||F||^2
          +9*32*4^3 n^(-6)||A||^2.
Indeed each component A_j occurs in three difference terms, counting both index positions across the six face types; spatial translations in the sum do not change its norm. By (3), this is at most
    C n^(-4) (1+N^2/n^2)||F||^2
with an absolute constant, e.g. C=2000 suffices (the coefficients are 768 and 1152 after (3)).

For F!=0 use the exact decomposition and orthogonality,
    ||F||^2=sum_z <F,F_z>=sum_z <P_B F,F_z>
       <=(sum_z ||P_B F||^2)^(1/2)(sum_z ||F_z||^2)^(1/2).
Consequently M>= [2000(1+N^2/n^2)]^(-1) I. Together with (1)-(2) and n<=N/2,
    (1/2500)(n/N)^2 <= omega <=24 pi^2 (n/N)^2.      (5)
Constants are deliberately not optimized. This is a sharp order estimate, not the exact numerical optimal constant at every n,N. There is no assumption of independence of block updates, no boundary gap input, and no removal of a physical infrared mode beyond the explicitly removed ker d.

## 5. BP-02: exact color-singlet test

For three independent curvature colors F^a, a=1,2,3, define standard Gaussian X_a=<h,sqrt(beta)F^a> with ||h||=1 and
    f=(sum_a (X_a^2-1))/sqrt(6).
This is invariant under the global SO(3) color rotations (adjoint SU(2)), is centered, and has variance one. The independent linearized abelian gauge symmetries per color are already removed by using curvature. It is not invariant under the full nonlinear local SU(2) gauge action on interacting compact links; the result concerns the specified free comparison only.

For a fixed cube decompose X_a=Y_a+Z_a with exterior Y_a=X_(Q_B h)^a, independent centered Z_a of variance p_B=||P_B h||^2. The conditional expectation of f equals sum_a (Y_a^2-(1-p_B))/sqrt(6), so its squared norm is (1-p_B)^2. Thus exactly
    ||f-E_B f||^2 =2 p_B-p_B^2.
Choose h attaining the minimum in (1). The infimum of the block quotient over globally color-invariant functions in the three-color Gaussian law, omega_singlet, obeys
    omega <= omega_singlet <=2 omega.                (6)
The lower follows from section 2 on H direct-sum H direct-sum H, whose first-chaos operator is three identical copies of M; restricting the function class cannot reduce the gap. This proves matching-order vanishing in the color-neutral free comparison, not just for a single color-charged observable. Both constants scale as (ell/L)^2 for block physical side ell=a n and torus side L=a N. In particular removing all colored first-chaos functions does not cure the all-function BP failure in the Gaussian theory.

## 6. BP-03 acceptance target and limitations

The target remains the original interacting compact SU(2) Wilson law, normalized exactly as in CUBE-JOINT-LIMIT.md. The above benchmark is a rigorous filter for a proposed mechanism: a proof that transfers unchanged to the free Gaussian color-singlet problem cannot give an all-function BP constant uniform in physical volume at bounded physical block side. It does NOT prove failure of BP for compact SU(2), or for compact U(1) at a specified finite coupling. The test observables use the global lowest Fourier mode; the argument does not by itself establish the quantitative failure of every restricted local-cyclic criterion. The statement of the nonlinear compact problem must be checked independently.

The stable decomposition identifies a specific loss: reconstructing curvature by a global potential costs the inverse derivative N, and the block cutoff differentiates at scale 1/n. A successful SU(2) argument must replace or bypass this factor for the full interacting physical function space. Noncommutative terms in a covariant curl and spin-network recoupling (idea 05) may enter, but simply replacing d by a covariant derivative with a frozen adjoint gap is not sufficient: the earlier frozen-connection bounds concerned auxiliary color variables, not the physical measure or its conditional expectations. No nonlinear stable decomposition, conditional variance lower, uniform block gap, or new continuum bridge is claimed. Next BP-03: derive an interacting exact conditional variance/response identity with a genuinely non-Abelian term and check explicitly what is left uncontrolled; ultimately obtain the uniform original-measure BP rather than additional Gaussian estimates.

## 7. Literature and diagnostics

The Gaussian random-scan Gibbs gap being attained on linear functions is established in Y. Amit, Convergence properties of the Gibbs sampler for perturbations of Gaussians, Ann. Statist. 24 (1996), 122–140, DOI 10.1214/aos/1033066202, and G. O. Roberts and S. K. Sahu, Updating schemes, correlation structure, blocking and parameterization for the Gibbs sampler, JRSS B 59 (1997), 291–317. Public abstract and indexed formula/lemma excerpts were consulted; we use the elementary chaos proof above instead of invoking their general assumptions. Additive Schwarz stable decomposition and partitions of unity are classical numerical analysis tools. The external One Cube Estimate Implies the Yang–Mills Mass Gap (https://hexagonmath.org/2610.00341v7) reports the cube criterion and an open full-tuning estimate; earlier version 3 overview explicitly mentions a Gaussian massive/massless cube calculation. The PDF itself was not opened or independently audited at this stage. No novelty is claimed for the general Gaussian sampler or massless obstruction. The exact quotient-curvature benchmark and singlet factor-two bound are archived as candidate technical control calculations with priority and independent review open, not as advances on the interacting gap.

Diagnostics in JS: 73 one-dimensional tent normalization/energy checks over N=4,8,12,16,24,32,64 and all n=2,...,N/2; seven scalar singlet quotient checks. All passed. These check elementary ingredients only, not a full matrix computation of the BP constants or original compact Wilson sampling. No executable files changed, full suite not run. BP-01/02 completed in the precisely specified Gaussian comparison; BP-03 through BP-07, original physical BP and all six historical continuum gates remain open.
