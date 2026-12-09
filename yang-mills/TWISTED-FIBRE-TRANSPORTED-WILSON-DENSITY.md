# Exact transported Wilson density and saddle-direction score

Baseline bb5da2478bb898c8c9139990ce62faa886a24073, 2026-12-09. Follow TWISTED-FIBRE-NONLINEAR-DESCENT.md. We now examine the true original conditional Wilson law transported by the independent magnetic fibre flow, not a surrogate uniform measure at the smoothed endpoint. We derive exact directional identities at stationary saddles and a quantitative early-time entrance obstruction. They do not prove uniform anti-concentration at diffusive time or the quantum mass gap.

## 1. Conditional original measure and exact flow Jacobian

Use the signed two-dimensional N-by-N SU(2) fibre with n=N^2, 2n oriented positive links, round product metric, S=sum_p(1-Re Q_p), and the fibre-only negative gradient flow Phi_s. Take N>=4. In the actual restored stationary three-slice Wilson path of Stage35, reveal every original variable except these fibre links in the middle slice. Write exterior as z. The conditional density rho_0^z relative to product Haar is smooth strictly positive; its log is a constant plus the sum of the signed original Wilson plaquette exponents incident to the fibre. In particular it includes the mixed/base and temporal faces, not just -beta S. For each link e, its conditional log gradient norm is at most 6 beta by the six-incident-face bound and round quaternion metric. Thus
    ||grad log rho_0^z|| <= 6 beta sqrt(2n).             (1)
These statements hold uniformly in the exterior; the outer vacuum factors are fixed by the conditioning. We use the density of the conditional fibre variable, not a new measure on independent fibres.

For each of the four distinct links of a face, with all others held fixed, the scalar trace of its signed plaquette is a linear function of that unit quaternion, including the inverse-link case because inversion is linear on quaternion coordinates. The round S^3 Laplacian on a linear coordinate is -3 times that coordinate. With the convention Delta=div grad this gives the exact identity
    Delta S=12 sum_p Re Q_p=12(n-S).                   (2)
The vector field -grad S is smooth complete on the compact product group, so Phi_s is a diffeomorphism for every finite signed time. The ordinary volume Jacobian J_s(V) of Phi_s obeys the Liouville identity
    log J_s(V)=-12 n s+12 int_0^s S(Phi_u V) du.
Here Haar differs from Riemannian volume only by a fixed normalization, which cancels in Jacobians. The conditional pushed-forward density is therefore
    rho_s^z(U)=rho_0^z(Phi_(-s) U)
      * exp(12 n s-12 int_0^s S(Phi_(-u) U) du).      (3)
This is exact at every finite N,s and every exterior. No backward gradient approximation or equilibrium assumption is made. The smoothing operation leaves the revealed variables fixed by definition; it is not the full spatial flow of the three-slice path.

## 2. Exact saddle score and Jacobian curvature

Let U* be any stationary configuration, H=Hess S(U*) as an intrinsic self-adjoint operator, and w a unit eigenvector with H w=lambda w. Since the trajectory of U* is constant, differentiation of the inverse flow at that point gives D Phi_(-u)=exp(u H). Because grad S(U*)=0, differentiation of the integral in (3) at U* has zero first derivative in every direction. Consequently
    D_w log rho_s^z(U*)=exp(s lambda) D_w log rho_0^z(U*).  (4)
For the Jacobian contribution alone put
    L_s(U)=log rho_s^z(U)-log rho_0^z(Phi_(-s)U).
It is independent of z. Its Hessian is particularly simple at U*: the second derivative of S composed with the inverse map has no acceleration term since its first differential at the stationary point vanishes. Therefore
    Hess L_s(U*)[w,w]=-12 int_0^s lambda exp(2u lambda) du
                     =6(1-exp(2s lambda)).            (5)
For lambda=0 the same formula gives zero. For lambda<0 this is a positive contribution to the LOG density curvature, not a negative one. It is not necessarily the curvature of the full conditional log density.

At positive stationary fields with bounded rescaled action, the preceding uniform curvature theorem supplies lambda<=-c/n with c>0 independent of N and the two winding phases. For tau=s/n, (4)-(5) give
    |D_w log rho_s^z(U*)|<=6 beta sqrt(2n) exp(-c tau),
    6(1-exp(-2c tau))<= Hess L_s(U*)[w,w] <=6.         (6)
In particular the initial score is exponentially suppressed at the exact saddle, but the explicit raw bound grows like beta N. It would take a time of order log(beta N) in tau for (6) alone to imply a bounded full score. No such growing time is allowed as a substitute for a uniform bounded physical time. The full log density Hessian also has the transported raw Hessian and raw score paired with the second differential of the inverse flow. Neither is estimated by (5); claiming a uniform anti-concentration bound from its positive sign would be incorrect.

For any finite endpoint arc U(v), the exact log density ratio from (3) is the difference of the original conditional log densities evaluated at the two backward endpoints, minus 12 times the difference of the accumulated reverse-history actions. The large common 12ns term cancels, but this cancellation alone does not bound either of the remaining differences. A controlled oscillation of those terms along the transverse arcs of the preceding note would yield a conditional width bound within an appropriate Haar flow box. We have not proved such a uniform oscillation or constructed a global disintegration in field-dependent directions.

## 3. Haar volume of the bounded rescaled-action region

