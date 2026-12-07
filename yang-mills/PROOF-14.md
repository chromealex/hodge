# Stage 14 — uniform marked-path multiscale expansion

Scope: pure SU(2) full four-dimensional Wilson lattice. Coarse torus extents >=5, fine extents equal b times the coarse extents, integer b>=2. Stage 13's exact straight-path blocking. A marked-path polymer expansion gives a sufficient complex strong-coupling disk uniform in all integer b>=B0 and an exponentially small local effective-action oscillation as b grows. In particular b=2^k gives exact repeated blocking. No iteration of a truncated Wilson action, weak-coupling flow, physical-gap improvement or continuum solution is claimed. Classical weighted Kotecky–Preiss theorem is a dependency; no novelty or Lean verification claim.

## 1. Composition is exact, not an approximation

Denote the straight-path pushforward on probability measures by B_b. For nested compatible periodic lattices, B_b2 after B_b1 equals B_(b1 b2), since concatenating the b2 intermediate straight paths of length b1 produces the fine path of length b1 b2 with the same ordered multiplication. This remains true across periodic seams. Associativity of SU(2) multiplication suffices; no interchange of noncommuting factors is used. Thus k exact factor-two pushforwards from the original fine Wilson measure are exactly one pushforward with b=2^k. This is NOT a statement that approximate finite-parametric effective actions reproduce the exact flow. We bound all of these exact pushforwards directly from the original interaction.

## 2. Expand the conditional Haar measures as marked signed measures

The paths are disjoint groups, as in Stage 13. For a path e of length b, write mu for its product Haar measure and mu_(V_e) for the conditional Haar probability with ordered product V_e. Put D_(V_e)=mu_(V_e)-mu, a signed measure of total variation norm <=2 (norm of signed measure, not the probability TV convention). It has mass zero, vanishes on any function of a proper subset of the b links by the conditional Haar property of Stage 13, and integral over V_e against Haar is the zero signed measure. These are exact identities of measures. No density of the singular conditional measure relative to product Haar is assumed.

At fixed coarse field V, expand
    Xi_b(V) = integral product_p(1+f_p(U))
                  product_paths (mu + D_(V_e)) product_nonpath_links Haar.
Each term is indexed by a subset of fine faces and a subset of path marks (each mark selects D instead of mu). Integrate the selected f_p against that product of probability and signed measures. Use a bipartite-augmented graph: face vertices adjacent when sharing a fine link; a path-mark vertex adjacent to every face meeting any link of its path. No mark-mark adjacency. Distinct selected connected components involve independent variables/measures: active marks connect all selected faces touching their path; inactive paths are product Haar so distinct edges on them are independent. Shared face links connect their components by definition. Thus the finite expansion factorizes into a hard-core gas of connected vertex sets (polymers), incompatible if they overlap or are adjacent in this graph. A mark-only singleton has zero activity. For a polymer with m faces and l marks its absolute activity on the complex disk |beta|<=R is <=u^m 2^l using the Stage 10 uniform centered-factor bound u, signed-measure norms, and normalized Haar elsewhere.

## 3. Necessary nonzero conditions and geometric counting

If any marked path is not fully covered by the selected fine faces, its signed measure annihilates the corresponding integrand, even with other variables fixed, so the activity is zero. For nonzero activity, every one of the bl distinct marked fine path links must therefore occur in some selected face. In fact m>=(b-1)l. A fine face contains at most two path links: opposite parallel edges cannot both be on paths (transverse coordinates differ by one, not a multiple of b); when two are present, they are perpendicular and meet at a coarse vertex. An interior segment of a path (not its first or last link) is not incident to a coarse vertex and its face cannot contain another path link. The (b-2)l interior segments each require a distinct face not containing another path link, and the 2l endpoint segments require at least l additional faces. This argument also holds for b=2 and periodic seams. Hence m>=(b-1)l as claimed.

