# Stage 118 — exact global conditional quadratic fields and a center-even two-well obstruction

Scope: actual finite periodic spatial SU(2) Wilson theory with extents >=3, in the exact periodic curvature coordinates of Stage117 and the restored stationary finite-window law of Stage35. Derive the precise conditional quadratic/linear action structure and exhibit a family of actual admissible exteriors where even the projective global two-site conditional gap degenerates. The estimate can survive increasing spatial dimensions under an explicit budget. NOT an unconditional physical gap upper, not a proof of absence of a mass gap, and not a continuum theorem. Independent analytic review required.

## 1. Exact conditional Bingham-linear structure

In Stage117's coordinates, Q denotes the selected rooted curvature matrices, and H_i in SU(2) the three root winding products at a spatial slice. The product Haar reference is exactly preserved; the true Wilson weight is not a product. For fixed Q and the other H variables, a spatial face depending on H_i contains it twice (one inverse in the original face). Each occurrence is a real-linear isometric function of its four real quaternion coordinates, since the wrap link has the form A_e(Q) H_i B_e(Q). Its half trace is therefore a real homogeneous quadratic form in H_i. Every face independent of H_i contributes a constant. Thus the spatial conditional log weight is beta H_i^T M_i H_i, up to a constant, with M_i real symmetric and depending on Q and the other H. This is an exact quadratic spherical (Bingham) weight, not a weak-field expansion. Scalar multiples of identity in M_i change only normalization. A temporal face involving H_i contains it once and the corresponding H_i at the adjacent time once, giving a real bilinear form. Hence with both neighboring times fixed the exact one-site conditional weight is of the form

    exp[ beta (h_i dot H_i + H_i^T M_i H_i) ].

With two consecutive times free the conditional density has two such quadratic/linear weights and a bilinear time interaction. The coefficients can depend strongly on the actual curvature and temporal environment. Fixing those data is legitimate in the finite restored stationary path with endpoint fields fixed: the actual vacuum factors are constant in the conditional integration. No use of an approximate ground-state wavefunction, or an assumed stationary Markov chain for H alone, is made.

A quadratic term plus a linear field can have multiple minima in the projective (center-even) observable space. In particular compactness and the small NUMBER of global variables do not by themselves imply a uniform conditional spectral lower. The following realizes this obstruction within the original Wilson action.

## 2. A concrete two-site conditional Wilson law

Choose distinct spatial directions i,j and let k be the remaining direction. Set L_j,L_k>=3 and A=L_j L_k (area of the direction-i seam). Use a four-slice stationary window with time slices 0,1,2,3. Fix all curvature coordinates Q_t=I. Fix, at all four slices, the two spectator global holonomies

    H_j = 3/5 + (4/5) e_1,      H_k = e_2,

where e_1,e_2,e_3 are a fixed orthonormal positively oriented imaginary-quaternion basis (these COLOR labels are not spatial axes). Fix H_{i,0}=H_{i,3}=e_1. The only two free variables are q=H_{i,1} and v=H_{i,2}. Other spatial and temporal data are conditioned on in Stage117's exact chart. With Q=I all nonwrap links are I and all direction-i wraps equal H_i, etc. The residual root conjugation does not have to be fixed in an invariant observable; the specified chart exterior is simply a representative.

At the central time bond 1->2 set all temporal links I. At each outer bond 0->1 and 2->3 set temporal links at a specified subset of vertices on the direction-i source seam x_i=L_i-1 to -I, and all other temporal links I. The targets of the direction-i wrap links lie on the distinct plane x_i=0, and the sources and targets are in bijection. Choose exactly (A-h)/2 negative source signs, with

    h=2 L_j-(A mod 2).

This is a nonnegative integer count: h and A have the same parity, 0<h<=A since L_k>=3. Each selected sign reverses exactly one direction-i wrap temporal face on that bond; all the other i seam faces have positive sign. Thus the net outer linear field in direction e_1 is h. Temporal factors involving the other directions are independent of q,v because all their holonomies are fixed. The temporal signs can contribute to the fixed action but do not alter any of the following relative weights.

Write q=(q0,q1,q2,q3), v similarly. Stage117's exact commutator identity at Q=I gives the q-dependent spatial defect (ignoring the fixed spectator pair)

    U(q)=K1 q1^2+K2 q2^2+(K1+K2) q3^2,
    K1=2 L_j, K2=(32/25)L_k.

Indeed the H_k=e_2 commutator penalizes q1,q3 with coefficient 2L_j, and the H_j commutator penalizes q2,q3 with coefficient 2L_k*(4/5)^2. The exact conditional density against Haar(q) Haar(v) is proportional to

    exp(beta W(q,v)),
    W=h(q1+v1)-U(q)-U(v)+A q dot v.                      (1)

