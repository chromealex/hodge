# Stage 38 — retained finite-window correlations and relative full-spectrum comparison

Scope: pure SU(2) at finite periodic spatial Wilson volume, exact stationary gauge-invariant time path of Stages 35–37, with retained temporal links and a cumulative eliminated spatial set satisfying the stated component size bound. The new full-spectrum bridge is CONDITIONAL on an actual maximal correlation estimate for two retained finite time windows. It uses the actual Stage 37 relative energy estimate and does not assume the retained path is Markov or the reduced Hilbert space is smaller. UV consequences are conditional on H_UV of Stage 17. No actual weak-coupling uniform correlation bound, continuum construction, novelty or formal verification claim.

## 1. Complete finite-window correlation as a physical spectral test

Use the positive normalized physical Markov transfer P on H=L2(mu)^gauge, with constant vacuum, and H_phys=-log(P)/a. Write S for the stationary time shift of observables forward by one lattice step, and Theta for time reflection about site 0. For a fixed integer n>=1 use the positive window [0,2n+1] (all retained spatial links at its slices and temporal links inside). Let W be the centered gauge-invariant L2 functions of this window under the actual stationary probability. Their ordinary path L2 norm is used, not their OS seminorm. Bounded cylinder functions are dense in W by clipping and gauge averaging. JF=E[F|V_0] maps them to centered full physical states by Stage 37, and extends contractively to W. Conditional independence of the full time halves given V_0, followed by the physical Markov identity across a gap of B>=1 steps, gives
    E[overline{Theta F} S^B G]=<JF,P^B JG>_mu
for F,G in W. This first follows for bounded functions of finite supports from the exact full stationary path factorization and then extends by L2 continuity. The reflected window is [-2n-1,0] and the shifted window is [B,B+2n+1], with all temporal links inside each. The same relation holds on complex functions. Reflection and time shifts preserve the ordinary norm.

Let q_B be a supplied upper on the maximal correlation between the two windows: the supremum of the absolute displayed expectation for centered unit F,G in their gauge-invariant L2 spaces. Equivalently for W it bounds the positive operator J* P^B J; the supremum of the quadratic form with F=G suffices because the operator is positive and selfadjoint. Bounding the maximal correlation for all (not necessarily invariant) window functions also suffices. In the actual model the maximal correlation on W is at most r_1^B where r_1 is the full excited ratio, but that direction does not help prove a gap. We derive a quantitative converse using the previously proved reconstruction estimate. Bounds only for a finite selection of Wilson loop pair correlations, without a completeness or uniform relative estimate, do not suffice.

## 2. Transfer the observed correlation bound to the ENTIRE spectrum

Use the Stage 37 estimate for the straddling retained window Z on [-n,1+n]:
    ||f_0-E[f_0|Z]||^2_path <= <f,(I-P)f>/c,
    c=(1-tanh(beta*b_max))(1-b^2)>0,
with 0<b<1 and a sufficient endpoint window n. Here b_max bounds the cumulative plaquette-conflict component size, and c can be replaced by any positive lower bound. Let f be a real centered unit physical eigenfunction with P f=r f, d=1-r. Finite-volume positive compact transfer gives an eigenvector at the maximal excited ratio if that ratio is positive; if there are no excitations the conclusion is vacuous. All inequalities can also be applied spectrally on a high-ratio band with the corresponding lower on <f,P^n f>. Define G=E[f_0|Z], e=f_0-G, F=S^n G, so F belongs to W and ||F||<=1, ||e||^2<=d/c. Orthogonal projection gives <f_0,e>=||e||^2. By stationarity and the eigenfunction property,
    <f,JF> = E[f_(-n) G]
             = r^n - E[f_(-n)e].
Since ||f_(-n)-f_0||^2=2(1-r^n), it follows that
    <f,JF> >= r^n - d/c - sqrt(2(1-r^n)d/c)
            >= 1-d[n+1/c+sqrt(2n/c)]
            >= 1-d[2n+3/(2c)].
