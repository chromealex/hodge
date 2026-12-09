# Stage 234 — exact removal of spectator temporal boundary links, with no physical spectral loss

Baseline a45b1a3d3f91ab00522ad0405a3f0c9527c68e9b. Actual untwisted finite spatial SU(2) Wilson theory, beta>=0, stationary restored Euclidean path (Stage35), and the compatible stepped skeleton of Stage218 (even base b>=4, coarse B a multiple of b, compatible spatial periods at least 2B). Finite periodic analogues of the conditional independence hold as well. This stage removes a genuine subset of retained links without any change in the physical observation channel, including all witness temporal coordinates of Stages219 and 232. It does NOT prove a relative exceptional-energy bound for arbitrary retained functions, an infrared contraction, or the physical mass gap. Independent review required.

## 1. Conditional screening by wholly retained faces

Use the positive retained window Y of Stage218 on [0,B], including its internal temporal links; view it first as a collection of raw links. Let S be the set of its retained TEMPORAL links all six of whose original incident plaquettes are wholly contained in Y. Put R=Y minus S. More generally any deterministic subset of these temporal links can be removed in the following argument. The six faces of a temporal link of a bond within [0,B] lie on that same bond; no face containing it extends to another temporal bond. A face may contain two selected links; no conditional independence within S is asserted or needed.

Embed the window in a full restored stationary window with original endpoint slices strictly outside [0,B]. Denote the full collection of its coordinates outside Y by Z. From the exact Stage35 density, the only factors involving S are original temporal plaquette weights. The endpoint vacuum factors depend only on spatial slices, and each incident face of S has all its variables in S union R. Therefore at fixed (R,Z) the conditional law of S has density
    pi_R(dS) = exp[beta sum_(p touching S) s_p(S,R)] dHaar(S) / Z_S(R).
The expression is independent of Z. Each face is included once, even if it touches two S links. Positive compact integration gives a strictly positive finite normalization. This proves conditional independence of S and Z given R in the actual stationary law, not merely a weak-field approximation or a Markov assumption about the retained path. The same factorization holds in a finite periodic Wilson measure, with the appropriate geometry at the seam.

Every complete spatial-slice function f(X_t) is measurable in (R,Z), because S contains temporal links only. It follows by conditional independence and the tower property that
    E[f(X_t) | Y] = E[f(X_t) | R],                           (1)
and the analogous identity for |f(X_t)|^2. First prove for bounded functions, then extend to L2. This also applies jointly to any integrable function of the full spatial slices in the encompassing window. The sigma algebras and event of membership in S are invariant under the original vertex gauge action in the sense that the raw coordinate sets are preserved. Conditional expectations of physical invariant functions have invariant versions; hence (1) holds in the physical invariant observation spaces. Center seam transformations also preserve these coordinate sets and the conditional laws.

## 2. A nontrivial exact removal on the Stage218 graph

At any spatial vertex x having at least two of its three coordinates divisible by B, the temporal edge e=(x,t)->(x,t+1) is retained, independently of the staggered time labels. Indeed it lies on the interface of different spatial supercubes, whose merged-group labels differ. Each incident temporal-spatial plaquette can change only one spatial coordinate. At least one of the two grid-plane coordinates of x therefore remains fixed throughout that face. Every edge of the face is tangent to the corresponding spatial supercube interface and is retained (Stage219). Thus every such temporal link belongs to S on every bond of the retained window. This includes the central temporal edge of Stage219 and both adjacent temporal edges e,f of Stage232: the latter have respectively three and two transverse grid coordinates.

If V_s is the fine spatial vertex count and each spatial period is divisible by B, the number of such vertices is exactly
    V_s [3/B^2 - 2/B^3].
This follows by counting the three pairwise plane intersections and correcting their common triple intersection by subtracting twice. Hence S contains at least B V_s(3/B^2-2/B^3) temporal links in the window of B bonds. The count is independent of the base time staggering; there may be additional spectator links that qualify by the full incident-face criterion. No claim is made that the reduced skeleton has a bounded number of variables per physical block. The reduced coordinate sets need not remain nested as B changes: a face wholly retained at one scale can lose a boundary edge at a larger scale. The statement below is for each fixed B; it does not rely on nesting after the new deletion.

## 3. Exact equality of physical observation Gram operators

