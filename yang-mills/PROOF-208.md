# Stage 208 — exact finite-box Haar entrance and spectral blindness of bare straight-path blocking

Scope: actual isotropic SU(2) Wilson theory on compatible finite periodic four-dimensional tori, or finite windows of the stationary restored physical path of Stage35. Block factor b>=4, periodic extents multiples of b with at least two blocks per periodic axis (at least five for the Stage16 map). Extend the independent-private-link convolution results of Stages103--104 to the ENTIRE selected four-dimensional straight-path observation. Obtain actual finite-coarse-box entrance into a small interaction-norm ball and quantify the loss of overlap with fine low-energy states. These are complementary results about the SAME blocking, not a proof of a uniform thermodynamic RG entrance or a physical gap. Independent analytic review required.

## 1. Simultaneous private reservoir for the full straight-path map

Use the exact Stage13 coarse link V_e, the product of b original links along its straight oriented path. Select any finite deterministic collection I of K distinct coarse links, spatial or temporal. In each path select the b-2 links at longitudinal bases k=1,...,b-2, omitting its first and last links. Denote the union of selected fine links by F. Each selected link is private to its own coarse path, and no two selected links share any elementary four-dimensional plaquette.

To verify the last assertion, two parallel selected links in the same plaquette would be on different parallel lines separated by one unit in a transverse coordinate. All coarse-path transverse coordinates are multiples of b, so this is impossible, including periodic seams. Different orientations in the same elementary plaquette share a vertex. Intersections of coordinate lines through coarse grid sites in different directions can occur only at a coarse grid vertex. No selected interior link has such a vertex as an endpoint. This proves the independent-set property even when many coarse paths meet at a common coarse vertex. The orientation of a temporal path is treated exactly like a spatial path in the full restored Wilson probability. On a stationary finite window take both outer raw endpoint slices strictly outside the selected coarse paths. Then the vacuum boundary factors in Stage35 are independent of every selected variable.

Condition on the entire fine exterior Z=all links outside F. The original Wilson density gives independent tilted normalized Haar laws for the selected links, with field magnitudes <=6 beta (six four-dimensional plaquettes per fine link). For each coarse path, its conditional product is a translate of a convolution of b-2 central tilted Haar kernels. This is precisely the Stage103 character argument with arbitrary fixed mode factors and endpoint orientations. Different coarse products are independent GIVEN Z, because they use disjoint selected variables and all other factors are fixed. This is not a claim that the unconditional coarse links are independent.

Write sigma for normalized SU(2) Haar, and
    u=exp[-(b-2)/(4beta+2)], eps=(1+u)/(1-u)^3-1,
with u=eps=0 by the exact independent Haar law at beta=0. By Stages103--104 the conditional one-path density rho_e satisfies
    ||rho_e-1||_infinity<=eps,   int |rho_e-1|² d sigma <=s(u²),
where s(v)=(1+v)/(1-v)^3-1. Thus the joint conditional density relative to sigma^K satisfies
    rho_Z=prod_(e in I) rho_e,
    (1-eps)^K<=rho_Z<=(1+eps)^K   (when eps<1),
    int |rho_Z-1|² d sigma^K <=[1+s(u²)]^K-1.              (1)
All constants are independent of the surrounding fine volume and exterior for specified b,K. In particular the density bounds survive averaging over the exterior, or conditioning on arbitrary information measurable in the exterior. All unselected coarse path products are exterior measurable; this includes conditional laws given all other coarse links. No mixing or vacuum hypothesis is used.

## 2. A finite-coarse-volume interaction entrance

For 0<=u<=1/2 the explicit expression s(u)=(4u-3u²+u³)/(1-u)^3 is at most 32u. Assume 32K u<=1/2. Then eps<=1/2 and the log of the actual marginal density on these K coarse links relative to product Haar is pointwise bounded in absolute value by 2K eps<=64K u, using -log(1-eps)<=2eps. This holds for any selected subset. For a COMPLETE finite coarse periodic lattice (K all its links) the normalized marginal is continuous, positive and gauge invariant by Stage13. Declare a single interaction on the full support I, Phi_I=log rho, with all other interactions zero. It is an allowed, possibly nonlocal, interaction representation in the Stage16 norm. Therefore
    ||Phi||_4 <= 4^K * 64 K exp[-(b-2)/(4beta+2)].          (2)
In particular if d=floor((b-2)/(4beta+2)) obeys
    d >= 11 + ceil(log2 K) + 2K,
then u<=2^-d, 32K u<=1/2 and (2) is <=1/32. This is actual finite-box entrance, at ANY beta with sufficiently large b. It can be followed by the Stage16 exact map if its coarse geometry assumptions hold. No analyticity in the bare beta or perturbative expansion is needed for (2).

The support in (2) is the WHOLE coarse torus. This entrance has no uniformity as the number of coarse links tends to infinity at fixed b,beta. The single-site conditional densities being near Haar in (1) do NOT by themselves establish a small influence ROW SUM or a summable local interaction norm on growing coarse lattices. The common fine exterior can correlate arbitrarily many weakly biased outputs. The factor 4^K makes this distinction explicit. This is not the Stage153 uniform infrared entrance gate.

