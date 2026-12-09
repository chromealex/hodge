# BP-03 — natural-scale parallel angular refresh from temporal plaquette concentration

Baseline b78841015b78e338a79caa6da524104035454156, 2026-12-09. Follow BP-03-PARALLEL-ANGULAR-MASK-REFRESH.md. Improve the previous worst-case mask density on beta^(-1/2) angular cells by using the actual joint Wilson defect bounds, not an arbitrary endpoint prior. This transfers inherited reflection-positive estimates to the stationary raw temporal-gauge pair. It proves concentration of extensive mask counts at the natural fluctuation scale, but not a lower of the collective refresh form relative to physical variance.

## 1. Ground-state self-consistency and exact conditional mixture

In the notation of the preceding note let b(x)=exp[(beta/2) sum_(spatial p) Re U_p(x)], C the integral operator with kernel exp(beta sum_e x_e dot y_e), psi the positive normalized raw ground state (gauge invariant), and h=b psi. Then the ground-state equation is exactly
    lambda psi(y)=b(y) (C h)(y),
    lambda h(y)=b(y)^2 (C h)(y).
Also pi has density psi(y)^2=b(y)^2 (C h)(y)^2/lambda^2.

Condition on all spatial links but one e under normalized h Haar. Introduce a latent slice x from the integral C h. The conditional law of y_e given x and the remaining y links is tilted Haar with field norm <=5 beta: four spatial plaquettes containing e, each linear in the quaternion, and one temporal dot product. For pi introduce two latent slices from the squared integral, yielding norm <=6 beta. The conditional laws under h or pi alone are therefore mixtures of tilted Haar with these bounds, without an estimate of psi. The same argument for a set of spatial links no two of which share a plaquette gives a mixture of product tilted Haar laws, not an unconditioned product law. In particular for single-link modifications y,y' the log ratios of h and pi are bounded in absolute value by 5 beta |y_e-y'_e| and 6 beta |y_e-y'_e| respectively: use the linear spatial factors and the pointwise ratio bound inside each positive integral. These observations exclude arbitrary prior weights with unbounded single-link log jumps at fixed beta, but are local regularity, not a collective gap or uniqueness statement. They do not turn the masked refresh into an independent-coordinate pi refresh.

## 2. Temporal plaquette estimates on the actual stationary pair

Use beta>=8 and periodic spatial extents L_i divisible by four. Take the temporal extent T through multiples of four to infinity at FIXED beta and spatial lattice. Inherit the mixed-threshold estimate of PROOF-53.md section 1 for the original unfixed four-dimensional Wilson measure with these extents:
    Pr(e_p>=u_p for every p in A)
      <= exp[-(7/32) sum_(p in A) (beta u_p-768 B_T/7)_+],
    B_T=1+(6+2/V)log 2+(1/4) sum_(mu=0..3) (1/L_mu) log(beta/8),
where e_p=1-Re U_p, L_0=T and V=T prod_i L_i. For thresholds >2 the event is empty. This is an inherited chessboard/partition estimate, not a conditional defect bound. We extend its stationary-slice use to one entire temporal strip as follows.

For any bounded measurable function F of the vector of mixed-plaquette traces in a single time step, its insertion into the full periodic Wilson path integral is represented by a physical slice-to-slice insertion kernel K_F: integrate the temporal link variables in that step, include the spatial half-weights at both ends, and multiply by F. The remaining steps use the usual physical transfer K. The trace expectation is Tr(K_F K^(T-1))/Tr(K^T). The bound |K_F(x,y)|<=||F||_infty K(x,y) makes K_F a bounded Hilbert-Schmidt operator. At fixed cutoff the normalized physical transfer powers converge in trace norm to the unique vacuum projection (positive compact physical transfer; use the known finite-cutoff trace convergence from PROOF-27.md and PROOF-53.md). Hence the limit is <psi,K_F psi>/lambda. No estimate uniform in T or spatial extent is required for taking this first limit.

To identify this scalar with the raw pair, use the temporal gauge change of variables on this SINGLE step: for temporal links g_v from the earlier vertices to the later vertices, replace each later spatial link by the transported link g_v y_e g_w^(-1) (orientation chosen consistently). Product Haar, spatial plaquette traces, and the invariant ground-state function are unchanged. Each mixed-plaquette real trace becomes x_e dot y_e in these transported coordinates; temporal Haar integration then contributes one. Thus the scalar is the expectation of F((x_e dot y_e)_e) under the exact raw pair
    J(dx,dy)=const h(x)h(y) exp(beta sum_e x_e dot y_e) dx dy.
This does NOT fix temporal gauge globally in the cyclic volume or discard the temporal holonomy. It is an identification of a single-step insertion after taking the ground-state scalar. The argument applies to bounded indicators, so for any deterministic set S of distinct spatial links and thresholds t_e>=0,
    Pr_J(beta (1-X_e dot Y_e)>=t_e for all e in S)
       <= exp[-(7/32) sum_e (t_e-768 B_infty/7)_+],    (1)
    B_infty=1+6 log 2+(1/4) sum_i (1/L_i) log(beta/8).
One can first take the finite-T limit of the displayed bound with the spatial volume and beta fixed. This is a joint orthant bound, not independence of the temporal defects.

For the uniform conclusions below assume B_infty<=B0 for a common finite constant B0. This holds, for example, on spatial cubes with side tending to infinity and beta=O(log L_i) when all sides are comparable. It is not asserted on every conceivable weak-coupling/spatial-volume trajectory.

