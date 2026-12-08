# Stage 164 — actual conditional suppression of raw coherent low-curvature blocks

Scope: actual finite periodic SU(2) spatial slice in the stationary restored Wilson path (Stages27,35,73), even b>=8, spatial extents compatible multiples of b, at least 2b, temporal circumference >=3 for the finite cyclic version. Prove a strong uniform conditional rarity bound on a gauge-invariant neighborhood of the RAW stationary flux configuration of Stage163, including a positive fraction of faces rather than exact alignment of all fields. Transfer the result to every physical spectral band and to relative interior-time increment energy. This is NOT a probability bound for the preimage of a low-curvature region under long spatial flow, an estimate of all hidden modes, or a gap of the remaining spectrum. Independent analytic review required.

## 1. One-link cap bound in the actual conditional measure

Condition on both complete neighboring spatial slices, the intervening temporal links, and all central raw links except a set F of links with no two sharing a spatial plaquette. The exact conditional law is a product of tilted Haar measures exp(h_e dot q)/Z(h_e), |h_e|<=6 beta, by Stages73,103. This statement also holds with the remaining exterior of the central slice in a finite stationary window fixed. No factorization of the stationary single-slice marginal is assumed.

For a single conditional factor put H=|h_e|. For H>0 its log density before normalization attains its maximum H at u=h_e/H. If |q-u|<=delta, then h_e dot q=H(1-|q-u|²/2). At H=0 choose any u. Take delta=(1+6 beta)^(-1/2)<=1. The log weight is at least H-1/2 in this cap; the Haar cap lower of Stage18 is delta³/8. Hence the normalized density is everywhere <=8 exp(1/2) (1+6 beta)^(3/2) <16(1+6 beta)^(3/2). A chord cap of radius h<=1/2 at ANY prescribed unit quaternion has normalized Haar probability <=h³ (the elementary hemisphere density argument of Stage161). Consequently its conditional probability is <=min(1,16(1+6 beta)^(3/2) h³), uniformly in the conditional field, the exterior and cap center. The polynomial prefactor is important here; a likelihood comparison costing exp(O(beta)) is unnecessary.

In particular, for a plaquette containing exactly one unrevealed link, its product is a fixed left/right multiplication of that link or its inverse. The event that the plaquette chord from I is <=h is a cap with the same radius in that link. The cap upper applies regardless of the other three link values. For a family of plaquettes each with a separate such link and no other unrevealed links, the small-cap events are independent given the revealed environment. This is conditional independence in the ORIGINAL Wilson measure.

## 2. A raw block event containing the coherent flux

Choose one spatial block with b³ base vertices in a half-open aligned cube of side b. For each of these vertices take its positively oriented xy plaquette, allowing the last base in either direction to reach the next cell boundary. Define the gauge-invariant event
    C_b={ (1/b³) sum_(xy p based in block) (1-Re U_p) <=20/b⁴ }.
The raw stationary flux field of Stage163 is in C_b, since every such plaquette has angle -2pi/b² and defect <=2pi²/b⁴<20/b⁴. By continuity, a neighborhood of that actual flux field is contained in C_b at fixed b. The event is much broader than this neighborhood: it makes no assumption on alignment of curvature, other orientations or exterior. It refers to the original fine field, not Phi_t(U).

If C_b holds, at least b³/2 of its xy plaquettes have defect <=40/b⁴. Indeed more than half with greater defect would contradict the total bound (and exactly half strictly greater would already do so). Every one of these small-defect plaquettes has chord <=sqrt(80)/b²<9/b². Divide the xy faces into four classes by the two transverse base parities (y mod 2,z mod 2) in the aligned block coordinates. Every class has m=b³/4 faces since b is even. For each fixed class select the x-directed base edge of every face in that class. Distinct selected edges have the same orientation. The only possible common spatial plaquette for two such edges would require identical longitudinal coordinate and a transverse displacement of exactly one. Such a displacement changes a parity, so it is impossible within the class. The spatial periods are even and at least 2b, so no additional seam identifications defeat this conclusion. Each chosen xy plaquette contains exactly its selected x base edge: its opposite parallel x edge is at y+1, outside the class, and its y edges have the wrong orientation. This remains true for faces at the boundary of the block. The set is thus precisely of the type in section1, and all m plaquette cap events in one class are conditionally independent given the other central links and the exterior. No independence across different classes is asserted or needed.

Use h=9/b²<=1/2 for even b>=8. Write
    u=min(1,16(1+6 beta)^(3/2) (9/b²)^3).
Given the revealed environment for a class, the probability of at least m/2 small plaquettes in that class is bounded by the union over subsets of size m/2:
    Pr >=m/2 small in class <= min(1, binom(m,m/2) u^(m/2))
                             <= min(1,2^m u^(m/2)).
Here m is even for even b. At least one of the four classes must have at least m/2 small faces if C_b occurs. Tower expectation and a union over the four classes give the actual uniform conditional estimate
    Pr(C_b | complete exterior of central spatial slice)
       <= p_b := min(1,4 (4u)^(m/2)).                 (1)