Let W_Y=L2 of invariant Y functions in its ordinary actual path probability, W_R the corresponding invariant L2 space of the reduced data, and H the full physical stationary L2 space. Identify W_R isometrically with its subspace in W_Y using the inclusion i. Let J_Y F=E[F|X_0] and J_R F=E[F|X_0] be the two observation channels. The adjoints are the corresponding conditional expectations of f(X_0) onto the retained observations. Equation (1) gives
    J_Y^* = i J_R^*,   J_Y = J_R i^*,   J_Y J_Y^* = J_R J_R^*.       (2)
In particular the entire discarded-information form is unchanged, not merely its expectation in the vacuum. From Stage218,
    0 <= I-J_R J_R^* <= 6 (I-P^b).
The same full low-band observability inequality holds for the reduced graph, at arbitrary beta and volume under the inherited geometry hypotheses. No vacuum gap was used.

The selection of ALL qualifying temporal links is invariant under reflection and the B-shift used in Stage218: it is defined by the original retained sets and complete incident faces. For the past and translated future windows, the same full-slice splitting therefore gives
    T_(Y,k)=J_Y^* P^(kB) J_Y = i T_(R,k) i^*,
    T_(R,k)=J_R^* P^(kB) J_R,     k>=1.
The orthogonal complement of i W_R is in the kernel of T_(Y,k). All nonzero eigenvalues, with multiplicity, agree EXACTLY, including the vacuum eigenvalue. In particular the centered maximal correlation between the two reflected and separated windows is unchanged; the extra modes contributed by the removed data had zero response through this physical channel. Inherited Stage218 comparison with P^(kB) has the same all-level absolute error at most min(1,6/(1+k B/b)). This is a new strictly smaller observation with identical physical correlation operator up to zero extension, not a proof of an upper below one for that operator.

## 4. Consequence for the exceptional conditional-resampling energy

Let Q_e=I-E_e be the one-coordinate conditional expectation deficit on W_Y, where E_e fixes every other retained raw coordinate. Since e in S and (1) gives a version of J_Y^* f that is independent of EVERY coordinate in S, we have
    Q_e J_Y^* f = 0  for all e in S and f in H.            (3)
Likewise every simultaneous conditional resampling deficit that updates only a subset of S annihilates this range. If D is any measurable exceptional event, then
    E[1_D |Q_e J_Y^* f|^2] = 0.
When D is measurable off the updated coordinates, this is also the corresponding exceptional conditional-variance form. In particular both Q_e and Q_f in the Stage232/233 retained temporal-pair witnesses annihilate all actual physical conditional source insertions J_Y^* f. Their bad-exterior anticommutator contribution vanishes identically on this class, without paying the additive physical energy term of Stage233. It is not necessary to estimate rare probabilities for these particular auxiliary degrees of freedom when acting on this range.

This does not contradict Stage232's lower on the optimal anticommutator coefficient over the entire invariant W_Y: that proof used arbitrary retained functions localized on frustrated exteriors, not the range of J_Y^*. Its plaquette witnesses depend explicitly on the removed temporal coordinates. The entire invariant observation space contains degrees of freedom not needed by the complete physical transfer channel. Restricting to its exact physical insertion range is a different condition. There is no general relative estimate here for arbitrary remaining Q_e, and no claim that a collective resampling inequality on that range follows by dropping these particular terms.

## 5. Residual obstruction and research decision

All originally retained SPATIAL links are still present. Thus the spatial interface plaquette events used in SUPPLEMENT-219.md are unchanged, with the same actual probabilities and the same independent fair-sign product-Haar reference on the disjoint faces. In the compatible finite periodic setting with the inherited entropy bounds, the very same invariant event yields total-variation separation from product Haar on the reduced retained graph and its gauge-orbit quotient:
    TV >= [1-4 p_*-(15/16)^(B^2/4)]_+,
where p_* is the inherited one-face bad-sign probability upper. This tends to one as beta and B tend to infinity under the supplement's conditions. Hence eliminating the specified temporal stars does not solve the broader Haar entrance problem. No claim about the full effective interaction norm or worst-exterior pair angles of the NEW marginal is inferred from the old temporal witness. Other interactions may remain strong.

The substantive progress is the EXACT spectator removal (1)-(2), with no loss of any physical correlation level, and the zero exceptional energy (3) on physical insertions for the deleted coordinate family. This bypasses rather than proves the proposed general relative exceptional-energy estimate. The next acceptance target is to exploit this smaller channel to prove an independent collective bound, or further reduce the observation by a proved spectral-retention argument directed at the surviving microscopic spatial constraints. Do not equate exact removal of auxiliary noise with a proof of spectral contraction. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, or independent review is claimed; inherited Stage218/35 and SUPPLEMENT-219 arguments remain subject to review.
