# Stage 181 — conditional temporal staple deficiency and relative physical increment suppression of the star witness

Scope: actual finite periodic SU(2) Wilson theory with spatial extents >=4, beta>=0, stationary restored Euclidean path with full spatial endpoints (Stages27,35). Obtain a uniform conditional bound for a gauge-invariant local temporal-link improvement event, including products on plaquette-independent temporal links, and verify that both actual Stage179 star wells with the specified exterior belong to this event. Unlike Stage180's spectral-band bound, the new event can be suppressed relatively to every physical endpoint increment with no energy-band assumption. It does NOT control every adverse exterior or the remaining collective heatbath gap. Independent analytic review required.

## 1. Exact temporal deficiency and conditional probability

In a restored finite stationary path window, choose a positive temporal link e strictly within the window, with all its incident temporal plaquettes present. Fix the complete exterior of that link, including all spatial slices and all other temporal links. The actual conditional law is tilted Haar with unscaled staple sum H_e (sum of six unit quaternions in the corresponding real coordinates), with |H_e|<=6:
    pi_e(dq) proportional to exp(beta H_e dot q) dHaar(q).
The true vacuum factors depend only on fixed spatial endpoints. Define
    Delta_e = |H_e|-H_e dot q_e in [0,12].
This is gauge invariant, since the staples and link transform by the same orthogonal transformation, and equals the maximal increase of the sum of the six incident traces when replacing the single temporal link with an optimal one. It is not the sum of the six plaquette defects; an exterior with conflicting staples may have large defects but zero deficiency.

For every fixed exterior, write h=beta |H_e|<=6 beta. The normalizer after division by exp(h) is at least exp(-1/2)(1+6 beta)^(-3/2)/8. Indeed on a Haar chord cap of radius (1+6 beta)^(-1/2) about a maximizing direction, the exponent loss is <=1/2, and Stage18's cap estimate gives probability >=(1+6 beta)^(-3/2)/8. If h=0 any direction can be chosen. On the event D_e(delta)={Delta_e>=delta}, delta>0, the numerator of the corresponding normalized probability, in the same normalization, is <=exp(-beta delta). Thus
    Pr(D_e(delta)|outside e) <= p_delta
       := min(1,16(1+6 beta)^(3/2) exp(-beta delta)).      (1)
At beta=0 the bound is trivial, as it should be. No weak-field assumption or Stage53 chessboard estimate is used; (1) holds uniformly for all surrounding fields, even when the spatial slices and endpoints are arbitrary.

