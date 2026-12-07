# Stage 32 — collective repair and overlapping return-chain gluing

Scope: pure SU(2) finite periodic spatial torus and the actual positive reversible physical ground-state Markov kernel P of Stage 27, or any of its exact time powers. New unconditional collective repair and relative killed-sector estimates; new conditional return-chain gluing. No claim of a uniform weak-coupling gap, continuum construction, novelty or formal verification.

## 1. Conditional repairs imply a binomial lower comparison

For the full-field stationary ground-state Markov transition, Stage 31 shows that the conditional log density of an output link, with all other output links and the input U fixed, has oscillation <=12 beta relative to Haar. For a spatial plaquette, fix its other three links; its holonomy is a translated copy of the remaining pivot link or its inverse. Its chord cap of radius 0<delta<=1 has reference probability >=delta^3/8 by Stage 18. Consequently the conditional repair probability is >=epsilon_0=exp(-12 beta) delta^3/8, uniformly in the surrounding graph. We use its Stage 31 lower epsilon=2^(-k), k=ceil(24 beta)+3 ceil(log2(1/delta))+3.

Select m distinct spatial faces with a private pivot link each: no other selected plaquette uses that pivot. Link-disjoint faces suffice. Let I_i be the output indicator of a good face (chord strictly below delta), X=sum I_i. Given any previous indicator values, those events are measurable with respect to the output variables other than pivot i. The tower property and the uniform conditional lower imply
    Pr(I_i=1 | input U, I_1,...,I_(i-1)) >= epsilon.
Realize the indicators sequentially on independent uniform [0,1] variables using their conditional success probabilities (assign any admissible probability on null histories). Thresholding the same uniforms at epsilon gives independent Bernoulli(epsilon) variables dominated by the realized indicators. Hence X stochastically dominates Bin(m,epsilon). For every integer threshold 1<=ell<=m,
    Pr(X<ell|U) <= sum_(j=0)^(ell-1) choose(m,j) epsilon^j (1-epsilon)^(m-j).
The same proof uses epsilon_0 if desired. Neither the output links nor plaquette events are assumed independent. The event is gauge invariant, so the estimate passes to every orbit input in the actual physical kernel, as in Stage 27, and to P^B for every integer B>=1 by applying it to the last transition. This is not a statement that successive physical time slices are independent.

Set theta=epsilon/2 and ell=ceil(m theta); X<ell iff X<m theta, including integral endpoints. By sequential conditioning E[2^-X|U]<=(1-epsilon/2)^m. Markov's inequality and log 2<=3/4 yield
    Pr(X<m epsilon/2|U)
      <= 2^(m epsilon/2)(1-epsilon/2)^m
      <= exp[-(1-log 2)m epsilon/2] <= exp[-m epsilon/8].
If ell=1 the sharper bound is Pr(X=0|U)<=(1-epsilon)^m<=exp(-m epsilon).
Also E X>=m epsilon and X<=m imply Pr(X>=ell|U)>=epsilon/2 by E X<=m epsilon/2 + m Pr(X>=ell|U). If ell=1 any single indicator gives the lower epsilon. These provide positive fallback escape bounds even when the Chernoff estimate is weak.

The code uses guarded shifts to compute ell=ceil(m/2^(k+1)) and failure exponent floor(m/2^(k+3)), or floor(m/2^k) if ell=1, since exp(-x)<=2^-floor(x). An exact binomial sum is used when within a bounded arithmetic budget. Huge exponents are symbolic; finite precision probabilities are rounded UP, not to zero. A positive symbolic lower 2^-k or 2^(-k-1) on escape remains available even if it cannot be materialized. In particular m>=2^(k+3) is sufficient for a failure bound <=1/2. At large beta this required count is huge and the good fraction theta can be very small; we do not claim almost all output faces are good for arbitrary input.

## 2. Relative killed norm and spectral-band mass

