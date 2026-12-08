# Stage 190 — parallel Gaussian attenuation with an exact spatial Markov blanket

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0, stationary ordinary temporal-gauge path of Stage183 (restricted to invariant functions for the physical transfer). Reveal a specified local-in-time raw environment and attenuate the central Gaussian observations on any independent spatial color, possibly containing a macroscopic number of links. Prove a true relative comparison with the MAXIMUM residual coupling rather than the sum over that color. The additional revealed environment is essential. No factorization of the stationary vacuum or of the latent-only marginal is asserted, and no weak-coupling mass gap or continuum reconstruction is proved. Independent analytic review required.

## 1. Exact conditional spatial factorization with two adjacent free slices

Use four consecutive ordinary temporal-gauge slices X_-1,U=X_0,V=X_1,X_2 in the actual stationary law associated to the raw transfer T(X,Y)=w(X)w(Y) exp(beta sum_e X_e dot Y_e). The raw top eigenfunction h is invariant under vertex gauges; the stationary raw path restricts to the actual physical path for invariant functions, as in Stages25,27,183. On four slices its joint density relative to product Haar is proportional to
    h(X_-1) h(X_2) prod_(j=-1)^1 T(X_j,X_(j+1)).
In particular its endpoint vacuum weights are at the two OUTER slices. This is the ordinary auxiliary temporal-gauge path, not an assertion that independent time-dependent gauges act on the raw spatial variables without restoring temporal links. Its simultaneous spatial vertex gauge covariance suffices for the invariant physical tests below.

Choose a deterministic set F of spatial links such that no elementary spatial plaquette contains two distinct members. Let Z consist of both complete outer slices X_-1,X_2 and the links of U,V outside F. At fixed Z, the free variables are pairs (U_e,V_e), e in F. Each spatial face at times 0,1 has at most one free link and yields a linear quaternion field. The full interior spatial weights w² are the original Wilson weights; the neighboring temporal bonds contribute linear fields from the two fixed outer slices. The central bond contributes beta U_e dot V_e. Thus the exact conditional law is a product over F of densities
    pi_e(du,dv|Z) proportional to exp[A_e dot u+B_e dot v+beta u dot v] du dv,
against normalized Haar on two unit S^3 factors. The fields A_e,B_e are finite, determined by Z (their norms are at most 5 beta, though this bound is not needed). The priors at the two endpoints may DIFFER. There is no assumption of independence of the full stationary slice marginal mu=h² Haar. In particular no spatial factorization of h is used.

The spatial plaquette conflict degree is at most 12: four spatial faces touch each spatial link and each face has three other links. A greedy coloring uses at most 13 independent colors. Any one such color may have size proportional to the spatial volume. The set F may also be empty, in which case every comparison below is equality.

On the central bond augment the actual pair by xi_e=sqrt(beta)(U_e+V_e)+G_e for independent standard four-dimensional Gaussians G_e, independent of the entire four-slice path. The marginal augmentation of U,V is exactly Stage183, with original Jf=E[f(U)|xi], P=J*J and q(f)=<f,(I-P)f>=E Var(f(U)|xi). Conditional on Z the central observation also factors across free pairs, with observations outside F depending only on fixed central links and independent noise. We will retain them for notational consistency.

## 2. Attenuation and its residual observation channel

Choose deterministic 0<=tau_e<=1 for e in F and set tau_e=0 outside F. Use independent fresh standard Gaussian W, independent of the path and G. On each link use the orthogonal two-channel transform
    Y_e=sqrt(1-tau_e) xi_e+sqrt(tau_e) W_e,
    R_e=sqrt(tau_e) xi_e-sqrt(1-tau_e) W_e.
At fixed complete path Y and R have independent standard Gaussian noises, with respective means sqrt(beta(1-tau_e))(U_e+V_e) and sqrt(kappa_e)(U_e+V_e), kappa_e=beta tau_e. This follows exactly from orthogonality of the noise transform, including tau=0 or 1. The pair (Y,R) determines (xi,W); W is independent of the original path and xi, so conditioning on (Z,Y,R) gives the same endpoint conditional expectation as conditioning on (Z,xi).

