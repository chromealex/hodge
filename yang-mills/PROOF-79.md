# Stage 79 — local endpoint prediction without a global physical gap

Scope: actual finite periodic SU(2) Wilson theory, stationary restored Euclidean path of Stage 35 and full physical orbit bridge of Stage 78, beta>0 (beta=0 algebraic limit). Conditional prediction bounds on arbitrary fixed sets of eliminated column components, and a quantitative transfer to the true stationary additive slab energy. No actual uniform collective retained-window coercivity or weak-coupling mass gap. UV assertions conditional on Stage17. Independent mathematical review required.

## 1. Local endpoint-to-interior conditional maximal correlation

Use the stationary restored finite window [t,t+m+1], m>=1. Fix a specified set F of eliminated spatial columns as in Stage37, retain all other spatial links over this window and all temporal links within it, denoted Z_t. Let D_t be all the eliminated spatial endpoint fields at t,t+m+1. Conditional on Z_t,D_t the actual law of the eliminated interior factors over the original plaquette-conflict components C. Each component of s_C links has one-dimensional temporal bonds with log cross-odds diameter <=4 beta s_C, and arbitrary positive one-site weights. Vacuum boundary factors are fixed by these conditions. The law of D_t given Z_t can be arbitrarily correlated, including across components; we do not replace it by a product.

For an invariant physical slice observable f depending on retained spatial links and on a specified subset of the eliminated components (it can depend on all of F), let b=sum s_C over those touched components and s=max s_C, or any larger valid component-size upper. Untouched eliminated components can be integrated out once endpoints and Z_t are fixed. At interior time t+i, i=1,...,m, changing a left endpoint changes the incoming message log-ratio oscillation by at most 4 beta s_C tanh(beta s_C)^(i-1); changing the right endpoint costs at most 4 beta s_C tanh(beta s_C)^(m-i). These are the exact projective contraction estimates of Stages34–39 and 72, applied over the two possibly unequal buffers. Thus the log cross-odds diameter between D_t and the touched interior coordinates conditional on Z_t is at most
    4 beta sum_C s_C [theta_C^(i-1)+theta_C^(m-i)],
    theta_C=tanh(beta s_C).
To see this for arbitrary correlated D_t law, the conditional joint density is its endpoint marginal times the product of the conditional core densities of touched components; in the joint cross ratio the endpoint marginal cancels, including all correlations. The per-component log-ratio oscillations add. Stage34's maximal-correlation lemma applies relative to the endpoint probability and product Haar at the interior, yielding conditional correlation at most
    rho_i=min(1,beta b [theta^(i-1)+theta^(m-i)]), theta=tanh(beta s).
We use tanh(x)<=min(1,x) and bound each theta_C by theta; an unrounded stronger bound is tanh of the sum in the preceding display divided by 4. If b=0 or beta=0 the endpoint effect is exactly zero. The result remains valid for complex f and all square-integrable observables in the stated measurability class by the conditional L2 argument. Thus, writing f_i=f(V_(t+i)),
    ||E[f_i|Z_t,D_t]-E[f_i|Z_t]||_2^2
       <=rho_i^2 E Var(f_i|Z_t).
Gauge covariance of the retained sigma algebras and physical f follows as in Stage35. No global density lower, transfer gap or weak-field chart enters. This is a relative conditional variance bound, not an unconditional endpoint mixing assertion.

## 2. A summable local boundary budget

Use the elementary inequality min(1,x+y)<=min(1,x)+min(1,y) for x,y>=0. Let p=2^-k, k=ceil(2 beta s/log2_lower), so theta<=1-p by the bound in Stage35. Choose h=ceil(log2(max(1,beta b))) using the upward integer ceiling of beta b for the dyadic calculation. Then beta b<=2^h and theta^(h/p)<=exp(-h)<=2^-h. For one boundary the sum over distances j>=0 of min(1,beta b theta^j) is at most h/p+1/p: bound the first h/p terms by one and the tail by theta^j shifted by h/p, with amplitude at most one. For beta=0 the formula is interpreted separately as zero. Consequently
    S_m=sum_(i=1)^m rho_i <= min(m, 2(h+1)2^k)=S.
This upper grows only logarithmically in b at fixed s,beta and is independent of m after the cap ceases to be active. It is not a bound on the number of proposals or the cost of sampling Z_t. The implementation uses exact rational log2 enclosures and guarded symbolic exponents. The position-specific helper bounds theta^j <=2^-floor(j/2^k) and rounds tiny upper bounds outward; if the power is not materialized it uses the trivial upper.

## 3. Entire additive physical time sum and comparison to full slab energy

Let f be a centered physical slice function in the measurability class of section 1. Put F_M=sum_(j=1)^M f(V_j), G_t=sum_(i=1)^m 1_(1<=t+i<=M) f(V_(t+i)). Use the exact full stationary slab form q_m(F_M) of Stage78: the normalized sum over all translated slabs of expected conditional variance of F_M given its exterior (including all full endpoint spatial fields, integrating both boundary temporal bonds). By Stage78's full physical orbit bridge its value equals (1/m)sum_t E Var(G_t|full boundary spatial slices). Define
    R_m,M(f)=(1/m)sum_t E Var(G_t|Z_t),
    R_m,M^D(f)=(1/m)sum_t E Var(G_t|Z_t,D_t).
