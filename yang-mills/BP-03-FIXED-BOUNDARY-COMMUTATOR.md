# BP-03 — fixed-boundary non-Abelian commutator conditional variance

Baseline 3575aa2df220f74ab0cf0f199defee6465d63f57, 2026-12-09. Follow BP-01-02-GAUSSIAN-CONTROL.md. We isolate an exact gauge-invariant local non-Abelian response in the original four-dimensional Wilson measure with fixed rectangle boundary, and obtain an extensive block Dirichlet form lower for a separated family. This differs from PROOF-257.md in that the two holonomies share a single resampled edge, their ordered product is fixed, and the variance lower is uniform in the remaining single-link tilt after factoring out the fixed boundary amplitude. The collective covariance upper and full physical BP remain open. No mass gap.

## 1. Statement

Use the original untwisted four-dimensional isotropic periodic SU(2) Wilson law mu on side N divisible by four, beta>=8, normalized fundamental trace. Assume the inherited PROOF-53 entropy parameter B=1+(6+2/N^4)log 2+log(beta/8)/N is bounded by B0. This holds along beta=O(log N) with beta diverging. The lower estimates below do not need B0; upper moments use it.

Choose two adjacent coplanar elementary plaquettes sharing a positive edge e from x to y. Orient their based holonomies P,Q at x so that P=A U_e^(-1), Q=U_e B, where A is the three-edge outer path from x to y and B the other three-edge outer path from y to x. Then C=PQ=AB is the outer rectangle holonomy, independent of U_e. Reversal of orientation leaves each scalar Wilson trace unchanged. Define
    J=|PQ-QP|^2,   O=beta^2 J.
Here unit quaternions use the real Euclidean norm. This is a genuine gauge-invariant center-even scalar of the original links: both based products are conjugated by the same root gauge. It vanishes identically for commuting group elements, hence in U(1).

Let E_e be conditional expectation given all links except e. There are absolute constants c1,c2>0 (the upper constant may depend on B0) such that
    c1 <= E_mu Var(O | outside e) <= Var_mu(O) <= c2.       (1)
More precisely at every fixed exterior, writing b=Im C,
    Var(J | outside e) >= c |b|^4/(1+beta)^2.              (2)
For a family of the same two-face rectangles at roots on the four-spaced coordinate grid, with their shared edges as private links, write O_i for their observables and f=sum_i a_i (O_i-E_mu O_i). Then for the exact translated n-cube block Dirichlet form of the main BP target, n integer 1<=n<=N,
    D_n(f):=n^(-4) sum_B E_mu Var(f | outside B)
              >= c1 sum_i |a_i|^2.                        (3)
This is not a bound proportional to Var_mu(f) for arbitrary coefficients: the unconditional collective covariance Gram is not controlled in operator norm.

## 2. Exact fixed-product identity

Write P=p0+v and C=c0+b. Since Q=P^(-1) C,
    PQ=C,   QP=P^(-1) C P.
Multiplying their difference by P on the left preserves its norm, and PC-CP=2 v cross b as imaginary quaternion. Therefore
    J=4 |v cross b|^2.
If b!=0, this is 4 |b|^2 |Pi P|^2, with Pi the rank-two real orthogonal projection in R^4 onto the imaginary plane perpendicular to b. If b=0 both sides of (2) vanish. This identity exhibits variation of a noncommutative split even though its boundary product is held fixed. No expansion of the group product or curvature is used.

Condition on all links except e. Every incident Wilson trace is linear in the quaternion U_e (inversion is also real linear). Consequently its conditional law, and the orthogonally transformed law of P=A U_e^(-1), has density exp(H m dot q)/Z(H) with H<=6 beta, |m|=1 (choose any m if H=0). This is the exact original one-link tilted Haar law, even at frustrated exteriors.

## 3. Uniform angular variance for every rank-two projection

For any unit mode m and rank-two orthogonal projection Pi in R^4, write the tilted quaternion q=t m+sqrt(1-t^2) xi, with t=q dot m. Conditional on t, xi is uniform on the unit S^2 in m-perpendicular, because the tilted density depends on t alone. Let M denote the compression of Pi to that three-dimensional space. It has an eigenvalue 0 and an eigenvalue 1: the kernel and range of Pi are two-dimensional, and each intersects the three-dimensional space in at least one dimension. The third eigenvalue a lies in [0,1]. For uniform xi on S^2, the usual second/fourth moments E xi_i^2=1/3, E xi_i^4=1/5, E xi_i^2 xi_j^2=1/15 yield
    Var(xi^T M xi) = (2/15)[1+a^2-(1+a)^2/3] >=1/15.
The linear and centered quadratic parts of
    |Pi q|^2=t^2 |Pi m|^2
           +2 t sqrt(1-t^2) <Pi m,xi>
           +(1-t^2) xi^T M xi
are uncorrelated at fixed t by the sign symmetry of xi. Thus conditional variance given t is at least (1-t^2)^2/15.

We use only the inherited density upper D_beta=16(1+6 beta)^(3/2) for tilted Haar with H<=6 beta (FROZEN-COVARIANT-DIFFUSION.md). For any axis m and 0<delta<=1/2, the two spherical caps sqrt(1-(q dot m)^2)<delta have total Haar probability <=4 delta^3. Indeed their perpendicular three-coordinate chart is a ball of radius delta on each hemisphere, with Haar density 1/(2 pi^2 sqrt(1-|z|^2)), bounded there, so the claimed deliberately loose constant follows by ball volume. Choose delta=(8 D_beta)^(-1/3)<=1/2. The tilted probability of the two caps is at most 1/2. Therefore E (1-t^2)^2>=delta^4/2>=c/(1+beta)^2. Taking the expected angular variance proves
    Var(|Pi q|^2) >= c/(1+beta)^2.
