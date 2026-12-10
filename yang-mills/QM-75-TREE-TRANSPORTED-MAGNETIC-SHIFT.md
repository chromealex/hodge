# QM-75 — Tree-transported magnetic shift and exact bare-loop disorder budget

Baseline de512eb7cbcb9ec06d27c5582c9d8a5efab4b34e (merged research/yang-mills, including QM-74).
Question: does merely transporting the smooth shift into a common color frame remove the raw entropy barrier of QM-74? For a specific deterministic comb tree and one-direction smooth shift the answer is no in an augmented original Wilson ensemble. This is a quantitative obstruction to this proposal, not a physical mass or a general obstruction to covariant updates.

## 1. Exact covariant Haar-preserving map

On a periodic N^4 lattice (N>=3), choose a fixed rooted spanning tree T. Let H_x be the ordered original link transport from the root to x, W_e=H_x U_e H_y^{-1} for e:x->y. Under the product Haar reference, the tree links and the chord W_e are independent Haar coordinates, with W_e=1 on tree edges. The coordinate transformation has unit Haar Jacobian by successive multiplication with fixed tree transports. Under local gauge transformations W_e transforms by common conjugation at the root.

Introduce an auxiliary independent uniform unit imaginary quaternion u on S^2, transforming by root conjugation. Pick deterministic angles h_e on direction-0 links, zero on all tree edges; other directions are unchanged. Define W'_e=exp(h_e u)W_e on direction 0, and W'_e=W_e otherwise, with tree links and u retained. This is an invertible, gauge-equivariant map of the augmented space; inverse replaces h by -h. It preserves product Haar times uniform u exactly. In original coordinates only the selected links change, by left multiplication with H_x^{-1} exp(h_e u) H_x. No differentiation of changing tree transports is needed because the tree edges are frozen. The random axis marginal update is gauge covariant. Write mu for Wilson probability, S0=sum_p(1-Re U_p), Re=half trace, and muhat=mu times uniform u. Then

    KL(T_* muhat || muhat)=beta E_muhat[S0(TU)-S0(U)].          (1)

This is the joint relative entropy retaining u; the entropy of the physical marginal after forgetting u or gauge projection is at most (1), and is not given a lower bound here.

## 2. Exact plaquette budget

