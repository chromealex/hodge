# QM-58 — redundant commutator frame and derivative-weighted inverse control

Baseline 2e4c501b0969fa99a1c4418a1eb3ee596acc173b, 2026-12-10, continuation of QM-57. Finite isotropic Wilson SU(2) transfer, cubic periodic spatial lattice n>=8. This stage upgrades the fixed-link degeneracy tail from linear to quadratic and bounds the inverse frame coefficient even against the squared derivative of a physical low-band function. It gives a local weighted gradient comparison, not a global physical Poincare inequality or a continuum gate.

## 1. Four transported plaquettes with exclusive private edges

For a target positive link l=(x,i) take perpendicular directions j<k. For r=0,1,2,3 let y_r=x+2r e_j. Let T_r be the straight positive j path from x to y_r. Define P_r=T_r U_(j,k plaquette at y_r) T_r^-1. These loops all transform by conjugation at x and avoid l. The positive j link at y_r+e_k is a private factor of P_r: it occurs once, inverted, and does not occur in any other P_s or any T_s. The four plaquettes are distinct for n>=8, including periodic wrapping. Shared connector factors and other overlap do not matter. Exclusive private links are different independent coordinates of the product configuration space, NOT an assertion of stochastic independence of the Wilson vacuum.

Pair P_0,P_1 and P_2,P_3. For each pair b=0,1 apply the QM-57 frame (u_b,v_b,w_b) with u_b=Im P_(2b), v_b=Im P_(2b+1), w_b=(u_b cross v_b)/sqrt(S_b+delta^2), S_b=|u_b|^2+|v_b|^2. For delta=0 define w_b=0 when S_b=0. Let sigma_b=|u_b cross v_b|^2/S_b (zero at S_b=0), rho=max(sigma_0,sigma_1). The six-direction Gram matrix for delta=0 is at least rho I by QM-57; its actual smallest eigenvalue can be larger than rho. In particular rho<=1/2. For delta>0 the corresponding lower bound rho_delta is the max of the regularized pair coefficients, and 0<=rho-rho_delta<=delta^2/4. The inverse estimates below concern rho, not rho_delta at a fixed positive delta. The unregularized fields are continuous including S_b=0, and no differentiability at S_b=0 is needed for the frame-energy comparison. Each direction is gauge equivariant, independent of the target link, and acts on it by left multiplication.

For completeness the collective covariance estimate of QM-56 also extends to the smooth regularized directions. A transported loop has at most 16 factors including repeated connector links; a pair has at most 28. Across the translated link family each factor occurrence has incoming degree at most 3*28=84. Use the QM-57 derivative bound 2 times the sum of factor derivatives and |w|<=1. For X_c from either regularized pair commutator, C=sum c_l^2, this gives sum |X_c^2 U_l|<= [1+2(28+84)/2]C=113C and |X_c^2 S_sp|<=4*113C+12C=464C. Thus R=690C in QM-56 and the weighted covariance upper is 230(1+exp(2a Lambda))C/beta, uniformly in volume and delta>0. The simpler u,v fields have the same valid (nonoptimal) upper. This is not a bound for arbitrary configuration-dependent linear combinations of the six fields.

## 2. Conditional quadratic degeneracy tail

Write A_beta=4 C2(1+6 beta), C2=3 pi^3 exp(1/2)/2. Use the stationary three-slice law (W,U,V) of QM-57. Fix both neighbors and all midpoint variables other than the two private links of pair b. The two-plane projection argument of QM-57 works unchanged on transported loops: fixing either private link and the exterior, the other holonomy is an orthogonal image of a single tilted Haar variable with tilt norm <=6 beta. Therefore

    Pr(sigma_b<=t | W,V, midpoint exterior of pair b)
      <= q(t):=min(1,A_beta t),   t>=0.

No stochastic independence is needed. The event sigma_(1-b)<=t is measurable in the conditioning exterior for pair b, since its loops avoid both private links. Apply the tower property first to pair 0 with the event for pair 1 as a multiplier, then to pair 1, all while keeping W,V fixed:

    Pr(rho<=t | W,V) <= q(t)^2.

Integrate W and use the exact stationary pair conditional law U|V=K(V,dU):

    K 1_{rho<=t}(V) <= min(1,A_beta^2 t^2), for every V.       (1)

These are fixed-target-link estimates. In particular rho>0 almost surely, and for 0<p<2 layer cake gives

    K rho^{-p}(V) <= [2/(2-p)] A_beta^p.

Proof: integrate the tail of rho^{-p} over y>=0, split at A_beta^p, then integrate A_beta^2 y^{-2/p}. Define negative powers as extended nonnegative functions on the null zero set. In particular K rho^{-1}<=2 A_beta. For g=Kk, Jensen and reversibility imply integral h |g|^2 dnu <= integral (Kh)|k|^2 dnu for any measurable h>=0. For normalized psi=Omega g in the physical band [0,Lambda], choose k=K^{-1}g on that band. Thus the state tail is <=exp(2a Lambda) min(1,A_beta^2 t^2) (also cap by 1), and the state inverse p-moment is <=exp(2a Lambda) [2/(2-p)] A_beta^p. In particular the first inverse moment is finite with O(beta) coefficient at fixed physical band. This strengthens the QM-57 linear tail. For fixed positive delta, only the shifted bound K 1_{rho_delta<=t}<=q(t+delta^2/4)^2 is asserted, not a first inverse moment.

## 3. Fixed-exterior covariance bound and derivative-weighted tail

