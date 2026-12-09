# Stage 247 — sharp-order boundary-label bandwidth requirement for dressed replica exchange

Baseline 9d98b278ca9d57b9c32d833600e9ee4c01971872. Actual isotropic finite spatial SU(2) Wilson theory on periodic spatial tori with periods divisible by four, beta>=8. Use the actual physical Haar-space transfer band of Stage246, with bounded inherited entropy B_ent<=B0 and beta(1-r)<=1. Investigate coherent corrections of a single regional swap using fundamental representation insertions and operators preserving partial charges. Prove a uniform interval anti-concentration estimate at the natural boundary spin scale sqrt(beta), an exact charge selection rule for the dressed swap, and a necessary order-sqrt(beta) bandwidth for approximating the global exchange. The same order suffices for approximate matching of the two charges at one specified boundary vertex, NOT for constructing a coherent exchange or controlling its time dynamics. This is an actual all-band result, not a mass-gap estimate. Independent proof and priority review open.

## 1. Scope and inherited actual Wilson estimates

Let H_raw be the spatial product Haar L2 space and H its full vertex-gauge-invariant subspace. The positive physical transfer in this reference is A=T/lambda0, with its true maximal eigenvalue normalized to one, and E_r=1_[r,1](A). The assumption beta(1-r)<=1 gives r>=7/8. No assumption is made that the band has any nonvacuum states. It includes the actual normalized vacuum h.

Fix any deterministic nonempty proper edge region R. At a mixed vertex v, incident to at least one edge in R and one in its complement R^c, let L_n be the projection onto partial R-gauge irreducible label n (twice the SU(2) spin, n>=0). On physical states the complementary partial gauge label must be the same, since the SU(2) irreducibles are self-dual and their tensor product contains an invariant only when they match. The Casimir eigenvalue in the round unit quaternion normalization is n(n+2). The L_n commute with the full Gauss projection, not necessarily with A or E_r.

Stage245 constructs a mixed witness plaquette p_v and a Haar-preserving raw orbit coordinate q_v in SU(2), along which the partial action becomes left multiplication. For fixed remaining coordinates, the plaquette holonomy along that orbit is a translate of q_v or q_v inverse. Thus the raw Haar volume of the good set A_u={d_(p_v)<=u}, with 0<u<=1, is at most u^(3/2) in this orbit fiber. Here d_p=1-Re U_p. The projection L_n has fiber rank (n+1)^2 and constant diagonal kernel of that value. These are geometric identities, not statements about the factorization of the interacting vacuum.

The actual Stage61 physical band defect estimate gives for every unit psi in ran E_r,
    ||1_(A_u^c) psi||^2 <= b(u),
    b(u)=min(1,r^(-1) exp(12 B0+1-7 beta u/64)).
The actual partial-gauge Casimir bound of Stage246 gives
    sum_n n(n+2) ||L_n psi||^2 <= K beta,                   (1)
where the constant K>=1 can be taken from Stage246, depending only on B0. Both estimates hold for arbitrary band superpositions. Their inherited analytic derivations remain subject to independent review. There is no physical spacing or weak-coupling gap assumed in either estimate.

## 2. Uniform interval anti-concentration at natural spin scale

Let I be ANY finite interval of nonnegative integer labels containing at most W>=1 integers. Write L_I=sum_(n in I) L_n. We seek a bound independent of the location of I, not merely an exclusion of finitely many low labels.

For a nonnegative integer N split I into labels <=N and >N. The former projection has fiber rank at most W(N+1)^2, by the explicit orthogonal Peter-Weyl blocks. Its constant diagonal in q_v is that rank. For each fixed exterior, the Hilbert-Schmidt norm of this projection times the good-set indicator on its right is therefore <=sqrt(W)(N+1) u^(3/4). The same operator-norm upper holds after taking the direct integral in the exterior coordinates. This step uses product Haar only as a Hilbert-space reference; psi is the actual interacting band vector.

