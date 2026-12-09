# Stage 258 — exact conditional staple transport and Wick-subtracted neutral curvature equations

Baseline 0eacfe0067deff930928aeec9a178c22c0d8992b. Actual isotropic finite spatial SU(2) Wilson theory on spatial tori with periods divisible by four, beta sufficiently large, with bounded inherited entropy B_ent<=B0. Work in the restored stationary three-slice path of Stage257. First audit the proposed completion of its normalized innovation frame: even a complete family saturates only the conditional variance operator. Then treat the previously uncontrolled predictable part explicitly. Obtain actual conditional first- and second-moment estimates for the three anchored curvatures using their original six Wilson staples, and polynomial transport equations for ten neutral composites after explicit Wick subtractions. The determinant equation has an absolute coefficient sum strictly below one, but its targets are longer spacetime loops, not a closed single-slice family. This is an actual quantitative local hierarchy, not an infrared contraction or mass-gap theorem. Correctness and priority review open.

## 1. Why completing the Stage257 frame is not an independent gap mechanism

Use the physical stationary Hilbert space, normalized positive physical transfer P, D=I-P, and the actual conditional variance compression B=i*(I-C_Z)i of Stage257. Thus 0<=B<=I-P^2<=2D. For any finite family V whose conditional Gram G=V*BV is invertible, put U=B^(1/2)V G^(-1/2) and W=B^(1/2)U. Exactly U*U=I, so
    W W* = B^(1/2) U U* B^(1/2) <= B.                    (1)
The same assertion applies to a countable isometric completion in coefficient space. If the range of U is all of closure(ran B^(1/2)), equality holds. Indeed the orthogonal projection onto that closed range acts as identity on ran B^(1/2). At fixed cutoff this completion exists abstractly by separability and the usual orthonormal-basis construction; no uniformly conditioned polynomial basis is asserted.

Therefore even the optimal complete innovation family for this observation has aggregate squared overlap with a physical state f equal to <f,B f>, and every incomplete normalized family has no larger overlap. For any convex combination of such families associated to observations Z_l each containing the complete neighboring physical slice, the corresponding aggregate frame operator is <=I-P^2 (weights nonnegative with sum one), irrespective of how many such observations are used. Unweighted finite sums give at most their number times I-P^2. A lower frame bound on the centered light sector is thus a genuinely independent lower bound on conditional variance; completeness alone cannot supply it. These are standard operator identities, not an original gap theorem. They explain why Stage257's inverse-energy normalization should not be iterated merely by enlarging its polynomial basis.

## 2. Original staple replacement in invariant coordinates

Retain the separated roots and private edges of Stage257, and condition on their common exterior Z in the actual restored [-1,1] window. At any root let Q denote one of the three anchored spatial plaquette holonomies A,B,C. All three are independent conditional on Z because each contains exactly its own private edge and no other private edge, and the six original plaquette factors around each private edge contain no other private variable.

In the Q coordinate the conditional law is exactly
    pi_Q(dq|Z) proportional to exp(beta S dot q) Haar(dq),
    S=sum_(l=0)^5 T_l(Z), |T_l|=1, T_0=I.              (2)
To construct the six coefficients, transform the original single-link staples by the same orthogonal change of quaternion coordinates that sends the private oriented edge to its anchored holonomy. A positive or negatively oriented occurrence of the edge in the anchor differs only by inversion, which is an orthogonal quaternion conjugation. Each staple is the unit link value that maximizes the scalar trace of its incident original plaquette with the exterior fixed. Its image T_l is the holonomy of the anchor walk with that one oriented edge replaced by the appropriate oriented path of the other three edges of the incident plaquette. This is a closed walk of length at most six, possibly with cancellations, based at the anchor root. The staple for the anchor itself gives I. The other five include three spatial replacements and two temporal replacements on adjacent bonds. The temporal replacements are spacetime walks on the actual three-slice window; they are not generally functions of the central spatial slice. All T_l transform by conjugation at the anchor root under the original vertex gauges. This construction needs neither a gauge section nor a chosen orientation for the color basis.

For each incident face p_l of the private edge the exact equality of scalar traces gives
    1-Q dot T_l=d_(p_l),  |Q-T_l|^2=2 d_(p_l).
Also |Q-I|^2=2d_(p_0). Thus
    |T_l-I|<=sqrt(2d_(p_l))+sqrt(2d_(p_0)).              (3)
