# Stage 105 — all-direction segment buffers and conditional internal-link decoupling

Scope: actual finite periodic spatial SU(2) Wilson theory with positive normalized physical transfer P in stationary L2(mu), beta>=0. Uses the exact three-slice stationary path of Stages35/73 and joint convolution of Stages103–104. Explicit all-direction independent selected-link construction for winding loops OR open segments, uniform conditional posterior comparison for partially revealed internal links, and physical innovation estimate for the remaining products. This does not control every internal degree or the full physical spectral complement. Independent analytic review required.

## 1. A conditional posterior comparison with an arbitrary partial reveal

Use the private once-traversed selected sets F_i of Stage104, with conflict-independent union F. Paths may now be open; their ordered products transform by left/right actions at their endpoints rather than by conjugation. Only physical functions of these products and retained data are considered in spectral statements. All distribution identities are gauge covariant and do not require gauge fixing.

Let Z_0 be the original three-slice exterior of F, containing both full neighboring slices, intervening temporal links and central links outside F. Split each F_i into disjoint R_i (revealed internal links) and B_i (unrevealed buffer links), with m_i=|B_i|>=1. These subsets are deterministic; no field-dependent selection is used. Write R=union_i R_i and X=(X_i) for the products of the full original paths, including their revealed links and other fixed path portions. Conditional on Z_0 the full F law is a product of tilted Haar. Write pi_Z for its marginal on R. For each fixed R, the law of the remaining buffers is the same product on those coordinates, by exact conditional independence. The privacy and once-traversal conditions still hold. Hence the conditional density rho_(Z,R)(x) of X relative to sigma^k (product normalized Haar) obeys Stage104:

    rho_(Z,R) >= A,   rho_(Z,R) <= B,
    int |rho_(Z,R)-1|^2 d sigma^k <= Xerr,

where q_i=exp[-m_i/(4 beta+2)] (zero at beta=0), s(q)=(1+q)/(1-q)^3-1, eps_i=s(q_i), t_i=s(q_i^2), S=sum eps_i and T=sum t_i. If S,T<1, one can take

    A=1-S, B=1/(1-S), Xerr=T/(1-T).

The lower follows from product (1-eps_i)>=1-S; the upper from product (1+eps_i)<=exp(S)<=1/(1-S). The chi-square bound follows by the exact product identity of Stage104 and exp(T)-1<=T/(1-T). Thus the joint conditional law of (R,X) given Z_0 is pi_Z(dr) rho_(Z,r)(x) sigma^k(dx). Its X marginal density rho_Z(x)=int rho_(Z,r)(x) pi_Z(dr) lies in [A,B] and has the same chi-square bound by Jensen. Bayes' formula gives for sigma^k-almost every x

    d Law(R | Z_0,X=x) / d pi_Z (r) = rho_(Z,r)(x)/rho_Z(x).

Consequently

    (1-S)^2 <= d Law(R | Z_0,X=x)/d Law(R|Z_0) <= (1-S)^(-2).     (1)

This is a simultaneous relative bound for the full revealed internal-link configuration, regardless of its dimension, uniform in original exterior values and conditioned product values. It includes arbitrarily many revealed links provided enough buffer links are left in every path. It is not a comparison of the stationary single-slice raw-link marginal to a product law. In particular removing the entire buffer, or conditioning on additional variables that reveal it, is not allowed.

There is also a squared maximal-correlation bound between R and X at fixed Z_0. Let f(x) have zero mean under the actual conditional X marginal. Subtract its Haar mean f_H to obtain f0. Then Var(f(X)|Z_0)>=A ||f0||_(sigma^k)^2 by variance minimization over constants, and |E[f0(X)|Z_0,R]|^2<=Xerr ||f0||^2 by Cauchy-Schwarz against rho_(Z,R)-1. Centering in R gives

    Var(E[f(X)|Z_0,R] | Z_0) <= min(1,Xerr/A) Var(f(X)|Z_0).

The reverse conditional expectation has the same centered operator norm by adjointness. This proves an all-function conditional decoupling of revealed internal links and products, not a Markov or unconditional independence assertion. The bounds hold for complex functions and all relevant L2 domains by the finite positive density comparison.

## 2. Physical innovations after partial reveal

Let Y be retained central data measurable in the central links outside the remaining buffers (including R if desired). Let g(Y,X) be any physical stationary L2 function with E_mu[g|Y]=0. Use the actual environment Z=(Z_0,R), not just Y. The buffer factorization and estimates above are exactly Stage104's hypotheses with B_i as its selected sets. The proof of Stage104 therefore gives

    ||P g||^2 <= v ||g||^2,
    ||E_r g||^2 <= min(1,v/r^2) ||g||^2,
    v=min(1,Xerr/A), E_r=1_[r,1](P).

For completeness, subtract the product Haar mean fiberwise in Y to form f0(Y,X). Then ||g||^2>=A E_Y||f0||^2_Haar and ||E[f0|Z]||^2<=Xerr E_Y||f0||^2_Haar. The identity E[g|Z]=E[f0|Z]-E[f0|Y] follows from the actual conditional centering and the tower property; this residual has smaller norm. Finally Z includes the whole neighboring slice, so the true physical P is bounded by the conditional prediction from Z, and spectral calculus gives the second inequality. For gauge-stable retained sigma algebras the equivalent projector statement is

    ||(Pi_YX-Pi_Y) E_r||^2 <= min(1,v/r^2).                       (2)

