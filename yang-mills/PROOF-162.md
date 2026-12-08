# Stage 162 — continuous spatial Wilson flow and a growing-time amplitude bound

Scope: actual finite periodic SU(2) Wilson theory and its stationary physical path, compatible spatial extents at least max(2b,5), b>=2. Use continuous simultaneous spatial gradient flow, applied separately to each slice, before Stage156/159 averaging. Prove an explicit all-exterior second-moment bound by approximating the conditional log density on separated private smoothed links by a sum of single-link terms. Unlike Stage161, this permits some growing flow times. It does not cover fixed positive physical diffusion time in a continuum limit, nor prove a physical mass gap. Independent analytic review required.

## 1. Exact continuous flow and inverse density

Write W(U)=sum_(spatial p) Re U_p and Phi_t the round product gradient flow of W (the factor beta is NOT included in the flow time normalization). This is spatial Wilson action descent on the compact product group, a smooth diffeomorphism for each finite real t with inverse Phi_-t. Gauge transformations are product isometries preserving W, hence Phi_t is equivariant. Applied slice by slice it commutes with site-time reflection and shifts; the original fine physical path reflection identity of Stage154 continues to hold. The complete smoothed slice contains exactly the same information as the original slice, but its coarse observation need not.

Each plaquette trace is a linear spherical harmonic in each of its four distinct link variables, with round Laplacian -3 in that variable. Hence div grad W=Delta W=-12 W. The Haar Jacobian equation gives for the inverse map
    log J_(Phi_-t)(Y)=12 integral_0^t W(Phi_-s(Y)) ds.
Fix the full exterior of one interior spatial slice in the actual restored stationary Wilson path, including neighboring spatial slices and temporal links. Its conditional log density in smoothed coordinates Y is, modulo normalization,
    F(Y)= beta sum_(incident spatial and temporal p) s_p(Phi_-t(Y))
           +12 integral_0^t W(Phi_-s(Y)) ds.                (1)
Temporal exterior factors are fixed in the notation s_p. The original boundary vacuum factors are constant under this conditioning. This is the exact changed density, not a local Wilson ansatz, and the Jacobian sign is essential.

## 2. Uniform all-field sensitivity with a weighted distance

For a link e the flow vector in ambient quaternion coordinates is F_e(U)=h_e(U)-(h_e(U) dot U_e)U_e where h_e is the sum of four spatial staples, each a product of three unit quaternions or inverses. Thus |h_e|<=4. With U,V unit, writing F_e as tangent projection of h_e, the difference satisfies
    |F_e(U)-F_e(V)| <= 8|U_e-V_e| + sum_j N_ej |U_j-V_j|.
Here N_ej is the number of common spatial plaquettes containing the distinct links e,j, with zero diagonal. Indeed the change of h_e is bounded by the telescoping sum of the three chord differences per staple (inversion is a Euclidean isometry); the projection matrix I-uu^T changes in norm by at most 2|u-v|. The matrix N is symmetric, nonnegative, row and column sums <=12. Let A=8I+N. The same Lipschitz inequality holds for the reversed vector field.

For s>=0 and either sign of time, comparison of the componentwise integral inequalities by successive iteration gives
    |Phi_(+-s)(U)_e-Phi_(+-s)(V)_e|
       <= sum_j (exp(sA))_ej |U_j-V_j|.                     (2)
For example iterate the Volterra inequality, with remainder tending to zero at each finite s by the bounded row sum; the argument is valid also at zero differences without differentiating their norm. For the conflict-graph distance d(e,j), use only the connected component of j (entries between components vanish). In the expansion of exp(sA), a diagonal step costs weight one and a nonzero N step costs at most two under the factor 2^distance, by the triangle inequality. Hence, using symmetry for the column version,
    sum_e (exp(sA))_ej <= exp(20s),
    sum_e 2^d(e,j) (exp(sA))_ej <= exp(32s).               (3)