This is a pointwise identity/bound in the original full window. In particular it relates exterior-only staples to ACTUAL plaquette defects, not to an arbitrary exterior-field assumption.

Apply the inherited Stage53 orthant tail and its stationary extension to original spatial and temporal faces (Stage233). At bounded B_ent, for every fixed finite p>=1,
    ||sqrt(beta)(Q-I)||_p + max_l ||sqrt(beta)(T_l-I)||_p <= C_(B0,p).
Here and below Lp on exterior functions is the actual stationary exterior marginal; it equals their path Lp norm. The bound follows from (3) and integrating the one-face tail for beta d. No simultaneous all-roots good event and no independence of the full stationary law is required. In particular define
    L_Q=(sqrt(beta)/6) sum_(l=1)^5 Im T_l,
    Delta=6-|S| >=0.
The deterministic estimate Delta<=6-Re S=sum_l (1-Re T_l) and (3) imply
    ||L_Q||_p<=C_p,   ||Delta||_p<=C_p/beta.             (4)
All constants are independent of root and spatial volume. For every fixed N>0 the event G^c={|S|<3} has probability <=C_N beta^(-N), by Markov using an integer moment of Delta at least N. This is an actual local high-field estimate, not a uniform assertion about every exterior.

## 3. Quantitative actual conditional mean and covariance

Write U=sqrt(beta) Im Q in a fixed imaginary quaternion basis, mu_Q=E[U|Z], and C_Q=Cov(U|Z), a real 3 by 3 matrix. The following bounds hold for each fixed p>=1:
    ||mu_Q-L_Q||_(L^p) <= C_p/beta,
    ||C_Q-(1/6) I_3||_(L^p) <= C_p/beta.                (5)
For matrices any fixed-dimensional norm may be used. This is an averaged statement over the actual exterior distribution, with all constants depending at most on B0,p and the local geometry.

Proof: on G let H=beta |S|>=3 beta and m=S/|S|. For the tilted Haar law write r(H)=E[m dot q]. Its mean quaternion is r(H)m by rotational symmetry. The full-sphere tail from Stage251,
    Pr(|q-m|>t)<=64 exp(-H t^2/4), H>=1,
gives E(1-m dot q)<=C/H and E(1-m dot q)^2<=C/H^2 by integrating tails and using 1-m dot q=|q-m|^2/2. Thus 1-r(H)<=C/H and Var(m dot q)<=C/H^2. On G we have
    mu_Q-L_Q=sqrt(beta)(r(H)-|S|/6) Im m.
The first scalar factor in parentheses is bounded in absolute value by C/beta+Delta/6. The Lp norms of sqrt(beta) Im m on G are bounded by those of sqrt(beta) Im S divided by three, using (4). Holder's inequality with fixed higher moments proves the first estimate on G.

For the covariance use the exact rotational symmetry of the tilted Haar law about m. If x=m dot q, its radial eigenvalue is Var(x), and each of the three tangent covariance eigenvalues is E(1-x^2)/3. The scalar integration by parts of Stage220 gives 3 r(H)=H E(1-x^2). Hence the covariance of sqrt(beta) q in R^4 is
    t I_4+(v-t) m m^T,
    t=beta r(H)/H=r(H)/|S|,
    v=beta Var(x).
Its restriction to the three imaginary coordinates is
    C_Q=t I_3+(v-t) (Im m)(Im m)^T.
On G, v<=C/beta, |t-1/6|<=C/beta+C Delta, and t<=1/3. Also ||1_G Im m||_(2p)<=C_p/sqrt(beta) by (4). These facts imply the second estimate on G.

On G^c, the L^(2p) norms of mu_Q and L_Q are uniformly bounded by conditional Jensen and (4); the L^(2p) norm of C_Q is bounded by the conditional second moment of |U|, whose L^(2p) norm is uniformly bounded by the original U moment of order 4p and Jensen. Thus the complement contributes O(beta^-1) in Lp by Holder and the arbitrarily high fixed moment bound on Pr(G^c). This proves (5) without a density comparison on exceptional exteriors or a global weak-field chart. In particular the covariance constant 1/6 is set by the six original Wilson faces; no continuum normalization or Gaussian vacuum has been assumed.

## 4. Explicit polynomial conditional transport equations

