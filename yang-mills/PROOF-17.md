# Stage 17 — conditional ultraviolet scaling and the full-spectrum bridge

Scope: pure SU(2), Wilson beta=4/g_0^2. The two-loop coefficients are known perturbative coefficients, not a derivation of the exact nonperturbative running coupling. All flow enclosures below are CONDITIONAL on an explicit remainder hypothesis. All spectral bridges are CONDITIONAL on full-operator or complementary-sector estimates. None is claimed to hold along the actual continuum trajectory merely from the previous strong-coupling stages.

## 1. Two-loop conventions and a conditional integral enclosure

With t=log(mu/mu_0)=log(a_0/a), the perturbative convention is dg/dt=-b0 g^3-b1 g^5+..., where for pure SU(2),
    b0=11/(24 pi^2), b1=17/(96 pi^4).
Under beta=4/g^2 this gives
    d beta/dt = c0+c1/beta+..., c0=8 b0=11/(3 pi^2),
    c1=32 b1=17/(3 pi^4).
The dimensionless ratio q=c1/c0^2=51/121. The usual perturbative asymptotic scaling is a Lambda_L proportional to beta^q exp(-beta/c0), up to corrections. The normalization constant and the nonperturbative error are not supplied by that formula.

Hypothesis H_UV: on an actual differentiable scale trajectory from beta0>0 to beta>=beta0, the exact derivative F(beta) satisfies
    |F(beta)-c0-c1/beta| <= D/beta^2
for a supplied D>=0, throughout that interval, independently of any volume parameters relevant to the intended limit. We do not prove H_UV. Assume D/beta0^2<=c0/2. Then F>=c0/2>0. Put z=c1/beta+e(beta), |e|<=D/beta^2. The exact reciprocal identity
    1/F = 1/c0 - z/c0^2 + z^2/(c0^2 F)
implies
    |1/F - 1/c0 + q/beta|
      <= C/beta^2,
    C=D/c0^2+2(c1+D/beta0)^2/c0^3.
Integrate to obtain the rigorous conditional enclosure
    |log(a0/a) - [(beta-beta0)/c0 - q log(beta/beta0)]|
      <= C(1/beta0-1/beta).
This is useful because it states the exact remainder needed to convert perturbative scaling into a controlled relation between cutoffs. The implementation uses an upper bound on C and outward rational endpoints for the two-loop term. At beta=beta0 the bound is exactly zero.

For a fixed reference physical step a0, the ideal dyadic temporal blocking level k=ceil(log(a0/a)/log 2) gives a0 <= 2^k a <2 a0. With positive log2 interval and the nonnegative t interval we enclose k using exact rational ceilings. A certificate may contain multiple possible k; it does not identify a unique physical scale unless the interval is sufficiently tight. The constant a0 is a reference physical length, not fixed by perturbation theory. Spatial volume must also be chosen sufficiently large at each lattice spacing; blocking scales in a finite lattice cannot exceed its compatible geometry.

## 2. Exact time decimation versus spatial blocking

At each finite spatial volume let A=T_phys/lambda0 be the normalized positive compact selfadjoint transfer of Stage 01 on the physical Hilbert space, with simple eigenvalue 1 and positive excited spectrum. Write r1=lambda1/lambda0. Exact time decimation by integer B>=1 acts by A^B on the SAME Hilbert space. Inserting resolutions of identity or integrating intermediate spatial configurations gives the kernel of this power. No spatial states are removed. Its first excited eigenvalue is r1^B. If a is the fine temporal step, the original and time-decimated physical gaps agree:
    -log(r1)/a = -log(r1^B)/(Ba).
The statement applies to the complete physical transfer, not just the kinetic part. It does not assert that a simultaneous spatial straight-path pushforward has transfer A^B on its smaller state space.

Hypothesis H_IR: there is a uniform r<1 for a positive compact selfadjoint normalized reference operator C on the same physical Hilbert space (or embedded there isometrically with zero extension), with its second eigenvalue <=r, and
    ||A^B-C|| <= epsilon, r+epsilon<1,
uniformly in the relevant lattice spacings and spatial volumes. Here C may depend on the cutoff and volume. This hypothesis includes control of ALL states, not just selected gauge-invariant loop observables. By the min-max principle,
    lambda1(A^B) <= lambda1(C)+epsilon <= r+epsilon.
If the physical time step satisfies Ba<=L with a common finite L>0, the fine physical gap is bounded below by
    Delta >= -log(r+epsilon)/L >= (1-r-epsilon)/L >0.
The code reports the weaker exact rational last bound. If a bound has r+epsilon=0, it forces the excited operator to vanish; the rational conclusion still holds, with the logarithmic expression interpreted by its limit. No such reference C and uniform epsilon are produced by Stage 16; the small-norm effective-action contraction does not prove H_IR. Even knowing a reference local-marginal discrepancy in TV is not an operator-norm estimate.

An alternative sufficient hypothesis for spatial reduction is an orthogonal projection P of rank >=2 on the original physical Hilbert space such that X=P A^B P on ran(P) has second eigenvalue <=r and the omitted compression Y=(I-P) A^B (I-P) has norm <=tau. Since A^B>=0, its sesquilinear form obeys Cauchy-Schwarz. Restrict x in ran(P) orthogonal to a top eigenvector of X and write y in ran(I-P). Then
    <x+y,A^B(x+y)> <= (sqrt(r)||x||+sqrt(tau)||y||)^2
                    <= (r+tau)(||x||^2+||y||^2).
