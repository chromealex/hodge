# Stage 202 — vacuum-normalized loop occupation tails and local spectral compression

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0. Use the exact full-orbit signed loop feature Gram representation of Stage200 with the TRUE interacting ground state. Prove an operator-valued exponential occupation bound, local polynomial spectral compression, and controlled error for powers of the interacting transfer. No estimate of the second eigenvalue of the retained interacting operator is claimed. Independent analytic review required.

## 1. The actual vacuum-normalized Gram operator

Use the full physical invariant L2(mu) space, mu=h^2 m, m normalized product Haar, with w the original spatial half-action weight, h the actual positive normalized vacuum, b=w h, lambda the maximal unnormalized physical transfer eigenvalue. The physical ground-state transfer P is positive selfadjoint Markov, ||P||=1. Its stationary pair density on orbit coordinates (or its separately invariant lift to product Haar) is
    lambda^-1 b(U) b(V) Kbar_beta(U,V).
Stage200's unnormalized reference weights W_beta(L)>=0 and real loop feature F_L(U)=prod_l s(U_l) satisfy Kbar_beta(U,V)=sum_L W_beta(L) F_L(U) F_L(V). Individual features may have signs. Define
    a_L(f) = sqrt(W_beta(L)/lambda) int b(U) F_L(U) f(U) m(dU).
Absolute convergence for bounded or L2(mu) f follows from |F_L|<=1, the finite sum of W, and int b|f|<=||w||_(L2(m)) ||f||_(L2(mu)). By the actual kernel identity and Fubini,
    <f,Pf> = sum_L |a_L(f)|^2.
Thus A:f -> (a_L(f)) is a contraction into a countable Hilbert space, and P=A* A. In particular for f=1 the squared coefficients define a genuine probability on L, normalized by lambda, not by the identity diagonal Z0. For arbitrary nonzero f with <f,Pf>>0 the same squares normalized by <f,Pf> define a state-dependent probability. This is a probability on squared feature amplitudes, NOT a nonnegative posterior loop measure for two fixed endpoints. No signed term of the endpoint expansion has been interpreted as a probability.

## 2. A volume-free operator moment bound

Choose a deterministic nonempty set F of m_F original spatial links. Let N_F(L)=sum_(e in F) n_e(L), the total number of strands on those links with multiplicity. For t>=0 increase the kinetic coupling on each e in F from beta to beta exp(t), holding all other kinetic couplings, the spatial half weight w, the vacuum h and lambda FIXED. The modified bare fully averaged kinetic kernel Kbar' has the same Stage200 expansion with each weight multiplied by exp(t N_F). All moment identities, positivity of the universal reference weights and absolute convergence hold with unequal nonnegative kinetic couplings. Directly in the positive vertex-gauge integral defining Kbar', every added term in the exponent is at most beta(exp(t)-1), because every temporal half trace lies in [-1,1]. Consequently
    0<Kbar'(U,V)<=exp(beta m_F(exp(t)-1)) Kbar_beta(U,V).        (1)
This is a pointwise kernel inequality; by itself it is not a Loewner form inequality between the modified kernel and P. The distinction matters for sign-changing f.

Instead use the nonnegative squared amplitudes and the actual Markov normalization. By the modified Gram identity,
    sum_L exp(t N_F(L)) |a_L(f)|^2
       = lambda^-1 int conj(f(U)) f(V) b(U)b(V) Kbar'(U,V) dm(U)dm(V)
       <= exp(beta m_F(exp(t)-1)) <|f|,P |f|>
       <= exp(beta m_F(exp(t)-1)) ||f||^2.                    (2)