Here the variables Z_t are as in section1 and include retained interior temporal data, not the full original exterior. The pair (Z_t,D_t) contains both full spatial endpoints. Therefore q_m(F_M)>=R_m,M^D(f), by monotonicity of expected conditional variance under additional conditioning. This uses the physical bridge equality, not a nesting of the entire exterior sigma algebra and (Z_t,D_t).

The law of total variance gives the exact nonnegative difference R-R^D as (1/m) times the sum of squared endpoint prediction changes of G_t. By section1 and triangle inequality, that change in norm is at most sum_i rho_i 1_(1<=t+i<=M) sqrt(E Var(f_i|Z_t)). By weighted Cauchy-Schwarz its square is <=S_m sum_i rho_i 1_(1<=t+i<=M) E Var(f_i|Z_t). Bound each expected conditional variance by ||f||_2^2, then sum over t (every interior position occurs exactly M times). This yields
    0<=R_m,M-R_m,M^D <= (M S^2/m)||f||_2^2,
    q_m(F_M)>= R_m,M(f) - (M S^2/m)||f||_2^2.
The first weighted inequality can instead be used with actual conditional variances if known. This is a volume-independent endpoint error bound at fixed b,s, with no global spectral gap input. It applies to all M, including partial slabs at the ends of the sum, without additional boundary counting.

It is important that R is still an integral against the ACTUAL retained-window marginal and contains the residual conditional variance after revealing Z_t. We have not proved any positive lower bound for R relative to Var(F_M). If f is a function only of retained spatial variables, R=0 identically. Thus this comparison cannot be applied as a lower for all physical states without another collective estimate.

## 4. Physical low-energy normalization and conditional UV scaling

For a centered unit vector in the actual physical band H=-log(P)/a <=E, E>0, the positive transfer has spectral support r>=exp(-aE). At fixed lattice the spectral theorem gives
    Var(F_M)/M -> int (1+r)/(1-r) d spectral measure >= 1/(aE).
For this limit one may use monotone convergence of the positive finite-M scalar susceptibility expressions; at finite volume the centered gap is positive, but no quantitative global gap is needed in the inequality. The lower follows from 1-exp(-aE)<=aE. If there is no centered vector in the band, the assertion is vacuous. It follows
    limsup_(M->infinity) (R-R^D)/Var(F_M) <= min(1,aE S^2/m).
The cap by one holds because R<=T_m,M<=Var(F_M) by positivity and the taper identity of Stage78. In particular if liminf R/Var(F_M)>=g for such a vector, liminf q_m/Var(F_M)>=max(0,g-aE S^2/m). A uniform g over the relevant centered physical spectrum is a substantive MISSING estimate, not inferred from the endpoint budget. This is a direct normalization by physical band energy rather than by a previously known global lower on the gap.

Along the unproved Stage17 H_UV, a comparable to beta^(51/121) exp(-s_UV beta), s_UV=3pi^2/11, choose m with m a bounded below by T>0, and fixed bounded E. For b satisfying log(1+b)=O(beta) the local budget grows at most a polynomial in beta times exp(2 beta s), before outward log rounding. Thus aE S^2/m <=(E/T)(a S)^2 tends to zero if s_UV>2s. In particular s=1 works, even for an extensive independent color at fixed physical spatial volume. The code checks a conservative rounded slope 2s log2_upper/log2_lower against the elementary lower 27/11<s_UV from pi>3. It does not certify s>=2 with this bound. This establishes that the local endpoint prediction error is not itself the obstruction for a SINGLE independent color at bounded physical energy under H_UV. It gives no statement about the collective retained-window variance, about many overlapping elimination stages, or about a proven UV trajectory.

## 5. Remaining obstruction and diagnostics

An exact product of an independently refreshed hidden coordinate and a slow retained binary chain with ratio r in [0,1) has zero conditional endpoint error for the hidden group, and R=0 for an observable depending only on the retained coordinate. Its full deficit 1-r may be arbitrarily small. This toy example shows that the new estimate is not a proof of collective coercivity. A valid next step must bound the collective retained contribution or use a decomposition controlling it, including center-odd states; proving local endpoint suppression more accurately alone is insufficient. Neither the actual physical mass gap at weak coupling nor continuum existence/nontriviality or scale has been established.

local-endpoint-prediction.mjs implements the relative conditional correlation sum, exact/symbolic local damping, band normalization, conditional retained-variance bridge and UV slope audit. Its finite rational diagnostic enumerates two inhomogeneous binary chains that are independent conditional on endpoints but whose endpoints have a deliberately correlated law; the observable is a product of the two centered-sign coordinates at each time. It checks the posterior variance for each position and the sum estimate. These are arithmetic and probability diagnostics, not actual Wilson correlation measurements or formal verification. No novelty claim.
Internal references: PROOF-17.md, PROOF-34.md–PROOF-39.md, PROOF-67.md, PROOF-72.md, PROOF-77.md–PROOF-78.md.
