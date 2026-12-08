# Stage 111 — gauge-invariant boundary transmission obstructs uniform full-slice block Dobrushin contraction

Scope: actual original untwisted SU(2) Wilson law on a finite periodic spatial three-torus (extents >=4) and the stationary restored infinite time path of Stage35. Consider nonoverlapping blocks consisting of b consecutive FULL spatial slices and their outgoing temporal links, b>=15. At fixed spatial torus and fixed b, take beta to infinity. We prove that the influence of EACH adjacent block tends to one even when tested on a gauge-invariant observable of the updated block. This is an obstruction to a uniform-in-beta all-exterior total-variation block Dobrushin criterion of this particular geometry. NOT a result on the induced retained marginal after a nonempty elimination F, not a physical mass-gap counterexample, not a joint continuum or growing-box limit. Independent analytic review required.

## 1. Actual block law and two alternative exterior assignments

Use the stationary restored path of Stage35, with spatial U_t(e) and temporal T_t(x) between t and t+1. The block B contains spatial links at t=1,...,b and all outgoing temporal links at those t, including t=b. The previous block includes t=0 and the next includes t=b+1. The conditional law on B given the full exterior is exactly proportional to exp(-beta S_B) against normalized product Haar, with S_B the sum of nonnegative defects 1-s_p over all original plaquettes touching B. Indeed take a finite stationary window containing B and both neighboring slices strictly inside it. The true ground-state weights at its outer ends depend only on fixed exterior coordinates and cancel from the conditional density. The remaining factors meeting B are precisely the original Wilson factors. This explicit positive continuous finite-block kernel gives a version at every exterior; since the interaction is finite range, conditioning on the whole exterior gives the same kernel by the tower property. There is no assumption about the vacuum distribution or replacement by a free-end law. Exterior assignments used below need not minimize the action OUTSIDE the block.

Fix spatial direction i with length L and transverse area A, so spatial vertex count V=A L. Write I for the identity quaternion and let n be a fixed unit imaginary quaternion. The identity exterior has all links I. The left-changed exterior is identical except for all direction-i spatial links at t=0, which equal exp(n pi/L). Every straight direction-i winding loop at that slice has product -I. The right-changed exterior instead changes those links at t=b+1, leaving all other exterior fields equal to identity. These changes occur within a single neighboring block respectively. Both boundary holonomies are gauge invariant (their central signs cannot be changed by a periodic vertex gauge). All boundary temporal links fixed by the exterior are I. The outgoing temporal links of B remain integrated; the argument below does not require fixing their values or choosing a temporal gauge.

## 2. A gauge-covariant deterministic action bound

For a fixed straight direction-i line at transverse coordinate x_perp, write W_t(x_perp) for the ordered product around the line based at the longitudinal origin. Define the real block observable

    G_t=(1/A) sum_(x_perp) s(W_t(x_perp)),   s(q)=Re q.

It is invariant under every independent spacetime vertex gauge at its own slice and takes values in [-1,1]. It depends only on spatial links of slice t. Consider the temporal interface from t to t+1. Transport the next-slice links back to slice t using T_t at their two endpoints. The ordered product of these transported links equals the next-slice loop conjugated by the base temporal link (all intermediate factors telescope). The chord distance of each current-slice link to its transported counterpart has square exactly 2(1-s_p) for the corresponding temporal plaquette; this is the unit quaternion identity |q-q'|^2=2(1-s(q q'^-1)). The telescoping product inequality for unit quaternions follows by replacing factors one by one and using isometry of left/right multiplication. Thus on each line the squared chord of the two loop products, after the base conjugation, is <=L times the sum of individual squared link chords.

If one side of the interface has loop product sigma I, sigma in {+1,-1}, conjugation fixes that product. For the other side, |W-sigma I|^2=2(1-sigma s(W)). Sum the chord bound over the A disjoint lines (they partition the direction-i links), obtaining

    (A/L)(1-sigma G_other) <= S_interface,i <= S_B.       (1)

Here S_interface,i sums only the temporal plaquette defects of orientation (i,time) at the specified interface. This holds pointwise for arbitrary link fields, including all integrated temporal links. It can be applied at the left interface t=0 to G_1 and at the right interface t=b to G_b. No Gaussian approximation or assumption that boundary traces determine every internal field.

Set t0=A/L>0. Under identity exterior, G_1<=0 implies S_B>=t0 by (1); under left-changed exterior, G_1>=0 implies S_B>=t0. Under identity/right-changed exterior the identical assertions hold for G_b. Thus a sign observation on a single boundary-adjacent interior slice separates the two possibilities whenever the block action is below t0.

## 3. A low-action interpolation for the changed boundary

Under identity exterior choose every block link I, giving S_B=0. Under left-changed exterior take all temporal and non-direction-i block links I and choose direction-i spatial links constant at each slice t,

    U_t(e)=exp[n pi (b+1-t)/(L(b+1))],  t=1,...,b.

At t=0 this matches exp(n pi/L), and at t=b+1 matches I. All spatial plaquettes are I because the fields are constant commuting in space. All temporal plaquettes not involving i are I. At each of b+1 interfaces the V remaining temporal faces have defect 1-cos(pi/[L(b+1)]). Therefore

    S_trial=V(b+1)(1-cos(pi/[L(b+1)]))
           <= pi^2 A/[2 L(b+1)]
           <= 8 t0/(b+1) <= t0/2                         (2)