The activity of each marked polymer is gauge invariant as a function of its marked coarse links: transform every fine variable by a vertex gauge transformation and use the equivariance of mu_V, invariance of mu and of plaquette factors. All unmarked path measures are Haar, so there is no dependence on unmarked V. If the coarse graph of marks has a leaf, choose gauge transformations at that leaf vertex only; its unique incident marked link can be transformed arbitrarily without changing the others. The activity must be independent of that link, and averaging over its V gives zero because integral D_V dV=0. Thus a nonzero marked polymer has no degree-one vertex. Its nonempty mark graph contains a cycle, hence at least four distinct marked links: the coarse torus with extents >=5 has girth four, with no shorter winding cycle. For l>0 this yields
    m>=4(b-1).
This is a necessary bound, not a claim that every support passing it has nonzero activity. It is linear in b, not the area b^2. The exact zero and support audit in code only uses these necessary conditions.

## 4. A single uniform weighted KP criterion

The augmented graph has at most 20 face neighbors and at most two path-mark neighbors at a face vertex; a path mark has at most 6b face neighbors. Its maximum degree is not bounded as b grows, so the naive Stage 13 degree bound cannot give the same disk. Instead allocate an extra smallness factor to each mark.

Choose rational 0<a<1, 0<ap<1, 0<s<1, F>0, w>1. Assign KP a(gamma)=a m+ap b l and g(gamma)=m log w. For a nonzero polymer, m>=(b-1)l implies
    u^m 2^l exp(a m+ap b l) w^m
    <= t_f^m t_p(b)^l,
    t_f=u w/[s(1-a)],
    t_p(b)=(2/s)[s/(1-ap)]^b.
Indeed u^m=(u/s)^m s^m <=(u/s)^m s^((b-1)l), and exp(a)<=1/(1-a), exp(ap)<=1/(1-ap). This also bounds unmarked polymers. Zero-activity terms can be ignored in the upper bound.

For an arbitrary finite graph rooted at a vertex, the weighted sum of its connected vertex subsets is bounded by the generating sum of rooted, graph-labeled trees: assign each connected set a deterministic rooted spanning tree, and at each tree vertex order its children by a fixed neighbor ordering. Reconstruction recovers the set, so this is injective. For the upper bound allow each labeled tree occurrence to independently have at most one child per neighbor, and allow repeated graph labels at other locations in the tree. Each node contributes its vertex weight. With nonnegative weights this overcounts safely. For finite-height trees the rooted sum has the recursion weight(root) times product over neighbors (1+rooted child sum), with height reduced by one. Thus any nonnegative supersolution bounds every height by induction and also the total sum by monotone convergence. This gives bounds for rooted connected subsets without having to truncate by number of faces or marks.

Set c=s (1+F)^6/(1-ap), P_b=(2/s)c^b. If c<1 and b>=B0>=2, then P_b<=P_B0. A sufficient face-root supersolution condition is
    t_f (1+F)^20 (1+P_B0)^2 <= F.
The mark-root condition holds exactly as an upper inequality because
    t_p(b)(1+F)^(6b)=P_b.
Therefore the sum of absolute KP-weighted activities rooted at any face is <=F, and at any mark is <=P_b. The incompatible sum for a face singleton is bounded by 21F+2P_B0; for a mark singleton by 6b F+P_b. It suffices that
    21F+2P_B0 < a,
    6F+P_B0/B0 < ap.
These strict inequalities and the strict face-tree condition give the KP criterion for every polymer by summing the singleton-neighborhood bounds over its vertices. Zero-activity singletons may be added for use in pinned bounds. Every estimate is uniform in V, in fine and coarse volume, and in all integers b>=B0. The constants for B0=2,4,8,16 are explicit rational choices, not claimed optimal. In the B0=2 case choose a=1/2, ap=1/8, s=1/25, F=9/1000; w=2 and R=1/20000 pass the exact inequalities. Other presets permit larger R for sufficiently large blocking lengths, without certifying the intermediate smaller lengths at those R.

## 5. Uniform locality and summable exact-scale bounds

