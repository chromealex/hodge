# Stage 260 — first exact thermal/staple-dispersion correction and its sign obstruction

Baseline 6062c336deab9477160ca582d02faa15811a8bb2. Actual finite isotropic SU(2) Wilson theory on spatial tori with periods divisible by four, beta sufficiently large, stationary restored Euclidean path, bounded inherited entropy B_ent<=B0. After the invariant-functional obstruction of Stage259, compute the first correction to its leading private-incidence determinant transport, with a second-order remainder in the actual stationary law. The correction contains a negative thermal term and a positive staple-dispersion term of the same order. Construct two weak-field exterior families in the original Wilson geometry on which the correction has opposite signs, with nonzero determinant signal. This excludes uniform signed damping from this scalar correction alone, even at weak fields. The full nonlinear deformation of the loop words and their collective physical dynamics are not controlled. Independent correctness and priority reviews open.

## 1. Exact conditional multiplier and the two competing contributions

Retain the filled spacetime loop triples, private-incidence hypotheses, and original stationary window of Stage259 sections 1–3. For each of its three free oriented occurrences let Q_i be the original based loop holonomy. In the Q_i coordinate its exact conditional law is tilted normalized Haar with field beta S_i, S_i=sum_(l=1)^6 T_(i,l), where each T is a unit quaternion corresponding to an original plaquette detour and depends only on the revealed exterior Z. The three laws are independent given Z. Define

    epsilon=beta^(-1/2),
    Delta_i=6-|S_i|,
    L_i=(sqrt(beta)/6) sum_l Im T_(i,l),
    u_i=sqrt(beta) Im Q_i.

Let r(H) be the mean scalar coordinate under tilted Haar in the field direction, H>=0. In particular r(0)=0. The exact conditional mean is

    E[u_i|Z]=a_i L_i,
    a_i=6 r(beta |S_i|)/|S_i|.                           (1)

At |S_i|=0 use the continuous extension a_i=3 beta/2; in this case L_i=0. Indeed the scalar Haar integration-by-parts identity 3 r(H)=H E_H(1-x^2), also used in Stage220, gives r(H)/H<=1/3 and tends to 1/4 at zero (E_0 x^2=1/4). The factor is positive for beta>0 and bounded above by 2 beta, including at zero. These statements require no large-field approximation.

For clarity the thermal large-H expansion needed here is

    r(H)=1-3/(2H)+O(H^(-2)), H>=1,                     (2)

with an absolute constant. Give a direct proof from the exact normalized scalar density proportional to exp(H x) sqrt(1-x^2), -1<=x<=1. Set y=H(1-x). Its unnormalized density is proportional to exp(-y) sqrt(y) w_H(y), where w_H(y)=sqrt(1-y/(2H)) for 0<=y<=2H and zero otherwise. For all y>=0, 0<=1-w_H(y)<=y/(2H), using 1-sqrt(1-t)<=t on [0,1] and the trivial bound beyond 2H. The normalizer of the y law is bounded below uniformly for H>=1 by integrating on [0,1], where w_H>=1/sqrt(2). Its difference from Gamma(3/2) is O(H^-1), and the difference of its first unnormalized moment from Gamma(5/2) is also O(H^-1), by the displayed pointwise bound and the integrability of the gamma densities. The ratio is 3/2+O(H^-1) since Gamma(5/2)=(3/2) Gamma(3/2). Since x=1-y/H, (2) follows. This is the ordinary tilted-sphere asymptotic with a justified remainder, not a new special-function theorem.

On the event |S_i|>=3, inserting (2) into (1) and using 0<=Delta_i<=3 gives

    a_i=1+Delta_i/6-1/(4 beta)+e_i,
    |e_i|<=C [Delta_i^2+Delta_i/beta+beta^(-2)].         (3)

For example 6/(6-Delta)=1+Delta/6+O(Delta^2) and the first thermal correction is -9/[beta(6-Delta)^2], which equals -1/(4 beta)+O(Delta/beta) on this interval. The error in (2), after multiplication by 6/|S_i|, is O(beta^-2). No sign assumption on Delta is made.

Stage259 gives the sharper local magnitude bound independent of the filled area:

    0<=Delta_i<=sum_(six incident original faces p) d_p.

At bounded B_ent the inherited Stage53 stationary original-face moments (including temporal faces as in Stage233) give ||Delta_i||_p<=C_p/beta for every fixed finite p>=1. The probability of |S_i|<3 is therefore <=C_N beta^-N for every fixed N>0 by taking an adequately high fixed moment. On this complement use 0<=a_i<=2 beta, Delta_i<=6 and Holder, or simply the deterministic O(beta) bound times Pr(complement)^(1/p). Choosing N>=3p proves the following actual stationary exterior estimates, uniform in location, volume, and the areas of the three filled loops:

    ||a_i-1||_p<=C_p/beta,
    ||a_i-1-Delta_i/6+1/(4 beta)||_p<=C_p/beta^2.        (4)

