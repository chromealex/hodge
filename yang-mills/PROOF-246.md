# Stage 246 — dimension-renormalized regional swap and actual boundary-label collision obstruction

Baseline 6f964dbbe50c51cc74417277d81a21ce4500b823. Actual isotropic finite spatial SU(2) Wilson theory on spatial tori with periods divisible by four, beta>=8. Use the actual positive transfer on physical Haar space, the exact regional gauge twirl of Stage244 and mixed-vertex geometry of Stage245. Remove the inverse representation-dimension factor by a bounded operator construction, retaining the multiplicity-space swap. Then establish an actual all-band upper on the probability of a matching boundary label in two copies, including arbitrary entangled band vectors, by combining single-label Haar uncertainty with a new partial-gauge Casimir moment bound for the true interacting transfer. This tests the proposed dimension-renormalization route. It is not a collective gap theorem. Independent proof and priority review open.

## 1. Exact dimension renormalization, without an unbounded quotient on states

Let H be the physical invariant subspace of raw spatial product Haar L2. For a fixed nonempty proper deterministic edge region R, decompose the raw R Hilbert space under the vertex gauge group as the direct sum of V_alpha tensor M_alpha, with D_alpha=dim V_alpha. The label alpha specifies the irreducible of every incident vertex group. The raw complement is decomposed analogously; extend both representations to the full spatial vertex group by trivial action on missing vertices.

The full Gauss-invariant space for the cut has the exact isometric decomposition
    H = direct sum_alpha M_alpha^R tensor M_(alpha^*)^(R^c).
Indeed the invariant subspace of V_alpha tensor V_gamma is zero unless gamma=alpha^*, and otherwise is one dimensional by irreducibility. Choose its normalized invariant vector. This is the usual compact-group representation decomposition, not a physical tensor factorization with all labels discarded. For SU(2) all irreducibles are self-dual; keeping the dual notation is convenient. Interior vertices have trivial charges on physical states. Every allowed alpha block can have nontrivial multiplicities.

On two independently physical copies let B_R=Pi S_R Pi restricted to H tensor H, with S_R the raw edge-region swap and Pi the two Gauss projections. Stage244 gives on equal-alpha blocks B_R=D_alpha^(-1) times the swap of the two R multiplicity factors, leaving the complementary multiplicities unchanged; unequal-alpha blocks give zero. This also follows by contracting the normalized invariant vectors, whose reduced irrep density is I/D_alpha. The complementary region has the same representation dimensions by conjugate matching in each copy.

Define Q_match as the orthogonal projection onto equal-alpha blocks in the two physical copies. Define C_R to act by the R multiplicity swap on those blocks and zero on their orthogonal complement. Thus C_R is a bounded selfadjoint contraction. It equals the blockwise dimension-rescaled B_R, but is DEFINED by this bounded direct sum, not by multiplying arbitrary vectors by an unbounded inverse factor. Equivalently it is the strong limit of sums of D_alpha B_R restricted to finite sets of matching labels. There is no division by the unknown vacuum purity, expectation, or probability.

The same definition for the complement gives exactly
    C_R^2=C_(R^c)^2=Q_match,
    |C_R|=Q_match,
    C_R C_(R^c)=C_(R^c) C_R=Q_match S_all.                 (1)
The second equality uses selfadjointness. In equal-label blocks the product exchanges both multiplicity factors and hence the two full physical copies; on unequal blocks it vanishes. The global swap S_all preserves Q_match. In particular any unit global antisymmetric F has <F,C_R C_(R^c) F>=-||Q_match F||^2; for symmetric F the sign is positive. These statements recover the exact sign ON the matched subspace, without the D_alpha factor. They do not yet show that the matched subspace has substantial physical band weight.

## 2. A new partial-gauge Casimir upper for actual physical bands

Use H_raw=L2((SU(2))^E,dHaar) and the raw transfer
    T(U,V)=w(U)w(V) exp(beta sum_e U_e dot V_e),
    w(U)=exp[(beta/2) sum_(spatial p) s(U_p)].