Let h>=0 be any measurable function of U outside the target l. It can in particular be a function of rho, since all four loops avoid l. For any deterministic unit imaginary quaternion b use the one-link field XU_l=b U_l, zero elsewhere. It is Haar-divergence-free on the one-link fibre. At fixed V and fixed U exterior to l, the log density of U_l is j_V=beta S_sp+log F+beta U dot V+constant, as in QM-56. The second derivative satisfies

    X^2 j_V >= beta^2 v_X-6 beta,

because |X^2 S_sp|<=4 (four plaquettes, each linear in this link or its inverse), |X^2 U_l|=1, and |m_l|,|V_l|<=1. Conditional one-link Haar integration by parts proves E[v_X | V,U_outside_l]<=6/beta. Sum over an orthonormal imaginary basis b to obtain

    E[t_l(U) | V,U_outside_l] <=18/beta,                      (2)

where t_l=tr(P_l Sigma_l P_l), P_l tangent projection. Since h is exterior measurable, (2) implies K(h t_l)<=18 Kh/beta, pointwise in V (extended integrals by truncation). This is stronger than merely controlling Kt_l and Kh separately.

For g=Kk with complex k in L^2(nu), QM-54's score formula gives

    |grad_l g|^2 <= beta^2 t_l (K|k|^2-|g|^2).

Consequently, using (2) and reversibility,

    integral h |grad_l g|^2 dnu
      <=18 beta integral (Kh)|k|^2 dnu.                     (3)

The pointwise trivial t_l<=1 also gives the total one-link gradient bound

    G_l=integral |grad_l g|^2 dnu <= G:=beta^2 (||k||^2-||g||^2).

These estimates are for the differentiated smoothed function g, not for psi=Omega g differentiated in Haar norm. In particular (1) and (3) yield

    integral 1_{rho<=t}|grad_l g|^2 dnu <= min(G,B t^2),
    B=18 beta A_beta^2 ||k||^2.

This addresses the precise derivative-weighting obstruction in QM-57. Integrate the tail with t=1/y over y>=0, splitting at sqrt(B/G) for G>0:

    integral rho^{-1}|grad_l g|^2 dnu <= 2 sqrt(G B).        (4)

When G=0 the derivative measure is identically zero, so (4) holds by continuity. In the normalized physical band, G<=beta^2(expm1(2a Lambda)), ||k||^2<=exp(2a Lambda). Hence

    integral rho^{-1}|grad_l g|^2 dnu
      <=2 A_beta sqrt(18 beta^3 exp(2a Lambda) expm1(2a Lambda)).

For fixed Lambda and beta of logarithmic order in 1/a this is O(beta^(5/2) sqrt(a Lambda)), tending to zero uniformly in volume for each link. The limit uses the stipulated running trajectory, not its derivation. No gradient-weighted inverse bound for arbitrary unsmoothed functions is proved.

## 4. Local weighted gradient comparison and remaining global barrier

Let F_l(g)=integral sum_(b=0,1) (|u_b D_l g|^2+|v_b D_l g|^2+|w_b D_l g|^2) dnu, where u_b D_l denotes the directional derivative with generator u_b U_l, and likewise v,w; use the unregularized frame. For complex g the same Gram inequality follows by splitting real and imaginary parts. Pointwise the frame sum is >=rho |grad_l g|^2. Thus for g=Kk, Cauchy-Schwarz and (4) give

    G_l^2 <= F_l(g) integral rho^{-1}|grad_l g|^2 dnu
          <= 2 F_l(g) sqrt(G B).

Equivalently G_l<=sqrt(2 F_l(g) sqrt(G B)). This comparison requires neither uniform frame ellipticity nor an artificial bad-event cutoff. An alternative threshold inequality is G_l<=F_l(g)/t+B t^2 for all t>0.

For invariant g the frame acts on physical functions; this does not prove a global physical Poincare inequality. Summing over l can incur a factor sqrt(number of links) in the Cauchy-Schwarz comparison or an extensive sum of inverse-weighted derivative terms. In particular the local smallness of G_l cannot exclude a collective low-energy excitation, as in the earlier QM-44 obstruction. A genuine collective bound on the derivative-weighted measure, or a physical block variance factorization on the actual vacuum, remains necessary. The extra private loops have bounded lattice diameter (not physical diameter fixed as a->0). No BP, IR, SSC or continuum gate is closed. No lower bound on mass.

## 5. Prior art, tests and handoff

The holonomy conjugation rule and transport of local fields are classical; see J. Mielczarek and T. Trzesniewski, Gauge fields and quantum entanglement, Phys. Lett. B 810 (2020) 135808, DOI 10.1016/j.physletb.2020.135808 (indexed section 2 inspected). QM-57 supplies the single-pair estimate and QM-56 the conditional IBP; conditioning, layer cake, and Cauchy-Schwarz are standard. Preliminary search on lattice holonomy frames and Poincare bounds did not establish priority. Candidate incremental result is the exclusive-private-edge redundant frame, its conditional quadratic tail, and the derivative-weighted inverse control using the exterior measurability and target-link conditional covariance identity. No exhaustive novelty audit or independent review.

Executed qm58-test.mjs in isolated JS runtime: 233834 checks PASS, exhaustive path/private-edge and incidence checks on n=8,9,12, 10000 deterministic random vector frame cases, regularization and exact scalar layer-cake envelope controls. Tests are geometry and algebra only, not a simulation of the actual Wilson vacuum or a numerical verification of the conditional probability theorem. Full repo suite not run.

Changed files: this proof/handoff, ORIGINAL-PROOFS.md append, README.md roadmap, qm58-test.mjs. Reproduce geometry controls with node yang-mills/qm58-test.mjs. Next: test whether a collective derivative-weighted comparison can avoid summing individual link bounds, using blocks or conditional martingale differences; stop treating local ellipticity as a mass gap.
