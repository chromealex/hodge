# Stage 128 — normalized winding Gram and entire trial-space energy bounds

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K=A-2t M of Stages43–45, periodic spatial extents >=5, single odd direction i with L=L_i>=16, real 0<=t<=10^-6. Use the actual Stage45 vacuum and ALL translated Stage127 all-face product trials. Establish normalized Gram and relative energy bounds uniform in all spatial extents. The result is a variational comparison on the entire trial space, not control of its orthogonal complement or identification with an isolated true band. No weak-coupling mass gap or continuum construction. Independent analytic review required.

## 1. Setup and normalization

Let f_x=2 Re product_l X_(x,l), with X=U+t Y, Y the sum of the four face dressings from Stage127. Here x ranges over transverse positions, L is the winding length. Use mu=h^2 Haar/int h^2, h=exp F the actual Stage45 vacuum, and L_phys=A+D(t) the dimensionless vacuum-subtracted Hamiltonian in L2(mu). Each f_x has zero mu mean by its physical odd center character. Its support B_x contains at most 13L raw links; each raw link is in at most two of its factor supports, each original line link is private to its own factor, and |Y| and its per-link directional derivative norm are <=1 (Stage127). The transverse coordinates of every raw link BASE in B_x have transverse graph distance <=1 from x. In particular B_x and B_y are disjoint if transverse Manhattan torus distance d(x,y)>2.

By translation invariance all f_x have the same squared norm g>0 and the same individual Rayleigh quotient r_0. The private-link reserve argument from Stage127 gives g>= (1/4) E_mu product_l |X_(x,l)|^2 >= (1/4)(1-t)^(2L). For the first inequality condition on a single original line link; only its own factor depends on it. Relative to Haar on this link the conditional mu density is >=1/2, by the Stage45 per-link bound |grad F|<=rho/4. The Haar L2 norm of 2 Re of the product with the bare unit link is exactly the product of the other factor norms. Replacing it by X changes this L2 norm by at most 2t times that product. Comparison to the upper (1+t)^2 for the squared norm of this one factor proves the stated 1/4 bound for the actual interval. No global Haar density comparison is made.

Define the normalized matrices
    G_xy = <f_x,f_y>_mu/g,
    Q_xy = <f_x,L_phys f_y>_mu/g
         = E_mu sum_e grad_e f_x dot grad_e f_y/g.
They are real symmetric, G_xx=1, Q_xx=r_0. Stage127 gives |r_0/L-3+t^2/21|<=2*10^9 t^3, in particular 0<=r_0<=4L on the present interval. The aim is to bound the absolute off-diagonal row sums, not just individual entries.

## 2. One winding line's private signs: an estimate uniform in transverse distance

Fix x!=y and condition on all raw variables except the central signs of the L original direction-i links of the line x; fix their projective representatives as well. Conditional reference Haar consists of independent uniform signs sigma_l. This is a legitimate disintegration of the actual vacuum measure on the original raw variables. The Stage45 recursive expansion F=sum_n t^n F_n can be kept as a sum of individual declared terms and representation labels. Every order-n term has sign parity equal to the mod-2 sum of n face boundaries, by the same recursion argument as Stage124. Discard from the conditional log weight every term whose parity on these selected signs is zero, since it is constant under the sign conditioning. Call the remaining sum F_sel. Every retained term has a nonzero label on at least one selected link. From the absolute Stage45 row majorant, nonconstant gauge-and-center invariant labels have L(n)>=4; hence at a fixed selected link the sum of their sup norms at radius r is <=rho(r)/4. Consequently, at ANY fixed exterior, the sum of absolute power-series majorants of F_sel at r<3/128 is <=L rho(r)/4. This uses actual nonzero labels, not just declared geometric support, so a term independent of a selected link is not charged to it. Conditional sign density is exp(2 F_sel)/Z_sel with Z_sel>=exp[-L rho(t)/2] for real t.

Each plaquette touches at most one link of the selected line x. Thus the parity of an order-n term of F_sel on these signs has at most n nonzero bits. Each trial product has a polynomial expansion, with each selected Y_lp contributing precisely one face parity relative to its bare U_l. The bare f_x is odd in EVERY selected sign; bare f_y is even in all of them. Therefore every order n<L of f_x f_y exp(2 F_sel), averaged over the reference signs, vanishes: at most n of the initial L odd bits can be canceled. This reasoning is pointwise in every other variable and holds with the same parity for products of corresponding raw-link invariant directional derivatives of the trials (derivatives commute with each central sign flip). We do not claim independent interacting signs or expand a normalized full-volume partition function.