## 3. Actual loss of fine physical spectral information

Work now on the stationary restored path of Stage35, with coarse times integer multiples of b. Let Y denote the entire chosen finite collection of K bare coarse spatial and temporal path products, including paths through time zero. Fix an interval containing their paths with extra fine endpoint slices. The complete fine spatial slice at time 1 is measurable in the exterior Z of section1: selected SPATIAL links lie only on coarse time slices, and selected temporal links are not spatial links. This remains true if time 1 is between the observed coarse times. If necessary enlarge the stationary finite window to include time 1. For a centered normalized physical function f of a fine slice, f(X_1) is thus exterior measurable.

Set A_K=(1-eps)^K and X_K=[1+s(u²)]^K-1. For any centered square-integrable g(Y), subtract its product-Haar mean g_H. By (1), Var(g(Y))>=A_K Var_H(g) and |E[g(Y)-g_H|Z]|<=sqrt(X_K) sqrt(Var_H(g)). Centering the conditional mean by its actual expectation decreases its squared norm. Hence
    ||E[g(Y)|Z]||² <= (X_K/A_K) ||g(Y)||².
This is the Stage104 density argument applied to open, covariant paths on the full spacetime window. The conclusion holds for all functions of Y, so also for the gauge-invariant ones. By adjoint duality the reverse conditional channel, from centered exterior functions to Y, has the same norm bound. It is valid for arbitrary correlated exterior and does not assume Y itself is Markov.

Under 32K u<=1/2, A_K>=1-K eps>=1/2 and 32K u²<=1/2. Using s(u²)<=32u² and exp(t)-1<=2t for 0<=t<=1/2 yields
    X_K<=64K u²,
    ||E[f(X_1)|Y]||² <= v :=min(1,128K u²).              (3)
Outside that sufficient regime use v=1. The actual physical Markov path has
    ||f(X_0)-f(X_1)||²=2 q_f,  q_f=<f,(I-P)f>.
Thus for any centered unit f, conditional expectation contraction and triangle give
    ||E[f(X_0)|Y]|| <= sqrt(2q_f)+sqrt(v),
    E Var(f(X_0)|Y)>=1-min(1,(sqrt(2q_f)+sqrt(v))²).       (4)
In particular on a normalized physical band H_phys<=E, q_f<=aE, so the squared observed norm is <=min(1,4aE+2v). This is an upper on information retained about EVERY possible centered state in the band, not a gap bound excluding the band. It uses no relative observability assumption. If no such centered states exist, the assertion is vacuous.

For a fixed coarse physical box with K bounded, b comparable to a^-1, and the hypothetical independently established Stage17 scaling, u tends to zero much faster than any power of a, and the upper in (4) tends to zero for bounded physical E. In that regime bare straight-path coarse variables become almost Haar while becoming almost orthogonal to any surviving finite-energy centered fine state. The same statements hold under the simpler conditions b/beta->infinity, K u->0, aE->0, without specifying a scale law. This is a quantitative obstruction to interpreting finite-box Haar entrance alone as physical infrared mixing: the private fine-link noise erases information, including neutral information. It is NOT a proof of existence of any light physical state or failure of the actual mass gap. In particular one cannot infer a mass bound from (2) merely because the coarse marginal is trivial.

If an independent Stage154 relative posterior observability bound D <f,(I-P^b)f> with uniform D were proved for this SAME finite observation, (4) would give a conditional spectral bridge: for a normalized centered f, q_f<=q_b=<f,(I-P^b)f>, so 1<=D q_b+4q_b+2v. For v<1/2 this implies q_b>=(1-2v)/(D+4). But that observability bound is exactly the missing input; it is not supplied by the private-path argument. This emphasizes, rather than solves, the collective obstacle.

## 4. Decision for the new RG route

The finite-volume entrance and blindness estimates are actual properties of the Wilson law, obtained by combining the earlier private-path convolution with four-dimensional simultaneous geometry. They do not prove a thermodynamic uniform interaction entrance or an independent collective contraction. A successful physical blocking needs variables not erased by independent short-distance fluctuations: e.g. extended smeared or renormalized gauge-invariant observables plus a proof of relative low-band observability and an actual coarse-law estimate. The long-flow and collective covariance obstacles of Stages159--164 remain. One cannot infer those properties merely by replacing the bare paths with a normalized average. No independent scale law, physical mass gap, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage206 gates remain open. Next research should specify a genuinely different physical-scale observation and prove the needed retention estimate before asserting an RG entrance is physical.

## 5. Implementation

continuum-rg-private-path-noise.mjs checks finite four-dimensional periodic geometry, product-density arithmetic and conservative rational budgets. Uses dyadic bounds u<=2^-floor(x), materialization cap 4096 for numeric upper, symbolic entrance threshold for (2). The computed finite-torus entrance assumes K includes the entire coarse periodic torus; Stage16 additionally requires appropriate geometry. No actual Wilson integration, numerical physical spectrum or independent proof verification.
