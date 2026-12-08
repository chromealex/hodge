# Stage 80 — conditional temporal variance upper and collective posterior obstruction

Scope: actual finite periodic SU(2) Wilson theory, stationary restored Euclidean path (Stage35), fixed deleted spatial columns with bounded conflict components (Stage37), and true physical stationary slab form (Stages78–79). This stage is a negative audit of a proposed local-to-collective strategy, with an exact decomposition of the missing energy. No actual scale-uniform weak-coupling mass gap or continuum construction. Independent mathematical review required.

## 1. Conditional time correlations with both endpoints fixed

Use the notation of Stage79: on [t,t+m+1] retain all temporal links and all spatial columns outside F, denoted Z_t; D_t contains the omitted endpoint fields. Conditional on W_t=(Z_t,D_t), all interior original conflict components factor as in Stage37. A component C with s_C links has a positive inhomogeneous Markov chain law with arbitrary site weights and bond log cross-odds <=4 beta s_C. For its adjacent interior variables, integrating everything else produces the original bond times positive one-variable messages. The Stage34 maximal-correlation estimate therefore applies to the actual conditional adjacent pair, with norm <=theta_C=tanh(beta s_C), independent of the exterior and endpoint values. Composition of conditional expectations along this inhomogeneous Markov chain gives maximal correlation <=theta_C^(j-i) between distinct interior times i<j. This uses contraction on the appropriate centered marginal L2 at each time, not stationarity of the conditional chain. For the product of components at fixed W_t, tensorization of conditional expectation on the centered product spaces gives <=theta^(j-i), theta=tanh(beta s), where s bounds the largest touched component. Untouched components integrate out. This is valid for arbitrary functions of the touched variables, not just sums of single-coordinate functions. We do NOT tensorize after averaging correlated endpoints.

For a centered physical slice function f of the touched components and retained spatial variables, define f_i=f(V_(t+i)) and v_(t,i)=E Var(f_i|W_t). At each fixed W_t subtract its conditional mean at each position. The preceding correlation bound gives
    |Cov(f_i,f_j|W_t)| <= theta^|i-j| sqrt(Var(f_i|W_t) Var(f_j|W_t)).
The diagonal case holds by equality, with theta^0=1 even at beta=0. Average the bound using Cauchy-Schwarz, then apply 2 sqrt(v_i v_j)<=v_i+v_j to the double sum over any subset I of interior positions. The conditional additive variance satisfies
    E Var(sum_(i in I) f_i | W_t) <= K_m sum_(i in I) v_(t,i),
    K_m=min(m,(1+theta)/(1-theta))=min(m,exp(2 beta s)).
This is an UPPER bound, not a local coercivity lower. It uses no global spectral gap, spatial density minorization, or small-field approximation.

## 2. A stronger energy-relative upper and finite-time sum

For each interior i when m>=2 choose an adjacent interior j. The conditional covariance bound implies
    Var(f_i-f_j|W_t)>=(1-theta)[Var(f_i|W_t)+Var(f_j|W_t)].
On averaging, the expected conditional variance of the difference is at most its unconditional squared norm, which by physical stationarity and reversibility is 2 <f,(I-P) f>. Thus v_(t,i)<=2 q_L(f)/(1-theta) for L=I-P. For m=1 the adjacent full endpoint is fixed by W_t, so directly v_(t,1)<=E|f_1-f_0|^2=2q_L(f). In fact this sharper endpoint estimate also holds for i=1,m. Trivially v_(t,i)<=||f||^2. None of these estimates assumes a physical spectral lower.

For F_M=sum_(j=1)^M f(V_j) and G_t=sum_(i=1)^m 1_(1<=t+i<=M) f_i, let R and R^D be the Stage79 sums of conditional variances given Z_t and W_t, normalized by 1/m. Each position i belongs to exactly M translated partial/full blocks, including the ends of the sum. Summing section1 therefore proves
    R^D <= M K_m min(||f||^2, 2 q_L(f)/(1-theta)),
with coefficient 2 for the energy term when m=1. Also R^D<=R. Stage79's boundary estimate gives
    0<=R-R^D <= M S^2 ||f||^2/m,
    S<=min(m,2(h+1)2^k), k=ceil(2 beta s/log2_lower).
One may cap R by M m||f||^2 from the unconditional block sum and Cauchy-Schwarz. The implementation uses K_m<=min(m,2^k) and 1/(1-theta)<=2^k, with symbolic guards; if k is too large to materialize it keeps the trivial row cap and omits the energy refinement. If no eliminated variable is touched both forms vanish. These estimates are valid simultaneously for all centered f in the stated measurability class at every finite volume.

