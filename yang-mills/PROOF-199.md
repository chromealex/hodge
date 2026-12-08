# Stage 199 — exact bipartite star quotient, invariant kinetic distance and free singlet spectrum

Scope: actual spatial SU(2) Wilson theory on a finite periodic three-torus with every spatial period even and >=4, beta>0 (the kinetic formulas extend to beta=0). Apply the independent-vertex integration of Stage198 to an entire sublattice. Construct an exact product-Haar partial gauge quotient with pairwise spatial star interactions, a closed scalar temporal kinetic factor on each star, and uniform pointwise kinetic distance bounds. Compute the exact first nonconstant eigenvalue of the isolated quotient kinetic operator. The spatial Wilson weight and the remaining vertex gauge constraints are retained, so this is not a gap of the interacting physical operator. Independent analytic review required.

## 1. Exact partial quotient with product Haar reference

Let A and B be the even and odd parity vertices of the spatial torus, with |A|=|B|=V/2. Every original unoriented link joins A to B. Orient all six links at each x in A outwards to its six neighboring B vertices y_i(x), i=0,...,5. Use the inverse of an original positive link if necessary. Write the resulting unit quaternion as U_(x,i). Each original link occurs exactly once in these disjoint stars. Fix i=0 as the positive first-direction neighbor, and define
    g_x=U_(x,0),
    p_(x,i)=U_(x,0)^-1 U_(x,i), i=1,...,5,
    p_(x,0)=I.
Conversely U_(x,i)=g_x p_(x,i). Haar invariance gives the exact product reference dg_x prod_(i=1)^5 dp_(x,i) on every star, independently across A. Gauge transformations at A act freely by left translations of g_x and leave p unchanged. Thus their quotient is exactly (SU(2)^5)^A with product Haar reference. The number of group coordinates is 5V/2 instead of 3V. There is no global section of the remaining gauge group being assumed.

For a gauge transformation k_y at the B vertices the induced action is
    p_(x,i) -> k_(y_0(x)) p_(x,i) k_(y_i(x))^-1.
This includes p_(x,0)=I identically. Hence functions invariant under this residual action are precisely the original fully local-gauge-invariant functions after quotienting A. The residual group may have stabilizers and is not removed by simply counting dimensions. Common spatial center seam transformations are also inherited, and their even sector is not automatically constant.

Any oriented two-link path y_i -> x -> y_j has holonomy
    U_(x,i)^-1 U_(x,j)=p_(x,i)^-1 p_(x,j).
A spatial plaquette alternates between two A vertices x,x' and two B vertices y,z. Up to base cyclic permutation and orientation its half trace is
    Re[(p_(x,y)^-1 p_(x,z))(p_(x',z)^-1 p_(x',y))].
Here p_(x,y) denotes the appropriate index including the reference neighbor. The original spatial Wilson action therefore becomes exactly a sum of interactions between two distinct A-stars, with no g variable. Each star is incident to twelve plaquettes (four per coordinate pair), and the other A vertex has displacement +/-e_i +/-e_j for i<j, twelve distinct neighbors on these periods. Thus the spatial interaction graph is of bounded degree twelve. This is a genuine pair interaction of FIVE-quaternion star variables, not a decoupled one-link model. No weak-field approximation is involved.

## 2. Integrate the relative gauge coordinates in the actual transfer

The original ordinary temporal-gauge transfer T has kernel
    T(U,V)=w(U)w(V) prod_(x in A,i=0..5) exp(beta Re(U_(x,i) V_(x,i)^-1)),
where w is the spatial half-action weight. Inverting the orientation of a link does not change its kinetic half trace. Both w and the actual positive vacuum h are A-invariant, and descend to functions of p. Stage198's local orbit integration can now be performed simultaneously at every x in A. Write the second endpoint as V_(x,i)=k_x q_(x,i), q_(x,0)=I. The relative quaternion k_x^-1 g_x is Haar upon integrating its independent orientation; by cyclicity the sum of its six contributions is a linear functional with magnitude
    beta |S_x(p,q)|,    S_x(p,q)=sum_(i=0)^5 p_(x,i) q_(x,i)^-1.