Take r=1/1000, and let b=2000t. The absolute coefficient majorant of each trial at r is <=2(1+r)^L, by quaternion norm multiplicativity and the per-factor Y bound. For each fixed raw-link invariant derivative it is <=4(1+r)^L: at most two factor positions are differentiated, each has derivative coefficient bound <=1+r. The exponential series has absolute majorant <=exp[L rho(r)/2]. The conditional numerators after sign integration consequently have absolute values at most
    4 (t/r)^L (1+r)^(2L) exp[L rho(r)/2]
for a trace pair, and at most four times this for one directional derivative pair. Divide by the actual conditional sign normalizer, and then use the lower g from section1. Since
    [(1+r)/(1-t)]^2 exp[(rho(r)+rho(t))/2] <=2
on the stated interval (rho(s)<=128s/3, r=.001), we obtain
    |G_xy| <=16 b^L,
    |Q_xy| <=2496 L b^L.                                (1)
For Q the latter uses at most 13L common raw links and three unit tangent directions, multiplying the single derivative-pair bound 64 b^L by 39L. The conditional estimates are uniform in the exterior and survive its actual mu marginal integration. Q_xy is exactly zero for d(x,y)>2 by the local gradient form and disjoint supports. The transverse shell size at distance d>=1 is <=4d by choosing distinct minimum signed coordinate representatives. Thus Q has absolute off-diagonal row sum <=29952 L b^L (there are at most 12 positions at distances one or two). This is already a relative energy matrix bound, not a sum over the transverse volume.

The Gram estimate (1) alone is insufficient for arbitrary transverse area. The next step obtains summable spatial decay from the exact vacuum interaction.

## 3. Weighted conditional influence of the actual vacuum

Let the conflict graph of spatial raw links join two links on a common elementary spatial plaquette. A declared connected union of n face occurrences from Stage45 has link diameter <=n in this graph: a path in the face-overlap tree uses a shared link for each neighboring pair, and any two links in one face are adjacent. It has at most 4n links. The actual support of its Fourier term may be smaller. Let a=64t/3, x0=128t/3. The order-n row majorant of Stage45 is <=a x0^(n-1) in the norm ||.||_* (use Catalan_(n-1)<=4^(n-1)); hence the sum of sup norms of order-n terms containing a specified link in their actual support is <=a x0^(n-1)/4. This bound is valid for sums of individual contributions, not just after cancellations.

For a pair of different raw links e,f let C_ef be the supremum of total variation change of the conditional law of e when only f changes, and set C_ee=0. The log weight is 2F. A change of f in a term supported on both e,f changes the conditional log-weight oscillation across e by at most eight times that term's sup norm. Terms lacking either variable do not contribute. The TV change is at most this oscillation: interpolate the two log weights, differentiate the probability of any event as a covariance of its indicator with the log-weight difference, and bound the covariance by the latter oscillation. The argument applies to the actual strictly positive smooth finite-volume conditional law. Therefore, with dist the conflict-graph distance,
    sum_f C_ef 2^dist(e,f)
       <= sum_(n>=1) 8*(4n)*2^n * a x0^(n-1)/4
       = 16 a/(1-2 x0)^2 = alpha.
In the present interval alpha<=1/16, with very substantial margin.

We record the elementary finite-volume conditional comparison consequence. For two assignments of boundary variables B, couple random-scan single-link heatbaths on the remaining coordinates with maximal conditional coupling, using the same updated site. At any update of e the probability of mismatch is <=sum_f C_ef times the mismatch probabilities of f, by changing the exterior one coordinate at a time; boundary mismatch indicators are <=1. Starting with the two stationary conditional marginals and iterating, their marginals remain stationary. The linear mismatch inequality has a contracting internal row sum <1. Taking its iterated limit (or solving the linear upper recurrence for random scan on the finite set) gives mismatch bounds by sums of paths of C from an internal link to the boundary, with at least one edge. The distance weight is submultiplicative along paths, so for e at distance at least r_B from B this sum is <=2^-r_B alpha/(1-alpha). A union bound for any finite disjoint observation set A gives conditional TV row diameter <=|A| 2^-dist(A,B) alpha/(1-alpha), capped at one. This proof uses neither a Markov assumption for the winding variables nor any uniform mixing time for the finite random scan. If the boundary contains no differing coordinates its influence is zero. Arbitrary conditional assignments can be used since the finite density is strictly positive and continuous.

In particular for bounded f_x,f_y on disjoint supports, using their actual zero means, conditioning on B_y and the conditional row diameter gives
    |E_mu f_x f_y| <=2 ||f_x||_infty ||f_y||_infty |B_x|
                           2^-dist(B_x,B_y) alpha/(1-alpha).
Here the factor two converts total variation to a bounded-function expectation difference; the unconditional mean of f_x is an average of its conditional means. Each raw link conflict step changes its transverse base by Manhattan distance at most two. The support-base neighborhoods above imply dist(B_x,B_y)>=(d(x,y)-2)/2 when d>2. Using the sup bound 2(1+t)^L, g>=(1-t)^(2L)/4, |B_x|<=13L and alpha<=1/16 yields
    |G_xy| <=56 L 2^L (3/4)^d.                          (2)
