# Stage 185 — volume-free posterior covariance tails for predetermined delocalized directions

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, stationary pair and exact Gaussian augmentation of Stages183–184. Bound the operator norm of the posterior covariance compressed to an arbitrary DETERMINISTIC finite-rank ambient subspace, including directions extending over the entire lattice. Use gauge symmetry to obtain a state-weighted estimate without a factor equal to the full spatial volume or the support size of its vectors. The subspace need not itself be gauge invariant. This is not a bound for arbitrary field-dependent directions or on the full covariance-weighted collective Poincare constant. Independent analytic review required.

## 1. Exact posterior and deterministic subspace

Use the notation of Stage183: xi=sqrt(beta)(U+V)+G, with G independent standard Gaussian from the actual stationary pair; conditional on xi, U,V are independent with the same posterior pi_xi containing the exact interacting b=w h. Let C(xi)=Cov_pi(U,U). The original physical transfer is P=J*J for Jf=E[f(U)|xi], and q(f)=<f,(I-P)f>=E|f(U)-Jf|². These identities are restricted to invariant physical f; the full raw pair can be used to calculate them. Write Pi for any deterministic real orthogonal projection of rank r>=1 on the ambient 4M-dimensional real link space. The subspace can have arbitrarily extended support and arbitrary orthonormal directions, with no decay or spatial locality assumed. It must not depend on xi or the sampled fields.

As in Stage184, Cov(G|xi)=2 beta C(xi). Consequently
    2 beta tr(Pi C Pi) <= E[|Pi G|²|xi].
For 0<t<1/2, conditional Jensen gives the exact volume-free moment upper
    E_nu exp(2 beta t tr(Pi C Pi)) <= (1-2t)^(-r/2).
This uses the standard Gaussian law of the deterministic projection Pi G, not any independence among the actual posterior link variables. Define the event
    A={||Pi C(xi) Pi||_op >= eta}, eta>0.
Since the compression is positive, its trace is at least its norm. With t=1/4,
    nu(A)<=min(1,2^(r/2) exp(-beta eta/2)).                (1)
For r=1 this is a bound for one possibly delocalized coherent direction. For a two-dimensional span it also controls the off-diagonal covariance tested between its two orthonormal directions. No estimate of spatial decay is made. The issue is to extend (1) to weights of arbitrary physical states; a direct use of the maximum possible ambient signal amplitude would cost the full volume.

## 2. Gauge-sign fourth moment for arbitrary fixed directions

The spatial link graph has maximum vertex degree six, no self-loops or repeated unordered endpoint pairs at the stated extents. Its edge-conflict graph (adjacency means a common endpoint) has degree <=10. Greedy coloring partitions the positive spatial links into at most k=11 matchings, each with disjoint endpoints. A deterministic center vertex gauge acts on link quaternion a_e by multiplication by epsilon_x epsilon_y for independent vertex signs epsilon_x in {+1,-1}. On a single matching these edge signs are independent uniform signs. They need NOT be independent across different matchings.

In the actual augmented probability, given xi draw a second independent posterior pair U',V' with the same pi_xi product law. Define
    D=U+V-U'-V',   G'=xi-sqrt(beta)(U'+V').
The joint law of xi and all four endpoint fields is invariant under simultaneous spatial vertex gauges. For any invariant physical f, g=Jf is invariant as a function of xi, so reweighting this joint law by |g(xi)|² preserves that symmetry. The following moment estimate is pointwise after averaging over center vertex gauges at fixed values of all four fields. In every link |D_e|<=4. For any deterministic unit ambient direction v, write a_e=v_e dot D_e, so sum_e a_e²<=16. Over one matching, the fourth moment of the signed sum is <=3(sum_matching a_e²)² by expanding independent Rademacher fourth moments. By the L4 triangle inequality across the k matchings and Cauchy-Schwarz,
    (E_epsilon |sum_e epsilon_x epsilon_y a_e|^4)^(1/4)
        <= 3^(1/4) sum_colors sqrt(sum_color a_e²)
        <= 3^(1/4) sqrt(k sum_e a_e²).
Thus for every configuration the fourth moment is <=3*11²*16²=92928<320². There is no assumption of independence of Wilson links. Average over the actual joint law with invariant nonnegative weight |g|². This gives
    E[|g|² |v dot D|^4] <=92928 ||g||².
For an orthonormal basis v_1,...,v_r of the chosen deterministic subspace, (sum_i x_i²)²<=r sum_i x_i^4 gives
    E[|g|² |Pi D|^4] <=92928 r² ||g||².                 (2)
In particular the bound is independent of the number of links on which each v_i is supported. It would be invalid to choose v_i after seeing the gauge-transformed configuration; the proof relies on fixed coefficients before the gauge-sign average. The weighted estimate (2) also holds when g is complex, by using its squared modulus.

## 3. Actual physical-state operator norm tail

Conditional on xi the noise G' has the same law as G and is conditionally independent of it. Hence E[|Pi(G-G')|²|xi]=4 beta tr(Pi C Pi), at least 4 beta eta on A. Define
    B={|Pi G|>=sqrt(beta eta/2)}, B'={|Pi G'|>=sqrt(beta eta/2)},
    p=Pr(B)<=min(1,2^(r/2) exp(-beta eta/8)).
