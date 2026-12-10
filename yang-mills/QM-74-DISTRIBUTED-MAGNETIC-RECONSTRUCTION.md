# QM-74 — Distributed magnetic reconstruction and raw-field entropy obstruction

Baseline e5a21a6c7e7b7f69675c4319aaa4b59f7a11218c (QM-73).
Purpose: test whether the large collective angular barrier of QM-72 is forced by geometry, and whether a smooth classical reconstruction supplies a corresponding original-measure update. The classical barrier can be reduced from area order to O(beta), including a contractible-block example. An exact gauge-averaged relative entropy identity exposes a separate raw-field obstruction. No collective Poincare or continuum mass-gap claim.

## 1. Sharp scale of a distributed wrapping holonomy reconstruction

Use a periodic four-dimensional n^4 lattice, n>=3, Wilson defect S0(U)=sum_p(1-Re U_p), Wilson measure proportional to exp(-beta S0) relative to product Haar. Re is the quaternion real part, and |.| the Euclidean quaternion norm. For unit quaternions 1-Re U=|U-1|^2/2.

Recall the QM-72 flat direction-0 wrapping holonomy h=cos(phi)+u sin(phi), 0<phi<pi. Conjugating the thin wrap seam on a slab 0<=x1<m, 1<=m<n, to an axis at angle alpha to u creates defect 2 n^2 sin^2(phi)(1-cos(alpha)). Its action cost is beta times this expression.

We now distribute the same two endpoint winding holonomies over the entire direction-0 extent. Choose perpendicular unit imaginary quaternions u,v. For 0<=j<=n set

    theta_j = alpha j/m                    if j<=m,
              alpha (n-j)/(n-m)            if j>=m,
    u_j=cos(theta_j)u+sin(theta_j)v,

where 0<=alpha<=pi. Put

    U_0(x)=cos(phi/n)+u_(x1) sin(phi/n),
    U_1(x)=U_2(x)=U_3(x)=1.

All direction-0 winding holonomies at x1=j are exactly exp(phi u_j), with the transverse parallel transports identity. The alpha=0 configuration is flat and gauge equivalent to the original thin flat seam: the periodic site gauge g_x=exp(x0 phi u/n) changes all nonwrapping direction-0 links to identity and the wrapping links to h. Varying alpha continuously from 0 to its specified value is a continuous reconstruction path after this initial gauge choice.

Only direction-(0,1) plaquettes are nonidentity, with exact trace
    Re U_(01)(x) = cos^2(phi/n)+sin^2(phi/n) cos(theta_(j+1)-theta_j).

Each x1 layer contains n^3 such plaquettes, so

    S0_smooth=n^3 sin^2(phi/n) [
             m(1-cos(alpha/m))+(n-m)(1-cos(alpha/(n-m)))].         (1)

Using 1-cos t<=t^2/2 and sin(phi/n)<=phi/n gives

    S0_smooth <= (phi^2 alpha^2/2) n(1/m+1/(n-m)).
               = phi^2 alpha^2/[2 lambda(1-lambda)], lambda=m/n. (2)

The same upper holds throughout the continuous path. Thus for lambda bounded away from 0 and 1, the actual Wilson action beta S0 is O(beta), not O(beta n^2).

There is also a deterministic lower bound from non-Abelian lattice Stokes. In each (0,1) plane with fixed x2,x3, let H0,Hm be direction-0 windings based at x0=0, x1=0,m. Let T be the direction-1 transport from the first base to the second along the strip of width m, and T' the analogous transport along the complementary strip (reverse direction). The ordered boundary holonomy of the lifted n by m rectangle is, up to orientation/conjugation, H0 T Hm^{-1} T^{-1}. This identity follows by cancelling internal links, with the plaquettes transported to the base along an ordered shelling of the rectangle. Periodic identifications are imposed after the ordinary rectangle identity in the cover. For any product of unit quaternions, the norm of its difference from identity is at most the sum of the factor differences (telescoping and unit norm); conjugations and inverses preserve this norm. Cauchy-Schwarz therefore gives

    sum_(faces of strip) (1-Re U_p)
       >= |H0 - T Hm T^{-1}|^2/(2 n m).

Apply the analogous estimate to the complementary strip, replacing T,m by T',n-m. The strips partition the plane, and the planes for different x2,x3 have disjoint faces. Hence on ANY configuration for which the two endpoint winding pairs have the specified relative distance sqrt(2 sin^2(phi)(1-cos(alpha))) along BOTH strip transports on each plane,

    S0 >= n sin^2(phi)(1-cos(alpha))(1/m+1/(n-m)).             (3)

In the constructed smooth family T=T'=1, so (2) and (3) sandwich the classical minimum scale of the constrained coherent reconstruction by constants independent of n at fixed lambda and fixed nonzero alpha and sin(phi). The lower bound is not asserted on arbitrary individual winding observables without the simultaneous plane and transport constraints. The geometry is periodic, not a local thermodynamic-limit statement.

## 2. A genuinely noncommuting compactly supported contractible-block reconstruction

The preceding wrapping construction only changes the relative orientation of one family of windings. Here is a compactly supported classical deformation with two contractible loop holonomies that genuinely do not commute.

