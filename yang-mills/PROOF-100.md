# Stage 100 — energy-stable local polynomial sums and oscillation propagation

Scope: actual finite periodic untwisted four-dimensional SU(2) Wilson law mu with extents >=4, rate-one link heatbath H=sum_e Q_e, Q_e=I-E_e, stochastic semigroup P_t=exp(-tH), conflict graph adjacency A (links sharing a plaquette), maximum degree Delta<=18. The general estimates apply at beta>=0; inserting the actual Stage96 event tail requires its own beta/shape/entropy hypotheses. We extend Stage99 from a single bounded-support seed to arbitrary sums of uniformly local polynomial terms at one common evolution time. The number of terms and their coefficients may be arbitrary. No estimate for arbitrary low-energy spectral vectors, physical mass gap or continuum construction. Independent analytic review required.

## 1. The class and its intrinsic initial energy

Let F be real and continuous on the compact link configuration space. Write A_e^0 for the normalized Haar average of the e coordinate (not the interacting projection E_e). For each e set f_e=(I-A_e^0)F, M_e=||f_e||_infinity and m_e=osc_e(F)/2, where osc_e is the maximum range obtained by varying e with the other coordinates fixed. Always m_e<=M_e. Assume each f_e depends on at most b links including e, contained within graph distance R of e, and is a polynomial restriction of degree <=d separately in these links. Zero f_e imposes no support condition. The constants b>=1, R>=0 and d are independent of total volume. This intrinsic condition is satisfied by any finite sum of bounded-degree terms on supports of uniformly bounded graph diameter: the union of terms containing e lies in the fixed graph ball around e, and independent terms cancel from f_e. No coefficient bound is needed. In particular arbitrary linear combinations of traced loops of bounded length qualify: consecutive edges sharing a vertex can be joined in the conflict graph in at most two steps (if collinear, use a perpendicular incident edge), so their conflict diameter is bounded by twice the length. The degree of any link is bounded by that length. The polynomial condition is on the total sum after Haar centering.

Use the actual Stage97 one-link constant kappa=kappa_d(beta), with 0<kappa<=1. Applying its conditional variance argument to each f_e with at most b-1 other links gives

    E(F)=<F,H F>=sum_e ||Q_e F||_2^2
       >= (kappa^b/4) sum_e M_e^2
       >= (kappa^b/4) sum_e m_e^2.                    (1)

The first lower bound uses the marginal polynomial evaluation estimate for the actual Wilson measure, not a product approximation to that measure. This already controls cancellation at time zero since M_e is computed for the total sum F. The constants do not depend on the number of terms or links.

## 2. Canonical support decomposition with stable energy

The Haar averaging projections A_e^0 commute. For each subset T of all links define

    F_T = [prod_(i in T)(I-A_i^0)] [prod_(i notin T) A_i^0] F.

Then F=sum_T F_T exactly, F_empty constant, and each F_T depends only on T and is Haar-centered in every i in T. These identities follow from expanding the product of A_i^0+(I-A_i^0); uniqueness follows by applying the commuting projection for T. For e in T, F_T is obtained from f_e by averaging outside T and applying I-A_i^0 for i in T excluding e. Thus if f_e is independent of any i in T, F_T vanishes. Every nonzero T containing e is a subset of the chosen support S_e of f_e, has size <=b, diameter <=R, and there are at most 2^(b-1) such T per e. Since the operator norm of I-A_i^0 on sup norm is <=2, and averages are contractions,

    ||F_T||_infinity <= 2^(b-1) M_e   for each e in T.

The actual Wilson conditional variance of F_T is <=||F_T||_infinity^2 and vanishes outside T. Consequently

    sum_(nonempty T) E(F_T)
       <= sum_e sum_(T containing e) ||F_T||_infinity^2
       <= 2^(3(b-1)) sum_e M_e^2
       <= [4 * 2^(3(b-1))/kappa^b] E(F).             (2)

