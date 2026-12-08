# Stage 203 — vacuum-relative even loop insertion and actual spectral-band contour presence

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=1. Use Stage200's loop Gram representation, Stage201's exact simple-cycle reservoir, and Stage202's true vacuum-normalized occupation tail. Establish exact amplitude insertion identities and a volume-independent positive presence lower in the actual squared-amplitude law of low-energy states for a specified elementary plaquette, under the inherited Stage61 spectral curvature estimate. No collective centered contraction or physical mass gap. Independent analytic review required.

## 1. Exact amplitude reservoir, not a posterior of endpoints

Let P=A* A and a_L(f) denote Stage202's true vacuum-normalized feature amplitudes, with b=w h and the actual top eigenvalue lambda. Thus ||Af||²=<f,Pf>, ||A||=1. Fix an unoriented simple cycle p of length ell>=3, and write s(U)=Re U_p. Group the labelled strand configurations by their residual R after removing ALL circuits traversing p exactly once and by their number k of removed circuits. Every extension has feature F_R(U) s(U)^k; grouping its squared amplitudes therefore gives an exact reduced feature coordinate
    a_(R,k)(f)=sqrt(W(R) w_R(k)/lambda) int b F_R s^k f dm,
where w_R(k) is Stage201's conditional extension weight
    w_R(k)=(4 beta^ell)^k/[k! prod_(x in p) prod_(j=0)^(k-1)(4+d_x^R+2j)].
In particular sum_(R,k)|a_(R,k)(f)|²=<f,Pf>. This grouping is an isometry on the range of the original feature map after combining proportional coordinates (all coefficients multiplying the common integral are positive real). There is no assumption of independence of k and R under these squared amplitudes. In fact the integrals depend on k and on f, so the positive reference count distribution cannot be substituted for the actual amplitude distribution.

Write A_k for the grouped map at count k, and M_s for multiplication by s. The exact coordinate identity is
    a_(R,k+1)(f)=sqrt(w_R(k+1)/w_R(k)) a_(R,k)(M_s f).
With two insertions,
    a_(R,2)(f)=sqrt(w_R(2)) a_(R,0)(M_(s²) f).       (1)
These identities hold for all physical L2 f, real or complex. The multiplication by s² preserves every physical center sector, including for winding p. The use of two identical loops is essential for avoiding the possible negative sign of s, and for approaching the identity multiplication in a low-curvature state.

An alternative exact first marked identity in the ORIGINAL labelled coordinates is
    sum_L N_p(L) |a_L(f)|² =
      sum_L [4 beta^ell / prod_(x in p)(4+d_x(L))] |a_L(M_s f)|².
It follows directly from Stage200's deletion of one marked loop, slot-factorial cancellation and multiplication of its holonomy feature. It is an identity of nonnegative quadratic forms with the true vacuum, not an equality of endpoint posteriors. Exponential occupation integrability from Stage202, and the bounded multiplier s, justify the sums for all f. The grouped version (1) is more useful below because it avoids a loss from the count multiplicity of a marked loop.

## 2. A uniform insertion ratio on the retained local occupation sector

Let F contain every edge incident to a vertex of p, and m=|F|, so ell<=m<=6ell. Use N=ceil(5 beta m) and the Stage202 tail p_N<=min(1,exp(2 beta m-N-1)). On the residual k=0 configurations with N_F(R)<=N, one has sum_(x in p) d_x^R<=2N. By (1)'s weight formula and AM-GM separately on the two products,
    w_R(2)=8 beta^(2ell)/prod_(x in p)[(4+d_x^R)(6+d_x^R)]
           >=8 beta^(2ell)/[(4+2N/ell)^ell (6+2N/ell)^ell]
           >= c_ell := 8/67^(2ell).
Indeed 2N/ell<=60 beta+2/ell, and beta>=1, ell>=3 give both denominators <=67 beta. This is a conservative positive constant independent of beta and surrounding spatial volume. It is a ratio for the two-insertion EXTENSION weights on a prescribed cutoff sector, not a statement that all possible R have a uniform ratio.

For any normalized physical f define
    T=||Af||²=<f,Pf>, B= sum_(R,k>=1)|a_(R,k)(f)|²,
    delta=||(1-s²)f||_(L2(mu)).
Let A_0^good restrict to k=0 residuals with N_F<=N. Stage202 controls ||A_0 f-A_0^good f||<=sqrt(p_N), treating both as vectors on the residual index set. Also A_0^good is a contraction. By (1),
    sqrt(B) >= sqrt(c_ell) ||A_0^good(s² f)||.
Therefore
    sqrt(T-B)=||A_0 f|| <= sqrt(B/c_ell)+sqrt(p_N)+delta.