Only faces of orientation (0,j), j=1,2,3, can change. Label their positive edges a:x->x+0, b:x+0->x+0+j, c:x+j->x+0+j, d:x->x+j. Write V=W_a W_b W_c^{-1}, D=W_d, P=V D^{-1}. Denote their imaginary parts by v,d, and the two angles by h=h_a,k=h_c. The shifted trace is Re(exp(hu) V exp(-ku) D^{-1}). The uniform axis identities E u=0, E u V u=-Re V+Im V/3 follow from E u_i u_j=delta_ij/3 and quaternion multiplication. Hence exactly

    E_u[(1-Re P')-(1-Re P)]
       =(1-cos(h-k)) Re P + (4/3) sin h sin k (v dot d).     (2)

The correction is zero if d is a tree link. In general

    v dot d >= |d|^2 - |V-D| >= |d|^2-sqrt(2(1-Re P)).       (3)

This follows from Cauchy-Schwarz, |d|<=1, and unit quaternion multiplication. Let e_beta=E_mu Re P, identical for all plaquettes by symmetry. Then for 0<=h,k<=pi/2 the expectation of (2) is bounded below by
    (1-cos(h-k)) e_beta
       +(4/3) sin h sin k (E |Im W_d|^2 - delta_beta),
    delta_beta=sqrt(2(1-e_beta)).                           (4)

No claim is made that each correction is nonnegative. This is the exact competition between a smooth lattice derivative and a bare transverse holonomy disorder term.

For beta>=16, use the cap of quaternion angle <=1/sqrt(beta) on every link. Its Haar probability is >=c0 beta^(-3/2), c0=8/(3 pi^3), by the S^3 radial Haar density (2/pi) sin^2(theta) and sin(theta)>=2theta/pi for theta<=pi/2. Every plaquette chord distance is <=4/sqrt(beta) on this event, so Re P>=1-8/beta. The normalized log partition of exp(beta sum Re P) is convex and vanishes at zero. With E/P=2/3,

    e_beta >=1-[8+(2/3)( (3/2)log beta -log c0)]/beta.        (5)

In particular delta_beta ->0 uniformly in lattice volume as beta->infinity. Also e_beta>=0 for beta>=0 by convexity and the zero initial mean. The bound is coarse but suffices for the limiting argument.

## 3. Uniform spin-one randomization in actual Wilson conditionals

For any single link the conditional distribution is a left translate of density proportional to exp(L s) on unit quaternions, s=Re U and 0<=L<=6 beta. The adjoint SO(3) mean of the centered law is r(L) I, with r=(4 E s^2-1)/3 by conjugation symmetry and the adjoint character 4s^2-1. It is nonnegative: the even marginal tilt cosh(Ls) is increasing in |s|, so E s^2>=1/4 by the elementary covariance inequality for increasing functions of the same scalar.

For L<=1 density ratio comparison with Haar gives E(1-s^2)>=3/(4 e^2). For L>=1 integration by parts on S^3 gives E(1-s^2)=3 E s/L (integrate the divergence of grad s times exp(Ls), using Delta s=-3s). The mean E s is nondecreasing in L, and at L=1,
    E s=E_Haar[s sinh(s)]/E_Haar[cosh(s)] >=1/(4 e).
Therefore uniformly for all L>=0,

    0<=r(L)<=1-1/[e^2(1+L)].                               (6)

For links no two of which occur in a common plaquette, the joint conditional law given all other links factorizes exactly. If a based loop word uses k such links each once, with either orientation, conditioning on the complement turns its adjoint matrix expectation into an ordered product of k conditional means (or their transposes) and deterministic orthogonal matrices. By operator norm submultiplicativity,

    |E tr Ad(W_loop)|<=3 rho_beta^k,
    rho_beta=1-1/[e^2(1+6 beta)].
    E |Im W_loop|^2 >= (3/4)(1-rho_beta^k).                 (7)

This is the actual Euclidean Wilson law, including arbitrary frozen exteriors for the private-link conditional calculation. It is an ultraviolet bare-holonomy effect, not a renormalized non-Abelian gap; analogous convolution randomization is possible in Abelian models.

## 4. A comb tree forces an area-order entropy budget

Embed the closed cube [0,n]^4 in N>=n+2, n divisible by 4, n>=4. Use the root at the origin and the comb tree: all nonwrapping direction-1 lines; direction-2 nonwrapping edges only on x1=0; direction-3 nonwrapping edges only on x1=x2=0; direction-0 nonwrapping edges only on x1=x2=x3=0. This is a spanning tree: each vertex connects to the root by reducing x1, then x2, then x3, then x0; exactly N^4-1 edges. Put h_e=A psi(x)/n on direction-0 edges based at x with A>0 fixed and the QM-74 tent profile psi=max(0,min(1,min_i 4 min(x_i,n-x_i)/n)), zero outside. All tree angles vanish, and take n large enough A/n<=pi/2.

Consider a direction-(0,2) face wholly in the plateau. Its transverse d chord has x1>=n/4 and both endpoints at the same x1. The tree loop for d travels down the direction-1 line to x1=0, crosses the direction-2 tree edge, and returns along the different direction-1 line (up to a common root transport). The x1 edges on just one of these branches form a set of k=x1>=n/4 distinct links, no two in a common plaquette; the loop uses each exactly once. Common root transport can be canceled inside the adjoint trace, or conditioned on as part of the complement. Thus (7) applies uniformly to each such d, even though different face reservoirs can overlap (no cross-face independence needed because only expectations are summed).

Along any sequence beta->infinity and n/(1+beta)->infinity, (7) implies E|Im W_d|^2>=1/2 for all these plateau faces eventually. There are (n/2)^2(n/2+1)^2>=n^4/16 such faces. On each h=k=A/n and sin^2(A/n)>=4A^2/(pi^2 n^2). Therefore the sum of the positive disorder terms before the factor 4/3 in (4) is at least A^2 n^2/(8 pi^2). For every affected face the negative error is at most sin h sin k delta_beta<= A^2 delta_beta/n^2. There are at most 3(n+1)^4 affected faces (all incident faces of changed links are inside the closed cube). For n>=1 this yields total negative error <=48 A^2 n^2 delta_beta. The derivative term in (4) is nonnegative after integration. For sufficiently large beta with delta_beta<=1/(768 pi^2), the error is at most A^2 n^2/(16 pi^2). Equations (1) and (4) now imply the rigorous eventual lower bound

    KL(T_* muhat || muhat) >= beta A^2 n^2/(12 pi^2).        (8)

An O(beta n^2) upper bound follows directly from (2), |Re P|<=1, |v dot d|<=1, |h-k|<=4A/n^2 by the profile Lipschitz bound, and at most 3(n+1)^4 affected faces. Thus the augmented entropy is Theta(beta n^2) for this comb-transported proposal on the stated joint sequences, uniformly in exterior volume N>=n+2. Logarithmic beta scaling with n proportional to 1/a is included.

On the flat representative W=1, (2) has only the derivative term and the deterministic action cost is O(beta); on a typical quantum field the comb's long bare transverse loop does not stay near identity. This is an explicit mechanism for losing the classical advantage even with exact Haar Jacobian and gauge covariance. It does NOT prove that all trees have the same cost, or that a covariantly smoothed (rather than bare tree) frame has this obstruction. Nor does augmented entropy imply a low acceptance probability or a lower bound after discarding the auxiliary axis. No quantum mass or block-gap lower is deduced.

## 5. Decision, prior art, tests and handoff

The raw shift obstruction of QM-74 survives this particular straightforward gauge-covariantization. The prior multigrid literature already describes local-disorder-induced kinematical problems in four-dimensional SU(2): Grabenstein and Pinn, Phys. Rev. D 50, 6998 (1994), https://doi.org/10.1103/PhysRevD.50.6998 and https://arxiv.org/abs/hep-lat/9406013 (abstract inspected); their earlier https://arxiv.org/abs/hep-lat/9207003 addresses shift-energy mass terms in algorithms. Maximal-tree coordinates and compact-group convolution are standard, and this repository's BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING already develops more general private-link bare-loop mixing. Candidate incremental result is the exact axis-averaged transported plaquette identity and its application to a specific smooth, contractibly supported comb shift, with an explicit eventual original-law joint entropy lower. No general novelty claim or independent proof review.

Next acceptance target: stop treating a long bare tree transport as a coherent physical color frame. Either develop a measure-preserving covariant smoothed transport with a quantitative renormalized curvature budget (including the Jacobian if it is state-dependent), or switch to conditional block coupling in the physical neutral source space. Require a physical-scale variance contraction, not another bare-holonomy bound or algorithmic cost. No BP, IR, SSC or continuum gate closed.

Tests: qm75-test.mjs, 952177 deterministic auxiliary checks PASS in isolated JS runtime, including exact axis second-moment quaternion identity for 12000 cases, transport error inequality, 10 spin-one radial quadratures, comb edge counts and exhaustive plaquette incidence checks for representative private branches on N=6,10,14,18. Maximum scaled numerical residual 3.82e-16 (rounded upward; radial moment checks use separate tolerances). Not simulations of the interacting vacuum, estimates of the actual entropy at finite beta, or independent proof verification. Full suite not run.

Changed files: this proof/handoff, qm75-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append. Reproduce: node yang-mills/qm75-test.mjs.