Split psi according to A_u and A_u^c and use (x+y)^2<=2x^2+2y^2. The squared low-part norm is <=2 W (N+1)^2 u^(3/2)+2 b(u). The squared high-part norm is <=K beta/[(N+1)(N+3)] by (1). The two projected parts are orthogonal, so no additional factor is needed when adding their squares. Thus
    ||L_I E_r||^2 <= min(1,2 W (N+1)^2 u^(3/2)
                         +2 b(u)+K beta/[(N+1)(N+3)]).    (2)
This uniform interval estimate differs from summing W independent single-label bounds of Stage246: the high-label tail is paid ONCE for the entire interval.

For any real t with 0<t<=beta put u=t/beta. Let z=(K beta/(W u^(3/2)))^(1/4). If z>=1, take N+1=ceil(z), lying between z and 2z. Then the first and last terms of (2) sum to at most 9 sqrt(K beta W u^(3/2)). If z<1, this upper is >=1 since K beta>=8, so the trivial norm bound suffices. Using r>=7/8 yields for every such t,
    ||L_I E_r||^2 <= p_beta(W,t),
    p_beta(W,t)=min(1,9 sqrt(K W t^(3/2)/sqrt(beta))
                        +(16/7) exp(12 B0+1-7 t/64)).     (3)
This is uniform in v, R, the interval location, and the spatial volume. The estimate can be trivial outside the specified regime. No statistical independence of boundary charges is asserted.

In particular, for a sequence W=W_beta=o(sqrt(beta)), let x=W/sqrt(beta) and choose t=x^(-1/3). Eventually x<1 and t<=beta^(1/6)<=beta because W>=1. The first term in (3) becomes 9 sqrt(K) x^(1/4) and the exponential tends to zero as x tends to zero. Hence
    sup_(interval I, |I|<=W_beta) ||L_I E_r||^2 -> 0
                      whenever W_beta=o(sqrt(beta)).     (4)
This includes the vacuum and all possible light physical states. Unlike the estimate obtained by multiplying the Stage246 single-label upper by W, (4) reaches the natural order sqrt(beta), without a logarithmic loss in the threshold.

## 3. Near-match projector on arbitrary entangled two-copy bands

On two independently physical copies define
    Q_k=sum_(n,m>=0: |n-m|<=k) L_n tensor L_m,
for a nonnegative integer k. This is the near-match projector at the ONE prescribed mixed vertex, not the simultaneous matching of every boundary vertex. The orthogonal sum converges strongly. Put W=2k+1. Decompose the second-copy label and apply (3) to the interval I_m={n>=0: |n-m|<=k}. Positivity and the orthogonal second-copy decomposition give
    (E_r tensor I) Q_k (E_r tensor I)
       <= p_beta(2k+1,t) (E_r tensor I).                 (5)
No independence of copies is used: the inequality controls arbitrary entangled vectors whose first copy is in the band, even if the second copy is not. In particular for every unit F in E_r tensor E_r,
    ||Q_k F||^2 <= p_beta(2k+1,t).
Consequently near-match weight tends to zero for k=o(sqrt(beta)) under the stated assumptions.

There is also a complementary constructive bound for this projector ALONE. If both n and m are <=k then |n-m|<=k. By (1) on each marginal, for unit F in E_r tensor E_r,
    ||(I-Q_k)F||^2 <= min(1,2 K beta/[(k+1)(k+3)]).      (6)
This is a union estimate of two high-label events. Thus for every fixed target error eta in (0,1), k=ceil(sqrt(2 K beta/eta)) suffices to retain at least 1-eta of the squared norm at this vertex. Equations (4)-(6) establish that the characteristic tolerance of approximate boundary-label matching is of order sqrt(beta), in the precise necessary/sufficient sense at one vertex. They do NOT identify the limiting charge distribution or construct a map between unequal multiplicity spaces. For many vertices an extra joint estimate would be required; applying (6) by a union over all boundary vertices may cost their number.

## 4. Exact selection rule for a fundamentally dressed partial swap

