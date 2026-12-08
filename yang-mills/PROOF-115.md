# Stage 115 — relative excursion control and full spectral comparison for the good-region return chain

Scope: actual finite periodic SU(2) physical Wilson transfer P and the uniform conditional rare-set entry hypothesis established for the specific bare winding event of Stages113–114. General reversible positive Markov argument. Stage31 already constructed the exact return chain; the NEW point is relative control of every excursion and its tail by the energy itself, rather than an additive norm loss. A gap on the good region remains unproved. No weak-coupling mass gap, scale law or continuum construction. Independent analytic review required.

## 1. Input: conditional entry even with endpoints fixed

Fix a skeleton step B>=1, write K=P^B, and let C be the bad slice set, G=C^c, with both stationary measures positive. The case mu(C)=0 is the trivial exact removal. Assume the Stage114 stronger hypothesis: at any specified interior slice of a finite restored stationary window, the conditional probability of C given all the other slice and temporal data (with all target slice links omitted) is <=p<1. The target slice must have both neighbors in the window. In the actual Wilson application this follows by conditioning further on the target-slice unselected links and applying the private independent convolution construction of Stage104; see Stage113. The same p bounds K 1_C everywhere almost surely. We use more than the latter one-sided entry bound.

For k>=1, take skeleton times 0,B,...,(k+1)B. For every nonnegative integrable function A of the two complete endpoints only, successive conditioning gives

    E[A prod_(j=1)^k 1_C(V_(jB))] <= p^k E[A].             (1)

Indeed at each step A and the other indicators are measurable outside the target slice, so the uniform conditional bound applies. Choose a sufficiently large original stationary window; no independence or Markov assumption for the deleted/retained coordinates is made. This is equivalent to a bound p^k on the conditional probability of the entire bad interior history given both complete endpoints. The same reasoning applies to gauge-invariant endpoint functions on orbit space. For the actual event C of all parallel winding traces with |s|>=1/2, p=(7/8)^A when floor(L/3)/(4 beta+2)>=6 (or beta=0), A transverse area; the dyadic weaker certificate of Stage114 also suffices.

## 2. Exact return operator and relative excursion form

Recall the exact good return chain of Stage31, not a new construction. Write the blocks of K on L2(G,mu) direct-sum L2(C,mu) as K_GG, D*=K_GC, D=K_CG, R=K_CC. All norms here use unnormalized restricted stationary measures. The symmetric sub-Markov kernel R has norm <=p by its row bound and reversibility (Schur test), and R>=0 by positivity of K. Let F=I_C-R>=eta I_C, eta=1-p. Then

    T=F^-1 D,   J=K_GG+D*F^-1 D
      =K_GG+sum_(k>=1) D*R^(k-1)D.

T is the harmonic extension from G to C, J the return kernel counting successive visits to G. The series converges in operator norm. J is positive semidefinite, positivity preserving, reversible and Markov; T1_G=1_C, J1_G=1_G by the Markov identities. Write q_J(u)=<u,(I-J)u>_G. For the full extension f=(u,Tu), completion of the square in I-K gives exactly q_1^K(f)=q_J(u), where q_j^K(f)=<f,(I-K^j)f>. This is a true physical energy identity, not a claim that return visits occur at a fixed physical time.

The return kernel term with k internal visits in C is precisely the endpoint law of k+1 skeleton steps with endpoints in G and ALL k intervening slices in C. For a test u on G, the Dirichlet form of the return chain is therefore the censored form q_G (direct G-G transitions) plus the sum of nonnegative excursion terms e_k:

    e_k(u)= (1/2) E[1_(G0) 1_(G_(k+1)B) prod_(j=1)^k 1_(C_jB)
                          |u(V_(k+1)B)-u(V_0)|^2].

The normalization mu(G) cancels from all gap ratios. The identity follows from the kernel series, first for bounded functions, then by nonnegative integral convergence or L2 continuity. On the endpoints u=f. Apply (1), dropping the endpoint G restrictions in the resulting upper, then use positivity of K and 1-x^(k+1)<=(k+1)(1-x) for 0<=x<=1. This gives

    e_k(u) <= p^k q_(k+1)^K(f) <= (k+1)p^k q_J(u).        (2)

The use of the harmonic extension is essential: it has exactly the minimized full energy. No unknown full gap appears in the denominator. Sum the geometric derivative series:

    s(p)=sum_(k>=1)(k+1)p^k=(1-p)^(-2)-1,
    max(0,1-s(p)) q_J <= q_G <= q_J.                      (3)

For p<1-1/sqrt(2), (3) is a nontrivial multiplicative comparison on the entire G Hilbert space, including arbitrary rare-state localized vectors. It is an actual all-function result under the stronger conditional hypothesis, not merely a bound on the measure of bad endpoints. For a partial return form keeping at most n internal bad visits,

    0<=q_J-[q_G+sum_(k=1)^n e_k]
       <= p^(n+1)[(n+2)/(1-p)+p/(1-p)^2] q_J.             (4)

One can realize each partial form by adding holding probability for the omitted sub-Markov transitions, preserving the G vacuum. It is a Markov form, not the physical time power. Unlike the additive comparison of Stage114, relative excursion accuracy needs only p->0, not p=o(a).

