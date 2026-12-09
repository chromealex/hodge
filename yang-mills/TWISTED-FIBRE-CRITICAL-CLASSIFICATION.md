# Magnetic twisted fibre flow: all nonflat critical points are strict saddles

Baseline c5caa89ea03c5bb493ba78a782de64dff25bd62c, 2026-12-09.
This follows the concurrently committed exact reducibility threshold and nonlinear basin theorem on the two-dimensional magnetic fibre. We prove a global finite-lattice classification of second-order critical points, rather than a local weak-field estimate. For the fibre-only flow, this yields almost-sure entry from arbitrary original Wilson initial data into the previously established flat relaxation basin at every fixed cutoff. No bound on the entry time in the joint refinement limit is proved. In particular this is not a classification of the full three-dimensional action, a physical mass gap, or a closure of the old six gates.

## 1. Exact global coordinates after a tree gauge

Consider the periodic N-by-N square fibre, N>=4, with one negative plaquette sign sigma_p at (N-1,N-1). The action is S=sum_p(1-Re Q_p), where Q_p is the oriented plaquette product multiplied by sigma_p. There are n=N^2 faces. The time normalization of the gradient flow has no beta factor.

Gauge-fix a tree consisting of all horizontal nonwrapping edges in every row and the nonwrapping vertical edges of column zero. This is a spanning tree: it has N(N-1)+(N-1)=n-1 edges and joins every vertex to (0,0). After gauge fixing, denote the horizontal wrap of row j by A_j, and the column-zero vertical wrap by B. The two based winding holonomies at (0,0) are A=A_0 and B. Denote the vertical links by V_{i,j}, so V_{0,j}=I for j<N-1 and V_{0,N-1}=B. Let P_{i,j}=sigma_{i,j} Q_{i,j} denote the uncorrected plaquette.

For i<N-1 the exact plaquette equation reads
    V_{i+1,j}=P_{i,j} V_{i,j}.
Put R_j=P_{N-1,j} ... P_{0,j}, ordered with decreasing first coordinate. The wrapping plaquette gives
    A_{j+1}=V_{0,j}^{-1} R_j^{-1} A_j V_{0,j}.
Periodicity of A_j therefore gives
    R_0 R_1 ... R_{N-1}= A B A^{-1} B^{-1}=C.
Equivalently, writing Q_1,...,Q_n in the order of this product,
    Q_1 ... Q_n = -C.                                  (1)

Conversely arbitrary A,B,Q_1,...,Q_{n-1} in SU(2) determine Q_n=(Q_1...Q_{n-1})^{-1}(-C). The preceding recursions determine every non-tree link and obey the periodic closing equation. All formulas are smooth group multiplications or inversions, so this is a global smooth parametrization of the tree-fixed configurations, with no division by curvature or winding angles. The remaining common root gauge need not be fixed. In particular EVERY smooth curve in these parameters is a smooth curve of legitimate fine link configurations. At a critical point the second derivative of S along such a curve equals its intrinsic Hessian quadratic form on the initial tangent, regardless of curve acceleration. An original configuration can be moved into the tree gauge by a fixed gauge transformation, which is an isometry of the action and its Hessian.

## 2. Necessary critical-point structure

Write F_{i,j}=Im Q_{i,j}. The preceding fibre flow result establishes the exact two-dimensional Wilson gradient identities, in left tangent coordinates:
    grad_1 S(x)=F(x)-Ad_(U_2(x-e_2)^(-1))F(x-e_2),
    grad_2 S(x)=Ad_(U_1(x-e_1)^(-1))F(x-e_1)-F(x).
The central signs commute with the transports, so these hold in the twisted case as well.

At any critical point F is a covariantly constant adjoint site field. In the tree gauge it is the SAME imaginary quaternion F at every site because all tree links are identity and the tree connects all vertices. If F is nonzero, every link, including both windings A,B, commutes with F. In particular C=I and (1) gives product Q_i=-I. Every Q_i has imaginary part F, although its scalar coordinate may have either sign. No small-curvature or convex-chamber assumption is used.

If F=0, every corrected plaquette is central, Q_i=+I or -I. Equation (1) still holds, with C central but not necessarily identity. The case of every Q_i=+I is exactly S=0. We now show every other critical configuration, including those with F nonzero, has a strictly negative Hessian direction.

## 3. Central nonflat configurations are strict saddles

Suppose F=0 and some Q_j=-I. Fix A,B and a unit imaginary X. Use curves
    Q_i(t)=exp(t c_i X) Q_i,
    c_j=1, c_i=-1/(n-1) for i!=j.
Because the original Q_i are central and the sum of c_i is zero, their ordered product is constant, so (1) holds exactly at all t. This defines a legitimate smooth link curve by section 1. The action second derivative is
    S''(0)=sum_i Re(Q_i) c_i^2
             <= -1+1/(n-1)<0.                         (2)
This excludes any nonflat central critical point from the second-order minima, irrespective of how many negative faces there are or whether C=I or -I. It also covers configurations with an isolated negative corrected face.