An optional common kinetic normalization cancels. Its normalized positive top eigenfunction h is gauge invariant, and the same top eigenvalue lambda0 belongs to the physical restriction by Stage27. Let A=T/lambda0 restricted to H and E_r=1_[r,1](A). Write mu=h^2 Haar. The stationary raw pair of Stage183 has density
    lambda0^(-1) h(U) T(U,V) h(V)
relative to the two raw Haar factors. Its invariant observables give the actual physical path. Define q(f)=<f,(I-P)f> with P the true normalized stationary physical transfer.

Assume B_ent<=B0 as in Stage245 and beta(1-r)<=1. At beta>=8 we have r>=7/8 and -log r<=1. For a unit band vector f in stationary L2(mu), Stage61's actual spatial plaquette band exponential moment, with Jensen, gives
    E[d_p(U)|f(U)|^2] <= C1/beta,
    C1=(64/7)(12 B0+2).
Here d_p=1-s(U_p). Since q(f)<=1-r and E|f(U)-f(V)|^2=2q(f), we have the cross-endpoint estimate
    E[d_p(U)|f(V)|^2] <= 2 C1/beta+8 q(f)
                       <=(2 C1+8)/beta.                  (2)
Indeed |f(V)|^2<=2|f(U)|^2+2|f(V)-f(U)|^2 and d_p<=2.

For the temporal defect d_e^t=1-U_e dot V_e, Stage192 section 1 gives
    E[1_(d_e^t>=u)|f(V)|^2]
       <=2 min(1,4 exp(-beta u/8))+2 q(f), 0<u<=2.
This bound uses the actual three-copy Gaussian augmentation and is valid for invariant f in the original raw stationary pair; it is not an assumption that the auxiliary cyclic gauge-fixed ensemble obeys chessboard estimates. Integrating in u from zero to two yields
    E[d_e^t |f(V)|^2] <=64/beta+4 q(f)<=68/beta.          (3)
The constants can be weakened harmlessly; no independence of spatial or temporal defects is needed.

At any vertex v incident to R let D_(v,R,j), j=1,2,3 be the infinitesimal partial gauge action on R at that vertex in the three unit imaginary quaternion directions. These are skew-adjoint first derivatives in raw Haar space, with the sign choice for pullback irrelevant to their squared norms. The positive partial Casimir is
    C_(v,R)=-sum_j D_(v,R,j)^2,
with eigenvalue n(n+2) on the irreducible label n (twice the spin) for the round unit S^3 convention. This follows from the usual SU(2) Peter-Weyl/Laplacian identity. A partial rotation does not preserve the full physical subspace, but its Casimir and label projectors do. We bound its form in the raw space on actual physical states.

A fixed unit partial generator changes only the R edges incident to v (at most six). For a spatial plaquette not meeting v the derivative of its trace is zero. For one meeting v, both incident sides are either untouched, both rotated (conjugation of the based holonomy, leaving its trace fixed), or exactly one is rotated. In the last case the derivative of its scalar trace has magnitude <=sqrt(1-s_p^2)<=sqrt(2d_p), by the unit quaternion tangent formula. There are at most twelve elementary spatial plaquettes containing v (three unoriented coordinate planes and four choices of signs). For each affected kinetic edge term U_e dot V_e, the derivative in U is bounded by sqrt(1-(U_e dot V_e)^2)<=sqrt(2d_e^t). Therefore the real score l_j(U,V)=D_(v,R,j)^U log T(U,V) satisfies
    |l_j|^2 <=36 beta^2 [sum_(p containing v) d_p(U)
                           +sum_(e incident to v) d_e^t].             (4)
Use the triangle bound on the derivative of log w (coefficient beta/2) and of the kinetic exponent (beta), then Cauchy-Schwarz over at most eighteen terms, each bounded by beta sqrt(2d). Unaffected terms can be added as nonnegative defects. All estimates are uniform in R,v.

