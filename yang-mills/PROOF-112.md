# Stage 112 — exact opposite-center slab minimizer and neutral core boundary obstruction

Scope: actual original untwisted SU(2) Wilson law on a finite periodic spatial three-torus with extents >=4, exact restored stationary path of Stage35 and full-spatial time slab of Stage111. Take an odd b>=15 interior slices, and outgoing temporal links. Establish the exact minimum of the conditional Wilson action for opposite central boundary holonomies, an energy-relative deterministic profile estimate and an explicit fixed-volume low-temperature conditional TV lower even on CENTER-EVEN core observations. This is not a result on the induced retained marginal after a nonempty elimination, nor an unconditional physical correlation or continuum limit. Independent analytic review required.

## 1. Conditional law and an all-field geodesic path constraint

Use the actual block conditional law of Stage111: normalized exp(-beta S_B) against product Haar on M=4 V b free links, S_B=sum affected original plaquette defects. This follows by fixing exterior fields in a larger stationary window so the true vacuum endpoint factors cancel. Fix one direction i of length L and transverse area A, V=AL. The two exterior assignments to compare are all identity, and changing only the left exterior spatial slice t=0 to constant direction-i links exp(n pi/L), n a unit imaginary quaternion, giving central winding -I. The right exterior remains identity. A third assignment changes only the right exterior slice t=b+1 to the same constant field; all other exterior links are I. The changed boundary loops are -I and the unchanged ones +I; the spatial action of both boundary slices is zero. Set N=L(b+1)>=64.

For every fixed transverse line, let W_t be the straight winding product. Let y_(t,j) in [0,pi] be the round geodesic distance between the j-th current link and its next-slice copy transported to the current endpoints using the actual temporal links. Then its corresponding temporal plaquette has defect 1-cos(y_(t,j)). The round metric on SU(2) is bi-invariant (unit quaternion multiplication acts orthogonally). Replacing factors one at a time and using the triangle inequality gives

    dist(W_t,T_base W_(t+1) T_base^-1) <= sum_(j=1)^L y_(t,j).

By bi-invariance, successively conjugate each slice product to a common base frame using the accumulated temporal base transport. The same inequalities hold for the resulting sequence. If the boundary products are opposite central elements, their distance is pi independent of conjugation. Thus for every transverse line

    sum_(t=0)^b sum_(j=1)^L y_(t,j) >= pi.                  (1)

At any internal slice t define k=Lt and let u_t be the geodesic distance of W_t from the STARTING central element. With conjugations irrelevant for this distance,

    u_t <= sum_(r<t,j) y_(r,j),    pi-u_t <= sum_(r>=t,j) y_(r,j).    (2)

The second inequality uses dist(W,+I)+dist(W,-I)=pi on the round sphere. These are pointwise inequalities including arbitrary temporal links, no gauge fixing or commuting-field assumption. The temporal faces used by the A different straight lines are disjoint.

## 2. Global scalar tangent inequality and exact minimizer

Write f(y)=1-cos y. Put delta=pi/N<=1/16. For all y in [0,pi] we have the strict quadratic supporting tangent bound

    f(y) >= f(delta)+sin(delta)(y-delta)+(y-delta)^2/16.     (3)

Here is a direct proof valid over the WHOLE angle interval, not an unjustified application of Jensen to the nonconvex part of f. If y<=1, the segment between y and delta lies in [0,1] and f''=cos>=1/2 by cos x>=1-x^2/2; Taylor's integral remainder gives the stronger coefficient 1/4. For y>=1 use f(y)=2 sin^2(y/2)>=2 y^2/pi^2>=y^2/8, since sin z>=2z/pi on [0,pi/2] and pi<4. Also f(delta)<=delta sin(delta) by integrating the increasing sin on [0,delta], so f(delta)+sin(delta)(y-delta)<=delta y<=y^2/16. Subtracting gives >=y^2/16 >=(y-delta)^2/16.

Sum (3) over the N faces of a line, then use (1) and sin(delta)>=0. Sum over lines and discard the nonnegative defects of all other affected plaquettes. This proves

    S_B >= A N f(delta) + (1/16) sum_(all A N selected faces) (y-delta)^2.   (4)

The commuting interpolation of Stage111, with temporal links I and direction-i links exp[n pi(b+1-t)/(L(b+1))] for the left-changed boundary, realizes y=delta on every selected face and zero action on every other affected face. Reverse time in the spatial interpolation for the right-changed case, again with all temporal links I. Consequently the ACTUAL global minimum over all block link configurations is exactly

    S_min=A N (1-cos(pi/N)).

There is no assertion of uniqueness of configurations achieving this minimum; (4) proves that all such configurations have every selected angle equal to delta. Equation (2) then forces u_t=pi t/(b+1) on every transverse line. In terms of the fundamental half trace s=Re W, at any minimizer the left-changed profile is s(W_t)=-cos(pi t/(b+1)), and the right-changed profile is +cos(pi t/(b+1)). For identity exterior S_min=0 by the identity configuration; every zero-action configuration has W_t=+I by temporal transport and the identity boundary. This exact profile conclusion uses gauge-invariant traces only. The estimates 2 A/N<=S_min<=8 A/N follow from the same elementary cosine inequalities. The exact minimum is not a free energy, nor a transfer eigenvalue.

## 3. Deterministic quantitative profile stability

