# Stage 99 — volume-independent local propagation and relative exceptional energy for evolved seeds

Scope: actual finite periodic untwisted four-dimensional SU(2) Wilson law mu with extents >=4, rate-one link heatbath H=sum_e Q_e, Q_e=I-E_e. Semigroup P_t=exp(-tH), t>=0 (stochastic update time, NOT physical time). The conflict graph joins links sharing a plaquette, max degree Delta<=18. The general propagation estimates hold at any beta>=0. For the actual Stage96 event tail assume beta>=8 and extents divisible by four. Relative exceptional-energy result is for the evolution of ONE bounded-support polynomial seed, not the full low-energy spectral band. Independent mathematical review required.

## 1. Exact dependency paths for Poisson words

Let a bounded real F depend only on a nonempty link set S of size s. Subtract the midpoint of its range and set M=osc(F)/2, so ||F||_infinity<=M. Constants do not affect any energy or oscillation below. If a function is independent of link e, E_e acts as the identity. Otherwise E_e may remove e and add its conflict neighbors to the dependency set, because the exact conditional law of e depends only on those neighbors. For an upper bound retain e as well. In a Poisson word applied to F, propagate an overestimated dependency set starting from S, expanding only when the update label belongs to that set. A label j can be reached only along a graph path starting in S, with update labels at successive path vertices (except the last) occurring in strictly increasing order in the application order. The semigroup expansion in Stage98 allows this order since the independent Poisson word has the same law when reversed.

Define p_j(t) as the probability of reaching j by this monotone overestimate. For a specified length-n graph walk (v_0,...,v_n), the expected number of ordered distinct update-index tuples with labels v_0,...,v_(n-1) is t^n/n!: conditional on the word length L it is binomial(L,n)/N^n, and L has Poisson mean Nt. This includes walks revisiting vertices, without requiring independent link configurations. Markov's inequality and the union bound give p_j <= the sum of t^n/n! over walks from S to j (include n=0). Summing over j and counting at most s Delta^n walks gives

    sum_j p_j <= s exp(Delta t),
    sum_{j:dist(j,S)>=r} p_j <= s sum_{n>=r} (Delta t)^n/n!.

All bounds remain valid for periodic wrap and are independent of total volume. They are for possible dependencies, not actual correlations.

Every word is a Markov contraction in sup norm. When j is not reached its output on F is independent of j, and otherwise its oscillation in j is at most 2M. Averaging over words yields

    osc_j(P_t F) <= 2M p_j.

Here osc_j is the supremum of the range when varying only j. The conditional variance of a real function on any probability law is at most one quarter of its squared range. Hence for V_j(U)=Var_mu(U|all links other than j),

    V_j(P_t F) <= M^2 p_j^2

pointwise in the exterior. No smoothing of an arbitrary global function has been proved by this argument.

## 2. Local-clock approximation including the energy norm

Let B_r be all links within graph distance r of S, r a nonnegative integer. Use the actual partial heatbath P_t^(r)=exp(-t sum_{e in B_r} Q_e), omitting updates outside B_r, not fixing their values or changing the Wilson conditional laws. Couple the full and partial words by replacing each outside update by identity. If the full overestimated dependency set never leaves B_r, the two word outputs are identical by induction, because each omitted label acts as the identity on the function present at that point. An exit needs a path prefix of length r+1, so its probability is at most

    u_r=min(1,s (Delta t)^(r+1)/(r+1)!).

The resulting U_r=P_t^(r) F depends only on B_(r+1), the one-neighbor halo of the allowed clocks, and

    ||P_t F-U_r||_infinity <= 2M u_r.

The construction commutes with the full vertex gauge action, so invariant seeds give invariant approximants without any chosen exterior gauge or boundary field. For E=P_t F-U_r, the sum of ||Q_j E||_2^2 over j in B_(r+1) is at most 4 |B_(r+1)| M^2 u_r^2 by orthogonal projection contraction. For j outside the halo, Q_j U_r=0, so section 1 bounds the remaining sum by M^2 sum_{j outside} p_j^2 <= M^2 sum_{j outside} p_j. In the four-dimensional plaquette conflict graph the base coordinates of adjacent links differ by at most one in each direction. Thus |B_(r+1)|<=4s(2r+3)^4, also on the periodic torus. Combining,

    ||H^(1/2)(P_t F-U_r)||_2^2
       <= M^2 [16s(2r+3)^4 u_r^2
                  + s sum_{n>=r+2}(Delta t)^n/n!].

At fixed t both L2 and energy-norm errors tend to zero uniformly in volume as r increases. This is a local approximation theorem for evolved LOCAL seeds. It is not a theorem about approximating arbitrary low-energy eigenvectors by local seeds. For a rational arithmetic tail upper, put x=Delta t and n=r+2. When x<n+1, the series from n onward is bounded by (x^n/n!)/(1-x/(n+1)) since subsequent term ratios are at most x/(n+1). The implementation declines the geometric certificate otherwise.

## 3. Lower bound on surviving energy, no total-volume norm

