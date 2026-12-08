# Stage 216 — neutral winding reconstruction from curvature anchors and its actual spectral innovation bound

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0, stationary restored Euclidean path of Stages27/35, positive normalized physical transfer P. Use two elementary curvature anchors at a common vertex and one straight z winding. Show that center-even global winding information is encoded exactly by a finite collection of zero-net-winding dressed loops when the anchors are nondegenerate. Bound the degeneracy in the actual conditional Wilson measure and physical spectral states; then use Stage104 to control the ENTIRE neutral innovation of these dressed observables. This does not control the remaining interacting anchor/exterior sector, a gradient-flowed holonomy, or the full physical gap. Independent analytic review required.

## 1. Geometric identity: neutral holonomy from conjugated local curvatures

Take a common base vertex o, A the positively oriented xy elementary plaquette there, B the xz plaquette there, W the straight positive z winding at that vertex. Put Q_1=A, Q_2=B, Q_3=AB. All transform by simultaneous conjugation at o. Write Q_i=a_i+u_i, u_i imaginary, and U the real 3 by 3 matrix with columns u_i. If v=Im A, w=Im B then
    u_3=a_1 w+a_2 v+v cross w,
    det U=|v cross w|².
Thus G=U^T U is positive definite if v,w are not parallel, with det G=|v cross w|^4. G_ij=a_i a_j-s(Q_i Q_j), where s is the real quaternion coordinate. These are local curvature trace products based at o, including Q_i Q_j possibly with repeated edges. Let R=Ad_W in SO(3). Define the nine dressed traces
    D_ij=s(Q_i W Q_j W^-1).
The closed walk has zero net winding; it need not have contractible geometric support, because it traverses W and its inverse. Its trace is invariant under every local gauge and every center seam transformation. The anchors are also center even. Then
    K_ij=a_i a_j-D_ij = u_i dot R u_j,
    K=U^T R U.
When det G>0,
    tr(G^-1 K)=tr R,
    s(W)^2=[1+tr(G^-1 K)]/4.                         (1)
The second equality follows from the quaternion conjugation rotation formula tr Ad_W=4s(W)^2-1. Moreover at fixed actual A,B the entire rotation R is recovered by (U^T)^-1 K U^-1. SU(2)->SO(3) is the double cover, so W is determined up to its center sign. Consequently with A,B retained, all measurable functions of W invariant under W->-W are exactly measurable from the nine D_ij outside degeneracy. This is also true for joint physical functions of (A,B,W) even under W->-W, including arbitrary dependence on the retained anchors. One need not choose a sign or a global color gauge. The observable s(W)^2 itself is reconstructed using only gauge-invariant traces in (1). The identity is not a classification of arbitrary global holonomies, and it does not make the dressed loops local in support.

## 2. Actual Wilson anti-degeneracy, including arbitrary exterior

Use periods >=4, and coordinate o=(0,0,0). In A leave free its opposite parallel x edge at (0,1,0); in B leave free its opposite parallel x edge at (0,0,1). The two edges do not share a spatial plaquette: two distinct parallel x edges in the same elementary face must differ by one unit in exactly one transverse direction, whereas these differ in both y and z. Neither selected edge is in the other's anchor face. Condition on the complete exterior Z of the central spatial slice in the actual stationary restored three-slice law (both neighboring slices and temporal links), and on all other central links. Each selected variable is then independent tilted Haar on S³ with field magnitude <=6 beta. The exact conditional density of each anchor quaternion A,B relative to Haar is consequently <=D_beta=16(1+6beta)^2, by the one-link estimate of Stage164 and invariance under the fixed left/right translations and inversion mapping the free link to the plaquette. This upper is pointwise for all exteriors; no assumption on alignment of other fields is needed. The two anchor quaternions are conditionally independent here.

For uniform Haar on S³, the orthogonal projection onto ANY real two-dimensional plane has uniform density on the unit disk. For example represent a uniform sphere point as a standard four-dimensional Gaussian divided by its norm. The squared length of two specified coordinates is the ratio of two independent chi-square(2) variables to their sum, hence uniform on [0,1] by an elementary change of variables in the independent exponential densities. The projected angle is uniform and independent of that length, by rotation invariance. Thus probability of projected norm <=sqrt(eta) is exactly eta for 0<=eta<=1.