## 4. Noncentral critical points with a noncentral winding

Suppose F!=0 and at least one of A,B is noncentral. All Q_i,A,B commute with F, and C=I. Consider the smooth curve of configurations with A,B unchanged and every Q_i conjugated by the same quaternion g(t)=exp(tX):
    Q_i(t)=g(t) Q_i g(t)^(-1).
Their product remains -I, so it obeys (1). Their scalar traces are unchanged, so S is constant on this curve. Write v for its tangent at t=0. As the original point is critical,
    Hess S(v,v)=0.                                      (3)

We show that there exists another tangent w with Hess S(v,w)!=0. For clarity compute the differential with respect to a winding alone at points of this constant-action curve, holding Q_1,...,Q_{n-1} fixed in the coordinates of section 1. Let A(s)=exp(sY) A, B unchanged. At the commuting A,B the first-order derivative of C, left-trivialized at C=I, is
    c'_A=Y-Ad_B Y.
For B(s)=exp(sY)B, A unchanged, it is
    c'_B=Ad_A Y-Y.
These follow directly by differentiating the four-factor commutator. Both directions are independent of t on the constant-action curve, since A,B are held fixed. On varying only the winding, the dependent plaquette changes as Q_n(t,s)=Q_n(t) C(s), because the unvaried product of the other corrected plaquettes times Q_n(t) is -I. Therefore
    partial_s S(t,0)=Im Q_n(t) dot c'
                  =Ad_(g(t)) F dot c'.                (4)

If B is noncentral, I-Ad_B has range equal to F^perp in the imaginary quaternion space: B is in the common U(1) about F and its adjoint is a nonidentity rotation of that plane. If B is central but A noncentral, the same statement holds for Ad_A-I. Choose X perpendicular to F and nonzero. Its commutator [X,F]=2 X cross F is a nonzero vector in F^perp. Choose Y so the relevant c' equals [X,F]. This is possible by the range statement. Differentiate (4) at zero to obtain
    partial_t partial_s S(0,0)=|[X,F]|^2>0.              (5)
At the original critical point the mixed derivative is exactly Hess S(v,w) for the corresponding wind tangent w, since the connection/acceleration correction multiplies the zero first differential. Equations (3)-(5) exclude a positive semidefinite Hessian: a positive semidefinite real symmetric form annihilates all cross pairings with a vector of zero quadratic form. Equivalently take v plus a sufficiently small multiple of w with the opposite sign, obtaining a strictly negative quadratic value.

No positivity or invertibility of a reduced Hessian, spectral assumption on the winding, or arbitrary-background Poincare estimate was used. The result remains valid if a winding is very close to a central value; the construction does not assert a uniform negative eigenvalue bound in that limit.

## 5. Noncentral critical points with two central windings

It remains to consider F!=0 and A,B both central. Vary both winds:
    A(t)=exp(tX) A, B(t)=exp(tY) B,
and keep Q_1,...,Q_{n-1} fixed. Their commutator satisfies
    C(t)=I+t^2[X,Y]+O(t^3).
This is the ordinary finite quaternion product expansion; central factors cancel exactly. Again Q_n(t)=Q_n C(t). Hence only the last corrected plaquette contributes to the action difference and
    S''(0)=2 F dot [X,Y].
Choose orthogonal unit imaginary X,Y with X cross Y=-F/|F|. Then
    S''(0)=-4 |F|<0.                                  (6)
The curve is smooth in exact fine coordinates. Although the dependent plaquette has no first-order change, the windings have nonzero tangents, and the second-order relation (1) is precisely what makes the variation negative. The use of a commuting U(1) subspace alone would miss this direction.

Combining sections 2–5 proves the global finite-dimensional theorem:

    grad S(U)=0 and S(U)>0  =>  lambda_min(Hess S(U))<0. (7)

Every nonflat critical point is a strict saddle in the sense of having at least one strictly negative Hessian eigenvalue (this includes maxima). The only second-order critical points are the corrected-flat global minima S=0, which indeed have nonnegative Hessian by global minimality. The statement includes the exact reducibility-threshold configuration of the preceding commit. In fact the argument for the central and noncentral cases works also with other central plaquette sign assignments on the two-torus when the product sign is fixed; this proof uses the stated magnetic sign and does not generalize automatically to three-dimensional spatial actions.

## 6. Almost-sure relaxation and actual Wilson probability of basin entry

Apply the compact analytic gradient-flow argument already given in PROOF-212.md sections 1–2. Its hypotheses hold on (SU(2))^(2n) with the round analytic metric and the present signed analytic action. For completeness, the classical Lojasiewicz gradient inequality at a critical accumulation point gives finite remaining path length once a sufficiently late trajectory enters a suitable neighborhood, hence every trajectory converges to a critical point. The time-one gradient-flow map is a smooth diffeomorphism. Near a strict saddle its derivative has an expanding direction, and the local center-stable manifold (or the elementary expanding-cone survivor-set proof in Stage212) shows that the set remaining forever in a sufficiently small chart has Haar measure zero. A countable cover by smaller such charts and the countable inverse iterates of the diffeomorphism cover the trajectories converging to any strict saddle, including continuous critical manifolds. Thus their combined basin is Haar-null. These are finite-dimensional analytic facts; no uniform Lojasiewicz constant, chart radius or unstable exponent is assumed in N.