We used Bernoulli 1-r^n<=n d and sqrt(2n/c)<=n+1/(2c). Define K=2n+3/(2c). If the last lower is positive, positivity and the spectral projection onto f imply <JF,P^B JF>>=r^B |<f,JF>|^2. When it is nonpositive the lower zero is still valid. Thus
    q_B >= r^B (1-K d)_+^2 >= 1-(B+2K)d.
For the last inequality, r^B >= (1-Bd)_+, (1-Kd)_+^2 >= (1-2Kd)_+, and (1-u)_+(1-v)_+>=1-u-v for u,v>=0. This gives
    d >= (1-q_B)/(B+4n+3/c),
    Delta_phys >= -log(1-d)/a >= (1-q_B)/[a(B+4n+3/c)].
It covers all physical states, not only those in the reducing subspace of Stage 37; the approximate state F in this proof is determined separately for each f. It does not claim that F can be computed without the original measure, or that a few local test functions see every excited eigenvector.

A sharper finite-energy exclusion follows from the same lower: for an excitation of physical energy at most E, r>=exp(-aE), d<=aE, so q_B>=exp(-BaE)(1-K aE)_+^2. A strict upper below that number excludes the entire centered energy band up to E. The calculator uses safe rational lower bounds exp(-x)>=max(0,1-x,2^-ceil(x/log2_lower)), with symbolic dyadic fallback. This is a sufficient test, not a necessary bound on actual q_B.

## 3. Controlled comparison to a truncated finite-slab law

A useful general lemma avoids comparing absolute errors in individual Gram matrix entries. For probabilities mu and nu on the same pair of observed spaces with mutually positive density ratio, let osc log(dmu/dnu)<=2 tau, tau>=0. Write m=ess inf dmu/dnu, M=ess sup dmu/dnu, so m/M>=exp(-2 tau). Suppose the reference nu has maximal correlation at most q in [0,1]. For every function f(Y), by the conditional-mean variational characterization,
    E_mu Var_mu(f(Y)|X)=inf_g E_mu |f(Y)-g(X)|^2
       >= m inf_g E_nu |f(Y)-g(X)|^2
       >= m (1-q^2) Var_nu(f(Y))
       >= (m/M)(1-q^2) Var_mu(f(Y)).
Here the last step uses Var_mu(f)<=M Var_nu(f), by the infimum over constants. Thus q_mu^2 <=1-exp(-2 tau)(1-q^2). This estimate is relative in L2, includes rare-sector observables, and needs no dimension or lower bound on individual Gram eigenvalues. The same argument applies to invariant function spaces when the laws are gauge invariant (the optimal conditional predictors of invariant functions can be chosen invariant); alternatively bound all functions. If the laws are given on a larger common slab, the same density ratio range holds for the two-window pushforward by conditional expectation under nu. A sufficient rational deficit is
    1-q_mu >= max{ (1-2 tau)_+(1-q^2)/2,
                   1-sqrt(1-(1-2 tau)_+(1-q^2)) }.
Use an outward square-root upper. The exact exponential comparison is valid even when the rational relaxation is vacuous.

Apply this to a finite slab [-2n-1,B+2n+1] of the actual retained law. Stage 36/37 gives its exact density as direct Wilson terms on retained fields times the exponential of free-end component interval terms times the actual stationary boundary correction C(Z). Truncate only the interval terms of length >=R, leaving the SAME C(Z) intact. In particular we do NOT replace C(Z) by independent or guessed endpoint weights. Any field-independent constant drops out of both normalized laws. If the summed omitted sup norm of all nonconstant terms in this slab is <=tau, then their log density ratio oscillation is <=2 tau (normalization cancels). The Stage 36/37 per-link tail gives that sum by summing over retained raw links: every nonconstant term has some retained variable, and overcounting a term is harmless. Hence the above comparison applies to the actual two-window marginal and the reference formed by this finite-slab truncation. No mixing or uniqueness assumption is needed for this density comparison on a common finite slab. For an upper bound q on the reference maximal correlation we may insert the resulting q_mu into section 2.