The field-magnitude dependence is unaffected by changing the loop coordinate, because its staple sum is an orthogonal image of the original link staple sum. Thus the absence of an area factor in (4) is meaningful. This is a fixed-p estimate, not a uniform bound on all exteriors or on all p.

## 2. Staple dispersion and the actual second-order transport equation

For six unit quaternions T_l the exact Euclidean identity is

    sum_(l<k) |T_l-T_k|^2=36-|sum_l T_l|^2
                         =Delta(12-Delta).             (5)

It follows by expanding the sum of the 15 squared distances. Thus Delta=(1/12) sum_(l<k)|T_l-T_k|^2+Delta^2/12. The second term is O(beta^-2) in every fixed Lp in the original stationary exterior by (4)'s input. Define the real exterior variable

    V_beta=(beta/72) sum_(i=1)^3 sum_(l<k)
                       |T_(i,l)-T_(i,k)|^2 -3/4.

It is gauge invariant and center even: the T are based filled loop holonomies and simultaneous conjugation preserves their distances. Its fixed moments are uniformly bounded, using (5) and the Delta moments. Since product expansion of three a_i with (4) and Holder controls every cross term of at least second order, we obtain

    ||prod_i a_i -1-beta^-1 V_beta||_p
                                     <=C_p/beta^2.     (6)

The negative constant -3/4 is thermal, one -1/4 from each tilted Haar variable; the other part of V_beta is nonnegative staple dispersion. Equation (6) is a signed first correction with an actual second-order norm remainder, not a bound of one unspecified sign.

Write D=det(u_1,u_2,u_3) and

    R(Z)=det(L_1,L_2,L_3)
        = (1/216) sum_(l,m,n=1)^6
            det(sqrt(beta) Im T_(1,l),
                sqrt(beta) Im T_(2,m),
                sqrt(beta) Im T_(3,n)).

As in Stage259, zero terms can be omitted. Conditional independence and trilinearity give the EXACT identity E[D|Z]=(prod_i a_i) R(Z). By the filled-loop moment bound of Stage259, ||R||_p<=C_p prod_i(A_i+1) for every fixed p. Multiplying (6) by R and applying Holder proves

    ||E[D|Z]-R-beta^-1 V_beta R||_2
                         <= C beta^-2 prod_i(A_i+1).   (7)

This is one order stronger than the O(beta^-1) unspecified remainder in Stage259 for the scalar conditional multiplier. The leading R already contains exact NONLINEAR detour holonomies; replacing them by additive fluxes is not part of (7). In particular (7) does not give the total second-order expansion of every detoured word in a background gauge potential.

For any normalized physical stationary slice vector f, set q=<f,(I-P)f> with the actual positive normalized physical transfer. The revealed exterior contains the full endpoint physical orbit at time s<=0 of the finite window, since the free spatial variables are strictly interior. As in Stage259, ||f_0-f_s||_2<=sqrt(2 |s| q), and conditional orthogonality annihilates f_s against D-E[D|Z]. Hence

    |E[conj(f_0)D]-E[conj(f_0)R]
                    -beta^-1 E[conj(f_0)V_beta R]|
       <= C prod_i(A_i+1) [sqrt(|s|q)+beta^-2].          (8)

This is a genuine physical matrix-element equation on the restored path, including the first explicitly signed correction to conditional transport. It holds for every specified admissible triple, without selecting f based on the exterior. It does NOT imply a favorable sign for the last matrix element, even if a pointwise sign of V_beta were known, since f and R can be signed. For a physical band [r,1], q<=1-r. The usual limitations on growing area, time support, and closure from Stage259 remain.

## 3. Both signs occur on genuine weak-field Wilson exteriors with nonzero determinant

We next show the sign of the exact scalar correction in (6) is not uniformly negative even on very small original face deviations. This test is deterministic in the original exterior variables, not a statement that these configurations have a volume-independent probability in the vacuum.

Use the original Stage241 triple of three spatial elementary anchor faces at a common root o in planes (1,2), (1,3), (2,3) and its three private edges. The three private edges are in directions 1,3,2 respectively. Use spatial periods >=8 divisible by four and the restored window [-1,1]. All link variables needed by the triple and its six-staple detours lie in a bounded lifted neighborhood of the root, so assign the following values to all its REVEALED links using a consistent local coordinate lift. Other exterior links can be assigned arbitrarily. For a real c>0 let F_(12)=c i, F_(13)=c j, F_(23)=c k in the imaginary quaternion basis, and F_(0,j)=0 for temporal directions, extending antisymmetrically. On lifted positive links define the additive connection

    a_mu(x)=sum_(nu<mu) x_nu F_(nu,mu),

where x is measured relative to the root and 0 denotes time. On the finite local exterior set assign U_e=exp(epsilon a_e), using the inverse for reversed orientation. There is no global periodic affine background asserted; the local lift exists for this finite support and the chosen periods. These are allowed exterior values for the exact original finite-window conditional law. The omitted private links are not prescribed in evaluating its conditional mean.