## 3. Physical band audit: the sum of local color variances cannot supply a constant fraction on a surviving low band

At fixed lattice let f be a centered unit vector in the physical band -log(P)/a<=E (E>0), so q_L(f)<=aE. By the spectral theorem Var(F_M)/M converges to the physical susceptibility, at least 1/(aE), as in Stage79. Divide the preceding bounds by Var(F_M) and take limsup at fixed lattice:
    R^D/Var(F_M) <= min(1,aE K_m, 2(aE)^2 K_m/(1-theta)),
    R/Var(F_M) <= min(1, R^D ratio upper + aE S^2/m).
The m=1 improvement carries over. Along the UNPROVED Stage17 H_UV, with s=1, bounded E and a proportional up to powers to exp[-(3pi^2/11) beta], a exp(2 beta) tends to zero. The first fixed-endpoint upper tends to zero irrespective of b or spatial volume, and the energy-relative upper is of order (aE exp(2 beta))^2. For m a bounded below by T>0 and log(1+b)=O(beta), Stage79 shows the free-endpoint upper also tends to zero. The rounded dyadic slope can be checked by Stage79's uvAudit. If such a centered band vector does not exist the statement is vacuous. This is NOT a proof of absence of the band.

In particular for a finite set of independent spatial colors, or nonnegative weighted combinations of such forms with uniformly bounded total weight and uniform small upper, their conditional local variance fraction tends to zero on any surviving bounded-energy centered band. It cannot be justified as a uniformly positive fraction by merely improving the local integration error. Proving a positive lower on that fraction would itself exclude such a band. The statement concerns these specific conditional path forms, not all possible heatbath generators or a disproof of a uniform physical gap. For the free-endpoint claim in growing boxes the stated logarithmic b bound is essential; the fixed-endpoint bound has no such restriction.

## 4. Exact collective posterior decomposition

Let Y_t consist of both full endpoint spatial slices. Since Y_t is measurable in W_t, the law of total variance gives
    E Var(G_t|Y_t)
      = E Var(G_t|W_t) + E Var(E[G_t|W_t]|Y_t).
By the exact full physical orbit bridge of Stage78, the left side is precisely the true slab variance contribution, even when full exterior includes additional temporal data outside the slab. Consequently
    q_m(F_M)=R^D+C_m,M,
    C_m,M=(1/m)sum_t E Var(E[G_t|W_t]|Y_t).
Both terms are nonnegative. This is an exact identity under the actual stationary law, not a factorized approximation of the retained environment. Thus a true slab ratio lower g would necessarily imply a collective posterior ratio lower max(0,g-epsilon_hidden) in the band, with epsilon_hidden the section3 upper. Conversely a lower on C alone suffices for the true slab lower. Since the local term vanishes under the conditional scaling, the existence of a constant-order low-band slab lower is asymptotically equivalent to such a lower for C (with the stated order of limits). The collective form requires integrating the retained environment conditional on the endpoints, with the exact nonlocal induced action. No lower on it is obtained from the local conditional factorization. It can contain all the missing low-energy spectral information.

For example, take independent stationary positive binary Markov chains for a hidden coordinate and a retained coordinate, and f the sum of their centered signs. Condition on the entire retained slab and the hidden endpoints. The hidden fixed-endpoint energy is exactly the hidden chain's slab energy; C is exactly the retained chain's slab energy. For an observable depending only on the retained coordinate R and R^D are zero while C=q_m, and the retained spectral deficit can be arbitrarily small. This is not a Wilson counterexample, but proves the logical limitation of the local-only argument. A proof of collective coercivity must address this term, rather than relabel a conditional residual as a full-space lower.

## 5. Audit and direction

The previous stages' local endpoint integration, Schur reduction and time-slab criteria remain conditional on missing collective estimates. Stage80 gives an explicit upper that rules out treating the sum of the presently controlled local conditional variances as a ready-made positive collective lower in a bounded-energy scaling band. The next mathematical target is the actual retained-posterior form C or a different independent long-distance estimate, including center sectors and nonperturbative physical scale. Repeating finite rational diagnostics cannot establish this missing inequality. No continuum existence/nontriviality, actual UV running or uniform weak-coupling physical gap. No external novelty or formal verification claim.

The module implements exact rational local energy and norm coefficients, band and collective budget, finite weighted-family comparison, fixed-endpoint two-chain covariance diagnostic and independent product-chain exact variance decomposition. The binary examples are diagnostics, not actual Wilson spectral data.
Internal references: PROOF-17.md, PROOF-34.md–PROOF-35.md, PROOF-37.md, PROOF-73.md–PROOF-79.md.
