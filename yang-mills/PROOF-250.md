# Stage 250 — an exact interacting Wilson block with an exponentially small conditional correlation deficit

Baseline 9df201bba73990fce5f594d96fb4551464d73163. Actual isotropic finite spatial SU(2) Wilson theory on periodic spatial tori with periods divisible by four and at least eight, stationary restored Euclidean path of Stage35. Test the proposed extension of Stage249's polynomial arbitrary-exterior conditional pair estimate to interacting spatial groups. Construct an exact conditional two-slice block of four spatial links per slice, with two distinct maximizers of its original Wilson exponent. Prove an exponentially small conditional correlation deficit using center-neutral gauge-invariant observables. Also identify a specific frustrated-exterior condition admitting actual state-weighted rarity estimates. This rules out a particular uniform conditional approach, not the physical mass gap. Independent proof and priority review open.

## 1. Why the two-dimensional projection mechanism need not survive

Consider first a unit quaternion u in S^3 with three unit quaternion leaves z_1,z_2,z_3. In this section the four orthonormal vectors b_1,b_2,b_3,b_4 are ambient real quaternion coordinates, with b_1=I, b_2=i, b_3=j, b_4=k. Define
    a=-(b_1+b_2+b_3)/sqrt(2),
    F(u,z)=a dot u+sum_(i=1)^3 (b_i+u) dot z_i.
Here all three leaf couplings have the original ferromagnetic coefficient one; the competing external fields are linear. There is no introduced negative bond or nonlinear external potential.

Integrating all three leaves under exp(beta F) produces the exact u marginal proportional to
    exp(beta a dot u) prod_(i=1)^3 z(beta |b_i+u|) dHaar(u),
where z(t) is the same normalized S^3 tilt partition function as Stage249. The classical Bessel product makes the logarithm of the weight concave in the first three ambient coordinates x_i=b_i dot u, on their unit ball. Unlike the TWO-plane projection of Stage249, the projection onto THREE coordinates has a two-point fiber for interior x:
    u_4=+-sqrt(1-|x|^2).
It does not have a connected circle fiber. Furthermore its Haar projected density is proportional to (1-|x|^2)^(-1/2) in the open unit three-ball, by the area formula for the two hemisphere graphs. It need not preserve log-concavity of the full projected density. This explains a possible failure of the pair mechanism but is not yet a correlation estimate.

For the zero-temperature exponent we can integrate out the leaves by maximization exactly:
    F(u,z) <= Phi(x)
             :=sum_(i=1)^3 [sqrt(2+2x_i)-x_i/sqrt(2)].
For each scalar term, the first derivative at zero vanishes, and the second derivative on (-1,1) is -(2+2x_i)^(-3/2)<=-1/8. Integrate the second-derivative bound from zero, and extend continuously to the endpoints. Hence
    F(u,z) <= 3 sqrt(2)-|x|^2/16.                         (1)
Equality with 3 sqrt(2) is attained at exactly the two configurations
    u=+-b_4, z_i=(b_i+u)/sqrt(2), i=1,2,3.
Indeed equality at the maximal value forces x=0 and then each leaf must attain its dot-product maximum. Reflection in b_4 (negating the fourth real coordinate) exchanges these configurations and preserves the entire exponent. This is an ambient reflection of the conditional spin variables, not a purported vertex gauge transformation.

## 2. Two adjacent spatial slices: quantitative correlation obstruction

Use two such layers with variables U=(u,z_1,z_2,z_3) and V=(v,w_1,w_2,w_3), respectively, and conditional probability proportional to exp(beta H(U,V)) relative to eight independent normalized Haar factors, where
    H(U,V)=F(U)+F(V)+u dot v+sum_(i=1)^3 z_i dot w_i.
Each temporal coefficient is also exactly one. From (1) and the upper one on each of the four temporal dot products,
    H <= M=6 sqrt(2)+4.
The two configurations U=V equal to the respective maximizers in section 1 attain M. These are the only maximizers because the temporal terms attain their maxima only at equal paired variables.

Let D be the event that the signs of b_4 dot u and b_4 dot v differ. Zero scalar-coordinate sets have Haar probability zero, also under this strictly positive smooth density. If either absolute fourth coordinate is <=1/2, its three-coordinate projection has squared length >=3/4, so (1) gives H<=M-3/64. Otherwise opposite signs imply |u-v|>=1, hence u dot v<=1/2, again giving H<=M-3/64. Thus
    sup_D H <= M-3/64.                                  (2)