Let B_eta={|Im A cross Im B|<=eta}, 0<eta<=1. If |Im A|<=sqrt(eta), this implies the projected norm of A onto a fixed two-plane of imaginary directions is <=sqrt(eta), with conditional probability <=D_beta eta. Otherwise B_eta implies the projection of Im B onto the two-plane perpendicular to Im A has norm <=sqrt(eta), since |v cross w|=|v| times this projected norm. Given A and the revealed exterior, the conditional density upper for B remains D_beta by the independent selected-link law. Hence
    Pr(B_eta | Z) <= p_eta=min(1,2D_beta eta).             (2)
We have integrated the additional central reveal by the tower property. This is an actual all-exterior estimate uniform in surrounding volume, not an auxiliary Haar model of the physical fields. It implies degeneracy at eta=0 is null. It also shows why the exactly commuting classical minima of Stage215 have degenerate anchors; a noisy actual slice is a distinct statistical object. Equation (2) is not a probability bound for anchors evaluated AFTER spatial gradient flow.

For the physical transfer P, B_eta is a gauge-invariant slice event. The uniform exterior bound gives P1_B<=p_eta. By reversibility and 2|fg|<=|f|²+|g|², the positive compression 1_B P 1_B has norm <=p_eta. Let E_r=1_[r,1](P), 0<r<=1. Since P>=r E_r,
    ||1_B E_r||² <= min(1,p_eta/r).                     (3)
This is uniform over all normalized actual physical band states, not only the vacuum, and uses no spectral gap. In an energy band H_phys<=E at lattice spacing a, take r=exp(-aE).

## 3. Regularized formula and quantitative multiplication error

For tau>0 define the globally continuous, gauge-invariant estimator
    F_tau=clip_[0,1] [(1+tr((G+tau I)^-1 K))/4].
All matrix entries are the traces in section1; no new random variables are introduced. G is positive semidefinite even at degeneracy and the regularized inverse exists everywhere. On the complement of B_eta, det G>eta^4 and tr G<=3, since each imaginary quaternion has norm <=1. Each of the two largest eigenvalues of G is <=3, so lambda_min(G)>=eta^4/9. Set T_tau=U(G+tau I)^-1 U^T; it is positive with eigenvalues lambda_i/(lambda_i+tau) in (0,1). Therefore
    |tr R-tr((G+tau I)^-1 K)|
       = |tr R(I-T_tau)| <= tr(I-T_tau) <=27 tau/eta^4.
The trace inequality uses orthogonality of R and positivity of I-T_tau. Clipping cannot increase the error to the true s(W)^2 in [0,1]. Consequently for every normalized f in the actual band E_r,
    ||(F_tau-s(W)^2)f||²
       <= min(1, min(1,27 tau/(4 eta^4))² + p_eta/r).    (4)
This is an actual band-uniform multiplication estimate. For example eta=beta^-3, tau=beta^-16 at beta->infinity and r bounded away from zero gives a vanishing sufficient error (D_beta is O(beta²)). No coupling to a physical cutoff is needed for this example. The exact formula can reconstruct all three-dimensional rotation information conditional on nondegenerate anchors; (4) quantifies the scalar neutral trace only. This is neither a stable continuum definition of the flowed holonomy nor a low-energy reconstruction of arbitrary physical states.

## 4. Exact dressed-winding innovation is spectrally suppressed

Now retain A,B as central data Y, and select all z links of the straight winding at o EXCEPT its first link. There are Lz-1 selected links, pairwise conflict independent because they lie on the same longitudinal line. Neither anchor uses any of these links: the only anchor z link on that winding is the first, which is not selected. This selection is different from the one used for (2); independence between the two selection procedures is not required.