The Euclidean triangle inequality on the two-vector (sqrt(B),sqrt(T-B)) now gives
    sqrt(T) <= sqrt((1+1/c_ell) B)+sqrt(p_N)+delta.
Equivalently the true vacuum-normalized amplitude mass satisfies
    B >= c_ell/(1+c_ell) [sqrt(T)-sqrt(p_N)-delta]_+².    (2)
This inequality holds for arbitrary normalized physical f. It does not assert that B itself is a probability unless divided by T>0. The contribution used to bound it is entirely the count-two sector; the remaining positive counts have not been compared by a signed likelihood.

In particular if T>=r>0 and p_N+delta²<=r/8, then sqrt(p_N)+delta<=sqrt(r)/2<=sqrt(T)/2. Hence
    B/T >= c_ell/[4(1+c_ell)].                         (3)
This is a uniform positive lower on actual squared-amplitude contour PRESENCE, not just the universal identity reference law. It is conditioned on a small multiplier error delta, not on positivity of the integrals or on an assumed physical gap.

## 3. Application to the actual vacuum and physical low-energy bands

For an elementary spatial plaquette p, 0<=1-s²<=min(1,2(1-s)). For a normalized physical band state H_phys=-log(P)/a<=E, apply the inherited Stage61 spectral-band estimate at beta>=8 and spatial periods divisible by four. In its notation alpha=7 beta/64, C_ent=12 B_ent+1 and B_ent=1+6 log2+(1/4) sum_i L_i^-1 log(beta/8). For any threshold 0<u<=1/2,
    delta² <= 4u² + min(1,exp[aE+C_ent-alpha u]).        (4)
This follows by splitting the actual weighted integral of (1-s²)² into the defect <=u and defect >u events. It is valid uniformly over all normalized superpositions in that band, not just the vacuum. If aE<=1/2, T>=exp(-aE)>=1-aE>=1/2. For beta->infinity, B_ent=o(beta), bounded aE<=1/2, one may choose u tending to zero with beta u/(1+B_ent) tending to infinity (for example u=sqrt((1+B_ent)/beta) eventually below 1/2). Equation (4) then tends to zero, while p_N<=exp(-3 beta m) tends to zero. Thus condition (3) eventually holds for r=1/2 uniformly in surrounding spatial volume whenever the stated entropy regime is uniform. In fact the explicit sufficient check p_N+delta²<=1/16 applies at finite parameters.

The entropy upper at spatial extents >=4 is O(log beta), independently of volume, so that regime follows for this sufficient bound, assuming the inherited Stage61 result. For a prescribed family of elementary plaquettes, linearity gives an expected fraction of present plaquette circuits under the normalized squared-amplitude law at least c_4/[4(1+c_4)], if the same sufficient band check holds for each. This also applies to the actual vacuum (aE=0). It is a first-moment statement, not a lower probability that all prescribed circuits occur, nor independent conditional presence. No union over the entire lattice or rare-state density ratio is used. There is no claimed extension of the small multiplier error (4) to a long winding cycle.

## 4. Why this is not yet a centered spectral contraction

Equation (2) links the actual loop amplitude vector to its image under the physical local multiplication s². It provides nontrivial control of a specified contour in the true interacting operator, rather than a bound on the identity-diagonal normalized bare kernel. However all estimates depend only on squared magnitudes or local multiplier errors. In particular even the vacuum and a centered near-unit state can both satisfy the identical presence lower. Orthogonality of their feature vectors follows from <A1,Af>=<1,Pf>=0 for centered f, but (3) gives no constraint on the relative phases or other correlations sufficient to rule out two such orthogonal large vectors. The reference count factorization of Stage201 does not carry over to squared amplitudes of f. It would be invalid to combine the presence lower with a product estimate from that reference law.

No independent upper below 1-ca for the centered retained P_N of Stage202 is obtained. The actual physical gap, spatial scale, continuum construction and all-group extension remain open. The next meaningful target is a constraint on coherent amplitudes of centered states (or a different collective mechanism); simply accumulating positive count lower bounds cannot establish it. No novelty or formal proof verification claim. All Stage153 global gates remain open. Independent review required, including inherited Stage61.

## 5. Implementation

continuum-vacuum-even-loop-insertion.mjs evaluates safe rational lower budgets for (3), using dyadic probability uppers from Stage202 and (4), supplied entropy upper, and the check p_N+delta²<=r/8. The result is zero if that sufficient check fails. The materialization cap on probability exponents only weakens an upper. Diagnostics verify the weight ratio, a signed finite amplitude model, and the small-error arithmetic. These are not Wilson integration, actual contour sampling, physical spectral computation or independent proof verification.