At fixed Z,Y=y the free endpoint pairs still factor over F, because all Gaussian likelihoods are linkwise. Each has conditional density proportional to
    exp[A'_e dot u+B'_e dot v+kappa_e u dot v]
where A'_e=A_e+sqrt(beta(1-tau_e)) y_e, and similarly for B'_e. This is the exact residual coupling from Stage189, but now in genuinely conditionally independent spatial pairs. Conditional on the free endpoints and Z,Y, the R_e are independent normals with means sqrt(kappa_e)(u+v). All these means have norm at most 2 sqrt(kappa_e). At fixed Z,Y the channel from the free U variables to R factors as a product of the individual channels: integrate V_e using its exact conditional law given U_e,Z,Y. The remaining R outside F are independent endpoint-irrelevant noise. This product assertion uses the revealed environment, not just the Gaussian fields.

## 3. Uniform single-pair observation minorization

For a fixed kappa>=0 the output channel of R_e at any u is a mixture of N(m,I_4) with |m|<=2 sqrt(kappa), regardless of the possibly very different endpoint priors. Relative to standard four-dimensional Gaussian probability gamma the component density is exp(m dot z-|m|²/2). It is pointwise at least
    l_kappa(z)=exp[-2 kappa-2 sqrt(kappa)|z|].
Let epsilon_kappa=int l_kappa dgamma. It is positive, equals one for kappa=0, and Jensen with E_gamma |z|<=sqrt(E|z|²)=2 gives
    epsilon_kappa >= exp[-2 kappa-4 sqrt(kappa)].          (1)
Every output row therefore minorizes the SAME reference probability l_kappa gamma/epsilon_kappa with mass epsilon_kappa. This argument needs no bound on A'_e,B'_e or on the conditional input marginal.

For any input law and any centered L2 function f of the input, decompose the channel by an independent Bernoulli selector of probability epsilon_kappa: on that branch the output is drawn independently of the input from the common reference, on the complementary branch from the residual probability row. Revealing the selector in addition to the output can only decrease the expected posterior variance. The independent branch has exactly the original input variance, and the other branch has nonnegative residual variance. Hence
    E Var(f(input)|output) >= epsilon_kappa Var(f(input)),
or equivalently the squared norm of the centered conditional-mean channel is at most 1-epsilon_kappa. This proof includes nonuniform priors and arbitrary L2 functions. If kappa=0 the output carries no information and the inequality is equality.

## 4. Exact parallel tensorization, without summing residual couplings

At fixed Z,Y the input marginal on U_F and the output marginal on R_F are products of their individual marginals. The conditional expectation channel is their Hilbert tensor product. Each individual L2 decomposes orthogonally into constants and its centered subspace, and each individual channel preserves constants and maps centered functions to centered functions. The full tensor product therefore decomposes into orthogonal summands indexed by subsets of factors carrying a centered function. On every nonempty subset the squared channel norm is bounded by the product of its individual centered squared norms, hence by the largest individual centered squared norm. This follows first on simple tensors, then by the Hilbert tensor product norm and orthogonal density. It is valid for complex functions and arbitrary finite numbers of links. It does NOT use an independence assertion after averaging Z,Y.

Put kappa_* = max_(e in F) kappa_e, zero for empty F, and
    epsilon = exp[-2 kappa_*-4 sqrt(kappa_*)].
The single-factor bound (1) and the product channel argument show, for any square-integrable function of the full central slice U (the complementary links are fixed in Z),
    E[Var(f(U)|Z,Y,R)|Z,Y] >= epsilon Var(f(U)|Z,Y).     (2)
No factor |F| occurs. Integrate and recall the equivalence of (Y,R) and (xi,W). Define the two actual conditional means
    g_full=E[f(U)|Z,xi],      g_att=E[f(U)|Z,Y],
