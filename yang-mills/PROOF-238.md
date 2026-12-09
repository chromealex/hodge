# Stage 238 — twist-matched local defect control by a doubled-half comparison

Baseline b8af45388ad2ed0cee550d06ff08ee07e87dd3fd. Actual finite SU(2) Wilson integrals on isotropic periodic L^4 tori, L a multiple of four, L>=8, beta>=0. One electric twist bit in direction i with time axis 0 (renumber axes if necessary). Derive a one-sided local marginal comparison between twisted and untwisted measures, without assuming reflection positivity of the twisted probability. At a fixed nonzero twist partition ratio it transfers actual untwisted defect estimates uniformly to the corrected twisted plaquettes, including joint local and mesoscopic estimates. This provides a prerequisite for the Stage223 long-flow investigation, but does NOT prove divergence or logarithmic running of fixed-shape twist matching roots, or fixed-target matching for the flowed coupling. Independent analytic review required.

## 1. Exact relocation and reflection of the twist seam

Write Z_t and Z_0 for the twisted and untwisted integrals with the SAME common normalization (either trace action or defect action). Let eta=Z_t/Z_0>0. For the single electric twist of Stage81, the twist sign cocycle has support on the (0,i) plaquettes at one temporal wrap bond and one spatial i-seam, with all transverse positions included. Its support contains L^2 faces. Multiplication of chosen link variables by -I changes the plaquette sign pattern by a cellular coboundary and preserves product Haar. The explicit relocation used here is to multiply the spatial i-links on the fixed spatial seam in a consecutive set of time slices by -I. The change in sign pattern consists exactly of two parallel temporal seam sheets, one at each end of that interval. Other plaquettes are unchanged: spatial plaquettes meet the flipped i-plane in zero or two edges, and temporal faces in the same i-direction in the interior of the interval meet it twice. Thus the temporal seam can be relocated to any bond, and the sum modulo two of any two such seam representatives with the same spatial seam is exact. This is a finite link change of variables, not a local gauge equivalence of the two single-twist sectors.

Choose an integer time reflection plane at time c and the opposite plane at c+L/2. Let H_+ be the closed slab from c to c+L/2, H_- its reflected closed complement, with shared tangential spatial links B on the two boundary slices. The reflection theta reverses the orientation of temporal links, using their inverses. Put the single twist seam on a temporal bond of H_-, with no twisted plaquette wholly within B. This can always be arranged by the above relocation. An event or test in corrected plaquette variables transforms under the relocation by evaluating the same corrected traces with the new signs: if U'_e=(-1)^{s_e} U_e and sigma'_p=sigma_p (-1)^{(ds)_p}, then sigma'_p Re U'_p=sigma_p Re U_p pointwise. In H_+ the new corrected plaquettes are just the ordinary untwisted traces. In particular a specified function of these corrected traces supported in H_+ becomes the identical function of ordinary traces on H_+ after relocation.

## 2. Cauchy-Schwarz before normalization, without twisted reflection positivity

Use the original unfixed link integration, with trace action weights for definiteness. The weight factors into W_B(B) W_+(B,U_+) W_-^t(B,U_-), since each elementary plaquette lies in a closed half or wholly in its common boundary. Here W_+ has no sign modifications and W_-^t contains the single twist sheet. The common boundary factors W_B are untwisted. Normalized Haar splits into independent measures on the three coordinate sets. For a real nonnegative H_+-measurable function F, put
    A_F(B)=int W_+(B,U_+) F(B,U_+) dU_+,
    C_t(B)=int W_-^t(B,U_-) dU_-.
The unnormalized twisted insertion is int W_B A_F C_t dB. Cauchy-Schwarz in this common boundary integral gives
    [Z_t E_t F]^2 <= [int W_B A_F^2 dB] [int W_B C_t^2 dB].
The first factor is exactly Z_0 E_0[F theta F], by reflecting the second copy of the untwisted plus half, as in Stage19. The second factor is the full Wilson partition integral with the original twist sheet in H_- and its reflected sheet in H_+. These sheets are on distinct temporal bonds, with the same spatial i-seam; reflection may reverse plaquette orientation but the real trace is unchanged. The two sheets together are the coboundary described in section 1. Haar-preserving link-center substitution removes both, so this second integral equals Z_0 EXACTLY. There are no additional boundary normalization factors, and no twisted reflection-positive form has been invoked. For bounded F we have proved
    E_t F <= eta^-1 [E_0(F theta F)]^(1/2).                (1)