There is nevertheless an actual probabilistic consequence of (3) at shorter times. Fix K>0 and let A_K={n S<=K}. Under product Haar, after exact tree gauge fixing, the remaining n+1 link coordinates are independent Haar. To verify this, condition on the tree links and use the unique root-fixed tree gauge; all non-tree links are then independent Haar multiplied by fixed quaternions on their two sides. The horizontal wrap A_0, vertical wrap B in the root column, and the n-1 plaquettes other than the corner are also independent Haar: convert the non-tree vertical links row by row to the N-1 nonwrapping plaquettes using the triangular recursion V_(i+1,j)=P_(i,j)V_(i,j); conditional on these and A_0, convert the other horizontal wraps to the first N-1 wrapping plaquettes by the triangular row recursion. Each conversion uses multiplication and/or inversion preserving Haar, and the omitted corner face is fixed by the winding commutator. Fixed central signs preserve Haar as well.

For n>=8K, A_K forces all these n-1 corrected plaquettes to have positive scalar coordinate and imaginary part F_j of norm <=1/2, with sum_j |F_j|^2<=2K/n. On the positive hemisphere the normalized Haar density in F coordinates is (2 pi^2 sqrt(1-|F|^2))^(-1), bounded by an absolute constant there. Thus Haar(A_K) is at most an absolute constant to the n-1 power times the Euclidean ball volume in dimension D=3(n-1) of squared radius R^2=2K/n. The elementary Gaussian bound on that volume is (2 pi e R^2/D)^(D/2): integrate exp(-t |x|^2) at t=D/(2R^2) and compare to its minimum on the ball. Hence for a constant C_K>=1,
    Haar(A_K)<= min(1,(C_K/n)^(3(n-1))).              (7)
The exact global product constraint on the omitted face can only decrease this upper. This is a joint all-face small-ball estimate, not a model that assumes independent physical Wilson plaquettes.

## 4. Actual early-time entrance obstruction

The inherited one-link conditional density bound of Stage164, with tilted Haar field length <=6 beta, is D_beta=16(1+6 beta)^(3/2). It holds conditioned on all other original variables. By the tower property it also bounds the one-link conditional density when only the exterior and any prefix of the remaining fibre links is revealed. The chain rule of conditional densities gives
    rho_0^z(U)<=D_beta^(2n)
almost everywhere. The density is continuous, so this also holds pointwise for the fixed exterior conditional density. Equation (3), S>=0 and (7) yield
    Pr_z(Phi_s U in A_K)
      <= p_s := min(1,D_beta^(2n) exp(12ns)
                           (C_K/n)^(3(n-1))).         (8)
The event is gauge invariant and fibre action decreases under the deterministic flow, so this is also a bound for entrance into A_K by time s. The estimate holds uniformly in the revealed exterior, and hence by averaging conditional on a neighboring physical orbit, as in TWISTED-FIBRE-FLOW-BASIN.md. The inherited positive-transfer rare-event compression of that note applies to the actual spectral band [r,1], r>0: the normalized band-weighted event probability is at most min(1,p_s/r). This uses the original transfer, with the event pulled back to the original slice, not a new transfer constructed from smoothed fields.

On a logarithmically tuned trajectory beta=O(log n), fix 0<delta<1/4 and s<=(1/4-delta) log n. Taking logs in (8) gives
    log p_s <= -12 delta n log n + O(n log log n)
for sufficiently large n, since 2n log D_beta=O(n log log n). In particular
    Pr_z(entrance by s)<= exp(-c_delta n log n)
eventually for some c_delta>0. This rules out entrance into bounded E=nS after only the indicated short smoothing time with high probability. The estimate is a lower bound on the time needed, not an upper bound; it is not sharp. The lower scale log n is negligible against n=N^2, so (8) neither proves nor refutes entry at fixed positive diffusive time. Indeed the exponential volume factor in (8) is then of order exp(O(n^2)) and the bound is vacuous. The same applies to the band-weighted consequence unless a nontrivial p_s/r is available.

## 5. Next obligations and research decision

We now know the actual transported density exactly and its Jacobian curvature at a fixed saddle. The conditional density comparison at finite physical time remains the principal obstruction: the raw endpoint and reverse-history terms in (3) must be controlled jointly, or bypassed using a different collective mechanism. Neither strict negative curvature nor the earlier deterministic two-sided descent supplies this measure control. We still have no upper bound for entrance into bounded E, uniform saddle residence probability, autonomous unstable propagation estimate, or a full spatial flow theorem. The classical fibre problem is only an intermediate route; no quantum-state retention, collective contraction, decompactification or continuum mass gap has been obtained.

The next useful target is an original-law estimate on the backward endpoint and accumulated-action differences along a transverse family, or a route to a direct physical-scale smoothing/collective estimate that avoids reverse-time density growth. Do not iterate merely on exact-saddle derivatives as if these were a probabilistic proof. No numbered milestone or historical gate closure.

## 6. Prior art, diagnostics, handoff

The general lattice gradient-flow effective-density evolution is established in R. Yamamura, The Yang-Mills gradient flow and lattice effective action, PTEP 2016, 073B10, DOI 10.1093/ptep/ptw097, https://academic.oup.com/ptep/article/2016/7/073B10/1752973 (see the exact flow-dependent action equation, including the Laplacian term). The indexed publisher text and abstract were checked in this stage. We make no originality claim for the general Liouville identity or the elementary Laplacian and volume estimates. The candidate incremental results are their combination for the actual conditioned magnetic fibre, the exact stationary-direction identities (4)-(5) with uniform negative-curvature input, and the explicit early-time probability and band consequence (8). No exhaustive prior-art audit or independent correctness review.

JS diagnostics used the exact one-plaquette four-link flow, for which the angle obeys theta'=-4 sin(theta). For 40 pairs of flow times and endpoint perturbations, the closed inverse-volume Jacobian was compared with numerical integration of the divergence; maximum discrepancy 4.12e-11. Eight additional finite-difference checks of the stationary negative-direction Jacobian curvature (5) passed, maximum discrepancy 1.00e-8. These are local consistency checks only; no original Wilson ensemble simulation, full repository tests or independent mathematical verification. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. All six historical continuum gates remain open.