Define G_theta={X>=ell}, E_theta={X<ell}. Let u be any uniform upper on P^B(y,E_theta) from section 1. The symmetric sub-Markov Schur bound of Stage 31 gives
    ||1_E P^B 1_E||<=u.
This controls the entire exceptional L2 sector, not just its stationary probability. Since P^B is positive, spectral calculus gives P^B>=r F_r with F_r=1_[r,1](P^B), 0<r<=1. Thus every normalized vector psi in its range has
    ||1_E psi||^2 <= ||1_E F_r||^2=||1_E F_r 1_E||<=min(1,u/r).
This controls arbitrary band superpositions and mixed states, without discarding configurations. It does NOT control the spectral gap within G_theta.

For an explicit regular packing use faces in directions 0,1 with bases (2i,2j,z), 0<=i<floor(L0/2), 0<=j<floor(L1/2), all z. These 2-by-2 vertex squares share no links even on the periodic seam for odd extents. Their number is m=floor(L0/2) floor(L1/2) L2. For any specified list of n distinct spatial faces the greedy packing selects >=ceil(n/13) link-disjoint faces: each selected face has <=12 other neighbors sharing a link since each edge occurs in four spatial plaquettes. Each greedy step removes at most 13 candidate faces including itself. The estimate includes periodic extent two and counting distinct edges. Canonical periodic face/link identifiers use BigInt coordinates.

## 3. Stationary rarity is different from uniform exit

Assume Stage 31 stationaryRare hypotheses inherited from Stage 19: beta>=8 and spatial extents divisible by four; take temporal circumference to infinity through multiples of four, at fixed spatial volume, with reference N0 divisible by four. Let R be its reference rate: the stationary probability that a fixed set of j distinct spatial plaquettes are all bad is <=exp[-R ceil(j/4)]. For the regular packing E_theta implies at least j=m-ell+1 bad selected faces. Union bound gives
    mu(E_theta)<=min(1,choose(m,j) exp[-R ceil(j/4)]).
Use choose(m,j)<=2^m and floor(R ceil(j/4))-m for a sufficient dyadic exponent (cap at zero). Also X<m epsilon/2<=m/2 implies more than half of the selected faces are bad. By expectation of their count, mu(E_theta)<=2 p_bad, with p_bad the one-face stationary upper from Stage 31. Take the smaller. Any two single-face good events have overlap >=1-2p_bad by union bound. The stationary count bound is not a row probability. At large beta it can be extremely strong when the actual uniform row estimate is vacuous except for a tiny symbolic local exit lower. This distinction is essential for relative spectral estimates.

## 4. Gluing overlapping good return chains

Let P be a positive reversible Markov contraction with stationary probability mu. In the Wilson application P can denote the exact B-step physical kernel. For finitely many sets G_i of positive mass, let w_i>0 sum to one. Assume each complement has killed compression norm below one and the actual good return chain J_i of Stage 31 has gap >=g_i>0, g_i<=1 (if G_i has full mass take J_i=P). Write V_i(f)=int_Gi |f-c_i|^2 dmu with c_i the mean on G_i. These variances are UNNORMALIZED. Stage 31's Schur energy identity yields E_P(f)>=E_Ji(f|Gi)>=g_i V_i(f), regardless of the exterior values. Average:
    sum_i w_i V_i(f)<= A E_P(f), A=sum_i w_i/g_i.
One may instead assume this aggregate variance inequality directly if independently proved. Set g_h=1/A. There is no factor equal to the number of sets. The calculator for individual gaps has g_h<=1.

Suppose pairwise stationary overlaps are >=o>0, including identical indices. Define coverage c(x)=sum_i w_i 1_Gi(x), G_theta={c>=theta}, 0<theta<=1, with positive mass, and c_bar=sum_i w_i c_i. Integrating |c_i-c_j|^2<=2(|f-c_i|^2+|f-c_j|^2) on the intersection gives |c_i-c_j|^2<=2(V_i+V_j)/o. Consequently
    sum_i w_i |c_i-c_bar|^2 = (1/2)sum_ij w_i w_j |c_i-c_j|^2
       <=(2/o)sum_i w_i V_i(f).