If F is any set of temporal links such that no plaquette contains two of them, fix their complete exterior. Their actual conditional law is a product of the tilted Haar factors, each H_e is determined by the exterior, and each D_e involves only its own conditional variable. Consequently for any specified subfamily F' and thresholds delta_e>0,
    Pr(intersection_(e in F') D_e(delta_e) | outside F)
       <= product_(e in F') p_(delta_e).                 (2)
In particular one can select distinct time bonds or an independent spatial color of temporal-link bases on each bond. On even spatial periods the sites with all three spatial coordinates even give an example. No independence of temporal events after averaging the exterior is claimed. The same product upper holds conditional on the smaller sigma algebra of all complete spatial fields by the tower property.

## 2. A concrete witness inside both Stage179 wells

Use the exact Stage179 four-link star with positive spatial x-direction central link at (j,t), two leaves displaced in transverse spatial directions, and a forward temporal-displaced spatial leaf at (j,t+1). The prescribed exterior sets every transverse-direction link to I, including all temporal links, and sets every x-link outside the central x-plane to I. The latter is an allowed choice in Stage179's construction because all its frozen private and diagonal x-links are on the central plane. The fields in that plane satisfy its explicit staple-sum construction. At its two conditional maxima, indexed by sigma in {+1,-1},
    q= sigma I, v_forward= sigma (4/5) I+(3/5) J,
where J is the unit imaginary quaternion of the time-displaced leaf. All other free and exterior links are as specified in Stage179.

Consider the positive temporal link T from (j,t) to (j,t+1), the common base of the center and forward spatial links. Fix every other raw variable, as in section1. Of the six temporal plaquettes containing T, the four associated to the two transverse spatial axes have all other links I. The plaquette associated to the incoming x-link also has its other links I, since that x-link is based on the adjacent x-plane, which was left at identity. The remaining outgoing x-plaquette has half trace
    Re(q v_forward^-1 T^-1).
The five identity plaquettes give the field 5 I, and the last gives q v_forward^-1. Hence, at either well with T=I,
    H_T = (29/5) I - sigma (3/5) J,
    Delta_T = sqrt(850)/5-29/5 > 1/40.                   (3)
The strict rational check is 34 > (29/5+1/40)^2 (the left side is 850/25). This calculation includes ALL six original plaquettes, not just the star's selected interactions. The true gauge-invariant improvement is positive even though the four free star variables themselves maximize their conditional log weight.

In particular, allowing the one temporal link to move from I toward H_T/|H_T| along a minimizing round geodesic monotonically increases the sum of the incident traces: write the trace sum as |H_T| cos(angle), and reduce the angle to zero. This gives a continuous path of nonincreasing original Wilson defect action departing from each specified conditional well, with action drop exactly Delta_T. No other original plaquettes change. Thus the original four-link conditional maxima are NOT stationary under this larger class of link variations. This is a local descent from each well; it is not a continuous connecting path between the wells or a proof of absence of a barrier after allowing all exterior variables to vary.

Choose the event D=D_T(1/80). Equation (3) places both configurations strictly inside D. It also contains fixed-radius neighborhoods in the local raw link variables, uniformly in surrounding volume, not merely two measure-zero configurations. To see this, each of the six staples contains three other unit factors, so if each of the incident link variables changes by chord at most h_0 then |H_T'-H_T|<=18 h_0, by telescoping unit products, and
    |Delta_T'-Delta_T| <= 2|H_T'-H_T|+6 |T'-T|
                      <=42 h_0.
For h_0=1/10000 this is less than 1/80. The event and the deficiency are gauge invariant; their definition does not require the representative with transverse links I. The chosen cap neighborhoods are just one way to locate the witness inside the event. We do not assert that every low-gap star exterior, or even every free-star configuration at the given exterior, is in D. In particular D depends on the free star variables, unlike the exterior-only event of Stage180.

## 3. Relative physical increment bound without a rare-state assumption

Let P be the original normalized positive reversible physical transfer at fixed spatial lattice, and let X_s denote its spatial slices in the restored path. The estimate (1) survives conditioning on all spatial fields in any window containing the temporal link and its adjacent slices, because this sigma algebra is contained in the full link exterior. Equivalently for every nonnegative integrable function A of the complete spatial fields (at any specified times in that window),
    E[1_D A] <= p_(1/80) E[A].                          (4)
This includes weights depending on many spatial slices, even those of the star itself. It holds for arbitrary L2 endpoint functions, not only the physical vacuum or a bounded-energy band. Apply (4) to the squared increment of any physical f between slices s and s+l, l>=1, within the window. By the actual stationary physical path identity,
    q_l(f)=<f,(I-P^l)f>=(1/2) E |f(X_(s+l))-f(X_s)|^2.
Consequently
    (1/2) E[1_D |f(X_(s+l))-f(X_s)|^2]
        <= p_(1/80) q_l(f).                          (5)
This is a small RELATIVE bound even if q_l(f) is arbitrarily tiny compared with the norm of f. In contrast Stage180's estimate used a large-defect slice event and controlled its mass in an energy band; it did not provide this relative coefficient. Here no scale law a(beta), lower spectral bound, or independent spatial slices are needed. The bound decays exponentially at beta->infinity up to the polynomial prefactor, independently of total spatial volume and l. More generally (2) gives the product coefficient for simultaneous specified deficiency events on independent temporal links. A union of events costs the sum of their bounds; no volume-independent bound for an unrestricted anywhere union follows.

For the special choice s=t and l=1 the event D_T is invariant under reflection across that time bond: time reversal inverts T, exchanges spatial endpoints, and preserves each of the six half traces and the maximum over the replacement T. Its complement therefore defines a reversible censored path transition by removing the event D and replacing the discarded transitions by holding probabilities. Equation (5) gives for that reference the energy comparison
    (1-p_(1/80)) q_1(f) <= q_good(f)<=q_1(f).
This is a form comparison on the original physical Hilbert space, with the original stationary marginal. The reference is Markov and reversible; positive semidefiniteness of its transfer is not asserted. A lower gap for it is not proved.

## 4. Limits and research decision

Stage181 removes the particular temporal inefficiency of the explicit Stage179 well by an actual original-action descent and a uniform conditional relative probability estimate. It is a different mechanism from the spatial small-staple event of Stage180. It is valid at arbitrary beta and compatible finite spatial geometry without an entropy input or a spatial-size prefactor.

It does NOT identify all bad stars with temporal suboptimality. For example, a small spatial staple norm need not make a temporal link suboptimal; spatially uniform flat configurations have zero deficiency everywhere even when global holonomies differ. The exact conditional probability comparison also does not extend to an arbitrary 4D heatbath test depending on the temporal link, nor to the exceptional star conditional variance weighted by a function of its temporal exterior. Such a weight need not be measurable outside the selected link. No identification of the physical increment bound (5) with the full retained heatbath energy condition of Stage176 is made. Similarly the local descent in (3) does not construct an all-field joint block mixing proof.

The missing collective lower gamma(a)>=c a^2 of Stage176 or the independent physical window contraction of Stage169 remains unproved. Further work must obtain coercivity on the actual complement or construct a genuinely collective comparison, rather than merely accumulate rare local witnesses. No spatial-volume-uniform weak-coupling mass gap, independent cutoff law, continuum reconstruction, all-group extension, novelty claim or formal proof verification is established. All six Stage153 global gates remain open. Independent analytic review required.

## 5. Implementation

continuum-temporal-deficiency.mjs computes an outward dyadic bound on (1)-(2): for h=ceil(1+6 beta), the prefactor is <=2^[4+2 ceil(log2 h)], and exp(-beta delta)<=2^-floor(beta delta). Negative net exponents are replaced by zero and materialized upper bounds can be capped at exponent 4096, always weakening the bound. The module checks the exact rational inequality (3), a stricter cap-margin diagnostic using the actual 42 h_0 Lipschitz bound, and finite even-period temporal independent color geometry. These arithmetic/geometry diagnostics do not integrate Wilson fields, compute an actual collective spectrum, or independently verify the analytic proof.