Let z(s)=int_(SU2) exp(s Re u) du, normalized Haar. The A-invariant transfer on the partial quotient, before ground-state normalization, is exactly
    T_A(p,q)=w_A(p) w_A(q) prod_(x in A) z(beta |S_x(p,q)|).         (1)
In particular the stationary partial-quotient pair density is proportional to b_A(p)b_A(q) times this kinetic product, where b_A=w_A h_A is the TRUE descended vacuum weight. There is no product claim about the stationary law of p or about the spatial factors w_A.

The product-Haar disintegration and the fact that the A projection commutes with T make (1) an exact unitary identification of the A-invariant restriction. The residual B gauge transformations preserve this kernel simultaneously at both endpoints. The physical transfer is exactly the B-invariant restriction of (1) with its actual ground-state normalization. In particular no physical sector, including the center-even sector, has been discarded. This is not the physical kernel with B gauges already integrated; that final projection involves correlated residual gauge rotations. The form of (1) is useful precisely because it leaves a local product kinetic layer and a bounded-degree spatial interaction graph.

## 3. Pointwise kinetic distance bounds after quotienting A

Consider one star and omit x from notation. Set a_i=p_i q_i^-1, with a_0=I, let s=|sum_i a_i| in [0,6], and define
    d²=sum_(i=1)^5 |p_i-q_i|²,
    W=sum_(0<=i<j<=5)|a_i-a_j|².
All norms here are ambient quaternion chord norms. Multiplying the difference a_i-a_j on the left by p_i^-1 and on the right by q_j proves
    |a_i-a_j|=|p_i^-1 p_j-q_i^-1 q_j|.
Thus W measures the difference of all fifteen two-link paths through this A vertex. The elementary Euclidean identity
    W=36-s²=(6+s)(6-s)
and the anchored identity W=6 sum_i |a_i-a_0|²-|sum_i(a_i-a_0)|² show
    d²<=W<=6d².
The quantity M=6-s is exactly the minimum, over a common relative gauge quaternion, of the sum of six temporal defects at this star: maximize the linear sum over the unit quaternion. Therefore
    W/12<=M<=W/6,     M<=d²/2.
The last inequality follows by evaluating the minimum at the identity relative gauge. It holds without a small-curvature assumption.

The diagonal value of the kinetic factor in (1) is z(6 beta) at every p. Define its normalized overlap kappa(p,q)=z(beta s)/z(6 beta). It is positive and at most one. Since log z is convex (its second derivative is a variance) and its derivative is at most one,
    log z(6beta)-log z(beta s)<=beta M.
For beta>=2 we also have log z(6beta)>= (3/2) beta. Indeed the Haar chord cap of radius one about I has mass at least 1/8 by Stage18's cap estimate, and Re u>=1/2 there, so z(6beta)>=exp(3beta)/8. Use log8<3<=(3/2)beta. Convexity, z(0)=1, and beta s=(s/6)6beta give
    log z(6beta)-log z(beta s)>=(M/6) log z(6beta)>=beta M/4.
Combining these identities yields, on every star for arbitrary endpoints,
    exp(-beta M)<=kappa(p,q)<=exp(-beta M/4),
    exp(-beta d²/2)<=kappa(p,q)<=exp(-beta d²/48).        (2)
Both constants are absolute. No dimension-dependent prefactor has been introduced by gauge integration. Taking the product over x yields the same inequalities with the corresponding summed distances. These are pointwise KINETIC overlap bounds on the partial quotient, not comparison of the normalized interacting ground-state transfer forms. In particular the distance d² is in a chosen A-section and is not the distance on the full B quotient; remaining independent B gauges need to be accounted for. The invariant-under-A quantity M has the exact pair interpretation above and transforms consistently under simultaneous remaining gauges. It is not a metric on full physical orbits by itself.

For the fully averaged kinetic kernel the next step would be to integrate the product in (1) over one residual B gauge per vertex at the second endpoint. Those variables are shared among neighboring A stars. The diagonal of that fully averaged kernel need not be constant. Dividing by z(6 beta) per star in (2) is therefore not a proof of an analogous normalized full-orbit kernel inequality. We retain this distinction explicitly.