This has no ignored potential term depending on q or v: the other original Wilson factors and the true stationary boundary weights are fixed. In particular the central bond is positive alignment, while the two outer fields compete with the quadratic spatial penalty.

## 3. Exact minima, stability and neutral observables

Set c=h/(2K1)=h/(4 L_j), so 5/12<=c<=1/2. Complete the squares in (1). Its maximum is W_max=A+h^2/(2K1), attained at exactly two pairs (q,v)=(q_+,q_+) or (q_-,q_-), where

    q_±=(±sqrt(1-c^2), c, 0, 0).

Indeed on S^3 x S^3 the nonnegative action excess is exactly

    E(q,v)=W_max-W(q,v)
       = K1[(q1-c)^2+(v1-c)^2]
         +K2(q2^2+v2^2)+(K1+K2)(q3^2+v3^2)
         +A(1-q dot v).                                (2)

Every term is nonnegative, and equality requires q=v and the displayed scalar and imaginary coordinates. The two states are not related by q->-q because c>0. The sign of the physical center-even quantity

    F_i(H)=s(H_i) s(H_j) [Im H_i dot Im H_j]

distinguishes the two wells. It is invariant under simultaneous root conjugation, and under independent center signs of H_i,H_j,H_k: the two factors depending on each flipped variable change signs together. At the specified exterior its sign is sign(q0 q1). This is a noncentral global degree of freedom, not a center-odd Ising variable.

Let l=min(L_j,L_k), g=l/32. If E<g, then for each of the two variables |q1-c|<1/8 because K1>=2l, and q2^2+q3^2<1/32 because K2>=l. Therefore q1>5/12-1/8=7/24>1/4, q1<5/8, and

    q0^2 > 1-25/64-1/32=37/64>1/4,

and the same holds for v. If q0 and v0 had opposite signs then |q-v|>1, hence A(1-q dot v)>A/2>g, a contradiction. Thus outside E>=g the two sign observables agree, and each variable stays in its own plateau separated from the equators q0=0 and q1=0. This is a deterministic barrier of order the smaller transverse LENGTH, not a bound obtained by fitting probabilities.

## 4. Explicit concentration estimate on the exact conditional law

The log-weight W without beta in (1) is Lipschitz in either quaternion variable with constant

    D=h+2(K1+K2)+A.

This follows from the unit-norm tangent derivative bounds for the linear terms and the operator norm bound on the derivative of the positive diagonal quadratic U. Take a product of two round S^3 caps of radius r=min(1,g/(4D)) around either maximizing pair. By varying the variables sequentially, E<=2Dr<=g/2 throughout the product cap. The normalized Haar mass of each cap is >=r^3/32 for 0<r<=1 (Stage111). Therefore for the actual conditional probability,

    Pr(E>=g)<=p=min(1,(32/r^3)^2 exp(-beta g/2)).          (3)

This integrates only TWO quaternion variables. There is no entropy factor proportional to the spatial volume or number of local curvature variables: those variables are FIXED in this conditional law. For fixed geometry beta->infinity, p->0. More generally the sufficient condition is

    beta min(L_j,L_k)/64 - 2 log(32/r^3) -> +infinity.

With comparable increasing transverse lengths, r is bounded below by a constant times 1/l and the logarithmic term is O(log l). Thus even along sequences of growing comparable spatial lengths with beta bounded below by a positive constant, this sufficient estimate tends to zero. This includes the hypothetical fixed-physical-size weak-coupling cutoff growth as a CONDITIONAL counterexample. Unlike Stages111-112, the two-variable cap argument itself does not require beta to dominate a volume-sized entropy. It supplies NO estimate on the stationary probability of the specified curvature, spectator and temporal exterior; Q=I is a measure-zero exact assignment, not a typical path condition.

For finite beta and finite extents the conditional density is smooth strictly positive relative to the two Haar variables, so exact exterior values define a continuous version of the kernel. Under nearby exterior data the moments of the sign observable are continuous (at the specified nonzero spectator scalar and imaginary part its zero boundary has Haar measure zero; use dominated convergence). All relevant finite marginal distributions in the chart have full support, from the positive restored stationary density and the Haar-preserving transformation. Therefore the lower angle limits also apply to essential-supremum conditional coefficients. The neighborhoods may shrink with beta or volume; no lower on their stationary mass is inferred.

## 5. Conditional center-even maximal correlation and two different reference gaps

