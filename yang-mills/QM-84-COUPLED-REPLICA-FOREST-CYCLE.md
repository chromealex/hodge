# QM-84 — Coupled replica stitching on forests and winding cycles

Baseline 0a823e8d3de0b2945df7c1cdfc97c0453452ab69 (QM-83).
Goal: go beyond independent face twirls, keeping common relative gauge variables and their exact normalization. We obtain a joint forest bound for arbitrary original Wilson fields and an exact winding-cycle representation at a pure-gauge reference. These are restricted coupled swap integrals, not a proof of signed source decay.

## 1. Exact graph reduction for plaquette-separated swapped links

Consider the ordinary periodic four-dimensional lattice of side N>=4. Let E be a deterministic set of positive links such that every plaquette contains at most one element of E. This does NOT require the swapped links to have disjoint endpoints. Let P(E) be the affected plaquettes; each selected link has six incident faces and these face sets are disjoint. Fix arbitrary configurations U,V, independently gauge rotate V by Haar g_x at each vertex, and exchange U,V^g on all selected links. In the following integral only the weights of P(E) in both replicas are included; all other plaquette weights are unchanged by this operation. Let I_E(t) be the Haar integral over g of exp(t times the sum of the affected plaquette half-traces in the swapped pair), t>=0.

Suppose first that the graph of E is a forest. By separate fixed gauge changes of U and V, all selected links in both fields can be set to identity. This changes neither I_E nor the original affected trace sum: a common gauge change commutes with swapping, and the remaining relative gauge change is absorbed by independent Haar g. Forest acyclicity is necessary for this simultaneous tree choice without a holonomy restriction.

For each oriented selected edge e:x->y, let a_e,b_e be the six-staple sums in the two fixed gauges, using the convention that the unswapped six-face trace sum is Re(U_e conj(a_e)) or Re(V_e conj(b_e)). The staple sums are ordinary quaternions, with norms <=6; they involve only unselected links. Thus in the chosen gauges
    Re a_e+Re b_e = 12-D_e,
where D_e is the sum of the twelve original plaquette defects 1-Re P in both replicas incident to e. In particular 0<=D_e<=24.

After the relative gauge transform and swap, the first replica's six-face sum is Re(g_x g_y^-1 conj(a_e)); the second's is Re(g_y conj(b_e) g_x^-1)=Re(g_x b_e g_y^-1). This holds for every face independently of its orientation by cyclic trace and inversion invariance. Consequently the exact graph integral is

    I_E(t)=int prod_{e:x->y in E} exp[t H_e(g_x,g_y)] prod_x dg_x,
    H_e=Re(g_x g_y^-1 conj(a_e)+g_x b_e g_y^-1).         (1)

Unselected vertices not in E integrate to one. The dependence on the original fields is retained in the two staple sums per selected edge. This reduction uses no weak-field expansion. For graphs with cycles, a simultaneous identity gauge for selected links is possible only when their two original graph holonomies are trivial; (1) is not asserted in that gauge for arbitrary cyclic data.

## 2. Coupled forest integration and normalized weight comparison

Define Z(t)=int exp(t Re g) dg, an even function increasing in |t| (by symmetry of Re g and monotonicity of cosh). Holding g_y fixed, H_e is linear in g_x as a real quaternion coordinate. Its Euclidean coefficient has norm <=12 by the triangle inequality. Its value at g_x=g_y equals Re a_e+Re b_e=12-D_e, so the coefficient norm is also >=|12-D_e|. Holding g_x fixed gives the same bounds on the linear coefficient in g_y (inversion is real-linear quaternion conjugation). Haar invariance or spherical symmetry gives exactly the integral Z(t times the coefficient norm) at either endpoint.

Integrate a leaf of the forest first. It belongs to just one remaining edge interaction. Bounding the leaf integral by its endpoint-uniform lower and upper and then repeating leaf elimination proves

    prod_{e in E} Z(t |12-D_e|) <= I_E(t) <= Z(12t)^|E|. (2)

The leaf bounds apply even when previously integrated factors have been replaced by constants, so no independence of original staples or adjacent face weights is assumed. The lower bound is not generally an equality.

Let R_E(t) be the gauge-averaged affected weight ratio, i.e.
    R_E(t)=I_E(t) exp[-t sum_e (12-D_e)].