The subscript t in (1) refers to the chosen representative with its seam in H_-. For arbitrary initial seam representative the same assertion applies to a corrected-plaquette test via section 1. For a general raw H_+ function, one must specify the representative, or transform the function under relocation; it need not be invariant under seam moves.

Ordinary reflection invariance of the untwisted law and Cauchy-Schwarz give the weaker but useful
    E_t F <= eta^-1 ||F||_(L2(mu_0)).
It extends to all nonnegative measurable F by monotone approximation. Thus for the actual marginal on H_+ (in the representative with seam in H_-), its density relative to the corresponding untwisted marginal has L2 norm at most eta^-1, by L2 duality. In particular, for a local event A,
    Pr_t(A) <= eta^-1 sqrt(Pr_0(A intersect theta A))
             <= eta^-1 sqrt(Pr_0(A)).
This is one-sided local absolute continuity with a dimension-free constant at fixed eta, not global TV closeness or a reverse likelihood bound. Indeed Stage221's raw full-law separation is not contradicted. It holds for arbitrary beta, but if eta tends to zero the bound can become useless.

## 3. Twisted defect orthant tails and exponential moments at fixed ratio

From now on beta>=8 and use the inherited Stage53 untwisted estimates, valid on the compatible L^4 tori and subject to independent review. Write d_p^t=1-sigma_p Re U_p and
    B_ent=1+(6+2/L^4) log 2+log(beta/8)/L,
    d_*=768 B_ent/(7 beta), lambda=7 beta/32,
    alpha=lambda/2, C_ent=12 B_ent+1.
For a collection A of distinct original plaquettes all strictly inside one temporal half slab, their reflected plaquettes form a disjoint second collection. Here strictly inside means every vertex time is between the two boundary planes, so no face coincides with its reflection. Choose the seam in the other half. For arbitrary thresholds u_p in [0,2], use (1) on the orthant indicator. Stage53 applied to A and theta A gives
    Pr_t(d_p^t>=u_p for every p in A)
        <= min(1, eta^-1 exp[-lambda sum_(p in A)(u_p-d_*)_+]).    (2)
There is no loss of the untwisted local exponential rate: the square root in (1) cancels the doubled number of faces. The cost eta^-1 is charged ONCE for the whole collection, not per face. In particular (2) applies to any single plaquette, because L>=8 allows a half slab strictly containing either its one or two time layers.

For deterministic weights 0<=w_p<=1 on such a strictly interior A, use (1) with F=exp(alpha sum w_p d_p). Since F theta F includes disjoint face collections with the same weights, the Stage53 exponential-moment upper gives
    E_t exp(alpha sum_(p in A) w_p d_p^t)
        <= eta^-1 exp(C_ent sum_(p in A) w_p).             (3)
This is a joint moment on the actual normalized twisted law. Independence of its plaquettes is not assumed.

An arbitrary collection A on the whole torus need not fit inside a single half slab. Nevertheless, among all L integer time origins for a strict half, each spatial plaquette is included in L/2-1 of them and each temporal plaquette in L/2-2. The latter is at least L/4 for L>=8. Averaging the nonnegative charges (u_p-d_*)_+ over these origins selects a half containing at least one quarter of their total. The all-A orthant event implies the chosen subevent, so (2) gives the global upper
    Pr_t(d_p^t>=u_p for all p in A)
        <= min(1, eta^-1 exp[-(lambda/4) sum_(p in A)(u_p-d_*)_+]). (4)
The relocation can be chosen separately for each proof of an event because all corrected defects transform together. Equations (2)-(4) are valid for every fixed eta>0 and are uniform along a sequence with eta bounded below by eta0>0. In particular the Stage89 finite-shape matching condition eta=eta0 supplies EXACTLY that normalization bound at every root, without a lower bound on beta_L or any gap assumption.

## 4. A quantitative weak-field mesoscopic consequence on a twist-matched sequence

Consider a sequence with L->infinity, beta->infinity, eta>=eta0>0 and B_ent bounded above by a finite constant B0. This includes any logarithmic-coupling sequence beta=Theta(log L) on which the twist ratio has such a lower, IF one independently establishes such a sequence. Do not infer this hypothesis from Stage237's DIFFERENT extreme-defect matching.