By (7), Haar-almost every fibre initial field converges to a corrected-flat connection. Let Phi_s be the exact fibre-only flow, and S_*(N)=n(1-cos(pi/n)) the positive threshold of the preceding commit. For any fixed 0<theta<1 set
    D_s={U:S(Phi_s U)>theta S_*(N)}.
Since S is nonincreasing, these events decrease with s. Their indicators tend to zero Haar-almost everywhere, so m(D_s)->0 as s->infinity at FIXED N. The earlier theorem then supplies exponential relaxation at rate gamma(theta)/N^2 after entry into the sublevel. This is now a theorem of eventual entry from arbitrary Haar-absolutely-continuous initial data at fixed lattice, not a condition that the raw initial field already lies in the small sublevel.

For the actual restored stationary three-slice Wilson path of Stage35, condition on every original variable except all 2N^2 compact spatial links of a prescribed fibre in the middle slice. Both neighboring slices and temporal links are revealed. The spatial and temporal incident original plaquette factors are precisely the only density factors depending on these variables; the true outer vacuum factors are fixed. At most 6(2N^2)=12N^2 original faces meet them, and each signed scalar trace lies in [-1,1]. Consequently the normalized conditional density relative to product Haar on the whole fibre is bounded above by exp(24 beta N^2), uniformly in the exterior. This deliberately crude bound needs no independence of the variables within the fibre. Hence
    Pr(D_s | exterior) <= p_s:=min(1,exp(24 beta N^2) m(D_s))
                        ->0 at fixed N,beta.            (8)
The same estimate holds conditional on the full neighboring physical orbit, by the tower property. With the actual positive normalized physical transfer P, the symmetric-pair compression argument of Stage212/216 gives, for every normalized f in the spectral band E_r=1_[r,1](P), r>0,
    E_mu[|f|^2 1_{D_s}] <= min(1,p_s/r).                 (9)
Here D_s is gauge invariant by equivariance of the fibre flow and invariance of S. To recall the argument: conditional probability at one endpoint bounds the operator norm of 1_D P 1_D by p_s using reversibility and the inequality 2|uv|<=|u|^2+|v|^2 on the two endpoints. Positivity gives P>=r E_r, and hence ||1_D E_r||^2<=p_s/r.

The bounds (8)-(9) are independent of the number of spatial base fibres for a PRESCRIBED fibre; the expected fraction still outside the basin is at most p_s (or p_s/r for the band weight), by summing indicators. At any fixed finite spatial box the probability that any fibre remains outside tends to zero by a union bound. There is no assertion of simultaneous entry at all fibres in an infinite base at a finite time. This is the original stationary Wilson law, including arbitrary base interactions; the deterministic evolution used in D_s is independently applied fibre-only flow, not full spatial gradient flow including mixed base plaquettes.

## 7. Exact limit still missing; provenance

The global classification (7) removes the previously unresolved fixed-lattice nonflat-minimum obstruction for the isolated magnetic two-dimensional fibre. It differs from the special flux instability results of Stages210,214 and the fixed-lattice second-order-critical convergence theorem of Stage212, which did not exclude all possible nonflat minima. The proof uses exact tree coordinates and the noncommutativity of SU(2), not an asymptotic expansion around flat data. Standard ingredients include compact Lie group identities and classical analytic gradient-flow convergence and strict-saddle avoidance; compare Absil, Mahony, Andrews, SIAM J. Optim. 16 (2005), DOI 10.1137/040605266; Panageas and Piliouras, ITCS 2017, DOI 10.4230/LIPIcs.ITCS.2017.2; Lee et al., Math. Program. 176 (2019), DOI 10.1007/s10107-019-01374-3. The latter two references concern general first-order methods; the continuous-time argument used here is the one explicitly supplied in Stage212. Their abstracts were checked, not an exhaustive search for the specific lattice classification. Scientific priority of (7) is not established.

The key unproved estimate is a bound on (8) at s=c N^2 with c independent of refinement, beta=O(log N), or at any other uniformly bounded physical flow time. The proof of (8) gives only convergence for each fixed N,beta, and the prefactor grows as exp(O(N^2 log N)) on the tuned trajectory. Thus no uniform physical entry rate follows, even though no other minima exist. One must not interchange the late-flow and refinement limits. Neither the fibre-only flow nor its limiting flat map is proved to preserve the physical low-energy information; the quantum collective effective-law estimate and decompactification are still missing. No strict IR-slab, cube or pressure bound has been obtained.

This is a finite-lattice classical theorem and a fixed-cutoff original-measure consequence, not a new numbered continuum milestone. No numerical tests or independent verification were performed. Archive the complete candidate classification in the original-proof dossier with priority and review open. All six historical independent gates remain open, and no quantum mass-gap claim is made.