Open segment products transform at their endpoints, so the raw link and product coordinate sigma algebras used here are gauge stable. For more general Y require gauge stability or restrict directly to physical innovations. All formulas are for the true stationary path, not a product approximation of it. Equation (2) means low-band predictions from the products add little beyond the partially revealed raw data. It does NOT control the prediction from Y itself, nor the residual from the individual buffer variables after their products are given.

## 3. A simultaneous all-direction independent selection

Take spatial extents L_0,L_1,L_2>=8. Use representatives x_i=0,...,L_i-1 and define a six-color function on each cyclic coordinate by c_L(x)=x mod 6 for x<=L-2. For the last site x=L-1 set its color to 1 if (L-2) mod 6 differs from 1, and 2 otherwise. Then every cyclic adjacent pair has different colors: for the modified last site its color is neither the preceding color nor zero (the first-site color). For a vertex set C(x)=sum_i c_(L_i)(x_i) mod 6.

Select a positive direction-i link from x to x+e_i if BOTH x_i<=L_i-3 and C(x)=2i. Along such a link the coordinate colors increase by one mod 6, so its endpoint colors are 2i and 2i+1. Therefore no selected links of distinct directions share a vertex (their endpoint color sets are disjoint). Perpendicular edges of a spatial plaquette necessarily share a vertex. The two opposite parallel direction-i links of a face have the same longitudinal base coordinate and transverse adjacent bases. Those bases have distinct C colors since exactly one transverse cycle color changes by a nonzero residue. Both cannot satisfy C(x)=2i. These two observations show that no spatial plaquette contains two selected links, simultaneously across all three directions. The restriction on longitudinal x_i avoids the modified terminal color and the wrap edge; it does not restrict which transverse lines are covered.

For each orientation i partition every straight periodic line into n_i=floor(L_i/b_i) consecutive disjoint segments, where 8<=b_i<=L_i are prescribed integers. The first n_i-1 segments have length b_i and the final one absorbs the remainder, so every segment has length between b_i and 2b_i-1. A segment with n_i=1 is a straight winding loop. For other segments the ordered product is an open transporter. The paths in this full family partition all positive spatial links: every link belongs to precisely one segment of its own direction. In particular every selected link is private and once-traversed.

On each longitudinal line C(x) for x_i<=L_i-3 is a fixed transverse residue plus x_i mod 6. A segment of length at least b_i loses at most two eligible longitudinal positions from the terminal restriction. Among its consecutive remaining positions at least floor((b_i-2)/6) satisfy the selected residue. Thus every segment of direction i has at least

    m_i^sel=floor((b_i-2)/6)

selected links. The number of segments in direction i is K_i=n_i product_(j!=i) L_j. If at most h_i selected links per segment are revealed, with 0<=h_i<m_i^sel, all residual buffers have lengths at least M_i=m_i^sel-h_i>=1. Use (1)–(2) with the grouped budgets

    S<=sum_i K_i s(exp[-M_i/(4 beta+2)]),
    T<=sum_i K_i s(exp[-2 M_i/(4 beta+2)]).

The construction works on odd and mixed tori, without bipartiteness, and for all three orientations at once. Finite geometry tests enumerate every segment, edge and plaquette and verify partition, privacy and the independent union. Counts are analytic and do not depend on these small examples.

## 4. Conditional scale consequence

Put K=sum K_i, M=min M_i. If

    M/(4 beta+2)-log K -> +infinity,

then S,T->0 (use s(q)<=32q for q<=1/2), the posterior ratios in (1) tend uniformly to one and the physical overlap (2) vanishes for r bounded away from zero. This applies to simultaneously growing segment families, not just fixed length or fixed dimension. For example, with fixed physical side lengths bounded above and below, a->0, L_i proportional to 1/a, and prescribed b_i proportional to 1/a (positive fixed physical segment lengths), reveal at most a fixed fraction less than one of the guaranteed m_i^sel. Then M is of order 1/a, K=O(a^-2); the condition follows if a(1+beta) log(1/a)->0. More generally b_i may shrink in physical units if their buffer lengths still satisfy the displayed condition. The unproved scale law of Stage17 is compatible, not established here. For bounded physical E take r=exp(-aE)->1.

Thus the new result simultaneously controls all direction segment product innovations, with a precise reserve of internal links. It neither controls arbitrary shorter microscopic segments nor proves that the physical low-energy states are functions only of the retained variables. In particular setting h_i=m_i^sel would remove the independent noise and invalidate the posterior estimate. Gauge-invariant functions can depend on internal relative transports and curvature formed from them. Exact conditional decoupling of a product from the revealed links is not the same as a lower physical spectral bound on these remaining degrees.

## 5. Next obligation

A full physical reduction still needs an estimate on the complement of the retained-plus-products algebra, or a gap of the exact retained Schur form with controlled fiber cost. Stage35 already controls an independent color in a straddling PATH window; it does not justify replacing the remaining single-slice variables by a Markov transfer or recursively eliminating all colors. The present construction makes a simultaneous three-direction coarse coordinate family available without that assumption, and identifies the internal buffer information it cannot remove. No physical mass gap, continuum existence/nontriviality, confinement or nonperturbative running scale is established.

## 6. Implementation

all-direction-segment-buffers.mjs uses exact rational grouped S,T budgets with q rounded upward by 2^-floor(M/(4 beta+2)) and exponent materialization capped at 4096. At beta=0 exact Haar is returned. It computes posterior ratio and spectral-weight upper bounds, segment counts and reveal reserves. It returns trivial estimates if the sufficient smallness fails. Finite geometry and a binary Bayes-ratio diagnostic are algebraic checks, not Wilson spectrum evaluations or formal proof. Independent analytic review required; no novelty claim.