No transition path or numerical approximation of the action is used here.

To obtain an explicit normalized probability bound, restrict each of the eight Haar factors to a chord cap of radius beta^(-1/2) about the positive maximizing configuration. Take beta>=1. A chord cap of radius r<=1 on S^3 has normalized Haar mass >=r^3/8: write d=1-q_0, integrate the scalar density (2/pi)sqrt(2d-d^2) on [0,r^2/2], use sqrt(2d-d^2)>=sqrt(d), and note 4/(3 pi 2^(3/2))>=1/8. Thus the product cap has mass >=8^(-8) beta^(-12).

The exponent H is a linear-field plus pairwise bilinear polynomial. At its maximizing configuration every ambient one-spin derivative is parallel to that spin, with parallel coefficient of magnitude <=6. In fact for the central spins it is 1+3/sqrt(2), and for the leaves it is 1+sqrt(2). If delta_i denotes the change of each unit spin from its maximizing value p_i, then p_i dot delta_i=-|delta_i|^2/2. Expanding the bilinear polynomial exactly, its first-order part is therefore bounded below by -3 sum_i |delta_i|^2, and its remaining part consists of ten bilinear pair increments, each >=-|delta_i||delta_j|. There are six spatial couplings and four temporal couplings. On the specified product cap this gives H>=M-34/beta. The normalized partition thus obeys
    Z_beta >= 8^(-8) beta^(-12) exp(beta M-34).
Combine with (2) to obtain the exact upper
    Pr_beta(D) <= p_beta
        :=min(1,8^8 exp(34) beta^12 exp(-3 beta/64)).     (3)
The constants are conservative; no claim about the sharp barrier or asymptotic prefactor is made.

The simultaneous reflection of all eight fourth coordinates preserves the full density. Consequently the sign variables f(U)=sign(b_4 dot u) and g(V)=sign(b_4 dot v) each have mean zero and variance one. Their correlation is exactly 1-2 Pr_beta(D). Hence the conditional maximal correlation rho of the full two layers satisfies
    1-rho <= 2 p_beta.                                   (4)
In particular its deficit cannot have a positive inverse-polynomial lower uniform over this family of bounded linear fields as beta tends to infinity. This is already a fixed-size interacting group; no large block size or thermodynamic limit is needed for the counterexample.

## 3. Realization using only original Wilson plaquettes and fixed exterior fields

We now realize the two-layer law exactly as a conditional law in the actual restored four-slice stationary path [-1,0,1,2] of Stage35. All couplings are the original isotropic beta. Spatial periods are at least eight so that the transverse offsets below are distinct and no additional adjacency arises around the seam. Use the same free spatial family at both middle slices 0 and 1:
    direction-1 positive link at longitudinal base x_1=0,
    with transverse bases (x_2,x_3) in
        {(0,0),(1,0),(-1,0),(0,1)}.
Write c=(0,0) for the center and p_1=(1,0), p_2=(-1,0), p_3=(0,1) for the three leaves. All other links, including complete outer slices and the temporal links, are revealed. Choose the temporal links I throughout the window and choose every direction-2 and direction-3 link at the two middle slices I. These are possible exact exterior values, not assumed typical or enforced by the original measure.