Apply the weighted KP theorem, including its pinned bound, to log Xi_b(V;beta) on the certified disk. For a particular marked path e, the absolute weighted sum of cluster terms incompatible with its zero-activity singleton is <=ap b. Any term depending on V_e contains that mark in some nonzero constituent polymer (only the signed measures carry V). Each such polymer has at least 4(b-1) faces by section 3. The weight of a cluster is w raised to the total number of constituent face occurrences, with repetitions counted. If M is a nonnegative cutoff, the absolute sum of V_e-dependent terms with total size >=M is therefore at most
    ap b w^(-max(M,4(b-1))).
For two coarse configurations V,V' differing only at e, all terms independent of e cancel. Triangle inequality at the two configurations gives the oscillation of the discarded interaction
    epsilon_(b,M) <= 2 ap b w^(-max(M,4(b-1))).
With M=0 and the chosen ap=1/8 this is b/4 times w^(-4(b-1)). It applies also to the normalized log density, since the normalizer is independent of V. On the real interval the exact coarse density is positive and its real log difference agrees with the analytic cluster branch.

This controls a physically meaningful local norm of the exact pushforward at ALL certified scales. At fixed outside coarse links the conditional density of one coarse link relative to Haar is the exponential of a function of oscillation <=epsilon_(b,0), up to a constant. Stage 02's bounded likelihood oscillation lemma gives its TV distance from Haar <=tanh(epsilon/4)<=epsilon/4 (here TV means sup over measurable events). The same bound holds when conditioning on only a subset of other coarse links, by averaging full conditionals. Telescoping the conditional product law (or coupling successively) shows that the joint marginal of any fixed set of k coarse links differs from product Haar by TV <=min(1,k epsilon/4). This is local convergence, not a volume-uniform TV bound on the entire field. In particular along any compatible sequence of exact coarse tori with b growing at a fixed beta in the disk, fixed-size coarse-link marginals tend to Haar.

For b=2^k the bounds are summable: the ratio epsilon_(2b,0)/epsilon_(b,0) of the stated upper-bound expressions equals 2 w^(-4b), which decreases with b. When this ratio is <1, the sum of the upper-bound expressions over all dyadic scales from b onward is bounded by epsilon_(b,0)/(1-2w^(-4b)). This is a sum of locality bounds for exact marginals, not an error accumulation theorem for sequential truncated transformations. The latter requires a stability estimate for perturbations of arbitrary effective interactions and is not supplied here.

## 6. Certificates and limitations

All disk comparisons use exact BigInt rationals with the Stage 10 positive Taylor bound on exp(R) and nonzero normalizer condition. The four presets are deterministic. Scale bounds store the integer blocking factor and the exponent symbolically for large levels; materialize rationals only under the explicit arithmetic budget. The geometry routines are bounded diagnostic enumerations and exact path-address checks, not a simulation of the huge coarse tori. Tests check arithmetic, covering and cancellation support identities, and do not constitute a formal proof.

This is a uniform multiscale result in a small strong-coupling disk; it is not an RG theorem along beta(a_lattice)->infinity. Exact repeated blocking does not mean that repeatedly discarding interactions is justified. The certified local decay does not establish a new physical spectral gap at weak coupling; Stage 09's volume-uniform gap interval remains unchanged. The continuum limit and construction remain open. No novelty or independent review claim; Lean proof is not implemented.

Next: define a stable local norm for arbitrary gauge-invariant effective interactions, control propagation of truncation errors under successive exact pushforwards, and identify what would be required to extend the estimates to the weak-coupling trajectory. The current proof relies on the original fine Wilson smallness, not a general RG contraction theorem.

References: PROOF-02.md (likelihood oscillation); PROOF-10.md (centered factors and weighted KP); PROOF-12.md (forest gauge invariance); PROOF-13.md (straight-path Haar disintegration); Kotecky–Preiss, Commun. Math. Phys. 103 (1986), 491–498, https://doi.org/10.1007/BF01211762.
