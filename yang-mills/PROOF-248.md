# Stage 248 — coherent frame-aligned exchange and exact Wilson conditional transport

Baseline 2aefa9f986efae9658cc46418d83fd494244d3fb. Actual finite spatial SU(2) Wilson theory with stationary restored Euclidean path. Construct a bounded, nonpolynomial coherent regional exchange across unequal boundary representations by using a spanning tree and two curvature anchors in the complement. Then construct a different, probability-preserving exchange in the actual three-slice Wilson law, including its nonzero conditional staple fields, and prove an all-function relative temporal-energy estimate for its odd part. The latter transfers global antisymmetry to the retained exterior with an explicit error. These constructions do not establish an independent contraction of that exterior. No physical mass gap or priority claim. Independent review required.

## 1. An exact complement-frame coordinate factorization

Let E be the spatial positive edges and R a deterministic nonempty edge set such that C=E minus R contains a connected spanning graph and has at least two non-tree edges. These are restrictions on R, not claims about every cut in Stage245. Choose a deterministic rooted spanning tree T contained in C. For a configuration U, apply the root-to-vertex tree products as vertex gauges to set the tree edges to identity, retaining the non-tree quaternions U'_e. Under product Haar, after integrating the original tree variables, these non-tree coordinates have independent normalized Haar. Indeed conditional on the original tree values, the transformations of all non-tree edges are fixed left and right multiplications. Residual gauge equivalence is precisely simultaneous root conjugation.

Choose two distinct non-tree edges in C. Their tree-gauged variables A,B are the two corresponding rooted loop holonomies. Under the raw product Haar reference they are independent Haar. Except on a null set their imaginary parts are nonzero and nonparallel, by absolute continuity of the projected imaginary coordinates on the three-ball. On that set form an oriented orthonormal frame in imaginary quaternion space:
    e1=Im(A)/|Im(A)|,
    e2=Proj_(e1 perpendicular) Im(B)/|Proj_(e1 perpendicular) Im(B)|,
    e3=e1 cross e2.
Write F(C) for the rotation matrix with these three columns. Under residual root conjugation by g it changes to Ad_g F(C). Let the automorphism of SU(2) associated to a rotation O in SO(3) be (a,u)->(a,Ou). No choice between the two SU(2) lifts of O is needed. Apply F(C)^(-1) to the imaginary components of every non-tree quaternion. This yields invariant canonical coordinates (c,x), where c consists of the canonical C data and x=(x_e:e in R) consists of all canonical R link coordinates. These depend only on the physical orbit. The complement coordinates c determine the C orbit, since the nondegenerate anchors make the canonical frame unique. The pair (c,x) determines the full orbit on the nondegenerate set. The residual simultaneous root center acts trivially on all quaternions.

The physical Haar reference in these coordinates is EXACTLY
    m(dc,dx)=m_C(dc) Haar^R(dx).                           (1)
At fixed C tree-gauged values the frame rotation is fixed and is a Haar-preserving conjugation of the independent R coordinates. Integrating the C orbit gives (1). The canonical C orbit measure m_C is not claimed to be a product measure. The actual vacuum measure is h(c,x)^2 m(dc,dx), and the actual transfer includes its spatial half-action weight. Neither is asserted to factor. Null sets in this construction are also null for the actual stationary spatial law and every Haar L2 band vector, by absolute continuity.

For two copies of the physical Haar space define the coherent regional exchange U_R by swapping x between the two copies and leaving c fixed; define U_C by swapping c and leaving x fixed. They are pullbacks of measure-preserving involutions of the product reference (1), hence bounded selfadjoint unitaries. Their product in either order is EXACTLY the global physical exchange:
    U_R^2=U_C^2=I,  U_R U_C=U_C U_R=S_all.                (2)
In raw link representatives this is not a bare exchange of links: each incoming R configuration is carried into the recipient complement's tree and color frame. It can transfer different partial boundary representation labels; it is not the matched-label operator C_R of Stage246, and it is not claimed to belong to the finite-degree dressing class of Stage247. The dependence on the whole complement tree and anchors is essential. Equation (2) is a construction of coherent exchange, not a local tensor factorization of the physical Hamiltonian.