This is an actual energy-stable decomposition of the initial local-sum class, not an assumption of Wilson orthogonality of its terms. Each component is polynomial of the stated separate degree; for e in T it is obtained from polynomial f_e using the indicated averages and differences. Haar averages commute with vertex gauge transformations, because each link transforms by orthogonal left/right quaternion multiplication preserving Haar. Thus all components are globally gauge invariant if F is. The factor is conservative and depends on b,d,beta. We do not claim that arbitrary low-energy vectors admit such a decomposition with bounded b,R,d. Nor do we use (2) to simply sum estimates on evolved terms, since evolution can change cancellation.

## 3. Propagate the oscillation of the ENTIRE sum

For any real continuous U let m(U) be the vector of half-coordinate oscillations. An update E_i produces a function independent of i. For j!=i, compare two inputs differing only at j. In the conditional integral for E_i U, first compare the integrands using the same updated i coordinate and the same conditional probability; the difference is <=osc_j(U). Then compare the conditional probabilities of i, keeping the second integrand fixed. Both integrals lie in its i-coordinate range, so their difference is <=osc_i(U). The second difference is zero if j is not a conflict neighbor of i, because the one-link conditional density depends only on conflict neighbors. Hence componentwise

    m(E_i U)_i=0,
    m(E_i U)_j <= m(U)_j + A_(j i) m(U)_i  (j!=i).

Write B_i=I+(A-I)e_i e_i^T with standard coordinate vector e_i. All its entries are nonnegative: its i column is the i column of A, and the other columns are identity columns. Thus m(E_i U)<=B_i m(U) componentwise, and iteration over any ordered word preserves the bound. Half-oscillation is subadditive under positive weighted sums and continuous in sup norm. Averaging the exact Poisson word expansion of Stage98, with N links, yields

    m(P_t F) <= exp(-Nt) sum_(n>=0) t^n/n! (sum_i B_i)^n m(F)
              = exp(t(A-I)) m(F).

The equality is just the expansion of products summed over all ordered labels; the actual heatbath updates need not commute. The matrix exponential is entrywise nonnegative since A is nonnegative. Since A is symmetric with maximum row sum <=Delta, its Euclidean operator norm is <=Delta (e.g. bound its quadratic form by the row sum using 2|u_i u_j|<=u_i^2+u_j^2). Therefore

    sum_j m_j(P_t F)^2 <= exp(2(Delta-1)t) sum_j m_j(F)^2.    (3)

The -1 is real: the oscillation in the updated coordinate is removed. No assumption of small Dobrushin influence, independence of fields or weak coupling enters (3). It holds for arbitrary continuous F, and uses no decomposition into individual loops. This is the reason cancellation in F is controlled even after the time evolution.

## 4. Local second-moment bound for the initial sum

Since A_e^0 F is independent of e, Q_e F=Q_e f_e. The actual conditional integration in E_e adds at most the graph neighbors of e. Thus Q_e F depends only on B_r(e), r=max(1,R). For f outside that ball, Q_e F is independent of f and hence Q_f Q_e F=0. Orthogonality of Q_f then gives <Q_e F,Q_f F>=0. This is an exact vanishing of the cross form, not a probabilistic decorrelation assertion. For other pairs, use Cauchy-Schwarz. Let K be an upper bound on the maximum size of the graph ball B_r(e). Summing over the symmetric relation dist(e,f)<=r (including diagonal) and using 2ab<=a^2+b^2,

    ||HF||_2^2 <= K sum_e ||Q_e F||_2^2 = K E(F).        (4)

One can take K=min(4(2r+1)^4, 1+Delta sum_(j=0)^(r-1)(Delta-1)^j) when Delta>=1, and K=1 when Delta=0. The first is the lattice base-coordinate count, also an upper on the torus. The second follows from a shortest-path spanning tree count, allowing at most Delta-1 new neighbors after the first step. At Delta=1 the sum uses 0^0=1. K is independent of total volume.