## 3. Refined mask estimate on natural-scale cells

Use the positive angular-cell splitting from the preceding note, on each link:
    q_e(x,y)=Pr(M_e=1|x,y)
       = inf_(v in cell(y_e)) exp[beta x_e dot(v-y_e)].
For any unit quaternions x,y,v,
    x dot(y-v)=(x-y) dot(y-v)+|y-v|^2/2
                <= |x-y| |y-v|+|y-v|^2/2.
A cell of chord diameter d therefore satisfies the exact pointwise improvement
    q_e(x,y)>=exp[-beta(d |x_e-y_e|+d^2/2)].           (2)
Unlike the worst-case exponent beta d, the first term now involves the actual temporal plaquette defect, since |x_e-y_e|^2=2(1-x_e dot y_e).

Fix a deterministic nonempty S of m spatial links. Define
    R0=768 B0/7+(128/7)(log 2+1),
    c0=1/(sqrt(2 R0)+1),   d=c0/sqrt(beta).
Call e bad when beta (1-X_e dot Y_e)>R0. By (1) any given subset of at least ceil(m/4) links is entirely bad with probability <=exp[-(7/32)(R0-768 B0/7) ceil(m/4)]. A union bound over at most 2^m subsets gives
    Pr_J(number of bad links in S >= m/4) <= exp(-m).
On the complementary event more than 3m/4 links satisfy |X_e-Y_e|<=sqrt(2 R0/beta). For each such link (2) gives
    q_e>=exp[-c0 sqrt(2 R0)-c0^2/2] >= exp(-1),
because c0 sqrt(2 R0)+c0^2/2<=1. Conditional on X,Y the masks are independent, by the exact positive splitting. On the good set the count of erased links among the good links stochastically dominates a binomial with at least 3m/4 trials and success probability exp(-1) (integer rounding by taking the actual number of good links). The multiplicative Chernoff inequality for half the mean gives the unconditional bound
    Pr(|M intersect S| < (3/(8 e)) m)
       <= exp(-m)+exp[-3m/(32 e)].                    (3)
Here e in the denominators is Euler's number. This estimate holds on arbitrary deterministic link subsets, not only the entire spatial slice; no independence across subsets is inferred. It gives a positive fraction at the natural beta^(-1/2) scale, with a possibly very conservative but cutoff-independent c0. For B0=6, c0 is approximately .02623; this is not a claim that full diameter beta^(-1/2) gives the same constants. At beta>=8 the chosen cell diameter is less than two. If the threshold R0/beta exceeds 2 the bad event is empty, which only helps.

The density result (3) and the bounded form comparison from the preceding note hold for the same actual augmented pair:
    D(f)>=(1/2) A(f)>=(1/2) R_mask(f),
    R_mask(f)=E Var(f(Y)|cell labels, M, Y_active).
In the first inequality we use the nonnegative spectrum of the physical transfer. The conditional refresh on erased links uses h, not pi, with the cell labels fixed. Nothing in (3) establishes a lower of R_mask proportional to Var_pi(f). For example a function of the labels has zero R_mask for a fixed deterministic partition, whether or not many links are erased; if seeking physical observables this obstruction must be tested within the invariant subspace rather than assuming an arbitrary label function is physical. Averaging over shifted partitions is permitted at the form level, but no coercivity estimate of that average is proved. Also (3) is a probability under J and the auxiliary mask, not a relative energy bound for functions concentrated on atypical observations.

## 4. Decision and limits

This improves the previous mask-density estimate exp(-sqrt(beta)) at natural scale to a concentrated positive fraction, for the actual Wilson pair and under the stated B0 hypothesis. The ground-state equation also supplies exact local conditional mixtures without solving for the ground-state function. Neither the concentration estimate nor the mixture contains an independent mechanism controlling physical infrared variance. The geometric dot-product estimate also applies to unit-circle temporal factors, so a mechanism that only uses (2) and analogous local concentration would not distinguish the massless Abelian control. Do not iterate mask-count estimates as progress on the mass gap. Next acceptance target must bound the conditional variance captured by the actual collective refresh on long-wave physical modes (or exhibit a Wilson-specific obstruction), rather than improve its density. No BP-03 completion, historical continuum gate closure or Yang-Mills mass gap.

Prior art: the underlying positive splitting is the classical Edwards-Sokal auxiliary-variable idea, as cited in BP-03-PARALLEL-ANGULAR-MASK-REFRESH.md. The Wilson joint defect estimate is inherited from PROOF-53.md, based on the earlier reflection-positive tile and partition estimates, whose independent correctness review remains open. The single-step insertion/ground-state limit uses the standard physical Wilson transfer construction. Chernoff and the elementary quaternion identity are standard. Candidate technical increment is the temporal-strip application of the inherited joint estimate combined with (2) to obtain the concentrated natural-scale mask density (3), together with the explicit conditional-mixture check. No independent novelty certification or exhaustive literature audit was undertaken in this stage.

Diagnostics: 2048 deterministic quaternion triples checked the dot-product identity and its upper bound, maximum absolute identity error 9.99e-16; six scalar constant checks at B0=1,5,6,8,12,30 verified the threshold and cell-radius inequalities. These are algebra and constant checks, not Wilson simulations or validation of the inherited chessboard estimates. No executable files changed or full repository suite run. Archive the candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