## 2. A controlled spectral regularization of the coherent exchange

For each mixed vertex v of R let C_v be the partial R-gauge Casimir of Stage246. In the coordinates (c,x), the partial rotations at v act on x by the usual left/right action on R edges at v, conjugated by the fixed complement gauge frame. Thus the round Casimir is the ordinary sum of squares of the three partial generators on the x coordinates, independent of c; the orthogonal change of generator basis by the frame leaves this sum unchanged. This statement concerns the Casimir, not the individual raw partial rotations acting within H. It follows equivalently by performing the fiberwise SU(2) average in the partial group action, for which the conjugation of the group parameter preserves Haar and the central heat semigroup. The partial action fixes the complement data.

Let V_b be the set of mixed vertices, k=|V_b|. On two copies set
    D_R=sum_(v in V_b)(C_v^(1)+C_v^(2)).
The commuting partial Casimirs define a nonnegative selfadjoint operator by joint spectral calculus. Its sum commutes with U_R, since exchange of x swaps the two terms at every v. Put
    U_R(s)=exp(-s D_R) U_R,  s>=0.
This is a selfadjoint contraction on the full physical Haar space squared. It tends strongly to U_R as s decreases to zero. This is an explicit heat-semigroup regularization; it is not asserted to be the exponential of a local Hamiltonian or of a sum of fundamental matrix multipliers.

Assume the Stage246 band hypotheses beta>=8, spatial periods divisible by four, B_ent<=B0 and beta(1-r)<=1. Use E_r for the physical Haar-space spectral projection onto [r,1] of the actual normalized transfer. Its uniform partial-Casimir bound is <psi,C_v psi><=K beta ||psi||^2 for all psi in the band, with K depending only on B0. Thus for arbitrary unit F in E_r tensor E_r,
    <F,D_R F><=2 k K beta.
By the scalar inequality (1-exp(-t))^2<=t for t>=0 and commutation of U_R with D_R,
    ||[U_R(s)-U_R] F||^2 <= 2 s k K beta.                (3)
For example s=eps^2/(2 k K beta) guarantees norm error at most eps, uniformly on the complete two-copy band under the stated assumptions. Every proper nonempty R has k>=1. This estimates regularization of an actual constructed nonpolynomial coherent exchange; it is not a proof of a small matrix norm for U_R itself, nor a low-degree polynomial implementation. The frame uses the complement globally and the required smoothing scale worsens with the boundary size. The bound also holds in the vacuum pair.

## 3. Exact conditional Wilson transport of a macroscopic private family

Now choose R additionally plaquette independent: no elementary spatial face contains two distinct R links. There are extensive examples with the previous complement geometry. For example take direction-1 edges based at arbitrary x1 and at even x2,x3 on compatible even tori of periods >=4. Distinct parallel selected edges sharing a face would have transverse bases separated by one unit; this changes a parity. The complement contains every direction-2 and direction-3 edge and all direction-1 edges on lines with at least one odd transverse coordinate. It is connected and spanning, since one can reach such a line along directions 2 and 3 and then move in direction 1. The complement contains at least two independent cycles, for example disjoint direction-(2,3) plaquettes. Hence it meets section 1's assumptions. Its selected cardinality is V_s/4 for even transverse periods. We need not assume any independence of the actual vacuum.

Use the actual restored stationary window with spatial slices at times -1,0,1 and the intervening temporal links, as in Stage35. Reveal Z consisting of every variable except the R links of the central slice. The two outer vacuum weights are fixed. Every original plaquette involves at most one unrevealed link (for temporal faces, the opposite spatial edge is on a different time slice). Thus at fixed Z the unrevealed quaternions have EXACT independent tilted Haar laws, with fields of magnitude <=6 beta. Use the complement frame of section 1 at time zero to express these quaternions as x_e. This is a fixed Haar-preserving coordinate change given Z, so the conditional laws still have the form
    pi_e(dx|Z)= exp(H_e m_e dot x)/z(H_e) dHaar(x),
    0<=H_e<=6 beta, |m_e|=1.
