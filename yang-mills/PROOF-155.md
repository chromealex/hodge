# Stage 155 — logarithmic capacity obstruction for straight-path hidden weak fields

Scope: actual isotropic SU(2) Wilson action on finite compatible periodic lattices, Stage13 straight-path blocking. A new exact identity-fiber family and quantitative bound on the constrained quadratic Wilson Hessian, in the spatial transverse divergence-free, zero-harmonic directions. This falsifies a natural uniform coarse-scale free-energy coercivity estimate for this observation map; it is NOT a bound on the interacting conditional transfer spectrum or a counterexample to the mass gap. Stage154 entrance and observability remain open. Independent analytic review required.

## 1. Exact hidden coordinates and a distinction from conditional component elimination

For every coarse path of b fine links, condition on its product V, use its first b-1 links as independent Haar coordinates, and determine the last by the product constraint (Stage13). All nonpath links remain independent Haar coordinates in the reference. The actual density relative to this reference is proportional to the original Wilson exponential with the determined last links substituted. This is an exact parametrization at every beta, including the identity coarse field.

Stage87 already shows that the original hidden plaquette-conflict components of the straight-path map need not have bounded size: a non-grid hyperplane contains an entire connected tangential hidden graph. Thus the independent-component temporal reconstruction of Stage37 cannot be transferred directly to this map. The following result addresses a different issue: even in the flat quadratic limit, the hidden fields cannot all be controlled by a uniform coarse-scale curl bound merely from the line-product observations.

## 2. A logarithmic transverse profile

Choose b divisible by four, b>=8. Use spatial axes x,y,z and lengths L_x,B,C divisible by b, with B=M b, C=N b, M,N>=5, and L_x>=5b. Temporal period is also a compatible multiple of b when used. Define R=b/4 and the harmonic number H_R=sum_(d=1)^R 1/d.

On the b by b transverse discrete torus let d(y,z) be the maximum of the two cyclic distances from zero. Set
    psi(y,z)=H_min(d(y,z),R)/H_R,
with H_0=0, and extend periodically with period b in both directions. Thus psi=0 at every pair of coarse transverse grid coordinates and psi=1 for d>=R. The difference between shells d-1 and d for 1<=d<=R is 1/(d H_R). The number of unoriented nearest-neighbor bonds crossing these shells is exactly 4(2d-1)=8d-4: the square of radius d-1 has side 2d-1, and its outward boundary has one bond per side site. No wrap ambiguity occurs since R=b/4. Each bond of the periodic square is counted once in the positive-coordinate gradient energy. Therefore
    sum_(y,z) |nabla psi|² = sum_(d=1)^R (8d-4)/(d² H_R²)
                            <=8/H_R.
The norm squared is at least b²-(2R-1)² >=3b²/4, using only the region where psi=1. The repeated profile on the B by C torus has exactly the same Rayleigh quotient, hence <=32/(3 b² H_R). This is a discrete two-dimensional capacity calculation, not numerical integration.

## 3. Remove the harmonic component and preserve all coarse observations

A constant-in-x spatial cochain in direction x with transverse profile psi is divergence-free, but has a nonzero constant harmonic component. Remove this issue by modulation rather than by subtracting a constant (which would destroy the observed zeros). Put
    F(y,z)=psi(y,z) exp(2 pi i y/B).
Its sum is zero: write y=y0+j b, j=0,...,M-1, and sum the M distinct roots of unity for each fixed y0,z. Its squared norm equals that of psi. Using |u+v|²<=2|u|²+2|v|² on y differences, and the unchanged z differences, gives
    ||nabla F||²/||F||²
      <=2 ||nabla psi||²/||psi||² +2 |exp(2 pi i/B)-1|²
      <=64/(3 b² H_R)+8 pi²/B².
The real and imaginary parts are real zero-mean profiles vanishing on the coarse transverse grid. At least one nonzero part f has no larger Rayleigh quotient, since the complex quotient is a norm-weighted average of the two real quotients.

Take a real Lie algebra unit direction J on round SU(2) (unit imaginary quaternion), and define the real cochain a_x(x,y,z)=f(y,z)J, a_y=a_z=0, and a_0=0, time independent. It is divergence-free for the discrete product metric because its only nonzero component is independent of x, and orthogonal to the constant harmonic one-cochains by the zero mean. It is not a pure gauge gradient: a divergence-free gradient on a finite periodic graph has zero norm by summation by parts. Its curl norm divided by its link norm squared is precisely the transverse profile gradient quotient. Thus this witness survives removal of longitudinal pure gauge and harmonic directions. It is a genuine allowed tangent direction of the constrained identity fiber.