using 1-cos x<=x^2/2, pi<4 and b>=15. The right-changed trial reverses the interpolation, with all temporal links I. The two unchanged neighboring boundaries are treated exactly, not neglected in an infinite-volume approximation. At each fixed b and spatial volume, this is a strict action separation from the event in section2. The argument does not calculate the true minimizing configurations.

## 4. Explicit finite-beta probability bound

There are M=4 V b free links in B. Each belongs to at most six original plaquettes. For a variation of one link by round geodesic distance r, the change in any incident half trace is at most r, by the unit tangent bound (or chord <=geodesic). Vary all links sequentially: in the product of round balls of radius r around any of the three trial configurations,

    |S_B-S_trial| <=6 M r.

Choose r=min(1,t0/(24 M)), so this cost is <=t0/4. The trial product ball therefore has S_B<=3t0/4 under each exterior (a stronger bound for identity is not needed). The normalized Haar mass of a radius-r round ball in S^3 is (2/pi) integral_0^r sin^2 u du. For 0<r<=1, sin u>=u/2, pi<4, so the mass is >=r^3/24>=r^3/32. Thus the actual block partition integral is >=(r^3/32)^M exp(-3 beta t0/4).

The numerator for any of the bad sign events is <=exp(-beta t0), since the product Haar reference is normalized. It follows simultaneously for all these exterior assignments that

    p_bad <= p = min(1,(32/r^3)^M exp(-beta t0/4)).         (3)

The constants are explicit, quite conservative and allowed to depend on b and spatial volume. This is not a typical-exterior estimate. The limit at fixed block and spatial torus is p->0. For a joint limit one would need a separate budget beta t0/4 minus M log(32/r^3)->infinity (or a better estimate); the fixed-volume limit alone does not give it.

In particular for the measurable invariant event G_1>0, the identity conditional probability is >=1-p and the left-changed conditional probability is <=p. The event G_b>0 proves the same statement for the right neighbor. Use of a strict sign event causes no issue: its complement is covered by the identity bad event, and the changed event is contained in the changed bad event.

## 5. Consequence for block influence, and what it does NOT rule out

Partition the temporal strip into consecutive disjoint b-slice blocks with outgoing temporal links. Define C^inv_(B,B') as the supremum of the conditional TV difference tested only on invariant measurable events of B, over exterior assignments differing only in B'. This is a lower bound on ordinary raw conditional TV influence. It also bounds below the same worst-exterior criterion formed with invariant block observables; we do not claim that invariant events of individual blocks generate the full physical algebra. The exterior changes from section1 are allowed and the sign events are invariant. Consequently

    C^inv_(B,B_left) >= max(0,1-2p),
    C^inv_(B,B_right) >= max(0,1-2p),
    sum_(B'!=B) C^inv_(B,B') >= 2 max(0,1-2p).            (4)

Both individual coefficients are at most one by probability normalization, so both tend to one at fixed b,L,A as beta->infinity. If a criterion uses essential rather than pointwise suprema, the same lower limits hold: at each fixed beta the finite-block conditional density depends continuously on the finitely many exterior links in its incident faces, uniformly in the compact block variables. Hence sign-event probabilities are continuous in those exterior coordinates (uniform density continuity). The three specified boundary neighborhoods have positive probability since every finite marginal of the actual restored stationary path has strictly positive density. In a definition of essential influence with common other exterior variables and independent choices of the changed neighboring boundary fields, these neighborhoods likewise have positive conditional support by positivity. Thus the result is not solely an artifact of an isolated measure-zero choice. In particular any symmetric temporal-distance weight >=1 cannot improve the lower row bound. Once p<1/4 the row exceeds one. A simple change from individual-link Dobrushin to all-exterior full-spatial time-slab TV contraction therefore cannot give a beta-uniform criterion by this geometry, even with these physical invariant tests. The counterexample uses an actual conditional Wilson law and an analytic variational construction, not an abstract spin example.

It is important that the observable is at the edge of the updated block, and carries a noncontractible winding trace. The result does not cover a criterion restricted to an interior core after a buffer, a block geometry contractible in space, an averaged or energy-weighted exterior criterion, a comparison after projecting out winding observables, or the effective retained marginal after integrating a nonempty F. Nor is it an unconditional correlation lower at physical separation: the extreme exteriors may be rare. Stage110's explicit criterion was for an induced retained specification, so (4) is a limitation of a proposed alternative block method on the ORIGINAL action, not a proof of failure of every possible Stage110 refinement. No inference about continuum confinement or the physical transfer gap follows.

The meaningful next target is a collective estimate that controls boundary-to-CORE influence for actual retained/gauge-invariant data, with rare boundary configurations handled in an energy-relative way, or another independent physical mechanism. Unlike a universal all-exterior block TV row test, such a criterion must distinguish short-distance boundary transmission from persistent physical-time correlations. The existence of a continuum theory and the mass gap are not established.

## 6. Implementation

slab-boundary-transmission.mjs computes the actual conditional probability upper (3) using 2^-floor(beta t0/4) and a conservative dyadic upper for the cap entropy, and the invariant influence lower (4). It reports a sufficient beta for the two-neighbor row to exceed one, not a numerical measured influence. Large exponents are kept symbolically and capped conservatively for materialization. Exact geometry checks the partition of straight loops and the incidence counts for the temporal-slab link convention; a rational quaternion diagnostic verifies the product-chord bound and central trace identity. These are arithmetic and finite geometry checks, not evaluation of the actual Wilson integral or independent verification of the analytic proof. No novelty or formal verification claim.