The denominator is the exact original affected weight of the two fixed fields; it is not the global Wilson partition function. Write z(t)=e^-t Z(t) for t real. Since Z is even, and z(t)=int exp[-t(1-Re g)] dg is nonincreasing on the real axis, (2) gives

    z(12t)^|E| <= R_E(t) <= z(12t)^|E| exp(t sum_e D_e). (3)

For two globally pure-gauge original fields, choose both identity gauges and a_e=b_e=6; equality holds in both bounds. More generally equality also holds for a flat affected set on a forest, since its six staples then all equal the selected edge in the appropriate orientation.

The result applies directly to the original two-replica periodic Wilson expectation with arbitrary field-dependent defects on the right, but controlling that exponential defect factor at t=beta is a separate problem. At t=beta the expectation of the full affected weight ratio over the two independent Wilson laws and independent relative gauges is exactly ONE, because for each fixed relative gauge the transformed replica has the same Wilson law and the exchange is a product-Haar-preserving involution on the two fields. Unchanged factors cancel from the ratio. This explicitly forbids interpreting the small flat-reference lower bound or the z(12t) factor alone as a small normalized physical partition ratio.

At t<=7 beta/64, under the inherited joint defect exponential estimate in QM-82 (ordinary periodic N divisible by four, beta>=8, independent review pending), the upper of (3) after expectation is <=[z(12t) exp(12 b0)]^|E|, since the affected sets have six distinct plaquettes per selected edge per replica and the replicas are independent. This is a fractional weight-ratio estimate, not the normalized full-beta covariance. It cannot replace the signed source integrand.

## 3. Exact winding-cycle normalization at a pure-gauge reference

There is a concrete family of admissible cyclic E: one straight periodic direction-0 line of N links with the other three coordinates fixed. No plaquette contains two of these selected links: its opposite direction-0 edge lies on another line. Consecutive selected edges share vertices and their surrounding faces have shared relative gauge variables.

At two pure-gauge original fields (in particular U=V=I), (1) becomes the SU(2) nearest-neighbor principal chiral graph integral
    I_E(t)=int prod_{xy in E} exp[lambda Re(g_x g_y^-1)] prod_x dg_x,
    lambda=12t.
For a path the exact answer is Z(lambda)^|E| by Haar leaf integration. For a simple cycle of length L>=3 it is instead the trace of the Lth power of central convolution with the weight exp(lambda Re g). Let a_j(lambda)=int exp(lambda Re g) chi_j(g) dg and d_j=2j+1. Peter-Weyl diagonalization of normalized central convolution gives eigenvalues
    r_j=a_j/(d_j Z(lambda))
with multiplicity d_j^2. The r_j are nonnegative by the tensor-power expansion of the exponential in the fundamental character (QM-83); r_0=1. Hence the exact normalized cycle ratio is

    R_cycle(t)=z(lambda)^L [1+sum_{j>0} d_j^2 r_j^L].    (4)

Convolution is Hilbert-Schmidt on Haar L2 for finite lambda, and L>=2 gives summable eigenvalues to the Lth power; the trace formula follows also by repeated character convolution and evaluation at identity. No multiplication of independent single-face twirls has been used. Equation (4) includes the collective closure correction exactly. For lambda>0 it is strictly larger than z(lambda)^L since the fundamental coefficient is positive (integrate the odd coordinate against the positive tilt). This pure-gauge reference includes no assertion about a typical Wilson field.

An explicit all-spin control is available for the cycle correction. If theta is the group angle and d>=2, the normalized character sin(d theta)/(d sin theta) is an average of d unit phases. Pair consecutive phases, each pair having absolute average |cos theta|. The paired fraction is >=2/3, hence its modulus is <=1-(2/3)(1-|cos theta|), including at endpoints by continuity. Averaging under the normalized positive tilt gives

    0<=r_j<=1-(2/3) E_lambda(1-|Re g|), j>0.              (5)

For lambda>=1 the radial Haar density in x=1-Re g is (2/pi) sqrt(x(2-x)) on [0,2]. The elementary bounds
    c lambda^(-3/2)<=z(lambda)<=C lambda^(-3/2),
    c=4/(3 pi e 2^(3/2)), C=pi^(5/2)/2^(5/2)
follow respectively by integrating x in [0,1/lambda] (even the larger constant 4/(3 pi e) is valid) and using the Gaussian angle bound 1-cos theta>=2 theta^2/pi^2, sin theta<=theta. On x in [1/(2lambda),1/lambda], 1-|Re g|=x, and the unnormalized integral of x is >= lambda^(-5/2)/(pi e 2^(3/2)) >=lambda^(-5/2)/(4 pi e). Dividing by the upper for z yields E_lambda(1-|Re g|)>=1/(4 pi e C lambda). Thus (5) gives r_j<=1-c1/lambda, c1=1/(6 pi e C).