At a root write u,v,w for its three rescaled imaginary holonomies, and l_u,l_v,l_w for the exterior variables L_Q from (4). Let sigma=1/6. Define the following ten centered-with-respect-to-innovation polynomials on three real vectors:
    Q_i(a)=|a|^2-3 sigma,             for a=u,v,w;
    Q_(ab)=a dot b,                  for (a,b)=(u,v),(u,w),(v,w);
    Q_det=u dot(v cross w);
    Q_cross(a,b)=|a cross b|^2-2 sigma(|a|^2+|b|^2)+6 sigma^2,
                                        for the same three pairs.
The subtractions here are fixed constants or lower-degree gauge-invariant polynomials. They do NOT center the observables in the full stationary measure; that centering may be performed separately. The family spans the Stage257 family modulo constants, by an invertible fixed triangular linear change of coordinates.

Using exact conditional independence of the three vectors and (5), we prove, uniformly for each prescribed root and every fixed p>=1,
    || E[Q_i(a)|Z] - |l_a|^2 ||_p <= C_p/beta,
    || E[Q_(ab)|Z] - l_a dot l_b ||_p <= C_p/beta,
    || E[Q_det|Z] - det(l_u,l_v,l_w) ||_p <= C_p/beta,
    || E[Q_cross(a,b)|Z] - |l_a cross l_b|^2 ||_p <= C_p/beta.        (6)
All bounds are in the true interacting stationary exterior law. To verify the first equation use E|a|^2=|mu_a|^2+tr C_a conditional on Z. The second and third follow from independent conditional means and multilinearity. For the last, set M_a=mu_a mu_a^T+C_a and M_b similarly. The exact conditional expectation of |a cross b|^2 is
    tr M_a tr M_b - tr(M_a M_b).
This follows from |a cross b|^2=|a|^2|b|^2-(a dot b)^2 and conditional independence. Substituting C_a=C_b=sigma I_3 formally in this polynomial gives exactly
    |mu_a cross mu_b|^2+2 sigma(|mu_a|^2+|mu_b|^2)+6 sigma^2.
The two quadratic subtractions in Q_cross and its constant cancel these extra terms: their conditional expectations are 2 sigma(|mu_a|^2+|mu_b|^2+6 sigma)-6 sigma^2. For the actual covariances, expand the finite polynomial difference and bound products by Holder with fixed higher moments of mu_a,mu_b,C_a,C_b and the O(beta^-1) errors in (5). All these moments are uniformly bounded by the original defect estimates and conditional Jensen, as proved above. Replacing the means by l_a changes each finite polynomial by O(beta^-1) in Lp for the same reason. This proves (6).

In particular, for the original uncorrected commutator-square composite the true predictable part contains
    E[|a cross b|^2|Z]
      =|l_a cross l_b|^2+(1/3)(|l_a|^2+|l_b|^2)+1/6+error,
    ||error||_p<=C_p/beta.                                (7)
Thus merely observing an order-one commutator-square at the rescaled weak-field scale is not sufficient evidence for an independent infrared interaction. Its conditional thermal fluctuations create explicit quadratic and constant contributions even if the two conditional mean vectors are parallel. The cubic determinant, in contrast, is multilinear in the three independent vectors and has no such self-contraction term. These are exact conditional moment identities plus controlled actual-measure errors; the Wick terminology refers only to the displayed subtractions, not to assuming a Gaussian joint law.

## 5. Relation to true slow physical states and a specific nonclosed hierarchy

For an arbitrary normalized physical f on the central slice write q(f)=<f,(I-P)f>. By Stage257's conditional variance estimate, ||f_0-E[f_0|Z]||^2<=2q(f). For any one of the ten displayed Q observables at a prescribed root, write R_Q(Z) for the corresponding polynomial of l variables on the right of (6), without the error. Conditional orthogonality gives
    E[conjugate(f_0) Q] - E[conjugate(f_0) E[Q|Z]]
      = E[conjugate(f_0-E[f_0|Z]) (Q-E[Q|Z])].
Using Cauchy-Schwarz, the bounded local second moments and (6) at p=2, we obtain the actual physical matrix-element relation
    |E[conjugate(f_0) Q]-E[conjugate(f_0) R_Q(Z)]|
        <= C (sqrt(q(f))+1/beta).                       (8)