These follow from summing the weighted matrix powers with per-step row/column budget 8+2*12=32. In particular for initial configurations differing at link j alone, the total change at links of distance >=R is bounded by 2*2^-R exp(32s). More generally the factor 2 can be replaced by the initial chord difference. No small-field or Hessian-positivity hypothesis is used, and the estimate is independent of volume. It is an exponential sensitivity bound, NOT a diffusive locality theorem at large t.

## 3. Approximate factorization of the exact conditional law

In (1) anchor each original spatial plaquette term at one of its four fine links, and each incident temporal term at its single central link. Use the same spatial anchors for the integral terms. Each original spatial link belongs to four spatial and two temporal faces; anchor distance from any of a face's central links is at most one. These counts apply to the integral for every s. If one smoothed coordinate j changes by chord d0, the telescoping bound on a face and the unweighted column estimate in (3) show that the total absolute change in the terms of (1) is at most
    d0 L_t,  L_t=(6 beta+48 t) exp(20 t).                 (4)
Here 12*4=48 bounds the integral contribution, and exp(20s)<=exp(20t). If only terms whose anchors have conflict distance >R from j are considered, the central incident links have distance >=R-1, so the weighted column estimate gives the bound
    d0 2^(-(R-1)) (6 beta+48 t) exp(32t).                (5)
We use R>=1 and deliberately keep the weaker exponent R-1. These estimates also hold for any subset of the terms. The absolute sums are bounded independently of total spatial volume; the integral can be estimated before integrating. They control changes of the true nonlinear log density rather than its values up to an extensive additive constant.

Fix all smoothed variables except a nonempty selected set S of m links whose mutual conflict distances exceed 2R. Choose arbitrary fixed unit reference values for the selected variables. Allocate every term of (1), including integral terms, to a nearest selected link to its anchor (ties broken deterministically, terms in other components are constant). In that term replace all selected variables except the allocated one by their reference values. The resulting reference log weight F_ref is a sum of functions of single selected links plus a constant. For every other selected j the anchor distance is >R, since two selected links cannot both be within distance R. Telescope the replacements and sum (5) over j, with d0<=2. This gives
    ||F-F_ref||_infinity <= epsilon,
    epsilon=2m(6 beta+48t) exp(32t) 2^(-(R-1)).          (6)
The comparison is only on the m selected coordinates with the same full exterior fixed; there is no extensive comparison of complete slice densities. The reference law factors into independent one-link measures. Each factor's log weight is chord-Lipschitz with constant <=L_t by (4), because its allocated terms are a subset with all other selected values fixed. For any real observable |g|<=1, interpolate between F_ref and F; differentiation of the normalized expectation is Cov(g,F-F_ref), bounded in absolute value by 2 epsilon. Therefore
    |E_actual g-E_ref g|<=2 epsilon.                    (7)
All normalizations are strictly positive. This is an actual approximate independence comparison, not an assertion that continuous smoothed variables have strictly finite dependence.

## 4. Mean deficit without symmetry or a Hessian estimate

For a probability on S^3 with density exp(G)/Z and chord-Lipschitz log weight constant L>=0, take a maximizer of G and its chord cap of radius delta=1/(1+L). The log weight on the cap is within one of its maximum. The Stage18 Haar cap lower delta^3/8 implies that the normalized density is <=8 exp(1) (1+L)^3<24(1+L)^3. A chord cap of radius h<=1/2 has Haar measure <=h^3, as in Stage161. With h=1/[8(1+L)], the probability of such a cap is <=24/512<1/4. Take its center along the direction of the mean (arbitrary if the mean is zero). The exact unit-quaternion identity gives
    1-|E Y|=E|Y-u|²/2 >=3/[512(1+L)^2]
       >= gamma,   gamma=1/[256(1+L)^2].
Thus the mean norm of any reference factor, and of its inverse, is at most exp(-gamma) with L=L_t. This uses a weaker deficit than Stage161's Hessian-based one but all constants in it are explicit at every continuous time.

## 5. Application to the averaged holonomy and physical spectral band