Condition on both neighboring slices, intervening temporal links and all central links outside these selected z links. The actual conditional winding law is a left translate of a convolution of Lz-1 central tilted Haar laws with fields <=6 beta, by Stage103. Its uniform density deviation and L2 square deviation from Haar are bounded respectively by
    s0(u)=(1+u)/(1-u)^3-1,
    s0(u²),
    u=exp[-(Lz-1)/(4 beta+2)]
(with u=0 in the exactly independent beta=0 case). Apply Stage104's conditional innovation estimate with Y=(A,B), which is measurable in the revealed exterior. The sigma algebra of (A,B) is stable under local gauge action, so the conditional projections preserve physical observables. The estimate applies to every square-integrable physical g=g(A,B,W) with E[g|A,B]=0:
    ||P g||² <= v ||g||²,
    v=min(1,s0(u²)/(1-s0(u))) if s0(u)<1, and v=1 otherwise.
If u<=1/64, the elementary s0(x)<=32x for 0<=x<=1/2 gives
    v<=min(1,64 u²).                                    (5)
For clarity, the conditional mean of a function after subtracting its Haar winding mean is bounded by the conditional L2 density deviation. Its squared L2 norm is compared to the actual innovation norm using the conditional density lower. Centering again given Y does not increase this estimate, and the exterior includes the next physical slice. The whole-space bound is therefore not a sum over separately selected holonomy traces.

Let J be the difference of the nested orthogonal conditional projections on the physical Hilbert space onto sigma(A,B,D_ij) and sigma(A,B). By section1, the enlarged sigma algebra coincides almost surely with the one generated by A,B,Ad_W. Thus J is the projection onto the entire additional center-even winding innovation relative to these anchors. It is a subspace of the innovations just considered. Since P is positive and selfadjoint, P²>=r² E_r; (5) yields
    ||J E_r||² <= min(1,v/r²).                           (6)
All quantum states in the band, including arbitrary superpositions, are covered. At Lz/beta->infinity and r bounded away from zero this goes to zero. This statement remains true if one considers only gauge-invariant traces of the anchors and dressed loops as a smaller family, provided the innovation is taken relative to the FULL retained A,B sigma algebra used here. It does not assert that every conditional projection on a smaller selected trace family has the same error when its conditioning data are changed.

Equations (1) and (6) exhibit the distinction between geometric and spectral completeness: the nine center-even loops recover the neutral bare winding exactly in the nondegenerate sector, yet the entire extra winding information, conditional on the anchors, has a small physical low-band overlap. The long spatial support in the conjugating winding is essential, and the original Wilson private-link noise still enters. The local anchors, and all other degrees of freedom outside the selected winding observation, are not controlled by (6). In particular no suppression of actual smoothed holonomies or of the basin of the Stage215 classical minima is inferred.

## 5. Scope and decision

This is an exact algebraic reconstruction and actual quantum spectral innovation estimate, not a further classical saddle classification. It shows concretely that retaining winding data or encoding it using zero-net-winding loops does not alone give a physical coarse variable retaining the entire low-energy band. Even an exactly recoverable geometric datum can have almost no extra physical low-energy information beyond its anchors. On the classical commuting flux configurations the frame degenerates; their possible long-flow statistical weight requires separate control and is not ruled out by the raw estimate (2).

The required independent collective weak-coupling bound on the actual neutral transfer is still missing. We have not proved uniform physical-scale flow regularization, retention of the entire physical band, an independent cutoff law, or continuum existence. All six Stage206 gates remain open. No novelty or formal proof verification claim. Independent review required, including inherited Stage104 and Stage164. Further isolated holonomy identities without a collective physical mechanism should not be treated as progress toward closure of the gap.

## 6. Implementation

continuum-neutral-holonomy-anchor.mjs evaluates safe rational versions of (2)-(6) with supplied r, eta, tau; the exponential u is bounded by 2^-floor((Lz-1)/(4beta+2)), with a materialization cap that only weakens the bound. The diagnostics independently compute the Gram reconstruction from rational unit quaternion examples, compare the regularized formula, and check private-link geometry on periodic lattices. They are algebraic checks, not actual Wilson integrations, spectral computations, or independent analytic proof verification.