For a fixed word in this finite neighborhood the first scaled imaginary coefficient is its additive oriented sum, by the finite product expansion of the quaternion exponentials. Its errors are O_c(epsilon) in scaled coordinates, uniformly over this fixed finite list. As in Stage259, for an anchor in plane p and a selected occurrence in direction mu, the six detours have first scaled imaginary coefficients

    t_l=F_p+v_l,   {v_l:l=1,...,6}={+F_(mu,nu),-F_(mu,nu):nu!=mu},

up to the common appropriate oriented sign convention; reversal of a selected edge changes the signs in pairs and not the multiset. The six v_l sum to zero. This also covers the cancelling detour of the anchor itself, whose first coefficient is zero. Consequently L_i tends to the corresponding F_p and R tends to det(c i,c j,c k)=c^3 with the stated ordered anchors. Each private spatial direction has precisely two nonzero transverse spatial flux vectors of magnitude c and zero temporal flux. Thus

    sum_l |v_l|^2=4 c^2,
    sum_(l<k)|v_l-v_k|^2=6 sum_l |v_l|^2=24 c^2

for each anchor. For the actual detour holonomies,

    beta sum_(l<k)|T_(i,l)-T_(i,k)|^2
                            =24 c^2+O_c(beta^(-1/2)).

This follows from T_l=I+epsilon t_l+O_c(epsilon^2) in ambient real quaternion coordinates, including its scalar coordinate. All six T are near I. By (5), Delta_i=O_c(beta^-1); the pointwise expansion (3) and elementary multiplication therefore give

    prod_i a_i
        =1+beta^-1(c^2-3/4)+O_c(beta^(-3/2)).           (9)

In particular choose c=1/2: the first coefficient is -1/2 and R tends to 1/8. Choose c=1: the first coefficient is +1/4 and R tends to 1. For all sufficiently large beta the exact predictable determinant has respectively smaller and larger magnitude than the leading exact detour average R, with strict inequalities:

    c=1/2: |E[D|Z]|<|R(Z)|,
    c=1:   |E[D|Z]|>|R(Z)|.                             (10)

The choice c is fixed as beta grows. Every prescribed local retained link approaches identity, and all affected detour loops have deviations of order beta^-1/2. Thus this sign reversal does not rely on frustrated, macroscopic-angle exteriors. The exterior assignments do not require a fictitious set of independently prescribed six staples: they come from one common assignment to the actual revealed link variables, so all overlap and plaquette consistency constraints are respected.

At fixed finite beta and spatial volume, the original restored finite-window measure has a strictly positive continuous density relative to product Haar, including the actual positive outer vacuum factors. Integrating out the three private variables preserves strict positivity. The detour holonomies, the multiplier with its continuous extension, and R depend continuously on the revealed links. Each strict inequality of (10) therefore holds on an open neighborhood of positive ACTUAL exterior probability at that cutoff. This excludes an almost-everywhere bound of the form prod_i a_i<=1 (or <=1-c_0/beta for c_0>0) uniformly on the full actual exterior, even if attention is restricted to this class of prescribed local weak-field neighborhoods. Neighborhood size and probability can depend on beta; we do not assert a uniform lower probability, a typical sign, or a signed integrated physical matrix element.

## 4. What is ruled out and what remains

Stage259's conserved functional applied to the leading replacement of additive curvatures; equations (7)-(9) compute the next correction arising specifically from the exact tilted-Haar conditional multiplier. The leading determinant R itself involves nonlinear loop holonomies. Their higher-order word expansions, and the possible coupling to other sectors or repeated changes of geometry, are not included in the scalar coefficient c^2-3/4. Consequently it would be incorrect to infer the sign of the full nonlinear drift of the Stage259 conserved functional from (9).

In particular, there are three distinct mathematical questions:
* Uniform pointwise attenuation of the scalar multiplier. This is false, by (10).
* A signed estimate for the actual matrix element of V_beta R in (8) on the true neutral low-energy states. This remains open; local moment bounds alone do not control its sign or its collective spatial covariance.
* An independent scale-dependent effective operator on the conserved linearized sector, including the nonlinear geometry of all detour words and accumulation of corrections. This remains open as well. A finite-order correction of size beta^-1 cannot simply be identified with the exponentially small physical scale expected from asymptotic freedom.

The candidate incremental results are (4)-(8), an actual stationary second-order remainder for the conditional determinant hierarchy with a specific thermal-versus-dispersion insertion, and (9)-(10), an explicit two-sign weak-field obstruction realized on one consistent original-Wilson exterior per test. The scalar tilted-sphere asymptotic, Euclidean dispersion identity and expansion of a finite holonomy word are standard; no originality claim is made for those ingredients. No new literature search or priority certification was performed. The inherited Stages35,53,233,251,258,259 and these arguments require independent review.

Next meaningful acceptance target: control the actual slow-state matrix elements of the signed dispersion insertion together with the nonlinear detour-word geometry, or change direction to an independent infrared mechanism. Do not iterate the leading area hierarchy or assume pointwise attenuation of the exact conditional multiplier. All six global continuum gates remain open. No numerical tests, formal verification, independent proof review, or mass-gap theorem claimed.