If E(F)>0, apply the same energy-weighted spectral Jensen argument as Stage99 to (4). It gives

    E(P_t F) >= exp(-2 K t) E(F).                      (5)

For E(F)=0 the continuous F is constant: each conditional variance is zero, full support and strict positive conditionals imply independence of each coordinate, and continuity extends the identities everywhere. The target inequalities then hold trivially.

## 5. Relative exceptional-energy estimate for arbitrary local sums

For events D_j measurable off j with mu(D_j)<=p, conditional variance satisfies V_j(U)<=m_j(U)^2 pointwise (range bound). Combining (1), (3) and (5),

    sum_j E_mu[1_Dj V_j(P_t F)]
       <= p sum_j m_j(P_t F)^2
       <= [4 p exp(2(Delta-1+K)t)/kappa^b] E(P_t F).

The left side is also <=E(P_t F). Thus the relative coefficient is

    eta=min(1, 4 p exp(2(Delta-1+K)t)/kappa^b).         (6)

For unordered neighboring pairs with events D_ef off both e and f of probability <=p and nonnegative symmetric c_ef, define C=max_e sum_f c_ef. Apply the same range bound to each of the two variances, then collect each endpoint. The pair exceptional energy is bounded by C p sum_e m_e(P_t F)^2 and also by C E(P_t F). Therefore

    sum_(unordered {e,f}) c_ef E_mu[1_Def (V_e(P_t F)+V_f(P_t F))]
        <= C eta E(P_t F).

The actual Stage96 correction has the additional factor (1-rho_good). This extends Stage99 to arbitrary coefficients and numbers of terms on the given bounded-locality class. It is an estimate on a linear space of common-time evolved observables (P_t linear, and a common bound b for all e can be taken from the fixed-radius graph ball). Arbitrary separate evolution times are not covered by this argument. At time zero (6) also follows directly from Stage97.

For the actual Stage96 tail at fixed 0<delta<=2, assume its beta/shape conditions and B_ent=o(beta), and use Stage97 kappa_d(beta)>=c_d(1+6 beta)^(-(2d+3/2)). At fixed b,d,R, the ratio (6) tends to zero as beta grows for times 0<=t<=c beta whenever

    2(Delta-1+K)c < 7 delta/160.

This follows by taking logarithms of the unclipped bound: the rare-event exponent dominates the time exponent and O_(b,d)(log(1+beta)). There is no total-volume multiplier beyond the entropy assumption. The limiting statement is not a quantitative gap for all beta and volume. The time t is stochastic heatbath time, not Euclidean physical time.

## 6. Remaining spectral issue

Equations (2) and (6) are genuine energy-stability and exceptional-energy estimates without a global support-size factor, but only on the stated local-sum class. Bounded-degree, bounded-radius polynomials are not all of L2. Allowing their radius or degree to grow in a density argument can invalidate the small coefficient, and applying a spectral projection to a local sum can leave the class. In particular the existence of low-lying states approximately orthogonal to all bounded-locality observables has not been ruled out. The estimates at finite common t do not pass to t->infinity at fixed beta. No collective all-spectrum weak-coupling bound, local-gap threshold closure, physical scale or continuum construction is proved.

Next: characterize the energy complement of local observable spaces, or find a spectral inequality that controls this complement without exponentially growing beta/volume constants. A proof must address disconnected higher-order supports as well as local sums, and must not infer the physical gap from the stochastic heatbath spectrum.

## 7. Implementation

local-sum-energy.mjs computes exact rational conservative budgets (exp(u)<=2^ceil(2u) for u>=0), graph-ball counts, decomposition factors, relative correction and finite binary Haar/clock algebra diagnostics. The CLI connects the actual Stage97 kappa and Stage96 dyadic tail (conservatively capped in that implementation). The binary checks test the decomposition algebra only, not a replacement of SU(2) by binary spins. Tests do not simulate Wilson fields, diagonalize spectra or independently prove the analytic lemmas. No novelty or formal verification claim.