The last bound is the exact Gaussian squared-norm moment at t=1/4. The event B is independent of the entire original endpoint pair, whereas B' need not be independent of that pair. Conditional on xi they have identical probability b(xi). If neither B nor B' occurs, the squared projected difference is <=2 beta eta. Thus pointwise
    2 beta eta 1_A <= 1_A E[|Pi(G-G')|² 1_(B union B')|xi].
Multiply by |g|², integrate, and discard 1_A on the right. Cauchy-Schwarz with respect to the finite measure |g|² times the actual augmented law, then (2) and G-G'=-sqrt(beta)D, give
    2 beta eta ||1_A g||²
      <=320 beta r ||g|| (E[|g|² 1_(B union B')])^(1/2).
Because g is xi-measurable, the two weighted probabilities of B and B' are equal; use the union upper by twice that of B. Exact Stage183 observability and the independence of B from U give
    ||1_B g|| <= ||1_B f(U)|| + ||g-f(U)||
                =sqrt(p)||f||+sqrt(q(f)).
Using ||g||<=||f|| and 160 sqrt(2)<256, conclude the actual all-function estimate
    ||1_A Jf||² <= (256 r/eta) ||f||
                               (sqrt(p)||f||+sqrt(q(f))).          (3)
The event A need not be invariant; we did NOT apply gauge averaging to the indicator of A in (2). We first removed it from the nonnegative right side. The estimate holds for every invariant physical f in L2, including arbitrary superpositions and every center sector. For unbounded f the proof uses only square-integrable g and nonnegative integrals; the gauge-average argument establishes the finite fourth moment under that weight without a boundedness hypothesis.

For normalized f in the actual band H_phys=-log(P)/a<=E, q(f)<=1-exp(-aE)<=aE. In particular
    E_nu[1_A |Jf|²]
        <=min(1,(256 r/eta)(sqrt(p)+sqrt(min(1,aE)))).
By another triangle inequality in the full actual augmented law and (3),
    E[1_A |f(U)|²] <=min(1,2 E_nu[1_A |Jf|²]+2 q(f)).
The same holds for V by the identical conditional copies. These are bounds on the actual state-weighted latent event and the actual augmented endpoint probability, not on a single-slice multiplication operator. No physical energy gap has been assumed. For fixed r,eta>0 and beta->infinity, aE->0, the right sides vanish uniformly in the surrounding volume and in the deterministic choice of subspace. More general varying r,eta are allowed only if the displayed bounds tend to zero; for example one must check r sqrt(aE)/eta and the Gaussian exponent. The beta exponent in the vacuum tail (1) is stronger; (3) pays for an all-state estimate.

## 4. Covariance Ward identity and the remaining adaptive-direction problem

For clarity one can identify exactly one constraint on the field-dependent covariance from the continuous gauge action. Write A_g for the skew-symmetric infinitesimal orthogonal generator on the ambient link space of any fixed vertex Lie algebra generator. Gauge invariance of Z and equivariance of m=E_pi U imply m(exp(s A_g)xi)=exp(s A_g)m(xi). Differentiate at s=0 and use D m=sqrt(beta) C to obtain
    sqrt(beta) C(xi) A_g xi = A_g m(xi).                (4)
Also every smooth invariant test F on the latent space satisfies grad F dot A_g xi=0. Thus the relevant gradients are perpendicular to the orbit tangent, but (4) alone gives no uniform covariance norm or Poincare inequality on that horizontal subspace. In particular the horizontal subspace itself varies with xi and can have a large dimension. Equations (1) and (3) cannot simply be applied to it, or to an eigenvector selected from the random covariance matrix.

For fixed deterministic unit vectors v,w with orthogonal supports or merely orthogonal directions, the event |v^T C w|>=eta implies the rank-two compression norm is >=eta. The same holds for arbitrary unit v,w by taking their span (rank at most two). This is genuine control of off-diagonal collective quadratic forms, not just of individual link traces. It does NOT prove that off-diagonal covariances decay with spatial distance or that the largest eigenvalue of C on the full space is small. A union over exponentially many directions or an adaptive direction needs its own argument. Taking r=4M in the present result can reintroduce a volume factor and destroy the useful tail.

The remaining Stage183 criterion is an upper on the collective invariant variance by the covariance-weighted gradient form, uniformly at the physical scale. Even complete deterministic finite-rank tail estimates do not give that inequality for all invariant f. A state may use different collective directions at different xi. No independent bound of the Stage169 window norm below one at physical separation, Stage176 collective retained gap at weak coupling, scale law, continuum reconstruction or extension to all compact simple groups is established. All Stage153 global gates remain open. Next investigate the actual horizontal conditional law or a collective comparison that handles field-dependent directions. Do not treat further deterministic-direction tail refinements as a solution of that problem. No novelty or formal proof verification claim. Independent analytic review required.

## 5. Implementation

continuum-posterior-collective-directions.mjs computes conservative exact rational/dyadic budgets for (1) and (3), using 2^(r/2)<=2^ceil(r/2), exp(-x)<=2^-floor(x), and outward rational square-root bounds. Capping materialized exponents at 4096 only weakens an upper. It checks matching geometry, exact finite center-sign fourth moments and the numerical constants in the inequalities. No actual Wilson integral, actual covariance eigenvalue, physical spectrum, or independent analytic proof verification is performed.