The joint density (1) is invariant under simultaneous reflection (q0,v0)->(-q0,-v0), leaving other coordinates fixed. It is also symmetric under swapping q,v. Define f(q)=sign(q0 q1), f(v)=sign(v0 v1), with an arbitrary zero convention on the null zero sets. Both have mean zero and variance one under their actual conditional marginals by reflection, and are center-even. The observable from section3 gives the same f in this exterior. The two signs can disagree only on E>=g, so

    <f(q) f(v)> >= 1-2p,
    rho_even >= max(0,1-2p).                             (4)

Here rho_even is the maximal correlation between the two projective variables under this specified actual conditional joint law; any larger observable class also satisfies the lower. It is not a physical temporal spectral ratio.

There are two precise consequences for auxiliary dynamics on the conditional pair, both using the exact conditional law. First take the rate-one heatbath sum refreshing q or v separately, restricting to center-even test functions in each coordinate for the variational quotient (one can equivalently project to the joint projective marginal and its two conditional expectations). On the projective marginal use the centered test F=f(q)+f(v); if R=E f(q)f(v)>-1, its variance is 2(1+R). Conditional prediction Cauchy-Schwarz gives E Var(f(q)|[v])<=1-R^2 because f(v) has unit norm; the reverse estimate is identical. Hence its energy quotient is <=1-R, so for p<1/2 the actual conditional two-site projective heatbath gap is <=2p. The same test also bounds the full pair heatbath gap since additional conditioning on the raw variable can only decrease conditional variance. We do not assert that the raw conditional law is separately invariant under the two sign flips: the linear and temporal terms are not. Projective marginal means pushforward under each sign quotient, with its own conditional expectations.

Second consider the round-gradient Dirichlet form on the two raw quaternion variables with exact conditional weight (1). Let clip(z)=max(-1,min(1,z)), and use the even Lipschitz test u(q)=clip(2q0) clip(4q1). At this exterior it can be expressed using s(H_i) and the component of Im H_i along sign(s(H_j)) Im H_j/|Im H_j|, making it invariant under root conjugation and each center sign. Reflection gives mean zero. On E<g it equals ±1 and its gradient vanishes almost everywhere. Everywhere its round gradient norm is <=6 by the product rule and unit coordinate gradient bounds; Lipschitz functions are in the usual weighted Sobolev form domain on the compact smooth positive density. Thus

    Var(u)>=1-p,    integral |grad u|^2 <=36p,
    conditional round-gradient gap <=36p/(1-p)         (p<1).

This is a variational upper for a specific conditional diffusion form, not a bound on the physical lattice kinetic operator in the Q,H coordinates. It also bounds the quotient for center-even trial observables, without assuming that raw gradient dynamics preserves that subspace. The conclusions show an actual obstruction to uniform conditional coercivity, even with exact non-Abelian global potentials and neutral tests. They do not say that an exact JOINT refresh of the whole conditional pair is slow; it resamples both wells at once.

## 6. Interpretation and next mathematical requirement

One may choose k to be the direction whose coherent central winding set was removed in Stage113. At the specified Q=I exterior all direction-k straight loops equal e_2 at every time, with half trace zero; every allowed q,v configuration therefore lies in the good region of that exclusion. So the present conditional example is not removed by that specific censoring. The continuous positive spectator margin also persists in sufficiently small exterior neighborhoods at fixed finite geometry.

This addresses a different issue from the center sign chain in Stage117: the two wells differ in a center-EVEN mixed scalar/vector observable, and are produced by competition between true non-Abelian commutator penalties and conditional temporal fields. It is a counterexample to any inference of uniformly fast global conditional modes solely from the exact small number of coordinates, the compactness of the group, or the absence of center-odd excitations. A uniform conditional-over-exterior elimination based on either of the reference gaps in section5 cannot close using such an inference. It is not a negative result for the physical Yang-Mills mass gap, nor for an averaged energy-relative collective estimate, nor for a different block update. The original ground-state normalized transfer includes fluctuating Q and temporal variables; fixing them can create barriers that are bypassed by their joint evolution. What is required next is an estimate on the actual joint curvature/global posterior or a different collective mechanism that allows those variables to evolve together and does not rely on uniform conditional coercivity. No nonperturbative running scale, continuum construction or weak-coupling physical gap is established.

## 7. Implementation

global-projective-wells.mjs supplies exact rational geometry and quadratic coefficients, the deterministic barrier and product-cap budget, conservative dyadic probability and reference-gap bounds, and a finite quaternion-coordinate diagnostic checking the completed-square identity and reflection symmetry. Large exponents are recorded symbolically and materialized with a conservative cap of 4096. Tests are arithmetic and finite geometry/model checks, not Wilson spectrum integration or independent analytic verification. No novelty or formal verification claim.