Take the integer cube [0,n]^4, n divisible by 4, embedded in a larger lattice without wraparound in this cube. Set the profile

    psi(x)=max(0,min(1, min_i 4 min(x_i,n-x_i)/n)).

It vanishes on and outside the boundary, equals 1 on [n/4,3n/4]^4, and is 4/n-Lipschitz per lattice coordinate. For nonnegative fixed phi,chi<=pi, put A_0=2 phi u, A_1=2 chi v (u,v orthogonal imaginary units), A_2=A_3=0. Define

    U_mu(x)=exp(psi(x) A_mu/n),

and leave all other links identity. The changed links start strictly inside the cube, and all their incident plaquettes are inside the closed cube. The construction thus also defines a flat-interior deformation conditional on fixed identity boundary links, with any exterior beyond the boundary left unchanged; no typical-boundary claim.

For any face based at x with directions mu,nu, insert and subtract the face with both neighboring factors evaluated at x. Using the triangle inequality and the isometry of quaternion multiplication gives

    |U_p-1| <= |U_nu(x+mu)-U_nu(x)|
              +|U_mu(x+nu)-U_mu(x)|
              +|[U_mu(x),U_nu(x)]-1|.

Each first difference is <=4|A_direction|/n^2 because each exponential travels on a single great circle. For unit quaternions a,b the identity |[a,b]-1|=|ab-ba|=2|Im a cross Im b| implies the last term is <=2|A_mu||A_nu|/n^2. Consequently, writing a_mu=|A_mu|,

    S0 <= (1+1/n)^4 / 2 * sum_(mu<nu)
                      [4(a_mu+a_nu)+2 a_mu a_nu]^2.          (4)

There are at most (n+1)^4 faces of each orientation inside the cube. Multiplying all A by t in [0,1] gives a continuous path with the same uniform upper bound.

Choose the common base x*=(n/4,n/4,n/4,n/4). Loop H follows +0 for n/2 links inside the plateau, -2 for n/4 links, -0 for n/2 links on the x2=0 boundary, then +2 back. Loop K uses +1,-3,-1,+3 of the same lengths. Directions 2 and 3 have identity links everywhere, and return segments are on the boundary where psi=0. Thus

    H=exp(phi u), K=exp(chi v),
    |[H,K]-1|^2=4 sin^2(phi) sin^2(chi).                    (5)

Both loop traces and their commutator trace are gauge invariant (based at the same vertex); the commutator is invariant under every independent link center sign. For phi=chi=pi/2 it is exactly -1, with nonzero commutator defect 2. This changes a genuine non-Abelian observable, identically trivial for Abelian holonomies, in a contractible block at classical action cost bounded by C beta independent of n. The constant in (4) is intentionally nonoptimal. This is a geometric existence statement, not an original-measure lower bound on transition probability. In particular beta grows along the tuning trajectory.

## 3. Exact original-measure entropy of deterministic raw link shifts

One might try to apply the preceding deterministic smooth shifts to an arbitrary field drawn from the actual Wilson measure. The raw color-fixed proposal is NOT gauge covariant. There is an exact obstacle, independent of any perturbation expansion.

On an isotropic periodic N^4 lattice, N>=3, let H_e be any deterministic unit quaternions on positively oriented links. Let T_H(U)_e=H_e U_e; inverse-oriented links are the inverses of these. This is a product Haar-preserving bijection, not a symmetry of the Wilson density in general. Let mu be the original Wilson probability at beta>=0. Define e_beta=E_mu Re U_p, independent of face by the periodic lattice symmetries.

Label the four positive links of one oriented face a:x->y, b:y->z, c:w->z, d:x->w, so U_p=U_a U_b U_c^{-1} U_d^{-1}. Cyclically permuting the trace, the shifted plaquette contains deterministic insertions H_d^{-1} H_a at x, H_b at y, H_c^{-1} at w. Independently average the local gauge transformations at x,y,w. Gauge invariance of mu and the Haar conjugation identity integral dg g^{-1} A g=Re(A) I give exactly

    E_mu Re (T_H U)_p = c_p e_beta,
    c_p=Re(H_d^{-1} H_a) Re H_b Re H_c.                   (6)

Indeed at each vertex the gauge change conjugates that vertex's insertion while all intervening gauge factors cancel. The same averaging can be done over the four quaternion units 1,i,j,k; conjugation by them cancels the three imaginary components. Distinct vertices are guaranteed by N>=3. This is an exact conditional-free identity in the unfixed original measure, not an assumption of independent physical links.

By the Haar-preserving change of variables, relative entropy is

    D_KL((T_H)_*mu || mu)
       = beta E_mu[S0(T_H U)-S0(U)]
       = beta e_beta sum_p(1-c_p).                        (7)

Every summand 1-c_p is nonnegative. For beta>=0, e_beta>=0: the convex log partition of exp(beta sum Re U_p) has derivative zero at beta=0 by Haar integration of each plaquette, and derivative nondecreasing. To obtain a volume-uniform positive bound at sufficiently large beta, let p0>0 be Haar probability of the quaternion chord ball |U-1|<=1/4. Restrict every link to this ball; telescoping gives |U_p-1|<=1 and hence Re U_p>=1/2. With E=4N^4 links and P=6N^4 faces, convexity and log Z(0)=0 give

    e_beta >= (log Z(beta))/(beta P)
            >= 1/2 + (2 log p0)/(3 beta).