In the first inequality take absolute values under the integral and use (1); |f| is physical if f is physical. The last inequality uses the ACTUAL original normalized P, not a renormalized modified transfer or a bound on its vacuum. The identity on the first line is real nonnegative by the Gram expansion. It holds for all physical L2 f, including complex functions and arbitrary neutral or other center sectors. Equation (2) defines a bounded positive operator form A* exp(t N_F) A <= exp(beta m_F(exp(t)-1)) I even though the multiplication by exp(t N_F) on the feature space itself is unbounded. It contains no factor equal to the full spatial volume. More generally the same proof with separate nonnegative t_e gives exp(sum_e beta(exp(t_e)-1)) on the right, with any deterministic selected support.

For the vacuum the probability of large occupation is bounded directly by (2). Its mean occupation also satisfies E_vac N_F<=beta m_F: differentiate the identity at t=0 using (1) with f=1 and equality at t=0, or differentiate the finite kernel integral. The derivative exists by the absolutely convergent exponential moments. For a state with <f,Pf>>=r||f||^2, its normalized squared-amplitude probability has moment upper r^-1 exp(beta m_F(exp(t)-1)). This is an actual vacuum-normalized statement, unlike Stage201's reference identity-loop estimate.

## 3. Controlled truncation of the interacting transfer

Let N>=0 be an integer. Retain the feature configurations N_F<=N and set P_N=A* 1_(N_F<=N) A. This is a positive contraction, and its difference from P is positive, as follows directly from the orthogonal indicator on the feature Hilbert space. Markov's inequality in (2) gives
    0<=P-P_N <= p_N I,
    p_N=min(1,inf_(t>=0) exp[beta m_F(exp(t)-1)-t(N+1)]).       (3)
At beta=0 no nonempty strands occur, so the exact tail is zero. At beta>0, if N+1>beta m_F, choosing t=log((N+1)/(beta m_F)) gives the usual Poisson Chernoff upper exp[-beta m_F (c log c-c+1)] with c=(N+1)/(beta m_F)>1. No independence or Poisson distribution of the actual squared-amplitude law is asserted. For a simpler explicit upper choose t=1 and e-1<2:
    p_N<=min(1,exp[2 beta m_F-N-1]).
In particular N=ceil(5 beta m_F) gives p_N<=exp(-3 beta m_F) (the actual bound includes a further e^-1 for beta>0). This is an operator-norm approximation to the actual interacting physical P, with no total-volume multiplier for a prescribed F. It does not merely bound a kinetic kernel divided by Kbar(I,I).

P_N need not have a nonnegative pointwise kernel or preserve constants. To remove the latter issue at the operator level, let Pi0 be the orthogonal projection onto the constant vacuum in L2(mu). Define
    P_N^0=Pi0+(I-Pi0) P_N (I-Pi0).
This is a positive selfadjoint contraction, fixes the vacuum, and satisfies 0<=P-P_N^0<=p_N I, by compressing (3) and using P Pi0=Pi0. We do not assert that P_N^0 is positivity preserving as a probability transition. All common center sectors are preserved by the cutoff, since every loop feature has definite seam parity and the feature cutoff depends only on occupations.

For every integer k>=1, the telescoping product identity for two contractions, with no commutation assumed, gives
    ||P^k-P_N^k|| <= k p_N,
    ||P^k-(P_N^0)^k|| <= k p_N.
The norm of a difference of two positive contractions is at most one, so either bound can be capped at one. This controls the vacuum and all invariant physical states on the whole Hilbert space, not just fixed test functions. At fixed physical separation tau=k a the error tends to zero if p_N=o(a). For example for prescribed F, N=ceil(5 beta m_F), beta->infinity along the H_UV trajectory of Stage17 IF independently established, a comparable to beta^(51/121) exp(-s beta), s=3 pi^2/11<3, gives p_N/a->0. That scale law is not proved here. Nor does approximation of P^k supply an upper on its centered norm unless a separate estimate for the approximating interacting operator is available.

## 4. Local polynomial spectral compression in the true vacuum Hilbert space