At the fixed mixed vertex consider the four commuting partial gauge actions, R and R^c in each of the two RAW copies. Denote their respective labels by (n_R1,n_C1,n_R2,n_C2); their isotypic projectors are jointly defined. Every physical two-copy input lies in the direct sum of blocks
    (n,n,m,m).
This is a consequence of the independent full Gauss laws in the two copies. All these projectors commute with the two-copy Gauss projection Pi. On raw variables the regional swap S_R interchanges R1 with R2, preserving the two complementary actions, so at the level of labels it maps a block (a,b,c,d) to (c,b,a,d). This statement follows by conjugation of the four group actions, independently of any choice of intertwiners or multiplicity basis.

A multiplication operator by a single quaternion coordinate of a link incident to v transforms under the corresponding one of these four partial actions in copies of the SU(2) fundamental representation. Inversion and real-linear coordinate combinations do not change this statement, since the fundamental is self-dual. It is invariant under the other three actions. For any irreducible label n, multiplication by such a coordinate only maps into labels in V_n tensor V_1, namely n+1 and n-1 (omit the negative label when n=0). To see this in the full Hilbert space, span the matrix coefficients of the coordinate under the group and the representation orbit of an input isotypic vector; multiplication is equivariant from their tensor product into the function space. The standard Clebsch-Gordan rule then gives the support statement, including arbitrary isotypic multiplicities. Repeated multiplication by k such factors changes a label by at most k; each factor contributes one to the budget of precisely one of the four actions. Coordinate factors not incident to v commute with all four actions and cost zero in this local budget. This is the ordinary representation selection rule, not a novel Clebsch-Gordan identity.

Consider the following specified class of candidate corrected exchanges:
    B=Pi K Pi restricted to H tensor H,
where K is a finite linear combination of words with EXACTLY ONE S_R and otherwise bounded multiplication by quaternion-coordinate polynomials and/or bounded operators commuting with the four partial isotypic projector families. For each monomial word count the TOTAL number of coordinate factors at edges incident to v in both copies, before and after the swap, with multiplicity; assume this count <=k for every term. Arbitrary coefficients invariant under the four actions are allowed as bounded multiplication factors. The polynomial bound is a degree in the affected raw coordinates, NOT just the number of named Wilson loops (a long loop can traverse an incident edge many times). A product of several coordinate-polynomial multiplications is handled by expanding the finite sum of monomials. Interposed charge-preserving operators can alter multiplicities and act elsewhere but cannot shift these four labels. Intermediate Gauss projections, if used, are charge-preserving in this sense. All words and the final operator are bounded at each finite cutoff; their coefficients need not be uniformly bounded in beta for the support statement.

Start from the physical incoming block (n,n,m,m). Before S_R, each charge changes by at most the number of factors assigned to its action. The swap exchanges the R charges and leaves the C charges. After S_R the remaining factors change the four charges by their corresponding budgets. For an output to survive Pi, the final R1 and C1 charges must be equal. But these two final labels started from m and n, respectively, and their combined accumulated shifts cost at most the total k. By the triangle inequality, a necessary condition is |n-m|<=k. Thus B vanishes on incoming blocks outside Q_k. The adjoint word has the same single regional swap (S_R is selfadjoint), the same total coordinate degree and charge-preserving adjoints. Applying the same argument to the adjoint proves that the outgoing blocks must also lie in Q_k. Consequently the exact bounded operator identity is
    B=Q_k B Q_k.                                        (7)
It holds for the whole sum even if large coefficients create cancellations between different words. In particular a scalar renormalization of B cannot repair its missing charge support.

The scope of (7) is explicit: a single regional swap with charge-local dressings of bounded local total degree. Operators containing arbitrary high-order representation transitions, more regional swaps, shared constrained auxiliary color fields, or unrestricted nonpolynomial dressings need a different argument. A degree count on a polynomial expansion of such an operator cannot be inferred merely from its name or from its operator norm.

## 5. Quantitative obstruction to recovering the global antisymmetry