## 4. Exact kinetic spectrum of one free A-star

Let L_beta be normalized central convolution on a single SU(2) link with kernel exp(beta Re(u v^-1))/z(beta). Stage24 gives its eigenvalues
    r_n(beta)=I_(n+1)(beta)/I_1(beta), n=0,1,...,
with r_0=1 and r_n decreasing in n. Consider its product on the six links of a single star, without spatial Wilson interactions. It commutes with the common left SU(2) rotation. The A-invariant restriction is identified by section1 with the normalized quotient kinetic operator K_star on SU(2)^5. Its kernel is z(beta |S|)/z(beta)^6 (relative to product Haar). In particular its row integral is exactly one, either by the original normalized product convolution or direct integration before taking the quotient.

In the Peter-Weyl tensor product a sector with exactly one nontrivial left SU(2) representation has no common-left singlet, since its invariant vectors are zero. Every nonconstant surviving sector thus has at least two nonzero link labels. The six-link kinetic eigenvalue on it is prod_i r_(n_i)(beta)<=r_1(beta)^2. This bound is attained: the real half trace Re(U_i^-1 U_j) for distinct i,j is a nonconstant common-left invariant function with fundamental label one at both links, and all other labels zero. Its Haar mean is zero, and it has kinetic eigenvalue r_1(beta)^2. Thus the exact centered norm and rate-one deficit gap of the isolated quotient kinetic are
    ||K_star|1^perp||=r_1(beta)^2,
    gamma_star,free=1-r_1(beta)^2.                    (3)
For the product of arbitrarily many independent A-star kinetic operators the same centered norm follows by the tensor decomposition into constants and centered factors. The bound also holds after restriction to the residual B-invariant space; equality is not asserted there because the displayed two-link open-path eigenfunction need not be B-invariant. At beta=0 the centered norm is zero. At beta>0 Stage24's Bessel ratio upper gives the explicit conservative bound
    gamma_star,free >=1-[2beta/(2beta+3)]².
This calculation is for the FREE kinetic operator only. Multiplication by the spatial Wilson weight on each side in (1) mixes its kinetic eigenvectors. Normalizing by the interacting vacuum eigenvalue changes the spectral comparison; one cannot substitute (3) for the interacting physical gap or assume that a positive kernel pointwise comparison yields the desired operator form inequality.

## 5. Next collective target and honest scope

The A elimination leaves an exact SU(2)^5 star-variable system, with bounded-degree pair spatial interactions, local scalar temporal weights, and residual B gauge symmetry. Equations (1)-(2) expose its temporal stiffness directly in two-link-path differences with a nonperturbative, volume-independent coefficient, without introducing the unknown vacuum into the bare transfer. Equation (3) separately identifies the true isolated-star kinetic contraction after removing the central local gauge orientation. These results are useful reductions of the original model and its charged-sector analysis. The neutral collective problem is still open: residual gauge rotations couple stars, and the spatial interactions cannot be dropped. No useful weak-coupling bound on the actual physical second spectral value has been obtained.

A next useful question is whether the explicit pair star interactions and scalar temporal weights permit a controlled blocking or collective estimate on the residual B quotient. Neither the bare kinetic spectrum nor the finite-dimensional reduction alone proves the mass gap. In particular Stage198's charged-sector estimate cannot be reapplied to the now residual-invariant neutral sector as a physical mass bound. No independent Stage169 physical-time contraction, Stage183 collective weighted Poincare bound, nonperturbative scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Independent analytic review required, including inherited cap and representation estimates.

## 6. Implementation

continuum-bipartite-star-quotient.mjs computes exact rational coefficients for (2) and the conservative free kinetic bound in (3). It checks the bipartite periodic star incidence, exact quaternion identities for the two-link-path distances and plaquette reduction, and the elementary singlet-sector label exclusion on finite representation cutoffs. The analytic singlet exclusion is not dependent on those cutoffs. Diagnostics do not integrate Wilson fields, compute actual interacting eigenvalues, or independently verify the analytic proofs.