## 3. Multiplicative full physical gap comparison

Let gamma_G be the centered deficit gap of the censored operator from Stage114 and g the centered deficit gap of J, both with constants as vacuum in G. From (3),

    gamma_G<=g,   g<=gamma_G/(1-s) when s<1.

Use Stage31's full-space Schur/variance bound with eta=1-p. For completeness K-K^2>=0 implies DD*<=R(I-R), and conjugating by F^-1 gives ||T||^2<=p/(1-p). For a full f subtract its G mean and write (u,Tu+z) with u centered in G. The energy is >=g||u||^2+eta||z||^2; its full variance is at most ||u||^2+||Tu+z||^2. The resulting two-by-two quadratic form gives

    d_full >= 2g(1-p)/[1+g+sqrt((1-g)^2+4gp)]
            >= (1-sqrt(p))g.

For the last inequality use sqrt((1-g)^2+4gp)<=(1-g)+2sqrt(gp) and 0<=g<=1. If g=0 the bound is trivial. The upper d_full<=g follows by extending a centered u harmonically and then centering the extension under full mu: its variance is at least ||u||^2_G because u already has mean zero on G, while its energy equals q_J(u). Therefore, for s<1,

    (1-sqrt(p)) gamma_G <= d_full <= min(1,gamma_G/(1-s)). (5)

This improves the additive p loss on a small spectral gap: no condition p=o(a) is required for a relative comparison. For a sequence p->0 the ratio is asymptotically one whenever gamma_G>0. If gamma_G=O(Ba), Ba->0, the physical logarithmic gaps agree up to o(1) by (5) and the elementary log expansion. A positive lower on gamma_G/(Ba) implies a positive physical lower on the full gap when p->0. For the actual Stage113 long-loop event, p->0 follows from the stated length condition and transverse area tending to infinity; under fixed nonzero physical lengths and a(1+beta)->0 it holds. This is conditional on the specified scale, not a construction of it. Equation (5) still does not prove a positive lower on gamma_G/(Ba).

## 4. All low min-max levels including the vacuum

There is also a full-spectrum version, not only a first-gap estimate. Write L=I-K and S=I-J. For 0<=d<eta, completing the square in L-dI identifies its negative spectral dimension with that of

    S(d)=S-d I_G-d D*(F-dI)^-1 F^-1 D.

As ||T||^2<=p/eta and F(F-dI)^-1<=eta/(eta-d) I, the correction is bounded by p/(eta-d) I. Hence

    S-d (1-d)/(eta-d) I_G <= S(d) <= S-d I_G.

For N_L(t),N_S(t) denoting the dimension of spectral subspaces with deficit strictly below t (INCLUDE the vacuum for both), inertia under the invertible triangular change of variables yields

    N_S(d) <= N_L(d) <= N_S(d(1-d)/(eta-d)).               (6)

At d=0 both sides are zero. With strictly positive d<eta, harmonic-extension min-max (its norm is at least the retained norm) and (6) imply that the corresponding ordered full and return levels lambda_j, sigma_j, indexed with the vacuum at zero, satisfy

    lambda_j <= sigma_j <= lambda_j(1-lambda_j)/(eta-lambda_j)

when lambda_j<eta and the right-hand side is <1; use d decreasing to lambda_j from above. At finite spatial lattice K is compact; J is compact by the block formula, so subspaces strictly below deficit one are finite. The censored operator need not be compact because of the holding multiplier, but its variational levels alpha_j satisfy (1-s) sigma_j<=alpha_j<=sigma_j by (3). Thus the comparison covers all low levels, counted with multiplicity; no simple-spectrum assumption. In any low window d bounded away from eta, the multiplicative errors tend to one as p->0, without a lower bound on the individual lambda_j. These are levels of a return chain measured per visit, not an assertion that the physical process literally has its return-chain dynamics at time Ba. The comparison to full energies is through the displayed deficit inequalities.

## 5. What has and has not changed

The actual stronger conditional entry of the specific Stage113 coherent bare winding set proves a relative equivalence of the censored, exact return and full low spectra. A rare-event probability or one-sided entry bound alone does not establish (1); do not apply this to all temporal defects or to a generic truncated effective model. Stage31's earlier return construction and gap theorem are reused explicitly; the relative excursion estimate (2)–(4) is the new step. No estimate on the centered good spectrum is supplied. Removing one rare set does not automatically make good-region block mixing small, and a weak-coupling continuum proof still needs the collective coercivity, scale setting and reconstruction. The correct next question is whether a concrete good-region reference admits a uniform Poincare or correlation estimate, rather than another refinement of rare-set removal.

## 6. Implementation

relative-return-excursions.mjs computes exact rational geometric excursion and tail budgets, outward square-root full-gap comparisons, low-level multipliers and an exact reversible positive three-state diagnostic. The finite diagnostic has actual two-sided bridge probability <=1/8 (computed by finite matrix products), and checks the direct, return and full deficits on the good antisymmetric eigenmode. The analytic proofs are the preceding operator and conditional arguments; these finite checks are not a computation of the Wilson spectrum or independent proof validation. No novelty or formal verification claim.