For each closed strand circuit its holonomy is an ordered product of link quaternions or their inverses. On the unit sphere inversion is quaternion conjugation, real linear. Therefore the product feature F_L is the restriction of a real ambient polynomial whose degree in the four coordinates of each link e is at most n_e(L). In particular when N_F<=N, the total polynomial degree in the selected 4m_F coordinates is at most N, with arbitrary functions of the other links as coefficients. At fixed outside coordinates the number of ambient monomials of total degree <=N is at most binom(4m_F+N,N); restriction to the product spheres may reduce it.

In L2(mu) the feature vector associated with a_L is proportional to (w/h) F_L, not F_L itself, because b=h w. Define S_(F,N) as the closed span in the full raw L2(mu) of (w/h) times polynomials of total degree <=N in the selected coordinates with bounded measurable coefficients on the other coordinates. The ratio w/h is positive continuous and bounded at each fixed finite geometry. Gauge action on each link is orthogonal linear, so this closed space is invariant under the full vertex gauge action and the seam symmetries; the invariant restriction is closed and the corresponding orthogonal projection B_N commutes with the gauge projection. Each retained physical Gram feature lies in this invariant restriction, so on the physical Hilbert space P_N=B_N P_N B_N. We do not assume B_N commutes with P.

Let Q_N=I-B_N. Then Q_N P Q_N=Q_N(P-P_N)Q_N<=p_N I. For the actual physical spectral projection E_r=1_[r,1](P), 0<r<=1, positivity gives P>=r E_r. By the projection norm identity,
    ||Q_N E_r||^2 = ||Q_N E_r Q_N|| <= p_N/r.             (4)
Thus every normalized state in the actual physical band is approximated in L2(mu) by the local polynomial space with squared error <=min(1,p_N/r). The estimate is uniform over arbitrary superpositions and surrounding spatial volume. It concerns a true vacuum-relative local polynomial basis, not a bare Haar cutoff; the weight w/h must be kept. For m_F<M the retained space is still infinite-dimensional because all exterior coordinates remain. One also has ||P-B_N P B_N||<=2p_N by writing the difference entirely in terms of P-P_N, or by the triangle inequality. These bounds complement Stage24's local representation compression, with no spatial-action removal factor. They do not give a dimension-independent bound on the complexity or spectral radius of the remaining interacting block.

## 5. Limits of this advance and next obligation

Equations (2)-(4) are actual interacting normalized operator estimates, rather than a new bare kinetic diagonal estimate. They rigorously justify discarding the large local occupation tail with controlled physical-time error at a suitable cutoff. However the retained feature family still contains spatially extended contours, and even a local bound on degree does not constrain the joint distribution of the retained coefficients of the true interacting vacuum. The approximation is not a spatial RG entrance. Simultaneous local cutoff on all links by separate tail bounds would introduce a union factor; using the total occupation of the full lattice makes the retained total degree proportional to its volume. Neither argument yields a spatial-volume-independent finite-rank approximation or a centered contraction at finite physical separation.

A next useful step is to bound the actual centered retained interacting operator, perhaps using a controlled local comparison of its feature Gram matrix that preserves the vacuum and accounts for extended contours. A separate second-eigenvalue upper for the retained operator plus (3) would give a corresponding upper for P by min-max (and the vacuum-corrected version compares centered norms directly). That upper is NOT obtained here. No actual spatially uniform weak-coupling mass gap, independent cutoff law, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is established. All six Stage153 global gates remain open. Independent analytic review required.

## 6. Implementation

continuum-vacuum-loop-operator-tail.mjs calculates exact rational conservative budgets for (3)-(4), recommends N=ceil(5 beta m_F), and uses exp(-x)<=2^-floor(x) for x>=0. The materialization cap 4096 only weakens an upper. At beta=0 the exact tail is reported as zero. The finite signed-feature model checks the positive Gram tail and its normalization, and the degree diagnostic checks strand multiplicities; neither is an actual Wilson spectral computation. Tests also cover integer local monomial counts and repeated-power error bounds. No independent proof verification or Wilson integration is performed.
