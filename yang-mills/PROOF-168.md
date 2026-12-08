# Stage 168 — exact energy-relative observability of staggered retained paths

Scope: actual finite spatial SU(2) Wilson theory at beta>0, stationary restored Euclidean path (Stages27,35,73), compatible spatial periods multiples of even b>=8 and >=2b. Use the UNCONDITIONED staggered raw-link elimination of Stage166 (not its all-good variant). Establish a volume- and beta-independent relative reconstruction inequality and quantitative equivalence between a retained-window maximal correlation and the FULL physical spectral radius at a prescribed time separation. This resolves the observability estimate for THIS retained fine-scale map, not the weak-coupling correlation estimate, the infrared entrance of a physical coarse map, or the continuum mass gap. Independent analytic review required.

## 1. Exact Markov blanket of the deleted variables

At time t select the positive x links with local y=2,4,...,b-2, local z even, and global x parity equal to t parity, as in Stage166. Write F_t for the deleted set. Retain all other spatial links and ALL temporal links. Across the infinite restored path the complete deleted set is plaquette independent: spatial independence is Stage165's geometry, and the same spatial edge is never deleted at two consecutive times. The geometry is invariant under t->-t and translation by two fine times. The observation is gauge equivariant and its finite windows inherit the original reflection identity; no Markov property of the retained process is assumed.

Use the actual restored stationary window with full endpoint slices at times -2 and +2. Let X_0 be the complete original central spatial slice. Let Z be the retained data on [-2,2], including temporal links inside that window. Let W be the FULL window data except the deleted links F_0 at the central slice. Conditional on W the central deleted coordinates have independent tilted Haar laws (Stage73) because no face contains two of them, and the stationary boundary vacuum factors are at the full endpoints. Their fields h_e are computed from the six incident plaquettes, all of whose other links are retained: spatial neighbors in the same slice are retained by spatial independence, and the opposite spatial edge in an adjacent temporal face is retained by staggering. Every temporal link is retained. The complete central-slice conditional law given W is therefore a function of Z alone (the retained central links are also in Z). For each bounded physical f on the complete spatial slice, its first and second conditional moments given W are Z-measurable. Since sigma(Z) is contained in sigma(W), the tower property yields the exact identities
    E[f(X_0)|Z]=E[f(X_0)|W],
    E[|f(X_0)|^2|Z]=E[|f(X_0)|^2|W].
No integration of a guessed boundary measure or assumption of global independence is needed. The endpoint vacuum factors may correlate the omitted endpoint fields with other variables, but cannot enter the conditional law of F_0 once W is fixed. These identities extend to L2 by truncation. For gauge-invariant f the conditional mean can be taken invariant under spacetime vertex gauges, since the observed sigma algebra is stable and the original law is invariant.

The full neighboring spatial slice X_1 is measurable in W. By conditional variance minimization, reversibility, and the actual physical Markov identity of Stage35,
    E Var(f(X_0)|Z)=E Var(f(X_0)|W)
                  <= E Var(f(X_0)|X_1)
                   = ||f||²-||P f||²
                   = <f,(I-P²)f>.                      (1)
This is the crucial new input: the actual Stage154 relative reconstruction condition holds with coefficient D=1 at blocked time step two fine time units and n=1 (the retained window [-2,2]). No beta, volume, block-size or rarity factor occurs. It controls arbitrary physical functions and all center sectors. It concerns a retained FINE spacetime path; the retained set still contains most of the fine degrees of freedom.

For a normalized state supported in the physical band H=-log(P)/a<=E, (1) gives E Var(f|Z)<=1-exp(-2aE)<=2aE. Here a is the physical fine time spacing, independently defined if used in a continuum sequence. The formula is an actual all-band statement, not an assumption that such a centered band exists.

## 2. Exact correlation comparison on the original physical Hilbert space

Set A=P² and write r=||A on centered physical states||. At finite spatial volume the transfer is positive compact selfadjoint with a simple vacuum; if there is nonzero centered spectrum its norm is attained by a centered normalized eigenvector f. For the zero norm case the upper below suffices. Use the stationary retained-window space W_+ of centered gauge-invariant L2 functions supported on fine times [0,4] (including temporal links inside), with the original retained parity pattern. To avoid a notation conflict with section1's full exterior W, call its conditional expectation map J_+ F=E[F|X_0]. It is a contraction from the ordinary path L2 norm to the physical stationary Hilbert norm. Let Theta be site reflection around time zero (temporal orientation reversed), and S the forward shift by TWO fine time units. Both respect the deterministic retained pattern. The original full-slice Markov splitting proves
    E[overline(Theta F) S^k G] = <J_+F,A^k J_+G>,  k>=1.
Indeed the reflected window is on [-4,0], the shifted window on [2k,2k+4]; their fine data belong to the respective original time halves separated by the gap. Conditional splitting on the COMPLETE fine spatial boundary slices is the one in Stage37/38/154. This is not a transfer constructed by treating the retained data as Markov.

Define q_k as the maximal correlation between these two retained windows on centered gauge-invariant functions of unit ordinary path L2 norm (equivalently the norm of J_+^* A^k J_+ on W_+, using positivity). Immediately
    0<=q_k<=r^k.                                        (2)