Take any unit psi in ran E_r in Haar space. Write psi=A phi with phi=A^(-1) psi on the band; ||phi||<=1/r and phi is still physical in the same band. Let f=phi/h in stationary space. Differentiating the original raw integral representation of A phi gives
    D_(v,R,j) psi(U)=h(U) E[l_j(U,V) f(V)|U].
This is the derivative of the UNNORMALIZED kernel with the original normalization lambda0 fixed, so there is no derivative of a conditional normalization and no neglected derivative of h. The equality is an expression for D psi obtained by differentiating T; the right hand side rewrites the result using the true pair law. At fixed finite volume the kernel is smooth with bounded derivatives, justifying differentiation for L2 inputs by Cauchy-Schwarz. Jensen, (2)-(4) applied to f/||f|| if nonzero, and the norm bound on phi now imply
    ||D_(v,R,j) psi||^2
       <=36 beta r^(-2) [12(2 C1+8)+6*68].
Summing the three generators and using r>=7/8 yields the uniform Casimir form upper
    <psi,C_(v,R) psi> <= K beta,
    K=144 [12(2 C1+8)+408].                              (5)
Indeed 108*(8/7)^2<144. The upper holds for every band superposition. The corresponding high-label tail, by positivity and spectral calculus of the partial Casimir, is
    ||1_(n_v>N) E_r||^2 <= min(1,K beta/[(N+1)(N+3)]).   (6)
The comparison is on the physical band of w K w itself, not just the unitarily related symmetrized kinetic transfer or the raw isolated kinetic spectrum. No spatial-volume prefactor occurs. The restriction beta(1-r)<=1 is essential to this proof of (5); it is satisfied in the vacuum and on sufficiently low physical bands if beta a E tends to zero, an unproved scale hypothesis.

## 3. Single-label uncertainty at every mixed boundary vertex

Let v be a mixed vertex of R. Stage245 constructs an elementary witness plaquette p_v with precisely one R-incident side at v. Choose any R-incident edge as the orbit coordinate q_v, using its inverse if incoming. By the Haar-preserving partial gauge coordinate change of Stage245, G_(v,R) becomes left multiplication on q_v and the other coordinates stay fixed. For fixed exterior the condition d_(p_v)<=u, 0<u<=1, has q_v-Haar measure <=u^(3/2), since the witness holonomy is a translated or inverted copy of q_v. Thus the projector L_(v,R,n) onto the EXACT irreducible label n in this fiber has rank (n+1)^2 and constant diagonal kernel (n+1)^2, and
    ||L_(v,R,n) 1_(d_(p_v)<=u)|| <= (n+1) u^(3/4).
This Hilbert-Schmidt to operator estimate is for raw Haar, with direct integration over the exterior. It does not commute the plaquette indicator with the label projection or assume factorization of the state.

From the actual band exponential moment of Stage61, the bad-set mass of any unit psi in ran E_r is at most r^(-1) exp(12 B0+1-7 beta u/64). Splitting psi into these two multiplication parts gives
    ||L_(v,R,n) E_r||^2
       <= min(1, 2 (n+1)^2 u^(3/2)
                   +2 r^(-1) exp(12 B0+1-7 beta u/64)).   (7)
We use exact-label rather than cumulative-label rank; this distinction is needed to combine with (6).

Choose N=floor(beta^(5/8)) and u=(128/7) log(beta)/beta for all sufficiently large beta such that u<=1. For n<=N use (7); for n>N use (6). Since r>=7/8 and beta>=8, this proves the uniform bound
    sup_(n>=0) ||L_(v,R,n) E_r||^2 <= delta_beta,
    delta_beta=min(1,max(
       2(N+1)^2 u^(3/2)+(16/7) exp(12 B0+1) beta^(-2),
       K beta/[(N+1)(N+3)])).