This does NOT establish q on the reference. In particular C(Z) may be spatially nonlocal and may depend on retained data throughout the slab; keeping it is essential to the rigorous comparison. Replacing it by a free boundary or a fixed exterior conditional measure would require another relative estimate on the actual marginal, not just Stage 36's local same-exterior bound. Nor do the truncated interaction terms automatically satisfy reflection positivity. This comparison uses ordinary covariance/conditional variance, not the reference transfer spectrum. The actual physical path is reflection positive as proved earlier.

## 4. Symbolic scale audit for the remaining correlation target

Stage 37 provides p=2^-k<=1-tanh(beta*b_max), v=1-b^2, c>=v p, h=log-count budget and n=1+h 2^k. Thus
    a(4n+3/c) <= a [4h+4+3/v] 2^k.
The right side is a sufficient physical overhead with symbolic power. At fixed physical spatial box use the enclosed Stage 17 scaling and Stage 33 geometry, log number of components<= (3 k_UV_upper+2)log2. Under H_UV, for fixed b_max and b, the analytic overhead is O(a exp(2 beta b_max)(1+beta)); its rounded certificate slope is s_lower-2 b_max log2_upper/log2_lower. It vanishes for b_max=1 and this sufficient bound fails for b_max>=2. If the actual maximal correlation q_B<=q<1 is proven uniformly in the chosen boxes at B a<=L, the preceding inequality gives the conditional liminf physical gap >=(1-q)/L for b_max=1. It is not a proof of q, nor a uniform estimate for arbitrary spatial volumes at each fixed beta.

For the finite-slab cutoff, let k_UV_upper bound the dyadic spatial side exponent. At B a<=L, B<=2^timeLog2 with timeLog2=k_UV_upper+ceil(log2(max(1,L/a0))). The number of slices is B+4n+3. If 2n+1<=2^wLog2 (Stage 35), then B+4n+3=B+2(2n+1)+1 <=2^[2+max(timeLog2,wLog2+1)], a conservative bound that includes the endpoint slice. Each slice/bond has at most 4 times the spatial volume in raw variables, so a symbolic log2 slab-count upper is 3 k_UV_upper+2+2+max(timeLog2,wLog2+1). The cutoff certificate uses that count or a larger one to guarantee sum omitted <=2^-target over the entire finite slab. Only polynomial growth in beta enters the coefficient of exp(2 beta b_max), and its physical range shrinks for b_max=1 under H_UV. No actual nonperturbative scale or mixing bound is computed. The examples report conditional gap numbers for an illustrative supplied q, not Wilson spectrum data.

## 5. Exact diagnostics and remaining obligations

retained-spectrum.mjs implements the observed-window gap and energy exclusion, density comparison, symbolic component windows and conditional UV audit. For a finite joint probability table it computes the ordinary covariance Gram G for functions of the second variable and the conditional-mean covariance H. The complete maximal correlation test H<=q^2 G uses exact rational PSD elimination, including the null constant direction. This tests ALL functions on that finite table, not a list of selected correlations. It checks the comparison theorem on finite joint laws with bounded density oscillation. The binary Markov example reproduces the exact correlation r^B; the noisy-observation example yields arbitrarily small observed correlation even with r close to one, showing why the relative reconstruction estimate is necessary. These are diagnostic models, not Wilson integrals. The emitted test module is replayed with its actual imported mathematical dependencies in JS. Analytic arguments require independent review.

Remaining: establish the actual uniform retained-window maximal correlation or a sufficient reference bound, including the boundary law and collective modes, at bounded physical time. No proof of this hypothesis at weak coupling. The earlier uniform strong-coupling gap remains unchanged. Nonperturbative scaling, uniform volume limits, continuum existence/nontriviality and reconstruction, and all compact simple groups remain open. No Millennium solution or novelty claim.

References: PROOF-17.md (conditional scale), PROOF-27.md (actual physical path), PROOF-34.md (relative variance), PROOF-35.md and PROOF-37.md (collective window approximation), PROOF-36.md and PROOF-37.md (exact induced component interactions and tails). The finite-window converse and relative density comparison are derived directly above.