With these exterior choices, any spatial plaquette containing one of the free parallel direction-1 links has trace equal to the Euclidean quaternion dot product of that link and the neighboring parallel link at transverse displacement one in direction 2 or 3. This follows by the ordered plaquette product: its other two sides are I, so the trace is Re(q q'^(-1))=q dot q'. For a negative transverse displacement the roles of the two links are reversed and the scalar trace is unchanged. The only internal spatial neighbor pairs in the displayed free set are c with p_1,p_2,p_3. Distinct leaf vertices are not transverse nearest neighbors. Every central temporal plaquette pairs exactly the same free link on slices 0 and 1. With temporal links I the pair term is again the Euclidean dot product. Thus the eight free variables have precisely the graph of section 2.

It remains to show that the required linear fields a at the center and b_i at each leaf can actually be produced by the frozen spatial and outer temporal staples, not selected as independent arbitrary abstractions. At each middle time use the following construction, identically in geometry, with the appropriate adjacent outer slice (-1 for time 0, and 2 for time 1).
- Center c has one frozen spatial neighbor (0,-1) and one fixed outer temporal neighbor. Their two unit quaternion values can be chosen to sum to a, since |a|=sqrt(3/2)<2.
- Choose the frozen direction-1 values at transverse offsets (1,1) and (-1,1) to be I and -I, respectively. These are the ONLY frozen spatial neighbors shared by distinct leaves.
- Leaf p_3 has those two cancelling shared staples plus its frozen spatial neighbor (0,2) and its fixed outer temporal neighbor. The latter two can be chosen to sum to b_3.
- Leaf p_1 has the shared staple I, its two private frozen spatial neighbors (2,0),(1,-1), and its fixed outer temporal neighbor. Choose those three private unit values to sum to b_1-I. Leaf p_2 has the shared staple -I, its two private frozen spatial neighbors (-2,0),(-1,-1), and its fixed outer temporal neighbor. Choose the three private unit values to sum to b_2+I.

There are no conflicts between these assignments. In real dimension four every vector of length <=2 is a sum of two unit vectors (take symmetric perpendicular components about half the vector). Every vector of length <=3 is a sum of three unit vectors: choose one in its direction, or an arbitrary unit vector at zero, and express the remaining vector of norm <=2 as above. All specified targets satisfy these conditions. All other exterior values can be fixed arbitrarily subject to the earlier choices. The two middle times use independent frozen spatial data and different complete outer slices, so the construction works simultaneously. The vacuum boundary weights are fixed in the two outer slices and cannot change this conditional law.

By the original restored Wilson window density, each interior spatial plaquette has coefficient beta, and each incident temporal plaquette also has coefficient beta. We counted all four spatial faces and the two temporal faces per free link. Therefore, after dropping factors independent of the free variables, the exact conditional law at this exterior is exp(beta H) against eight normalized Haar factors, not a frustrated spin model substituted for Wilson theory.

## 4. Gauge-invariant witness and essential-supremum statement

The sign tests of section 2 can be realized by fixed closed-walk observables on each physical middle slice, not merely by gauge-dependent components of the free link. At both middle times choose additionally the frozen direction-1 link at transverse offset (0,-2), longitudinal base zero, to equal b_4. It was not used in section 3: its transverse distance to c is two and its distance to each leaf is at least three. Keep all transverse links I as above. The rectangular closed walk from the central direction-1 edge, detouring by two steps in the negative direction 3, reversing the fixed direction-1 edge at (0,-2), and returning to the base by transverse links has scalar trace
    s(loop)=Re(u b_4^(-1))=b_4 dot u
at time 0, and the corresponding b_4 dot v at time 1. This is a contractible spatial Wilson loop. Its scalar trace and its sign are invariant under all vertex gauges and every spatial center seam symmetry. Thus the tests are genuine bounded neutral physical slice observables, with zero means and unit variances in this particular conditional law. The bound (4) holds even for the conditional channel tested only with gauge-invariant center-even slice functions (after their conditional mean subtraction).

All exterior link values used above are in the support of the actual finite-window exterior marginal. Indeed the full restored-window density relative to product Haar is strictly positive and continuous at fixed finite beta and spatial volume, including its endpoint h factors. Integrating out the eight variables preserves strict positivity. The exact exterior specified is a single point and need not have positive probability, but every open neighborhood has positive probability.

For fixed beta, the conditional means, variances and cross moment of the two sign tests are continuous in the exterior near that point. The conditional kernel depends continuously on the fixed exterior on compact groups, and the trace test at a perturbed exterior is the sign of a linear scalar functional of the free center quaternion with a unit coefficient depending continuously on the frozen loop. The zero set at the limiting exterior is Haar-null. Dominated convergence therefore applies to the bounded observables, including their discontinuous sign only at that null set. At the specified exterior both variances equal one; hence the conditionally centered normalized correlation is continuous in some neighborhood. This proves that the essential supremum over actual Wilson exteriors of the conditional maximal correlation, even restricted to those physical slice tests, is >=1-2p_beta. Neighborhood sizes and probabilities may depend on beta; none are claimed uniform.

Consequently Stage249's inverse-polynomial arbitrary-exterior two-slice contraction cannot extend to all interacting spatial groups of bounded size. This is a statement about WORST EXTERIORS, not an upper bound on the actual physical mass gap or on the unconditional physical transfer deficit.

## 5. The obstruction is tied to frustrated fields, with an actual rarity budget

The center's two exterior staple coefficients at time 0 sum to a and have norm sqrt(3/2)<3/2. For all exteriors in a sufficiently small neighborhood of the constructed one, the corresponding two-staple vector still has norm <=3/2. This norm is gauge invariant: both unit staple coefficients transform in the same ambient left/right orthogonal link representation. The event B of such a norm bound depends only on revealed links. At ANY exterior in B, for EVERY value of the free center link q, the sum of the defects of those TWO original plaquettes (one spatial, one temporal on bond [-1,0]) is
    2-q dot (sum of the two unit staples)>=1/2.
Hence B is contained, in the full actual path, in the union of the events of spatial or temporal defect >=1/4 on the specified two plaquettes. This inclusion does not need the precise maximizers or the fixed exterior assignments above.

At beta>=8 and with the compatible periods, the inherited Stage61 spatial-band estimate and Stage233 temporal-bond exception bound give a genuine rarity bound. Write B_ent for the actual stationary entropy upper of those stages, alpha=7 beta/64 and C_ent=12 B_ent+1. For a normalized physical stationary band state f with P spectrum in [r,1], weighted at time 0, the spatial large-defect probability is <=min(1,r^(-1) exp(C_ent-alpha/4)); the temporal defect event on [-1,0] is reflection symmetric on its bond and has repeated-history budget p=min(1,exp(C_ent-alpha/4)). By Stage233 its weight at endpoint 0 is <=min(1,p+q(f)), with q(f)=<f,(I-P)f><=1-r. Thus
    E[1_B |f(X_0)|^2]
        <=min(1,(1+r^(-1)) exp(C_ent-7 beta/256)+(1-r)). (5)
For the vacuum f=1, r=1, this gives the upper min(1,2 exp(C_ent-7 beta/256)). Conditional Jensen transfers the bound to the squared conditional insertion of f(X_0) on the revealed exterior, since B is exterior measurable.

This is an actual state-weighted rarity estimate for a particular necessary feature of the constructed neighborhood, not an estimate of every exterior supporting a slow conditional mode. Nor is it an estimate on the fraction of resampling energy carried by bad exteriors. The additive physical energy term is essential. No claim is made that the exact or nearby frustrated fields are common under the original weak-coupling measure.

## 6. Research decision, prior art, and limitations

Stage249 remains applicable to plaquette-independent private families, whose fibers are products of single pairs. The present exact counterexample shows why extending its polynomial arbitrary-exterior estimate to all coupled fibers is mathematically false, even at component size four and with contractible neutral probes. The relevant geometric change is from a connected circle fiber to a disconnected two-point fiber after three independent fields have been introduced; the explicit Wilson realization and quantitative sign correlation, rather than a qualitative double-well analogy, are the candidate contributions. The general phenomenon of competing fields or effective anisotropy creating multiple minima is established physics. A targeted search for competing-field O(N) models and SU(2) conditional dynamics returned related classical frustrated-spin literature but no exact matching theorem was identified in the retrieved excerpts; no exhaustive prior-art search or priority certification is claimed. Related earlier internal results: Stage41's arbitrary mixtures, Stage95/96's frustrated conditional-pair examples, Stage232's pair-angle obstruction, and Stage249's polynomial pair bound. The present construction concerns exponentially small deficit on a connected two-slice group, not just an order-one correlation approaching one.

Next acceptance target: exploit actual Wilson probability and relative energy to remove the WORST-exterior obstruction, not demand a polynomial contraction at every exterior. In particular a favorable-exterior estimate and a relative exceptional-energy estimate for interacting groups would be needed. Equation (5) alone is insufficient to supply the latter: small state weight can still carry essentially all of a very small physical energy increment. Do not iterate arbitrary-field pair bounds as if they were a full physical contraction. The independent physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all-group construction remain open. No numerical tests, formal verification, independent proof review, or mass-gap theorem claimed. The inherited Stage35,61,233 results remain subject to review.