For H_e=0 use m_e=I. The field coefficients in these canonical coordinates are invariant under all original vertex gauges: they are the coefficients of the conditional Wilson weight expressed as a function of the invariant x_e. Neighboring slice gauge transformations cancel in temporal staple products, and the central frame cancels the central gauge action. They are measurable functions of Z, as are the conditional normalizations. In particular no vacuum approximation, or global conditional density from h, is needed to evaluate them. The canonical frame's degenerate set has zero probability because the full stationary finite-window density is strictly positive and absolutely continuous relative to product Haar at the finite cutoff.

Here is an explicit exact transport to common Haar for each such conditional factor. For H>=0 let
    F_H(t)= [int_(-1)^t exp(H s) sqrt(1-s^2) ds] /
            [int_(-1)^1 exp(H s) sqrt(1-s^2) ds].
For q with the tilted field H m, write m^(-1) q=(t,sqrt(1-t^2) omega) with omega on S^2. In this coordinate t has CDF F_H and omega is independently uniform on S^2, by the Haar scalar density and rotation symmetry of the tilt. Define the transported quaternion
    y=(F_0^(-1)(F_H(t)), sqrt(1-F_0^(-1)(F_H(t))^2) omega).
Then y is exactly Haar under the tilted law. The inverse uses F_H^(-1) composed with F_0 and left multiplication by m. All maps are measurable, bijective except on null poles, with the same deterministic conventions in each replica. They have no truncation or expansion in beta. The field m can be chosen measurably from its coefficient vector, including the zero-field convention. Because the input coordinates and transformed field coefficients are invariant, so is y. Apply this separately to every free link. The exact restored law becomes
    probability(dZ,dy)=nu(dZ) Haar^R(dy),                (4)
where nu is the ACTUAL exterior marginal, not assumed independent or close to a product. Invariant observables in the original window remain well-defined in these coordinates. If working with raw Z, the original gauges act on Z alone, and no quotient regularity of Z is required.

For two independent restored windows, write their coordinates (Z1,y1),(Z2,y2). Define U_in to swap y1,y2 while keeping Z1,Z2; define U_out to swap Z1,Z2 while keeping y1,y2. By (4) they are commuting, probability-preserving involutions, and their product is the global exchange of the full restored windows. Both preserve the independently gauge-invariant subspace, since the y coordinates are invariant and swapping exterior gauge orbits is equivariant under exchanging the corresponding gauge actions. Their pullbacks are bounded selfadjoint unitaries on path L2.

In original central-link coordinates U_in exchanges the conditional uniform innovations and maps them back through the appropriate recipient staple fields and complement frames. It changes R links coherently between unequal exteriors with the correct conditional law, unlike an unweighted raw partial swap. All conditional means and shapes are retained exactly. The operation includes the true original spatial and temporal Wilson weights through their conditional fields. It is a path operation involving the neighboring slices, NOT the Haar-space unitary U_R of section 1, and is not assumed to descend to a deterministic exchange on a single slice. The distinction between these two constructions is essential.

## 4. An all-function relative energy estimate for the actual corrected exchange

Use the normalized positive physical stationary transfer P on L2(mu), with mu=h^2 m, and let P2=P tensor P. For any physical two-copy L2 function f, denote f_t its evaluation on the two full spatial orbits at time t of the independent restored windows. Its norm is the same at each t. Put
    q2(f)=<f,(I-P2)f>.
The exact stationary pair of the two independent physical paths gives ||f_0-f_1||^2=2q2(f). Let i embed f as f_0 in the two-window path space; this is an isometry. Let C_ext be conditional expectation onto both exteriors (Z1,Z2). Its range is fixed by U_in. The orthogonal projection onto the odd subspace of the corrected exchange is H_in^-=(I-U_in)/2. Since H_in^- C_ext=0 and the projection is a contraction,
    ||H_in^- i f||^2 <= ||f_0-C_ext f_0||^2.
The complete two-copy spatial slice at time 1 is measurable in the exteriors. Conditional variance minimization and physical reversibility therefore give
    ||f_0-C_ext f_0||^2
       <= E Var(f_0 | X_1^(1),X_1^(2))
       = ||f||^2-||P2 f||^2
       = <f,(I-P2^2)f>.                                 (5)
No Markov property of the retained exterior is used. This holds for arbitrary complex f, not just products of observables, because the two independent full orbit paths have transition P2.