In fact the constraint holds NONLINEARLY on an entire one-parameter family of actual fine gauge fields. For real epsilon let every positive x-link be exp(epsilon f(y,z) J), all other links I. Every coarse x path has its y,z coordinates on the b grid, so its fine links are all I. Every other coarse path also has product I. Hence all four-dimensional coarse products are identically I for every epsilon, not just to first order. This family does not require gauge fixing.

## 4. Exact Wilson action and the failed uniform coercivity target

The spatial x-y and x-z plaquette products on this family are exp(plus or minus epsilon (f(neighbor)-f)J); all others, including the temporal plaquettes, are I. For the Wilson defect action S=sum_p(1-s_p), s_p=Re U_p, the exact identity 1-Re exp(theta J)=1-cos theta gives
    0<=S(U(epsilon)) <= epsilon²/2 * ||d a||²,
where ||d a||² sums the elementary spatial curls over the fine spacetime lattice (and the time-independent multiplicity is included). The second derivative at epsilon=0 equals ||d a||². The same computation for one spatial slice gives the magnetic Hessian. Thus on the divergence-free, zero-harmonic tangent subspace of the exact identity coarse fiber the constrained quadratic Wilson action admits the Rayleigh upper
    inf ||d a||²/||a||² <= [64/(3 H_R)+8 pi²/M²]/b².      (1)
The denominator counts all fine links, and the common x and time multiplicities cancel. The cochain is real, nonzero and smooth as a curve in the compact configuration space. No claim is made about eigenvectors of the interacting transfer.

In particular no uniform strictly positive c can satisfy
    ||d a||² >= c b^(-2) ||a||²
for ALL such hidden divergence-free zero-harmonic directions, uniformly in b and compatible spatial volumes. Take b->infinity along multiples of four and M->infinity (N may be fixed). The right coefficient of (1) after multiplication by b² tends to zero because H_R diverges. If the physical coarse length ell=b a_spacing is fixed, the corresponding rescaled Hessian Rayleigh upper is
    (1/ell²)[64/(3 H_R)+8 pi²/M²],
also tending to zero in this joint large-block/large-transverse-volume regime. This is a statement about the bare Hessian on the identity fiber, not a physical excitation energy. In a Wilson Hessian multiplied by beta both sides of the comparison can be multiplied by beta; we do not claim a beta-independent Gaussian variance after that multiplication.

The issue is the logarithmically small capacity of a point in the two transverse dimensions sampled by a straight longitudinal path. Fixing path products constrains the trace along a sparse grid of lines, rather than a volumetric average of the curvature. This is stronger than just counting a connected hidden component: it gives a quantitative family of hidden directions in the actual linearized constrained action, even after removing constant holonomies.

## 5. Relation to Stage154 and precise limitations

Stage154 requires an estimate of actual conditional variance of full invariant slice observables given a finite retained coarse path, relative to the blocked physical Dirichlet form I-P^b with bounded physical overhead. Inequality (1) rules out one possible sufficient input to that estimate: uniform inverse-coarse-length-squared coercivity of the bare constrained curl on ALL hidden weak-field directions. It does NOT disprove Stage154's posterior estimate. The posterior is taken in the interacting stationary probability, not in the quadratic tangent space at a single exterior configuration. Nonlinear dynamics, the probability of such fields, gauge-invariant observables, conditional time correlations, and the actual nonperturbative physical scale are not controlled by (1). In particular one may not turn a small bare Hessian Rayleigh quotient into an upper bound on the interacting mass gap. This proof uses neither a Gaussian approximation uniform in b nor an exchange of beta->infinity with growing volume.

The exact conditional geometry and nonlinear curve above apply at every beta, but their energy statement is not a lower or upper on conditional spectral mixing. A useful next route is to compare observation maps with volumetric retained information (e.g. retain a skeleton before path compression, or gauge-covariant averaged block observables), or prove an actual typical-boundary/relative observability estimate exploiting nonlinear weights rather than this uniform bare Hessian criterion. Any change of observation must also retain gauge equivariance, time reflection and the correlation entrance estimate required by Stage154; these are additional obligations, not automatic.

No actual weak-coupling entrance, relative reconstruction, full physical spectral gap at bounded physical time, continuum theory or all-group theorem is established. All Stage153 ledger gates remain open. Independent analytic review required.

## 6. Implementation

continuum-hidden-capacity.mjs computes exact harmonic numbers, rational capacity and modulation budgets (8 pi²<80), and checks the finite square shell counts, norm and coarse-grid zeros. The complex modulation and nonlinear action identity are proved analytically above. These diagnostics do not simulate actual Wilson measures, evaluate a posterior gap or establish the continuum scaling trajectory.
