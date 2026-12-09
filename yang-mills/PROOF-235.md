# Stage 235 — exact thin-window screening and an extensive obstruction to lossless spatial subset deletion

Baseline 7c6a396ade6f970682bd54d81e44a347f1eb471e. Actual untwisted finite spatial SU(2) Wilson theory with stationary restored Euclidean path (Stage35), beta>=0, compatible Stage218 geometry with even base b>=4, h=b/2, coarse B a multiple of b, and at least two spatial superblocks in each direction. This stage gives an exact smaller observation for the entire physical endpoint channel and a quantitative obstruction to reducing it to a subextensive number of raw spatial coordinates by lossless subset deletion. It is not a no-go theorem for nonlinear renormalization or low-band approximate observations, and does not prove a mass gap. Independent review required.

## 1. Screen the past using only the early half of the base block

Let Y be the Stage218 retained positive window [0,B], and let R be the restriction of those same retained links to the closed time interval [0,h]. A spatial link is in the interval when its time lies in [0,h]; a temporal link is in the interval when both endpoints do. Use the original merged-group labels of Stage218, not an independent Gibbs model on the skeleton.

Embed the window in a full restored stationary window [l,r] with l<-h and r>B. Define a hidden set D as the union of:
- every original spatial link at a time strictly below zero and every original temporal link with base time strictly below zero (including the bond ending at zero);
- every original deleted link assigned to a short group with index n=0 in any spatial supercube.

Only links not in Y are included: the short-group links in the second item are precisely deleted variables, not the retained boundaries of these groups. The short groups have temporal extent [-h,h]. All original missing spatial links at time zero are assigned to these short groups, by Stage218 section 3: even-column time zero is a cut between long groups and odd-column time zero is interior to the short group. Thus the complete spatial slice X_0 is measurable in (D,R).

Every original plaquette touching D has its entire link support in D union R. To verify this, a face touching the strictly negative-time part either stays below zero or is a temporal face on the bond ending at zero. In the latter case its spatial edges at time zero are in D if deleted, and in R otherwise. A face touching a short-0 deleted link has all its deleted links in that SAME group by the original Stage218 common-closed-cell geometry. Its retained boundary links are at times within [-h,h], since the affected face lies in a closed base cell of that group. The negative-time ones are already in D and the nonnegative-time ones are in R. No plaquette reaches a time strictly above h by this second mechanism. For a spatial edge at a short-group endpoint, the distinct temporal labels on its two sides make it retained, so there is no hidden spatial short-group edge at h that could introduce an affected face beyond h. These arguments use periodic lifts in space; the encompassing time window is not periodic.

The past endpoint vacuum and half-action factors in Stage35 depend entirely on coordinates in D. The future endpoint factors do not meet D. Consequently the conditional distribution of D given its entire complement is a function ONLY of R, by exact positive Wilson integration of the factors touching D, including the actual past endpoint factor. Its partition function is finite and positive. No approximation or stationarity assumption about the retained variables is introduced.

For a bounded invariant physical slice function f, X_0 is measurable in (D,R), hence its conditional mean given the complement of D is a function of R alone. Since Y is contained in the complement and R is contained in Y, the tower property proves
    E[f(X_0)|Y] = E[f(X_0)|R].                              (1)
The same statement holds for second moments whenever integrable. Extend to L2 by truncation. All sets of links used here are deterministic and gauge equivariant, so invariant conditional expectations have invariant versions; the equality holds on the actual physical and all center-sector subspaces.

This argument controls the source at the INITIAL slice, not arbitrary future slice functions. In particular it does not assert that the law of the whole path on [0,B] can be reconstructed from R. It is a conditional screening identity for the physical endpoint observation channel. It also works if B=b and the long odd portion of a group is empty.

## 2. Exactly the same physical channel, with a shorter observed interval

Use the notation of Stage234: W_Y and W_R are the invariant L2 observation spaces with actual path marginal measures, i:W_R->W_Y is the isometric inclusion, and J_Y F=E[F|X_0], J_R F=E[F|X_0]. Equation (1) gives
    J_Y^*=i J_R^*,  J_Y=J_R i^*,  J_Y J_Y^*=J_R J_R^*.     (2)
In particular the Stage218 estimate holds with exactly the same coefficient:
    0 <= I-J_R J_R^* <= 6(I-P^b).
The old observation extends to time B; the new one extends only to h=b/2, even if B is arbitrarily large. For the past and translated future observations, reflect the selected interval along with its retained graph and translate by kB. The Markov splitting of Stage218 gives
    T_(Y,k) = i [J_R^* P^(kB) J_R] i^*, k>=1.
The nonzero spectra, with multiplicities, agree exactly. The inherited comparison to all physical levels of P^(kB) retains error <=min(1,6/(1+kB/b)). No assumption on the actual centered correlation norm is made.

All temporal links in R whose incident original faces are wholly contained in R can additionally be removed by Stage234: each removed link is irrelevant to any full spatial-slice function at fixed other retained data, and the same Gram equality applies. In particular a temporal spectator of Y on a bond within [0,h] has all its incident faces in R, since all six faces lie on that bond. These two reductions can be composed. For clarity write R' for the resulting observation. It is a subset of R with the same physical Gram operator as Y. It need not define a nested family at different B.

## 3. Size accounting and a definite spatial reduction