Write E=S_B-S_min>=0 for either opposite boundary assignment. For each line let E_line=(1/16) sum of squared deviations (y-delta)^2 on that line; by (4) sum_lines E_line<=E. From (2) and Cauchy-Schwarz, with k=Lt,

    u_t-k delta <= sqrt(16 k E_line),
    k delta-u_t <= sqrt(16 (N-k) E_line).

Consequently for any line

    |u_t-pi t/(b+1)|^2 <=16 max(k,N-k) E_line,

and the mean squared profile deviation over all lines is <=16 max(k,N-k) E/A. Since s is cos(u_t) or its negative, and the derivative of cos^2 is bounded by one, the same squared-error bound holds for squared half traces relative to cos^2(pi t/(b+1)). These statements are deterministic, with no entropy or probability assumption. They do not prove closeness to a particular gauge-fixed interpolation.

At the exact middle slice t_*=(b+1)/2, k=N/2, choose ONE specified transverse line and the invariant, center-even observable Z=s(W_(t_*))^2. Under opposite boundaries, Z>=1/4 implies |u_(t_*)-pi/2|>=pi/6. The preceding one-sided Cauchy-Schwarz estimate (or the profile estimate at k=N/2) therefore gives

    E >= pi^2/(288 N) >= 1/(32 N) = g.                   (5)

Under identity exterior, Z<=1/4 implies dist(W_(t_*),I)>=pi/3. Telescoping along the first k temporal link angles gives sum y>=pi/3. The global f(y)>=2 y^2/pi^2 and Cauchy-Schwarz yield S_B>=2/(9 k)>=g. Thus the same positive action excess g separates wrong events under all three exteriors. The event Z>1/4 is invariant under every vertex gauge and every center seam transformation (a fundamental winding trace may change sign, but its square cannot). This removes the objection that the Stage111 observable was center odd and boundary adjacent. It still uses a spatially nonlocal winding observable, not a local contractible loop.

## 4. Explicit probability and core influence

Each free block link occurs in at most six original faces. The defect change per incidence is at most the link geodesic displacement. At a product of round balls of radius r=min(1,g/(12 M)) around a minimizing trial from section2, S_B<=S_min+6Mr<=S_min+g/2. The normalized S^3 Haar cap has mass >=r^3/32 for 0<r<=1 as in Stage111. The actual conditional partition integral is therefore >=(r^3/32)^M exp[-beta(S_min+g/2)]. By (5) and the identity-boundary analogue the wrong-event integral is <=exp[-beta(S_min+g)]. Thus for each exterior

    p_bad<=p=min(1,(32/r^3)^M exp(-beta g/2)).             (6)

Under the identity exterior the event Z>1/4 has probability >=1-p. Under either opposite boundary exterior it has probability <=p. The two opposite exteriors differ from identity in one neighboring block each, exactly as in Stage111. Thus each left/right conditional influence tested ONLY on this CENTER-EVEN middle-slice observation is >=max(0,1-2p); their sum is >=2 max(0,1-2p). At fixed torus and fixed odd b, beta->infinity gives both coefficients tending to one. Any nonempty temporal core containing the midpoint admits this test. By continuity of the finite-block conditional density in its finitely many exterior links and strictly positive finite stationary marginal densities, neighborhoods of these exteriors yield the same supremum lower; essential-supremum definitions with common exterior and resampled neighbor are likewise covered as in Stage111.

This is an actual all-exterior core obstruction on the original action, not merely a failure of a sufficient upper bound. It persists after restricting to center-even invariant observations. It does NOT prove that worst-boundary effects are large for every growing core geometry, for contractible spatial blocks, or for the induced retained marginal after integrating out selected columns. It does not bound the probability of these exteriors under the vacuum stationary law. In particular it says nothing directly about the unconditional correlation of Stage109.

## 5. Order of limits and the next obligation

The certificate (6) requires beta g/2 minus M log(32/r^3) tending to infinity to establish concentration in any joint limit. Here g=1/(32 L(b+1)), M=4 V b and r shrinks with volume and b. The sufficient budget does not reach the contemplated weak-coupling continuum scaling with increasing spatial volume and growing physical-time buffers. The exact minimum and deterministic profile remain valid for every stated finite geometry, but the energy and entropy limits cannot be interchanged. No physical gap collapse or absence of confinement follows. This is a more precise obstruction than Stage111: simply taking an inner temporal core and projecting onto center-even observations is not, on its own, a uniform-in-beta remedy at fixed geometry. A viable continuation needs typical or energy-weighted exterior estimates, or a mechanism local in contractible spatial regions with a separately controlled winding sector and the actual joint physical scale. Further fixed-volume worst-exterior estimates alone cannot establish the Clay theorem.

## 6. Implementation

neutral-core-boundary.mjs computes exact rational conservative action/minimum bounds, profile stability budgets, cap and dyadic probability/influence certificates. The dyadic bound replaces exp(-beta g/2) by 2^-floor(beta g/2) and cap entropy by an integer upper exponent; huge positive exponents are conservatively capped at 4096 for materialization. A rational normalized angle-sequence diagnostic checks Cauchy-Schwarz; alternating Taylor intervals for sine/cosine check selected points of the scalar tangent inequality using exact arithmetic. The analytic global proof is section2, not the finite samples. The tests do not integrate Wilson fields, compute physical spectra or independently formally verify the derivation. No novelty claim.
