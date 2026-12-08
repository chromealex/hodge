# Stage 116 — local energy stability under censoring and a surviving neutral core obstruction

Scope: actual finite periodic spatial SU(2) Wilson theory, positive physical normalized transfer P, stationary restored path of Stage35. The excluded set C is specifically Stage113's all-parallel near-central bare winding event in direction i, and G=C^c. We give relative local observable energy comparisons for the actual censored operator, and demonstrate that restricting every slice of a conditional Wilson slab to G does NOT remove all the fixed-geometry worst-boundary obstructions. These are distinct statements; neither supplies a uniform good-region gap. Independent analytic review required.

## 1. Uniform conditional entry even with local observations fixed

Use k=product_(j!=i) L_j parallel straight winding loops of length L=L_i. Recall Stage104's transverse 3-coloring and longitudinal residue selection: each line has at least m=floor(L/3) private selected links, their union plaquette independent. Under beta=0 or m/(4 beta+2)>=6, Stage113 proves that each selected loop, conditional on its full three-slice exterior, has probability at most 7/8 of |s(W)|>=1/2 (s denotes the fundamental half trace).

Let S_t be a deterministic set of observed raw spatial links at a specified slice t. Count j_t distinct direction-i winding lines touched by S_t (other orientations need not be counted). Remove from the selected union all selected links on those j_t lines. The remaining selected links are disjoint from S_t, are still plaquette independent, and each untouched line still has >=m selected links. Condition on all other links in a finite restored stationary window whose endpoints surround t. The conditional tilted product law holds by Stage73, since the true vacuum endpoint factors are fixed. Stage103 convolution gives the individual bounds for untouched lines uniformly over this new exterior; independence under this conditioning gives

    Pr(C_t | exterior of remaining selected links) <= p_t=(7/8)^(k-j_t).

One may use the weaker dyadic upper 2^-floor((k-j_t)/8). If no untouched line remains or the length criterion fails, use the trivial upper 1. No smallness condition k*s(q) is required. Any nonnegative integrable A measurable outside the remaining selected variables satisfies E[1_Ct A]<=p_t E[A]. In particular A can be an arbitrary function of S_t and all other times, including temporal links, provided the target slice is interior to the chosen stationary window. The observations need not be low degree or bounded in number, and no independence of actual slices is assumed. The proof is conditional on the original full law, not on an approximate good-region measure.

## 2. Relative local spectral form of the actual censored operator

Let K=P^B, B>=1, q_B(f)=<f,(I-K)f>, and take a gauge-invariant physical slice observable f depending only on the specified S of section1, with j touched lines and common bound p_loc. Consider the actual stationary endpoint pair and g=f restricted to G. As in Stage114, the unnormalized censored form is

    q_G(g)=E[1_G0 1_GB |f(V_B)-f(V_0)|^2]/2.

The squared increment depends at each endpoint only on S and is measurable outside the independent selected links on untouched lines at either endpoint. Choose a larger stationary window so both endpoints are interior. Apply section1 separately at times 0,B, with the squared increment as the nonnegative observable. A union bound gives the actual relative inequalities

    (1-2p_loc)_+ q_B(f) <= q_G(g) <= q_B(f).                (1)

No low-energy band or lower bound on q_B is needed. The statement concerns the actual restriction of f to G, not its harmonic extension or a guessed reduced Markov kernel.

Similarly for every constant c, E[1_C |f-c|^2]<=p_loc E|f-c|^2. Minimize over c, both on the entire stationary slice and over G with its unnormalized restricted measure, to get

    (1-p_loc) Var_mu(f) <= inf_c int_G |f-c|^2 dmu <= Var_mu(f).       (2)

The Rayleigh quotients for nonconstant f thus obey

    (1-2p_loc)_+ R_full(f) <= R_G(g) <= R_full(f)/(1-p_loc),         (3)

when p_loc<1. The factor mu(G) cancels between censored variance and energy. These inequalities are relative even at tiny energy; they apply to entire linear subspaces of functions of the SAME support S, including arbitrary cancellations among local observables. They do not compare a sum of unrelated supports by summing ratios, and do not imply that these spaces exhaust the low physical spectrum. The result also applies to a finite family of specified supports by using their union, provided enough untouched lines remain. Under the conditional long-loop scaling of Stage113, for fixed local support or a growing support touching at most a fixed fraction less than one of all parallel lines, p_loc tends to zero as transverse area grows. This shows precisely that the removal of C does not change local normalized dynamics by a significant relative factor. It does NOT prove that those dynamics have a positive gap.

## 3. Finite history likelihood comparison

For finitely many distinct slice times t, let W be the observation sigma algebra generated by S_t at those times together with arbitrary fields at the other times and temporal links. Choose S_t large enough to include every observed spatial variable at each conditioned-good time. Let H be the event all those slices lie in G. The uniform conditional bound of section1 survives conditioning on W and the G events at any other listed times by the tower property. Thus

    prod_t (1-p_t) <= Pr(H|W) <=1.