This bound is uniform in the mode, tilt and projection, including the case of arbitrary exterior alignment. With the exact identity of section 2 it proves (2).

## 4. Actual boundary-amplitude lower and matching upper

For the outer rectangle C choose any one of its six distinct outer edges e' (different from e). The rectangle product contains that quaternion exactly once or its inverse. Condition on all other original links, including e. Again the conditional law of C is an orthogonal image of a single tilted Haar variable with field at most 6 beta. The same two-cap argument now with axis equal to the real unit I gives
    E_mu |Im C|^4 >= c/(1+beta)^2
uniformly in volume. No independence of C and the free-edge tilt is needed: the lower (2) is pointwise in the exterior and its boundary amplitude is measured by this separate integration. Hence
    E_mu Var(J | outside e)>=c/(1+beta)^4.
Multiplication by beta^4 gives the lower in (1), since beta>=8.

For the matching upper write d_P=1-Re P, d_Q=1-Re Q. Direct quaternion multiplication also gives J=4 |Im P cross Im Q|^2 <=16 d_P d_Q. PROOF-53.md section 1 implies uniformly bounded fourth moments of beta d_p under B<=B0: integrate the single-face tail exp[-(7/32)(beta d_p-768 B0/7)_+]. Cauchy-Schwarz therefore gives
    E_mu O^2 <=256 E_mu[(beta d_P)^2(beta d_Q)^2] <=C(B0).
This proves (1) by total variance. No weak-field Gaussian approximation or assumption of independent plaquettes is made. The natural variance scale beta^-4 for J is matched after averaging, rather than a bound only on a worst exterior.

## 5. Extensive block conditional variance

For definiteness choose e_i in positive direction 1 at each root x with all four coordinates multiples of four, with the two adjacent (1,2) faces lying above and below that edge in direction 2. Their six outer edges and shared edge are within x_1 offsets [0,1], x_2 offsets [-1,1], and fixed other coordinates. Distinct such rectangles have disjoint link sets and the private edges cannot occur together in an elementary plaquette (parallel links sharing one face must have starting positions separated by a single transverse unit). The same properties hold periodically at N divisible by four, N>=4.

For each translated half-open n^4 cube B of positive link bases, let I_B be the indices with e_i in B. Reveal all original links except those private edges. The revealed sigma algebra contains outside B. The remaining variables are conditionally independent tilted Haar because each original face contains at most one free edge. Each O_i for i in I_B depends only on its own free edge given the revealed variables; the other O_i are measurable. Thus conditional variance of the complex or real linear combination f given these revealed variables is exactly the sum of |a_i|^2 times the individual conditional variances. Conditioning on the full complement of just e_i would give the same one-edge conditional law, since no other free edge occurs in any incident plaquette or in O_i. By the law of total variance and (1),
    E Var(f | outside B) >= c1 sum_(i in I_B) |a_i|^2.
Each private edge is contained in exactly n^4 translated cubes by periodic translation, including wrapping cubes. Summing and dividing by n^4 proves (3). The proof needs neither a simultaneous good exterior nor an independence assumption on the actual unconditioned O_i.

The diagonal conditional response lower controls the coefficient Euclidean norm, not the physical variance of f. In fact (1) and Cauchy-Schwarz give only Var f<=C M sum |a_i|^2 for M roots without a collective covariance estimate; this loses volume. Even if an actual uniform covariance Gram upper were proved on this family, that would give BP only on its linear span, not on all gauge-invariant functions. There are many other local and nonlocal physical observables. The free three-color Gaussian model can also have nonzero cross-square polynomial observables with local innovations while its collective singlet BP gap vanishes; having a nonzero commutator probe is not by itself a gap mechanism. In the actual U(1) group the exact observable J is identically zero. These distinctions are essential.

## 6. Handoff and next target

The precise BP-03 local mechanism is a variance of a noncommutative factorization with boundary product fixed. Equation (3) is an actual original-measure block Dirichlet lower on a specified extensive family, not a proof of BP-03 in an all-function or collective sense. Next test whether fixed-boundary responses of such probes can control their predictable/exterior components at physical scales; a meaningful advance must control the full covariance or construct a genuine comparison covering all physical functions. Do not iterate independent local probe estimates as progress on the infrared gap. The earlier Stage257 already exposed the distinction between innovations and the unscreened Gram; that issue is not resolved here. No BP-04 through BP-07, historical gate closure or continuum quantum mass gap.

Prior art: the quaternion commutator and exact ordered face multiplication are elementary group identities; tilted Haar is the classical von Mises–Fisher law, see Hillen et al., Moments of von Mises and Fisher distributions and applications, DOI 10.3934/mbe.2017038, and First and Second Moments of Spherical Distributions That Are Relevant for Biological Applications, DOI 10.3390/axioms14100743 (public abstracts/excerpts inspected). General angular-moment formula and conditional variance arguments are standard. Internal PROOF-241.md and PROOF-257.md contain related commutator/determinant probes and local innovation Grams with different private-edge geometry. Candidate increment is the fixed-boundary factorization variance (2) and its actual averaged scale and block lower. No exhaustive novelty audit or independent correctness review.

Diagnostics: 1000 deterministic quaternion product checks of J=4|Im P cross Im C|^2 with Q=P^(-1)C, maximum discrepancy 2.67e-15; 101 scalar angular variance checks over a=0,.01,...,1, minimum 1/15. All passed. These are local algebra diagnostics, not the full Wilson simulation, complete BP theorem validation, or repository suite. No executable files changed. Preserve candidate derivation in ORIGINAL-PROOFS.md; no new numbered continuum milestone.