Parseval gives sum_j d_j^2 r_j^2=Z(2lambda)/Z(lambda)^2=z(2lambda)/z(lambda)^2 <= C2 lambda^(3/2), C2=C/(2^(3/2)c^2). Combining with (4)-(5),

    0<=R_cycle(t)/z(lambda)^L-1
       <= C2 lambda^(3/2) exp[-c1(L-2)/lambda].          (6)

The normalized closure correction therefore vanishes when L/(lambda log lambda) tends to infinity as lambda grows. In particular L=N and t proportional to a logarithmically growing beta are included. This is decay of an auxiliary relative-frame convolution correction on a specified pure-gauge pair, not of physical neutral correlations. The convolution mechanism itself is not exclusive to non-Abelian groups.

## 4. What fails in independent spin-network counting

For a single selected edge on a pure-gauge pair the six affected plaquette-pair factors use exactly the SAME relative group element. The exact averaged ratio is z(12t), not z(2t)^6. As t grows, the elementary radial integral has scale z(t)=Theta(t^-3/2) (bounds above). The correct joint factor has scale t^-3/2; multiplying six single-face factors would yield t^-9, underestimating it by order t^(15/2). On a forest the same discrepancy accumulates per selected edge, even though its edge variables can be integrated leaf by leaf. On a cycle the additional correction (4) occurs. Thus inverse-dimension factors from local Schur contractions must be counted in the actual connected integral rather than assigned independently to every plaquette. This is an exact concrete example of collective shared-variable effects, not a general higher-valence intertwiner estimate for arbitrary four-dimensional spin foams.

The normalized full-beta expectation identity in section 2 also shows why the restricted fractional-weight suppression cannot yield a bound on the actual source-pressure difference. It would be erroneous to discard the original defect factor at beta or to insert the flat cycle answer into the actual vacuum measure. The signed source insertions are not controlled by (1)-(6).

## 5. Decision, prior art, handoff

The coupled forest bounds and pure-gauge cycle identity are an explicit step beyond the independent face calculation of QM-83, but no genuine long-distance signed contraction follows. The graph restriction (at most one selected edge per face) excludes general swap regions and higher-valence overlapping face intertwiners. The exact physical problem remains to estimate the signed connected contribution of the original interacting measure with its normalized source denominator, or to obtain a different strictly interacting infrared bound. A useful next test would compare exact source-inserted relative-frame graph integrals on connected strips with nontrivial holonomy and branching, rather than counting another local inverse-dimension factor. Stop this specific route if it yields only auxiliary-frame mixing. No BP, IR, SSC or continuum gate closed.

Prior art: Drouffe and Zuber, Strong coupling and mean field methods in lattice gauge theories, Physics Reports 102 (1983), 1-119, https://www.lpthe.jussieu.fr/~zuber/MesPapiers/dz_PR83.pdf, indexed section 3.1.3 on character expansion and Haar orthogonality; SU(2) principal chiral model with tensor renormalization group on a cubic lattice, Phys. Rev. D 110, 034519 (2024), https://doi.org/10.1103/PhysRevD.110.034519, indexed equations 2.8-2.10. Principal chiral graph weights, character convolution and cycle traces are classical. Candidate incremental application: exact arbitrary-field Wilson replica staple reduction on an admissible forest, two-sided normalized leaf bounds and explicit comparison of shared-face versus independent-face suppression, with the cycle correction estimate in the same representation. No general novelty claim, no exhaustive literature audit or independent correctness review.

Tests: qm84-test.mjs, 499866 deterministic auxiliary checks PASS in isolated JS runtime. Includes 20000 random staple coefficient identities and norm bounds at both endpoints, six radial quadratures with 40 normalized character coefficients and finite-sum cycle-tail arithmetic, and exhaustive plaquette incidence for winding lines on N=4,8,16. Maximum scaled numerical residual 1.50e-15 (rounded upward). The cycle trace equality and infinite-spin bound are analytic; the tests check finite coefficient sums rather than evaluating a full interacting graph integral. No Wilson vacuum simulation, independent verification of inherited defect moments, or full repository suite. Reproduce: node yang-mills/qm84-test.mjs.

Changed files: this proof/handoff, qm84-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