For the lower, multiply conditional probabilities sequentially, or use successive conditioning on the individual complements, since the other indicators are measurable outside the remaining selected variables. This argument includes the case where some factors vanish, in which the lower is trivial. If L0=prod_t(1-p_t)>0, the actual observed marginal under conditioning on H has likelihood ratio relative to the original observed marginal in [L0,1/L0]. More precisely the ratio of its essential infimum to its supremum is >=L0, since the common normalizer Pr(H) cancels. For a useful sufficient rational bound take L0>= (1-sum_t p_t)_+ without materializing many factors. This comparison holds for all nonnegative observed functions and is not an absolute error in selected entries of a covariance matrix. The conditional-variance variational comparison of Stage38 transfers maximal-correlation deficits on any pair of observed subalgebras in EITHER direction with a factor >=L0. Indeed if m<=dnu/dmu<=M, the conditional mean residual under nu is >=m times that under mu and the variance under nu is <=M times the variance under mu; the reverse ratio for mu relative to nu is also m/M. Hence 1-rho_nu^2 >=L0(1-rho_mu^2) and 1-rho_mu^2 >=L0(1-rho_nu^2). No actual uniform nontrivial upper on either rho is obtained. Conditioning a history to stay in G is NOT the censored Markov chain: the latter holds at the old state upon rejected proposals, whereas this conditional law reweights full histories. Equations (1)-(3) apply to the actual censored one-lag energy and this section only to the conditioned history. No identification is made.

## 4. A neutral core obstruction entirely inside the good region

We now ask whether removing C alone eliminates the all-exterior obstruction of Stages111-112. It does not, at fixed spatial and slab geometry. This is a separate exact conditional Wilson statement.

Choose a witness winding direction j different from i (the direction used to define C). In EVERY exterior of the three assignments of Stage112, set all direction-i links to the constant commuting value exp(n pi/(2 L_i)), with n a fixed unit imaginary quaternion. Keep all other exterior fields as in Stage112, but use direction j for its changed central boundary signs. All temporal exterior links are identity. The spectator direction i has winding half trace zero on all boundary lines, so these boundaries lie in G. The left-changed and right-changed assignments differ from the unchanged assignment in only the respective neighboring temporal slab.

Take an odd number b>=15 of free spatial slices and their outgoing temporal links. In the unchanged minimizing trial use the same constant direction-i spectator field at every slice, all other links identity. In the opposite-boundary minimizing trial add the commuting direction-j interpolation of Stage112, using the SAME n, and all temporal links identity. All spatial plaquettes remain identity; the spectator has zero temporal defects. Thus the action of these trials is exactly the old minimum from Stage112, namely zero or A_j N(1-cos(pi/N)), N=L_j(b+1), A_j=V/L_j. Its all-field lower bound uses direction-j temporal plaquettes only and is unchanged by the spectator. Every trial belongs to G at every internal time as well. In particular these are also minima over the subset restricted to G on every interior slice.

Use the center-even midpoint witness Z=s(W_j)^2 on a specified transverse direction-j line. Stage112's deterministic action separation from the wrong event still holds with g=1/(32N) for all configurations, since the geometric angle proof did not require any assumptions on the other directions. The identity-boundary analogue only required central +I in direction j. For M=4Vb free links choose product round-ball radius

    r=min(1,g/(12M),1/(4 L_i)).

The action increases by at most 6Mr<=g/2 as in Stage112. In a product cap, every direction-i winding product at every interior time differs from the trial product by chord at most L_i r<=1/4, using telescoping and chord<=geodesic. Its absolute half trace is therefore <=1/4<1/2. Hence the WHOLE product cap remains inside G on every slice. The normalized original Haar cap mass is >=(r^3/32)^M.

Consider the actual full conditional slab law with these exteriors, further conditioned on G at every interior slice. Its numerator for the wrong midpoint event is <=exp[-beta(S_min+g)] even after adding the constraint, and its denominator is >=(r^3/32)^M exp[-beta(S_min+g/2)]. Consequently under each of the three boundary assignments

    p_bad <= min(1,(32/r^3)^M exp(-beta g/2)).

As beta tends to infinity at FIXED geometry, p_bad tends to zero. The unchanged and opposite-boundary laws are distinguished by the neutral midpoint event Z>1/4 with TV lower 1-2p_bad, tending to one for EACH neighbor separately. Conditional laws are defined by the exact positive density on the good slice constraint set, which has positive Haar mass from the caps. Continuity in the finitely many exterior links follows from compactness and positivity of the denominator; the spectator traces are strictly within G and the exterior neighborhoods have positive finite stationary density. Thus this witness survives essential-supremum versions as well. It is not a result about powers of the censored chain or about the induced retained marginal, and does not imply failure of an averaged energy-weighted criterion. It shows that the specific rare set C, even if excluded at every slice, does not remove ALL worst-boundary configurations. No growing-volume concentration claim follows; indeed the cap entropy may swamp beta g in the simultaneous physical limit.

## 5. Conclusion and actual next obligation

The uniform-entry censoring of Stages114-115 is mathematically legitimate. Equations (1)-(3) strengthen its interpretation for local observable dynamics; the conditional-history comparison also preserves all observed correlations relatively. However the spectator construction proves that the good set does not automatically make fixed-geometry neutral core worst-boundary mixing contractive. Merely deleting the same winding event or sharpening its probability will not supply the desired collective good-region lower. A different mechanism is needed, such as a genuinely energy-weighted collective block estimate for contractible curvature observables together with independent control of the remaining global modes, or a nonperturbative physical-scale spectral estimate. The present results do NOT bound gamma_G/(Ba) away from zero in the required limit, establish running scale, or construct the continuum theory. No novelty or formal verification claim.

## 6. Implementation

good-region-local-stability.mjs computes conservative dyadic entry probabilities with untouched-line counts, relative energy and variance budgets, history likelihood and correlation deficit budgets, the exact geometry and action-cap budget for the spectator obstruction, and a finite positive probability-table audit. Dyadic exponents are recorded symbolically and materialization is capped at 4096. Tests are arithmetic and finite-model checks, not numerical Wilson integrals or an independent validation of analytic proofs.