The constants are independent of root, beta above threshold, and spatial volume. For f in physical spectral band [r,1], replace q(f) by 1-r. For centered f the deterministic subtractions in Q make no difference to the left overlap with the original Stage257 composite. For arbitrary coefficients on the entire separated array, the conditional-fluctuation part of (8) alone is bounded by C sqrt(q(f)) times the Euclidean coefficient norm, by the conditional Gram upper of Stage257 after its fixed triangular change of polynomials. We do NOT assert this stronger Euclidean coefficient bound for the O(beta^-1) predictable-part errors: those are functions of the interacting exterior, and their spatial covariance has not been bounded. The triangle inequality gives an l1 coefficient bound for that error.

The determinant case gives a particularly explicit transfer identity. For each of the three anchors label its five nontrivial replacement loop holonomies T_(a,l), l=1,...,5. Let
    D_(lmn)(Z)=det(sqrt(beta) Im T_(u,l),
                   sqrt(beta) Im T_(v,m),
                   sqrt(beta) Im T_(w,n)).
These are actual gauge-invariant center-even spacetime loop composites based at the common root. Each replaced walk is homologous, with Z2 coefficients, to the anchor plus one incident elementary plaquette, and hence is center neutral. By trilinearity and the zero imaginary part of T_0=I,
    R_det(Z)= (1/216) sum_(l,m,n=1)^5 D_(lmn)(Z).          (9)
The absolute coefficient sum is 125/216<1, with no sign-indefinite coefficient from the conditional transport at this order. Combining (8)-(9) gives
    |E[conjugate(f_0) Q_det]|
      <= (125/216) max_(l,m,n) |E[conjugate(f_0) D_(lmn)]|
            +C(sqrt(q(f))+1/beta).                      (10)
In particular if a normalized slow physical state has a nonzero overlap A with the original determinant above the displayed error, at least one of the replacement composites has overlap at least (216/125)(A-error). This is an actual relation of neutral observables in the stationary path, not an assumed closed loop recursion.

There is an essential obstruction to iterating (10) as a contraction argument. The replacement walks are in general length-six boundaries of two plaquettes, can involve neighboring temporal slices, and can share links with each other. The input of (2) and (6) was a triple of spatial elementary plaquettes with three distinct private links, in a single central slice with an exterior containing a complete adjacent physical slice. After replacement these incidence and time-support assumptions are not guaranteed. Also the normalization sqrt(beta) is per holonomy, not per elementary face: the pointwise bound (3) allows larger rescaled fluctuations for a two-face boundary than for an original plaquette. There is no uniform bound established on the replacement hierarchy at arbitrarily many levels, or a closure that preserves the coefficient deficit. The target terms of (9) are not generally physical single-slice vectors. Their pairings in (10) are meaningful in path L2, but cannot simply be treated as new eigenfunctions of P. These are concrete missing conditions, not just missing numerical constants. The absolute coefficient deficit by itself proves no decay of the original determinant.

## 6. Handoff and limitations

Candidate incremental result: (3)-(7) use the actual six-staple conditional law, fixed local Wilson defect moments, and exact tilted-sphere covariance to isolate the predictable component of all ten Stage257 nonlinear neutral observables, with an O(beta^-1) error uniform for prescribed roots; (8)-(10) relate it to actual slow physical states through an explicit replacement-loop hierarchy. This is different from improving the fast innovation estimates or refining an identity-background Hessian. The general identities for conditional means/covariance, tilted-Haar integration by parts, Wick-type subtractions and Wilson staple replacement are established mathematical tools. The frame saturation (1) is elementary and is included to avoid a circular research target, not claimed as original. No new literature search, exhaustive priority comparison or scientific originality certification was performed. Inherited Stages35,53,220,233,241,251,257 and the present estimates require independent review.

Next acceptance target: establish a genuinely closed controlled hierarchy on a gauge-invariant spacetime loop class, with an independent uniform bound on the iterated transport, or find an alternative collective estimate. Do not iterate (10) without proving that the extended walks satisfy the required private-incidence/time-support and normalization estimates. Do not infer small actual mass from conditional thermal terms, or infer a mass gap from (1) or from coefficient deficit alone. There is no proof of the required collective infrared contraction, physical scale, continuum reconstruction, full-spectrum bridge, neutral weak gap, or all-group extension. No numerical tests or formal/independent proof verification were run. All six global continuum gates remain open.