Write mathcalE=E_r tensor E_r and S_all for the exact global swap. It commutes with Q_k, since the absolute label difference is symmetric in n and m. For the class in section 4, (5) and (7) imply
    ||mathcalE B mathcalE|| <= ||B|| p_beta(2k+1,t).       (8)
Indeed ||Q_k mathcalE||^2=||mathcalE Q_k mathcalE||<=p_beta, and take norms of mathcalE Q_k B Q_k mathcalE. No triangle bound over the individual words is involved. Hence all such uniformly bounded operators become invisible when compressed to the band if k=o(sqrt(beta)).

A stronger approximation obstruction needs NO uniform bound on the normalization of B. For any unit F in the band, by the orthogonal component outside Q_k,
    ||(S_all-B)F||^2 >= ||(I-Q_k) S_all F||^2
                      = 1-||Q_k F||^2
                      >= 1-p_beta(2k+1,t).               (9)
The same estimate applies when approximating -I on a globally antisymmetric F. It also applies on the exact symmetric vacuum h tensor h, where S_all F=F. Thus for degree k=o(sqrt(beta)) even arbitrary scalar normalization or bounded finite summation cannot approximate the global sign on a single such normalized band vector with error bounded strictly below one along beta->infinity.

For a fixed desired norm error eps in (0,1), put c=1-eps^2>0. Choose a constant t0>0 depending only on B0 and c so that (16/7) exp(12 B0+1-7 t0/64)<=c/2. For all sufficiently large beta with t0<=beta, an approximation ||(S_all-B)F||<=eps forces by (9) and the UNCAPPED upper in (3)
    9 sqrt(K (2k+1) t0^(3/2)/sqrt(beta)) >= c/2.
Equivalently
    2k+1 >= [c^2/(324 K t0^(3/2))] sqrt(beta).           (10)
This necessary lower is valid even for the vacuum, independently of existence of any light centered state or of the physical scale relation. It is a charge-transition bandwidth requirement for the specified class, not a general computational complexity lower bound, a sufficient construction of B, or a gap lower. Equations (6) and (10) together identify the correct order of charge mismatch that this approach must accommodate. The actual transition amplitudes and dynamics within the unequal-label multiplicity spaces remain unknown.

## 6. Prior art, handoff and decision

Standard/related ingredients: Peter-Weyl decomposition, compact-group isotypic projection, the SU(2) Clebsch-Gordan rule, multiplication by link matrices in the electric basis, and the boundary representation/multiplicity decomposition already discussed in Stages244-246. A targeted related-work search found the explicit link-matrix selection rule in Exponential Improvements in the Simulation of Lattice Gauge Theories Using Near-Optimal Techniques, https://escholarship.org/uc/item/95h7t9dc, equation (11) in the displayed text, and related plaquette recoupling in Entanglement properties of SU(2) gauge theory, https://www.nature.com/articles/s42005-025-02298-5. This is a limited bibliographic/excerpt check, not an exhaustive theorem comparison. The ordinary selection rule and the standard recoupling framework are not claimed as new.

Candidate increment: the interval uncertainty bound (3)-(4) at the natural sqrt(beta) scale in the actual interacting physical band, its two-copy near-match consequence (5)-(6), and the combined degree-limited exchange obstruction (7)-(10) including arbitrary entangled band vectors and the actual vacuum. This rules out the proposed fixed-order fundamental dressing as a way to restore a regional exchange sign. It also supplies a precise necessary transition scale rather than only excluding exact label matching. No scientific originality is certified; independent proof review of the inherited Stages61,245,246 and the present argument remains required.

Next meaningful acceptance target: build an actual nonpolynomial or growing-degree coherent transition on unequal boundary charges, using the Wilson transfer itself and its intertwiner matrix elements at the natural sqrt(beta) scale; then obtain a genuinely independent dynamical estimate that distinguishes global antisymmetry from the symmetric vacuum. A near-match projector retaining the band alone cannot supply such a transition, and a mere redefinition by S_all would be circular. Do not iterate fixed-order dressing obstructions or refine constants as a substitute for a collective mass estimate. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification, independent proof review, or continuum mass-gap theorem claimed.