In particular
    delta_beta=O_(B0)(beta^(-1/4) (log beta)^(3/2)) ->0.  (8)
The constants are independent of spatial volume, region, and mixed vertex. Unlike Stage245's low-label exclusion, (8) excludes concentration on ANY single boundary representation, even at a label growing with beta. It needs the true transfer derivative moment (5). There is no independent assumption about a typical value or distribution of the boundary spin.

## 4. Collision obstruction in the full two-copy band

Every proper nonempty region R has a mixed vertex v by connectedness of the spatial graph. Its full matching projector Q_match from section 1 is bounded above by the matching projector for this ONE label:
    Q_match <= sum_(n>=0) L_(v,R,n) tensor L_(v,R,n).
The summands are orthogonal. By (8) E_r L_(v,R,n) E_r <=delta_beta E_r for every n. Consequently, in operator form,
    (E_r tensor I) Q_match (E_r tensor I)
      <= sum_n (E_r L_(v,R,n) E_r) tensor L_(v,R,n)
      <= delta_beta (E_r tensor I).                      (9)
The sum is strongly convergent. Crucially this is an estimate on arbitrary two-copy states with first copy in the band, INCLUDING entangled states; it does not assert that their charge distributions are independent. The orthogonal second-copy labels resolve the sum. The second copy may even be outside the band.

By |C_R|=Q_match, (9) yields
    ||(E_r tensor E_r) C_R (E_r tensor E_r)|| <= delta_beta.
The same upper holds for the absolute operator and for C_R C_(R^c) on this compressed space because of (1). For a unit F in E_r tensor E_r that is antisymmetric under the global swap,
    ||[S_all-C_R C_(R^c)] F||^2
         =||(I-Q_match) F||^2 >=1-delta_beta.            (10)
In fact the squared norm identity holds for any global exchange parity or superposition, since S_all is unitary and commutes with Q_match. Thus the exact dimension-rescaled multiplicity swaps, even when used on complementary full regions together, fail to approximate the global sign on the actual low-band subspace. This conclusion is independent of the boundary size, including a cut with only a fixed number of mixed vertices. No assertion of existence of antisymmetric vectors in the specified band is made.

For the symmetric vacuum pair h tensor h (r=1), the full matching expectation is the collision probability of the boundary-label distribution of h. By (9) it is at most delta_beta, so even removing ALL inverse irrep dimensions does not yield an order-one regional swap expectation. This is distinct from Stage245's suppression by representation dimensions. The remaining small weight is the cost of matching the boundary representations, not an interacting excitation-energy lower.

## 5. Handoff and limits

Standard ingredients: compact-group isotypic decomposition, normalized invariant tensors, Schur averaging, SU(2) Casimir eigenvalues and elementary conditional Jensen. Related prior art on edge representation and multiplicity spaces is the Donnelly work recorded in Stages244-245. No new literature search or exhaustive priority comparison is claimed here.

Candidate new increment: the actual interacting Haar-space partial-Casimir bound (5), uniform single-label exclusion (8), and entangled all-band collision bound (9) with exact dimension-renormalized complementary-swap obstruction (10). The high-label estimate uses original spatial and temporal Wilson defect information rather than a guessed vacuum wavefunction, and the lower-label side uses a mixed plaquette witness. The previous direction attempted to remove the boundary factor D_alpha^(-1); section 1 does remove it, but (9) shows an additional obstruction due to label matching. This does not rule out operators that coherently transport DIFFERENT boundary labels while preserving the joint Gauss constraints. Such an operator would have to compare their multiplicity spaces through actual intertwiner/transfer matrix elements, not by an arbitrary identification or scalar division by a small vacuum expectation. This is a possible distinct next direction, not an established contraction.

All six continuum gates remain open: independent physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction, and all compact simple groups. No numerical Wilson integration, numerical tests, formal verification, independent proof review or scientific novelty certification claimed. Inherited Stages61,192,244,245 remain subject to review.