The argument fixes a different set of unrevealed links for each class; the common exterior is contained in each reveal, so the four probability bounds hold for that same exterior. This is an all-exterior estimate on the actual finite Wilson law, including a stationary interior slice and arbitrary neighboring configurations. It does not depend on surrounding spatial volume. The finite cyclic version with temporal extent >=3 has the identical conditional proof.

For instance if u<=1/16, then p_b<=min(1,4*2^(-m)), exponentially small in b³. In fact u=O((1+beta)^(3/2)b^-6). On any sequence beta growing at most logarithmically in b, u->0 and log p_b is bounded above by -c b³ log b for some c>0 at sufficiently large b. The logarithmic running regime is compatible with Stage17's UNPROVED physical scale relation; no running law is assumed for (1) or proved here. At fixed beta this also holds for large b. The result is a statement of rarity of anomalously SMALL raw microscopic curvature throughout a block, not suppression of large-field defects or of all coherent fields at the usual rough microscopic scale. In particular it need not distinguish different orientations or topological configurations within C_b.

## 3. Physical band mass and relative energy

Let P be the original normalized positive reversible physical transfer in stationary L2(mu), vacuum constant. Since C_b is a gauge-invariant slice event, the actual stationary neighboring-slice conditional identity and the tower property applied to (1) give
    P 1_(C_b)<=p_b,  mu(C_b)<=p_b,  P^j 1_(C_b)<=p_b for j>=1.
For the multiplication projection B=1_(C_b), the weighted symmetric-kernel argument of Stage160 gives 0<=B P B<=p_b I. Indeed the integral of B(x)B(y)|f(x)f(y)| against the actual reversible joint endpoint probability is at most the integral of |f(x)|² P1_(C_b)(x), by 2|uv|<=|u|²+|v|². If E_r is the physical spectral projection onto [r,1], r>0, then P>=r E_r. Hence
    ||B E_r||²=||B E_r B||<=min(1,p_b/r).              (2)
In particular for EVERY normalized physical state f with spectral support at energy <=E in physical spacing a>0, r=exp(-a E),
    integral_(C_b) |f|² dmu <= min(1, exp(a E) p_b).
This is an actual all-band bound, including arbitrary superpositions, rather than a conclusion from small vacuum probability alone. On a->0, b->infinity, beta=O(log b) it tends to zero extremely fast. At a fixed positive physical block length b a this is even o(a) under that relation. The independently defined physical spacing and such a trajectory remain separate hypotheses.

For an event D on an actual finite stationary path interval [0,Bstep] which implies C_b at a specified strictly interior time t, condition on the complete exterior of that slice. Both endpoint values of any physical observable f are measurable there, so
    (1/2) E[1_D |f(V_Bstep)-f(V_0)|²]
       <= p_b <f,(I-P^Bstep)f>.
This is the relative increment estimate of Stage114 with a newly verified actual uniform-entry event. It holds for every physical L2 function, not merely on a band. Finite unions over specified blocks or interior times cost the corresponding number of events; a volume-independent estimate for a union over the whole growing spatial torus is NOT claimed.

## 4. What this does not prove about physical-time smoothing

The stationary flux from Stage163 has microscopic plaquette defects of order b^-4 and exactly zero force, so the raw witness and a specified small-defect neighborhood do have the actual suppression (1)-(2). This resolves a limited question about their raw statistical weight rather than treating a Haar-null deterministic configuration as typical.

But C_b after spatial flow, i.e. {Phi_T(U) in C_b}, is a different event. Flow is a bijection on a finite lattice, and its inverse may distort volume by the exact Jacobian of Stage162. Neither (1) nor (2) bounds the preimage probability by the same number. The flowed low-curvature block can have ordinary rough microscopic initial fields, and the long inverse flow can invalidate the private-link conditional factorization. The Stage163 dissipative estimate is an upper on integrated force, not an inverse implication from small terminal curvature to small initial curvature. Therefore the result cannot be used to discard all coherent long-flow configurations or to claim the statistical irrelevance of the entire classical flux basin. Nor does excluding C_b give a lower on the centered physical spectrum of its complement. Stage114/115's restricted gap criterion still needs an independent estimate on that actual complementary chain, and the full observation/correlation/posterior conditions of Stage154 remain missing. All Stage153 gates remain open.

Next: pursue a collective probabilistic estimate on physically rescaled fields or a direct physical transfer comparison, not another assumed uniform all-background smoothing assertion. In particular any attempt to compare the event after flow must control the change of law at physical diffusion time, rather than transplant (1). No weak-coupling mass gap, continuum construction or all-group theorem. Independent analytic review required.

## 5. Implementation

continuum-raw-flux-rarity.mjs uses the rational outward replacement (1+6 beta)^(3/2)<=(1+6 beta)^2 and the cap bound above, symbolic dyadic exponents from u<=2^-k, and finite periodic geometry verification of every conflict class and its unique private links. If k=floor(log_2(1/u)), (1) is bounded by 2^-max(0,k*m/2-m-2); the materialized exponent is capped downward at 4096 while the full exponent is reported. The supplied r must be a verified lower on the spectral threshold if used in a physical-band estimate. Tests verify arithmetic and geometry, not numerical Wilson probabilities or independent analytic proof verification.