This is a codimension-one subspace of the full space. Min-max implies lambda1(A^B)<=r+tau. If r+tau<1, the same physical gap estimate follows, substituting tau for epsilon. This is the positive-block argument from Stage 07; crucially, the omitted compression is not assumed small merely because the retained model is gapped.

## 3. Quantified obstructions

For two contractions A,C, the noncommutative telescoping identity for A^B-C^B bounds its operator norm by B||A-C||, also at most two. Thus a sufficient one-step norm-error budget for a fixed time-block error epsilon is epsilon/B. H_UV predicts B increasing exponentially in beta for fixed physical time. An uncontrolled O(g^k) per-step error alone cannot give this sufficient bound as beta tends to infinity. This is a limitation of that telescoping estimate, not a proof that a better method cannot exploit cancellations.

Example illustrating the lost-mode problem: a=1/N, N>=2, normalized positive diagonal transfer A=diag(1,1-a^2,1/2). At physical time 1, use A^N. Projecting onto the first and third coordinates gives compressed excited eigenvalue 2^-N, tending to zero. But the full excited eigenvalue (1-1/N^2)^N tends to one (Bernoulli's inequality supplies lower bound 1-1/N). The original physical gap satisfies
    0< -log(1-a^2)/a <= a/(1-a^2) -> 0,
by integrating 1/(1-x) from zero to a^2. The omitted compression norm is exactly the hidden eigenvalue. This example does not model SU(2); it disproves the general inference from a gapped compressed spectrum to a uniform physical gap.

Likewise a uniform positive dimensionless gap at a fixed small beta is not a scaling-limit result. The Stage 16 contraction ball only contains the Wilson interaction for beta<=1/49152 (and the proved Lipschitz iteration uses beta<=1/98304). These are infrared/strong-coupling estimates, not an ultraviolet trajectory.

## 4. A conditional continuum spectral lemma

Suppose, in addition to a uniform physical lattice gap m>0, a specified continuum construction identifies a dense span of physical states generated by renormalized centered observables, with convergent vacuum-subtracted Euclidean two-point matrix elements at positive physical times. Assume the limiting Hilbert space and its positive selfadjoint Hamiltonian H have already been reconstructed, with vacuum projector P0 and centered states dense in (I-P0)H_space. Suppose the corresponding lattice centered vectors converge in squared norm to each such limiting vector's squared norm, and their Euclidean-time matrix elements converge to <v,exp(-tH)v> for each t>0 (time rounded to lattice multiples with errors tending to zero). The finite lattice gap gives
    <v_a,exp(-t_a H_a)v_a> <= exp(-m t_a)||v_a||^2.
Pass to the limit at fixed t, obtaining the same inequality for v. Density and boundedness of the semigroup extend it to all centered vectors. The spectral theorem excludes any spectral projection onto [0,m') for 0<m'<m in the centered subspace: a nonzero vector in that spectral subspace would have expectation at least exp(-m' t)||v||^2, a contradiction. Let m' increase to m. This proves preservation of the uniform lower bound UNDER the reconstruction, density, normalization and convergence hypotheses. It is not a proof of those hypotheses or of existence/nontriviality. Restricting to a few observables with unknown spectral overlap would not suffice.

## 5. Arithmetic and remaining proof obligations

Pi is enclosed by Machin's identity pi=16 atan(1/5)-4 atan(1/239), with alternating arctan series endpoints (the identity follows from the tangent addition formula with the angle in (0,pi/2)). Logarithms reduce by powers of two to x in [1,2]; use log x=2 sum_{k>=0} z^(2k+1)/(2k+1), z=(x-1)/(x+1) in [0,1/3], with the geometric upper bound on the positive omitted tail. Negative log arguments are rejected, and positive x<1 uses reciprocal/sign. All enclosures and spectral certificates use exact BigInt rational arithmetic. Decimal examples are truncated for display, not interval endpoints for use in proof. The code does not calculate the actual nonperturbative beta function, transfer norm error, or continuum correlation functions. A conditional certificate never sets trajectoryCertified, physicalGapCertified or continuumCertified true.

Remaining requirements:
1. Prove a nonperturbative weak-coupling scale construction or use a rigorously verified alternative scale definition.
2. Establish an infrared entrance estimate for the actual effective interaction, and identify its physical transfer operator.
3. Prove a uniform full-space spectral bridge (or an omitted-sector bound) at a bounded physical time step; handle infinite volume.
4. Verify the limiting reconstruction, density, convergence and nontriviality assumptions; extend from SU(2) to all compact simple groups for the Clay problem.
No novelty or independent review claim. Lean is not implemented. The fixed-spacing strong-coupling results remain unchanged.

References:
- Two-loop lattice scaling: https://arxiv.org/abs/hep-lat/9801007 (equations 3–8 of the introduction).
- Stage 01 PROOF.md; PROOF-07.md; PROOF-13.md; PROOF-16.md.
- Clay Mathematics Institute, open problem and official formulation: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