The coverage then yields
    theta int_Gtheta |f-c_bar|^2 dmu
       <= sum_i w_i int_Gi |f-c_bar|^2 dmu
       = sum_i w_i [V_i(f)+mu(G_i)|c_i-c_bar|^2]
       <= (1+2/o) sum_i w_i V_i(f).
Minimize over constants on G_theta and use the aggregate inequality:
    E_P(f)>= [theta g_h/(1+2/o)] V_Gtheta(f).
This holds for every full-space f even when individual G_i are not subsets of G_theta. If E_theta has strictly positive killed gap, extend u on G_theta harmonically to E_theta (Stage 31). The resulting energy equals the actual collective return energy E_Jtheta(u), and V_Gtheta is unchanged. Therefore the actual collective return chain has gap >=theta g_h/(1+2/o). If G_theta has full mass apply the inequality directly to P.

A second bound is possible when theta>1/2. For x,y in G_theta the sum of weights for which both belong to G_i is >=2theta-1. From the pair variance identity,
    sum_i w_i V_i(f)
     = (1/2) int int sum_i [w_i 1_Gi(x)1_Gi(y)/mu(G_i)] |f(x)-f(y)|^2 dmu(x)dmu(y)
     >=(2theta-1) mu(G_theta) V_Gtheta(f).
Use mu(G_i)<=1. Thus the collective return gap is >=g_h times the maximum of theta/(1+2/o) and (2theta-1)_+ mu(G_theta). A lower mass bound suffices. The pair estimate works without the overlap assumption when theta>1/2, but the combined calculator requires positive o.

For the regular packing use equal weights, G_i the individual good-face events, theta=epsilon/2. Section 1 proves positive killed gaps of their complements and E_theta; section 3 supplies o when p_bad<1/2. IF all actual good return gaps at the selected exact physical time step L=B a have a proven common lower g, then
    g_theta>= epsilon g/[2(1+2/o)].
Stage 31 with the collective relative exit eta_theta gives the conditional physical lower Delta>=g_theta eta_theta/(2 B a). The symbolic certificate uses the coefficient g/[4(1+2/o) B a] times 2^(-k-k_exit), where epsilon=2^-k and eta_theta>=2^-k_exit. If available, use the materialized exit or the sharper Stage 31 formula. The direct single-sector Stage 31 bound g epsilon/[(1+g) B a] is also reported: it may be stronger for the full gap under the same uniform individual-gap hypothesis. The point of gluing is to control the collective return operator and allow an aggregate variance estimate, not to claim an improved full gap under those same inputs. Existence of even one suitable volume-uniform individual good-return gap at weak coupling is not established.

## 5. Verification and limitations

Exact arithmetic, binomial sums and geometry checks have explicit implementation budgets. A finite history-dependent Bernoulli example checks the stochastic comparison without independence. Finite rational reversible Markov examples use Stage 31's PSD diagnostics to verify each supplied local return gap and killed bound, and then the collective trace gap and full-space inequality (or the full-space gap directly for full coverage). These examples are not computed Wilson transfer matrices. The analytic proofs require independent review; arithmetic tests do not constitute Lean verification. No new uniform strong-coupling endpoint or uniform weak-coupling gap, UV-to-IR entrance or continuum result. In particular no inferred small stationary probability may replace a relative killed norm. Further work must obtain an actual collective variance/return energy estimate and control its scale dependence along beta->infinity.

References: PROOF-17.md (scale targets), PROOF-19.md (joint bad faces), PROOF-25.md (spectral band method), PROOF-27.md (actual physical kernel), PROOF-31.md (relative local repair, stationary rare estimates and return-chain Schur energy).