In particular e_beta>=1/4 for beta>=-(8/3) log p0, independently of N.

Apply (7) to the deterministic raw shifts H_mu(x)=exp(psi(x) A_mu/n) from section 2, embedded in N>=n+2, and H=1 elsewhere. For each direction-(0,2) face wholly in the plateau, c_p=cos^2(a_0/n), since the two shifts along direction 0 are equal and all direction-2 shifts are identity. There are (n/2)^2(n/2+1)^2>=n^4/16 such faces. For fixed a_0>0 and n large enough that a_0/n<=pi/2, sin(a_0/n)>=2 a_0/(pi n). Thus

    D_KL((T_H)_*mu || mu)
       >= beta e_beta a_0^2 n^2/(4 pi^2)
       >= beta a_0^2 n^2/(16 pi^2)                         (8)

for the beta range above. Conversely 1-c_p is bounded by the sum of 1 minus each scalar factor in (6), by telescoping the product and using absolute factors <=1. Each such deficit is O(1/n^2) for the specified profile, because Re exp(t u)=cos t and the chord distance of H_d^{-1}H_a from identity is <=(a_mu+a_nu)/n. Only O(n^4) faces are affected. Therefore the entropy is Theta(beta n^2) for fixed nonzero a_0 and bounded a_1. Constants are independent of exterior volume. In particular along a fixed-physical-size block n=ell/a the entropy of this particular deterministic proposal is extensive in n^2 even though its action on the flat classical representative is O(beta).

Relative entropy alone does not bound Metropolis acceptance from above or give a TV lower bound of order one; it also can decrease after projecting onto physical gauge-invariant observations. The raw shift is deliberately not gauge covariant. Equations (6)-(8) do NOT rule out tree-transported, covariantly smoothed, or state-dependent proposals; they show why the classical cost cannot simply be reused as a typical Wilson-law cost. The gauge-averaged kinematical cost is not a physical mass term or evidence of confinement. For Abelian U(1) the conjugation average in (6) does not erase the phases and the exact plaquette shift involves the lattice curl of the inserted phases instead.

## 4. Decision, prior art, handoff

The thin-seam area barrier is avoidable at the level of deterministic configurations. The compactly supported example is a non-Abelian flux change, but its action bound is not a probability estimate. The exact raw-shift entropy obstruction is the main original-measure result of this stage. It distinguishes a gauge-fixed classical representative from the unfixed Wilson law. It does not provide a physical block variance contraction, and no BP, IR, SSC or continuum gate is closed.

Next acceptance target: build a genuinely gauge-covariant relative flux change with its exact Haar Jacobian and Wilson energy budget, or abandon deterministic shift proposals in favor of a conditional block coupling. A tree-based transport could align the shifts, but then the field-dependence, changes to the chosen transport, and accumulated noncentral holonomies must be accounted for. The missing estimate concerns the actual renormalized block probability/physical neutral source channel, not the existence of a smooth classical deformation. Do not equate classical action scaling, mean entropy cost or improved algorithmic acceptance with a quantum mass gap.

Prior art: the lattice non-Abelian Stokes identity is standard (Gubarev, Phys. Rev. D 69, 114502, 2004, https://doi.org/10.1103/PhysRevD.69.114502, abstract inspected). The classical four-dimensional scale invariance and commutator curvature are standard. Crucially, Grabenstein and Pinn already identified disorder-induced kinematical obstacles in four-dimensional SU(2) nonlocal multigrid updates (Phys. Rev. D 50, 6998, 1994, https://doi.org/10.1103/PhysRevD.50.6998; abstract inspected; related explicit algorithmic mass discussion in https://arxiv.org/abs/hep-lat/9207003). Therefore no general novelty claim for this obstruction. Candidate incremental material: the specific exact strip interpolation and matching constrained lower, compact-support two-loop construction and the exact gauge-twirled raw-shift relative entropy identity with an explicit volume-uniform lower. The prior-art check is preliminary; no independent correctness or priority certification.

Tests: qm74-test.mjs, 2163640 deterministic quaternion/geometry checks PASS, maximum scaled residual 4.54e-12 (rounded upward); exact strip action/lower/upper over various n,m,angles, compact cube face bounds and two-loop commutator identities. qm74-entropy-test.mjs, 2012 deterministic checks PASS, maximum scaled residual 1.39e-16 (rounded upward); 2000 finite quaternion gauge twirls and plateau scaling checks. Combined 2165652 checks. Both run in an isolated JS runtime. They do not sample the actual interacting Gibbs measure, evaluate its entropy numerically, or independently establish the analytic claims. Full repository suite not run.

Changed files: this proof/handoff, qm74-test.mjs, qm74-entropy-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append. Reproduce: node yang-mills/qm74-test.mjs; node yang-mills/qm74-entropy-test.mjs.