Form the unnormalized mean M(Phi_t(U)) of Stage156/159 in the FIRST direction of the fixed connector order. For distinct transverse offsets Stage160 supplies a length-b central segment of private once-traversed smoothed links. Greedily select a subset at pairwise conflict distance >2R. Every conflict step changes the longitudinal base coordinate by at most one in cyclic distance, so one selection removes at most 4R+1 candidates. One can retain exactly m=ceil(b/(4R+1)) private links satisfying the separation. Freeze all other smoothed links and the full central-slice exterior. For the scalar closed-path cross term, the product reference of section3 gives an absolute mean <=exp(-m gamma) by real multilinearity and the independent quaternion mean bounds. The true conditional expectation differs by at most 2 epsilon from (7). Average the remaining smoothed variables and sum the exact pair expansion; equal-transverse pairs have fraction b^-2 and only need the bound one. With gamma from section4 we have the actual all-exterior inequality
    E[|M(Phi_t(U))|² | exterior] <= p_t,
    p_t=b^-2+(1-b^-2) min(1, exp(-m gamma)+2 epsilon).     (8)
This holds for every finite t>=0, beta>=0, and all compatible volumes, although it can be vacuous. In particular it uses the original Wilson measure; no independence or Markov property of the observed process is assumed.

Set w=|M(Phi_t(U))|². The original normalized physical transfer P satisfies P w<=p_t by the actual neighboring-slice conditional identity. By Stage160's weighted Schur argument, 0<=sqrt(w) P sqrt(w)<=p_t I and ||sqrt(w) E_r||²<=p_t/r for the physical spectral projection E_r=1_[r,1](P). Thus every unit f with physical energy <=E obeys
    integral |M(Phi_t(U))|² |f|² dmu <= min(1,exp(a E) p_t).
No bound on arbitrary rescaled functions, the posterior residual or a mass gap follows just from this moment.

## 6. A genuine growing-time regime and the limitation

Use integer R>=1+log_2[48 b^3(1+beta+8t)]+32t/log(2), rounded upward. Since m<=b, (6) gives epsilon<=1/(4b²). For example let b->infinity, beta<=b^(1/10), and 0<=t<=(log b)/100 (natural logarithm). Then R=O(log b), m>=constant b/log b, and
    L_t=O(b^(3/10)),    gamma>=constant b^(-3/5).
Consequently m gamma grows at least as a positive constant times b^(2/5)/log b and p_t->0. The estimate is uniform over all surrounding compatible volumes. If also a->0, the same suppression holds in every fixed physical energy band. This extends Stage161's fixed-depth result to a continuous flow time diverging logarithmically, without positing a small-amplitude field. The condition beta<=b^(1/10) holds on the conditional Stage17 logarithmic running regime at fixed positive physical block length, but is not a proof of that running law.

A fixed positive physical spatial diffusion time instead corresponds (with the stated bare normalization) to t of order a^-2, hence order b² at fixed physical block length. Neither (2)-(3) nor (8) establishes a nontrivial estimate at that scale: the all-field sensitivity upper grows exponentially with t. The proven bound does not imply suppression at physical flow time, does not exclude nonlinear diffusion improvements under the actual law, and is not an estimate of the full interacting spectrum. A further result must exploit dissipative/typical-background properties beyond absolute worst-field sensitivity, or use another collective probabilistic route. All Stage153 continuum gates remain open. No weak-coupling mass gap, independent scale, continuum construction or all-group theorem. Independent analytic review required.

## 7. Implementation

continuum-continuous-flow-damping.mjs uses conservative rational bounds with T=ceil(t), exp(20t)<=2^(40T), exp(32t)<=2^(64T), R=1+64T+ceil(log_2(ceil(48 b³(1+beta+8t)))). The resulting epsilon is <=1/(4b²); exp(-m gamma) is bounded by a dyadic with floor exponent (capped downward for materialization). Calculator time budget T<=256 is an implementation limit only. Finite tests check packing, anchor allocation, constants and rational budgets; no actual numerical Wilson flow or physical spectrum is computed. No proof verification or novelty claim.