Indeed ((1+t)/(1-t))^(2L)<=2^L, and 2^[-(d-2)/2]<=2 (3/4)^d. For d<=2 the same deliberately loose right side is >=1 and follows from Cauchy-Schwarz for normalized G. No comparison of whole-volume densities is needed.

## 4. Summable Gram bound and arbitrary superpositions

Take the geometric mean of (1)'s Gram bound and (2). Since sqrt(16*56)<32, sqrt L<=L, and sqrt(3/4)<=7/8,
    |G_xy| <=32 L (4000t)^(L/2) (7/8)^d.
There are <=4d positions at each distance d>=1, and sum_(d>=1)4d (7/8)^d=224. Thus the absolute off-diagonal row bound is
    eta =7168 L (4000t)^floor(L/2).                     (3)
The floor weakens the estimate for odd L. It is also bounded by eta_* =121856 (4000t)^8 when L>=16 and t<=10^-6: maximize the expression first over each even/odd pair, whose odd member is larger, then over pairs, whose maximum decreases with pair index because 4000t<=.004. At t=0 all off-diagonal entries vanish directly. In the stated regime eta_*<1/2 (in fact below 10^-12).

For every coefficient vector c, real or complex, the real symmetric row bounds (or 2|c_x c_y|<=|c_x|^2+|c_y|^2) prove the actual normalized Gram inequalities
    (1-eta) I <= G <= (1+eta) I,
where one may replace eta by min(eta,eta_*). In particular the trial map is uniformly conditioned in the true vacuum L2 norm AFTER individual normalization. Its Gram condition number is <=(1+eta)/(1-eta), tending to one uniformly in transverse area at fixed t as L grows. This proves much more than the sign-evaluation rank argument of Stage127, but is not a norm comparison on the complement.

Let qrow=29952 L b^L. The same row argument gives ||Q-r_0 I||<=qrow. Therefore for every nonzero c,
    |c*Q c/(c*G c)-r_0| <= (qrow+r_0 eta)/(1-eta)
                         <= L [29952 b^L+4 eta]/(1-eta).       (4)
In combination with Stage127,
    | R_mu(sum_x c_x f_x)/L -3+t^2/21 |
       <= 2*10^9 t^3 + [29952 b^L+4 eta]/(1-eta).       (5)
This holds for the entire translated trial space, not just each basis vector or a finite-order Taylor coefficient. To give a single simple uniform bound, eta<=121856 (4000t)^8 and b^L<= (2000t)^16. With t<=10^-6 and 1-eta>=1/2, the second term in (5) is <=10^6 t^3; the rational arithmetic is included in the diagnostic. Hence the full-space-of-trials bound
    |R_mu/L-3+t^2/21| <= 2.001*10^9 t^3                (6)
is independent of L and all transverse extents.

All Ritz levels of the normalized trial space obey (5)-(6) by finite-dimensional min-max. Also the actual physical sector has at least V/L eigenvalues (counted with multiplicity) below or equal to L times the stated variational upper, by the selfadjoint min-max principle on L2(mu). They are actual eigenvalues of the full continuous-time Hamiltonian in the chosen odd sector after multiplication by the vacuum and division by 2 kappa. We do NOT get a lower bound on those actual eigenvalues from (5), prove these are exactly the isolated winding band, or bound any gaps above that band. The full actual operator's spectrum can contain other modes. The explicit sufficient interval for strict improvement below the free density remains very small, t<1/(21*2.001*10^9). No extrapolation to weak coupling is justified.

## 5. Next obligation and implementation

The original Stage125 obstruction concerned a bare excess-resolvent drift. We now have a well-conditioned extensive dressed trial band and a relative quadratic energy comparison, but controlling the entire complementary space and the residual in norm (not just its pairing within the trial space) is still missing. A natural next target is the actual residual norm per length, or a quasi-local block normal form treating kink excitations and vacuum fluctuations jointly. The vacuum series remains restricted to strong spatial coupling. Neither the needed isotropic continuum limit, running scale nor a weak-coupling mass gap is established. No novelty or formal verification claim.

winding-gram-stability.mjs implements rational influence, normalized Gram, superposition and Ritz budgets, a finite conditional sign-polynomial diagnostic, transverse shell counts, and the conservative cubic comparison. Exponents are capped downward at 4096 for materialization (weakening decay); for L>8192 the Gram calculation uses the uniform envelope, and no length multiplier is attached to a capped Gram power. The exact analytical estimates above do not use that cap. Tests check arithmetic and finite geometry/sign identities, not the physical eigenvalues or independent proof verification.