For each even-x base spatial cube, its even column has a temporal cut at both 0 and B between distinct long-group labels. Every spatial link wholly contained in that closed cube on either cut is retained in Y: the edge belongs to closed base cells in the two different adjacent temporal groups. At least half the spatial base vertices are in even-x columns by the compatibility assumptions. All three positive spatial links based at each such vertex lie within its closed base cube. Thus at least 3 V_s/2 distinct spatial links at time B (V_s is the fine spatial vertex count) belong to Y but not R. The truncation eliminates at least these links, along with all other retained links strictly after h. This is a genuine spatial-coordinate deletion, not just removal of temporal noise.

There is also a simple conservative upper count for R. At the two times 0 and h retain at most 3 V_s spatial links each. At strictly intermediate integer times, any retained spatial link must lie on a base spatial cube boundary, since there is no temporal base cut for either column parity then, and group differences cannot occur inside a unique spatial base cube. A spatial link on such a boundary has at least one of its two transverse spatial coordinates a multiple of b, giving at most 6 V_s/b spatial links per intermediate slice. Any retained temporal link in the interval must lie on a base spatial cube interface: away from those interfaces a whole temporal unit edge is contained in a unique base cell, even when its endpoint is a cut time. At most 3 V_s/b vertices lie on the union of the three base grid planes. There are h temporal bonds. Therefore
    |R| <= 6 V_s + 6 V_s (h-1)/b + 3 V_s h/b <= (21/2) V_s.
This is a count of raw coordinates, not the dimension of an invariant Hilbert space. In particular even the new short window still retains an extensive number of microscopic variables. It is not a finite number of renormalized degrees of freedom per macroscopic spatial box.

## 4. Lower bound: exact preservation forbids removing a link in an observed physical plaquette at time zero

Let p be any original spatial plaquette at time zero all four of whose links are retained in Y. Put f(X_0)=s(U_p)-E_mu s(U_p), a centered bounded physical function, with s=half fundamental trace. It is center even. Since all four links are retained, J_Y^* f=f as a path function and ||J_Y^* f||^2=||f||^2.

Consider ANY deterministic subset R_0 of Y omitting at least one link e of p. Fix every original link of an encompassing full stationary window except e, with time zero strictly interior. R_0 is measurable in this larger exterior sigma algebra. The actual conditional density of e is the usual tilted Haar law exp(H dot q)/z(|H|), with |H|<=6 beta by the six original plaquette incidences; neither endpoint vacuum factor depends on e. With the other three face links fixed the trace s(U_p) is v dot q for a unit real ambient coefficient v. The uniform one-link variance lower of Stage225 section 1 gives
    Var(s(U_p)|full exterior of e) >= c_beta,
    c_beta=1/[320000(1+6 beta)^2].
This inherited tilted-Haar estimate is a finite-dimensional cap argument, not a weak-field expansion. Conditional variance minimization and disintegration now give
    <f,(J_Y J_Y^*-J_(R_0) J_(R_0)^*) f>
       = E Var(f(X_0)|R_0) >= c_beta >0.                  (3)
In particular the exact Gram equality cannot hold if even one link of such a plaquette is removed. Since 0<Var_mu s(U_p)<=1, the normalized physical test has loss at least c_beta as well. This conclusion is independent of beta and volume except for the explicit c_beta and the inherited geometry conditions; it needs no Stage53 tail estimate. It is not a lower bound on loss in a specified low-energy band.

At time zero all three positive spatial links based at every vertex of an even-x half-open base cube belong to a wholly retained plaquette at that time: choose any second spatial direction different from the edge orientation and take the positive elementary face with that base. Its four edges lie in the same CLOSED base cube and at the cut of its even column, so they are retained. The half-open vertex convention counts exactly half the spatial volume; the edges are distinct including across periodic seams. Applying (3) separately to each such coordinate proves:
    Any deterministic subset of Y preserving J_Y J_Y^* exactly
    contains at least 3 V_s/2 raw spatial links at time zero.
The lower also applies to subsets of R or R', since these have the same Gram operator as Y and still contain all such time-zero faces. It is not an assertion about minimal sufficient nonlinear statistics, gauge-quotient dimension, or approximate preservation on a physical low-energy band. A nonlinear observation may encode combinations of links, and a spectrally targeted approximation need not preserve high-energy functions like these local traces exactly.

## 5. Handoff and decision

Actual new results: exact screening of the initial full physical source by the early [0,h] portion of the Stage218 window; at least 3 V_s/2 spatial coordinates at its far cut can be discarded with zero channel error; the same full-spectrum comparison survives. Conversely, lossless deterministic subset deletion cannot remove the extensive collection of observed spatial plaquette edges at the initial cut. Together these distinguish genuine spectator variables from variables carrying some physical information.

This lower bound explains why repeatedly applying exact subset deletion cannot by itself turn this observation into a bounded-dimensional physical-scale RG field. It does not show that the retained law fails to contract, nor does it rule out an energy-relative lossy spatial reduction. The next meaningful target is a genuinely spatial renormalized observation with a new low-band or relative-energy retention estimate (not exact Gram equality for every ultraviolet test), coupled to an independent collective mixing estimate. Do not iterate further exact spectator reductions as if they were infrared gap estimates. The independent physical scale, collective contraction and continuum reconstruction remain open. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed; the Stage218 geometry and Stage225 variance bound remain subject to review.