The actual compressed corrected-exchange operator M=i^* U_in i is a selfadjoint contraction on physical two-copy slice space, commutes with the global exchange, and fixes the constant pair vacuum. By (5),
    0 <= I-M <= 2(I-P2^2) <= 4(I-P2).                    (6)
The first inequality is in operator form. The last uses positivity of P2 and 1-t^2<=2(1-t) on [0,1]. In particular for every normalized f in the tensor product of physical stationary bands [r,1],
    ||H_in^- i f||^2 <= 1-r^4,
    ||(I-U_in) i f||^2 <= 4(1-r^4).                     (7)
These estimates have no dependence on |R|, beta, or spatial volume. The band parameter r can be arbitrary in (0,1], with no need for the separate Casimir hypotheses of section 2. In physical units r=exp(-a E) gives a squared-norm error O(aE) for a bounded physical energy threshold IF an independent spacing a tending to zero has been established. The estimate itself is nonperturbative at fixed cutoff. It controls actual relative temporal energy, not an expectation in a guessed reference measure.

## 5. Exact transport of antisymmetry to the exterior and its limitation

The embedding i intertwines the global slice exchange with the global restored-window exchange. By section 3 the latter equals U_out U_in, which is an exact factorization on path coordinates even for unequal exterior fields. If f is globally antisymmetric, then
    U_out i f = -U_in i f.
Consequently
    ||(I+U_out) i f||^2 = ||(I-U_in) i f||^2
                       <=4 <f,(I-P2^2)f>.               (8)
The corrected inner exchange is almost even on every sufficiently low-band vector, while its global negative sign must reside in the exterior exchange. This is a quantitative statement for arbitrary entangled antisymmetric band vectors, conditional on their existence, not just a vacuum-wedge trial state. For a symmetric f the same calculation with minus instead of plus in the left hand side transports positive parity to the exterior.

There is also an exact conditional-mean formulation. In (4) the conditional expectation C_ext integrates the independent Haar innovations. It commutes with global exchange and its image transforms by U_out alone. Therefore C_ext i f is exactly antisymmetric as a function of (Z1,Z2) whenever f is antisymmetric. From (5) its squared norm is at least ||P2 f||^2. For a normalized two-copy band vector this is at least r^4, with no error proportional to the number of integrated R links. This is the norm-preserving direction of the conditional elimination, not a proof that the exterior dynamics is gapped.

Equations (6)-(8) show why an estimate of fast local corrected exchanges cannot by itself yield the desired mass gap: every surviving slow antisymmetric state would retain its sign in the actual exterior. We have a concrete coherent transition across unequal labels, together with a relative energy estimate for the conditional version, but no estimate of the collective exterior dynamics. In particular (6) is an UPPER bound on exchange-odd energy by true temporal energy, not an independent LOWER bound on true temporal energy for globally antisymmetric states. There is no implication that the full exterior-square norm is below one uniformly at fixed physical time.

## 6. Prior art, handoff and decision

Standard ingredients include tree gauge, two-vector construction of a color frame, product-Haar disintegration, heat semigroup spectral calculus, probability integral transforms and conditional variance minimization. The gauge-representation and entanglement literature recorded in Stages244-247 is relevant; no new literature search or exhaustive priority comparison was performed in this stage. In particular the elementary factorization of a measure by conditional quantile coordinates is not itself a new theorem.

Candidate incremental result: the combination (1)-(3) gives a concrete unequal-label coherent physical exchange with an actual Wilson-band Casimir regularization bound, and (4)-(8) gives an explicit corrected regional exchange in the true restored Wilson path with all-function relative energy and antisymmetry transport, even for an extensive private family. The path conditional estimate inherits the relative projection mechanism of Stage35 and related earlier observability stages; the precise exchange interpretation and concrete transport are the candidate increment, not a claimed new collective gap inequality. Both correctness and prior-art review remain open.

Next meaningful step: obtain an independent bound on the actual exterior after this transport, including its conditional color-frame correlations and vacuum normalization, or use a different genuinely dynamical mechanism. Do not repeatedly count elimination of conditionally independent variables or the exact exchange identity (2) as progress on the collective gap. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review or originality certification claimed.