Assume now F is a polynomial restriction of degree <=d separately in the s support links, with d fixed. Write E(F)=<F,H F>. If F is constant all inequalities are trivial; otherwise E(F)>0 by full support and the positive conditional densities. Let M_e=||F-A_e F||_infinity, where A_e averages link e against normalized Haar rather than mu. The A_e commute and are sup norm contractions. Telescoping the product of A_e on S gives ||F-A_S F||_infinity <= sum_e M_e <= s max_e M_e, and A_S F is a constant. Therefore the midrange amplitude M<=s max_e M_e. For a link attaining the maximum, Stage97 with k=s-1 applies to the actual Haar-centered dependence (whether or not all s links are neighbors). It gives E(F)>=kappa_d(beta)^s max_e M_e^2/4. Hence

    E(F) >= kappa_d(beta)^s M^2/(4 s^2).

There is also a time-dependent lower on E(P_t F) independent of the full operator norm N. Since Q_e F=0 outside S,

    ||HF||_2^2 = ||sum_(e in S) Q_e F||_2^2
                 <= s sum_(e in S)||Q_e F||_2^2 = s E(F).

By the spectral theorem let dnu_F be the positive spectral measure of F under H. Normalize lambda dnu_F(lambda) by E(F) to a probability measure. Its mean lambda is ||HF||_2^2/E(F)<=s. Jensen's inequality for the convex decreasing function exp(-2t lambda) yields

    E(P_t F)/E(F)
       = integral exp(-2t lambda) lambda dnu_F(lambda)/E(F)
       >= exp(-2st).

Thus

    E(P_t F) >= exp(-2st) kappa_d(beta)^s M^2/(4s^2).

This is a lower on the energy remaining in one evolving local seed, not a spectral lower on H; it does not presume a gap.

## 4. Relative exceptional energy on evolved seeds

For any family of link-exterior events D_j with mu(D_j)<=p, section 1 gives E_mu[1_Dj V_j(P_t F)]<=p M^2 p_j^2. Summing and using p_j<=1,

    sum_j E_mu[1_Dj V_j(P_t F)] <= p M^2 s exp(Delta t).

Combining section 3 and the trivial bound by total energy proves the genuine relative inequality

    sum_j E_mu[1_Dj V_j(P_t F)] <= eta_t E(P_t F),
    eta_t=min(1,4s^3 p exp((Delta+2s)t)/kappa_d(beta)^s).

The same proof directly treats Stage96 neighboring pairs without union bounding all their events at each link. For each unordered pair {e,f} let D_ef be its exterior event, and nonnegative symmetric c_ef its coefficient. Assume mu(D_ef)<=p and C=max_e sum_f c_ef. The pointwise variance estimate for either endpoint gives

    sum_{unordered pairs} c_ef E_mu[1_Def (V_e(P_t F)+V_f(P_t F))]
        <= C p M^2 s exp(Delta t).

The trivial upper is C E(P_t F), so the ratio bound is C eta_t. Multiplying by (1-rho_good) gives the exceptional correction of Stage96 on these evolved seeds. This does not require the evolved function to be a polynomial, to have finite support, or to have controlled global polynomial degree. It replaces the whole-volume smoothing constant of Stage98 for this narrower class.

Insert the actual Stage96 tail p=min(1,10 exp[-(7 beta delta/160-24 B_ent)_+]) at fixed 0<delta<=2. Stage97 gives kappa_d(beta)>=c_d(1+6 beta)^(-(2d+3/2)). At fixed s,d and along volumes satisfying B_ent=o(beta), the ratio tends to zero for fixed t and more generally for 0<=t<=c beta, with any fixed c satisfying

    c(Delta+2s) < 7 delta/160.

Indeed log of the untruncated upper is at most -(7 delta/160-c(Delta+2s)) beta + o(beta)+O_(s,d)(log(1+beta)). The entropy condition is essential; the claim is not uniform over arbitrary volume shapes at every beta. The time bound concerns stochastic heatbath time only.

## 5. What this does not prove

The relative estimate holds for individual P_t F with fixed local seed size and degree, and scalar multiples. It is not automatically a relative bound for linear combinations of evolved seeds on arbitrary separated supports: cancellation can make the denominator much smaller than the sum of individual energies. Nor is it an operator-form bound on the full spectral band, since no volume-uniform spanning or energy-stable decomposition into such seeds is known. A low-energy eigenfunction could have very weak overlap with every bounded local seed. Even for a fixed seed, taking t->infinity at fixed beta invalidates the smallness estimate; no spectral projection limit is inferred. The good angle/local-gap threshold and physical-time/continuum obligations remain as in Stages95–98.

Next: investigate stable decompositions or local spectral measures, with control of cross terms and exceptional energy rather than ordinary density. Do not equate decay of local-seed exceptional energy with a uniform spectral gap. Independent analytic review remains open.

## 6. Implementation

local-heatbath-propagation.mjs implements exact rational path-prefix and geometric-tail upper bounds, halo energy error, and relative evolved-seed budgets with conservative dyadic exp(u)<=2^ceil(2u) for u>=0. It accepts a certified kappa and event upper p; the CLI connects actual Stage97 oneLinkBound and Stage96 probability. The Stage96 dyadic event cap is computational only. Resource guards on support/radius are implementation limits. Arithmetic tests do not simulate Wilson fields, diagonalize spectra, or independently prove the lemmas. No novelty or formal verification claim.