and D_full=E Var(f(U)|Z,xi), D_att=E Var(f(U)|Z,Y).
The observation is a degradation even with Z revealed, since W is independent of all original data. Thus
    D_att-D_full=E |g_full-g_att|²,
    D_full<=D_att<=C_* D_full,  C_*=exp[2 kappa_*+4 sqrt(kappa_*)].    (3)
The first equality uses conditional projection in the joint noisy augmentation; it is not an equality of marginal density ratios. Since Z,xi contains xi, D_full<=q(f) by Stage183. Consequently
    E |g_full-g_att|² <= (C_*-1) q(f),
    D_att <= C_* q(f).                                   (4)
These are genuine ALL-function relative estimates on the actual physical stationary Hilbert space, with the original vacuum intact. They extend from bounded functions by conditional expectation contraction and L2 approximation. For kappa_*=0 use C_*=1. Both observations are covariant under the simultaneous spatial gauges and preserve the common center seam symmetries with the deterministic mask. For invariant f the corresponding conditional means and pulled-back forms act on the physical subspace. The same bounds hold for V, using reversibility of the stationary pair. For a normalized physical band H_phys<=E the squared loss in (4) is at most min(1,(C_*-1)aE).

In particular choose tau_e=min(1,kappa_0/beta) at beta>0 on an ENTIRE independent color, with kappa_0 fixed. Then C_* is bounded independently of beta, the number of attenuated links and the surrounding volume. For beta=0 the residual coupling is zero. This removes the extensive residual-budget cost of Stage189 in this SPECIFIED enriched observation. Full erasure of a whole color gives kappa_*=beta and C_*=exp(2 beta+4 sqrt(beta)); the loss bound is independent of color size even in that case, though it can grow rapidly with beta. Under the independent hypothetical UV trajectory of Stage17, a exp(2 beta+4 sqrt(beta))->0 since 3 pi²/11>2. This is conditional on that unproved trajectory; no scale law or equivalence of iterated physical operators is deduced.

## 5. Relation to the original physical correlation and the unresolved information in the blanket

The result (3) compares conditional variances for two observations BOTH containing Z. It is not a bound of D_att for the latent-only observation Y: removing Z can increase the conditional variance by an uncontrolled amount. Precisely, the total variance identity gives
    E Var(f(U)|Y) = D_att + E Var(E[f(U)|Z,Y]|Y).
The last term measures the information available in the extra environment. It need not vanish, and (2)-(4) do not bound it by q(f) with a spatially uniform factor. This is the exact obstruction to using the parallel estimate as a replacement for Stage189 in the latent-only pair.

There is also no inference of a physical lower gap from (4). Both D_full and D_att may be very small on collective low-energy states. The additional full outer slices in Z already contain substantial physical information. Keeping them does not reduce the problem to a product vacuum. It is invalid to multiply or add the parallel bounds for 13 colors and then assume the conditional collective variance controlled; overlapping environment fields would have to be analyzed. The positive result is an exact local-in-time spatial factorization and a volume-free parallel observation comparison, with the missing environment variance explicitly isolated.

The next genuine requirement is a bound for that environment information or an independent collective mixing inequality on the actual retained law; no spatially uniform weak-coupling lower for Stage176 or the independent Stage169 window correlation is obtained. All six Stage153 continuum gates remain open, including the independent physical cutoff relation, continuum existence/reconstruction and extension beyond SU(2). No novelty or formal verification claim. Independent analytic review required.

## 6. Implementation

continuum-parallel-gaussian-blanket.mjs calculates outward rational budgets for (3)-(4) using a dyadic upper square root and exp(h)<=2^ceil(2h), h=2 kappa_*+4 sqrt(kappa_*). For large exponents it reports a symbolic upper exponent instead of materializing an invalid truncated upper bound; the squared band loss may always be capped at one. Diagnostics check the periodic independent-color geometry, the exact product norm principle on binary erasure channels, and a nonuniform-input conditional variance example. They are algebraic checks, not integrations of the actual Wilson posterior, computations of its spectrum or independent verification of the proof.