Fix 0<kappa<1/2, let b=max(2,floor(beta^kappa)), and take an aligned open four-dimensional cube of b vertices per side, with b+2<=L/2. In particular this geometry holds eventually on logarithmic trajectories. Choose a deterministic threshold
    delta_beta = sqrt(K log(beta)/beta),
with K> (64/7)(4 kappa+1). For sufficiently large beta delta_beta<=1. There are at most 6 b^4 elementary faces wholly within the open cube. From the single-face case of (2) and the union bound,
    Pr_t(some such p has corrected chord >delta_beta)
        <= min(1,6 b^4 eta0^-1 exp[-7 beta delta_beta^2/64+24 B0])
        <= 6 eta0^-1 exp(24 B0) beta^(4 kappa-7K/64).      (5)
This tends to zero with a power stronger than beta^-1. No independence of blocks or simultaneous whole-torus good event is asserted.

By relocating the temporal twist seam away from this open cube and then choosing an open tree gauge in it, the corrected holonomies in the cube become ordinary plaquette holonomies in a Haar-preserving representation. Stage18's open predecessor identity then gives on the good event
    max_(open links) |U'_e-I| <=3 b delta_beta
                             = O(beta^(kappa-1/2) sqrt(log beta)) ->0.  (6)
The tree links are identity and the path bound costs at most 3(b-1) selected face chords per other link. This is a genuine weak-field chart with probability tending to one on a prescribed growing mesoscopic block in the ACTUAL twisted law, with a stated normalization condition. It is not a global gauge section or a Gaussian approximation to the conditional field distribution. Translation of a cube may entail a seam relocation; (5) is a statement about corrected plaquettes and is unaffected by that choice.

There is also a simple uniform first-moment consequence at eta>=eta0. Integrating the single-face upper in (2) gives
    E_t d_p^t <= min(2, d_*+[1+log(1/eta0)]/lambda).
Indeed beyond d_*+log(1/eta0)/lambda the upper tail is bounded by the exponential of rate lambda, and below it use probability one. At bounded B_ent this is O(1/beta), for every face. The normalized flowed total action of Stage223 has only the crude bound E_t F_(c L^2) <= E_t S_t = O(L^4/beta) by deterministic action monotonicity. It is not O(1), so the moment and local chart results do not give a nonzero fixed-target finite-volume gradient-flow coupling or its uniform normalization. They identify a useful input for a real multiscale argument rather than prove the missing long-flow estimate.

## 5. Handoff and limits

New result: exact doubled-half comparison (1) and consequent joint defect and moment bounds (2)-(4) in the actual twisted law at a nonzero twist ratio. This extends the available weak-field control without assuming reflection positivity of a twisted measure. It bridges an input of Stage89's twist matching to local weak-field estimates needed for Stage223, conditional on reaching beta->infinity. The mesoscopic chart (5)-(6) grows with beta but is very small compared with L when beta is logarithmic. No step-scaling increment is derived; in particular beta_(2L)-beta_L -> (11/(3 pi^2)) log 2 is not established. The bounded-ratio assumption is automatic at twist matching roots, whereas their divergence is not known. Stage237's microscopic extreme matching neither proves this divergence nor supplies the required relation between the two scale observables.

External context checked at abstract/bibliographic level: S. Chatterjee, A scaling limit of SU(2) lattice Yang-Mills-Higgs theory, Probab. Math. Phys. 7 (2026), 339–381, DOI https://doi.org/10.2140/pmp.2026.7.339, https://arxiv.org/abs/2401.10507. Its Higgs-coupled massive Gaussian scaling limit with a much faster vanishing bare coupling is not a theorem for the pure four-dimensional model in the required logarithmic regime. No result from that paper is imported in the above proof.

Next acceptance target: independent fixed-shape joint twist-ratio or long-flow matching control, including actual scale divergence and a relation between finite-volume observables at successive scales. Do not count further refinements of the local weak-field chart alone as a physical-scale proof. All six global continuum gates remain open. No numerical matching, Wilson integration, full tests, independent verification or novelty claim. Inherited Stage18, Stage53 and seam geometry arguments require review.