For the reverse use the centered normalized eigenvector Af=r f, d=1-r. Let G=E[f(X_0)|Z] of section1 and e=f(X_0)-G. Then ||e||²<=d and <f(X_0),e>=||e||². Shift G by two fine steps to F=S G on [0,4], with ||F||<=1. Stationarity gives
    Re <f,J_+ F> = Re E[overline(f(X_-2)) G]
                 >= r-d-sqrt(2(1-r)d)
                 >= 1-(7/2)d.
The first lower uses ||f(X_-2)-f(X_0)||²=2(1-r) and Cauchy-Schwarz, and the last uses sqrt(2)<3/2. Positivity of A^k and projection onto f now imply
    q_k >= r^k (1-(7/2)(1-r))_+²
        >= 1-(k+7)(1-r).                               (3)
For the first inequality use F itself as the window test if its norm is nonzero, rescaling to norm one can only improve its nonnegative quadratic form. If the overlap lower is not positive, use zero. For the second, use Bernoulli and (1-x)_+²>=1-2x. If the centered space is zero or its ratio is zero the lower is trivial.

There is an especially useful uniform absolute comparison, sharper for large separation:
    0<=r^k-q_k<=7 r^k(1-r)<=7/(k+1).                    (4)
The first inequality follows from (2), and the second from (3) and 1-(1-x)_+²<=2x for x>=0. For the last, (k+1)r^k<=sum_(j=0)^k r^j and multiplication by (1-r) bounds the result by one. No spectral gap is used to obtain this error, and it is uniform in every spatial extent, beta and b. This controls the complete centered physical spectral radius, not just spectral weight of a finite collection of loops. The reflected/shifted retained window correlation is the remaining genuinely interacting quantity to bound.

## 3. Physical-scale consequence and sufficient criterion

Let a>0 be the fine temporal spacing, tau=2ak, and m_a=-log(r)/(2a) the full physical lattice gap (if r=0 interpret infinite gap). Equations (2)-(4) give
    q_k <= exp(-tau m_a) <= min(1,q_k+7/(k+1)).
In particular for positive q_k the logarithmic bracket is
    -log(min(1,q_k+7/(k+1)))/tau <= m_a <= -log(q_k)/tau.
The separate estimate from (3) gives the finite-k sufficient lower
    m_a >= (1-q_k)/[2a(k+7)].
All refer to the full physical operator, including the neutral sector. If a sequence a->0 admits k such that 2ak tends to a fixed positive finite tau, then the absolute comparison error in (4) tends to zero, uniformly in spatial volume and beta. Hence a uniform upper q_k<=q_*<1 at such a separation would suffice for the required positive physical gap; conversely a uniform positive physical gap implies a corresponding q_k upper by (2). In particular observability of these staggered retained windows introduces no further nonperturbative cutoff-dependent error at fixed physical time. This does not compute q_k or prove a uniform upper below one.

The retained law at finite even cyclic circumference has EXACTLY Stage166's unconditioned log density L, and its finite-window marginal converges at fixed spatial lattice and beta along even circumferences to the stationary retained path used here. This follows by the original finite-volume stationary trace limit followed by the coordinate projection, with finite continuous functions, then L2 density for the resulting stationary window norms. We do not interchange this time limit with a spatial or cutoff limit, or claim a uniform finite-circumference convergence rate. The actual correlation q_k in (2)-(4) is on the stationary path. The estimate does not concern the law obtained by conditioning ALL times good; its physical reflection and stationary limit were not established in Stage166.

## 4. What this closes and what remains

Stage154's relative posterior criterion is verified for the specific unconditioned staggered link elimination with time step 2 and a fixed window; it is NOT verified for its ordinary factor-b straight-path or nonlinear full-mean coarse observation maps. Since the retained fine spacetime action still has untouched Wilson terms, Stage167's exact Hessian identity does not supply a bound on q_k. Neither a Haar-small interaction norm nor a strong-coupling entrance at physical scales is proved. A new collective estimate on actual retained correlations at separation k of order 1/a is now necessary and sufficient for this route, together with independent scale setting and the separate continuum reconstruction requirements. No conclusion that all continuum gates are closed follows from the fine-scale observation estimate.

The proof avoids deterministic curvature arguments and any assumption on rarity of the classical backgrounds. The analytic input is the exact conditional law and full-path Hilbert space reflection identity from prior stages; the result is an all-function comparison rather than a numerical eigenvalue estimate. Next investigate actual uniform maximal correlation of the retained action (or another genuinely collective criterion), not additional local reconstruction constants. All six Stage153 continuum gates remain open globally. No weak-coupling uniform gap, continuum construction, all-group extension, novelty claim or formal proof verification. Independent analytic review required.

## 5. Implementation

continuum-staggered-observability.mjs checks finite staggered periodic geometry (including central Markov blanket, reflection and two-step shift), the exact rational scalar bounds (3)-(4), and the conditional mass budget. The program uses a supplied q_k; it does not evaluate the actual Wilson correlation or the physical spectrum. The b=4,6 diagnostic grids test the same pattern geometrically, outside the b>=8 exclusion regime; the analytic result uses b>=8. No independent proof validation is claimed.
