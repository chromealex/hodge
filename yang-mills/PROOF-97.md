# Stage 97 — relative exceptional energy for bounded-local-degree gradients

Scope: actual finite periodic untwisted 4D SU(2) Wilson law, extents >=4. The local polynomial estimates hold at beta>=0; use the actual Stage96 event tail only for beta>=8 and extents divisible by four. This is a relative exceptional-energy estimate on an explicitly restricted observable class, NOT an all-L2 form estimate, a heatbath gap, or a physical transfer gap. Independent mathematical review is required.

## 1. A uniform one-link polynomial evaluation bound

Write mu for the Wilson law. Given all other links, a link q in S^3 has the exact density exp(h dot q)/Z(h) relative to normalized Haar, with |h|<=6 beta (six incident faces, each a unit staple). Rotate the ambient R^4 so h points in the first coordinate direction; if h=0 choose any axis. This preserves the degree and sup norm of the restriction p of any real ambient polynomial of total degree <=d.

Use the stereographic chart q(x)=(1-|x|^2,2x)/(1+|x|^2), x in R^3. Normalized Haar has density 4/pi^2*(1+|x|^2)^(-3). The polynomial is p(q(x))=P(x)/(1+|x|^2)^d, with total degree P<=2d. Let n=2d+1, N=n^3, and write its coefficients c_alpha in the full tensor monomial index set 0<=alpha_i<=2d, with zero coefficients for total degree>2d. Since |x^alpha|<=(1+|x|^2)^d on R^3 for all nonzero terms, Cauchy-Schwarz and continuity at the omitted pole give

    sup_(S^3) |p|^2 <= N sum_alpha |c_alpha|^2.

Let G be the n by n univariate Gram matrix G_ij=int_(-1)^1 t^(i+j) dt, indices 0..2d. It is positive definite because a nonzero polynomial cannot vanish on an interval. Put g=det(G)/(tr G)^(n-1)>0. Each eigenvalue is <=tr G, so lambda_min(G)>=g. The three-dimensional tensor Gram G^(tensor 3) has minimum eigenvalue >=g^3. For 0<r<=1, scale x=rt and use |alpha|<=2d to get

    int_[-r,r]^3 |P(x)|^2 dx >= r^(4d+3) g^3 sum_alpha |c_alpha|^2.

Choose r=2^(-j), where j is the smallest integer >=2 with 2^(2j)>=16(1+6 beta). Then r<=1/(4 sqrt(1+6 beta)) and r>1/(8 sqrt(1+6 beta)) (the beta=0 endpoint also satisfies this). On the cube, |x|^2<=3r^2<=3/16. The tilted density is >=exp(-2|h||x|^2)>=exp(-3/8)>1/2, since Z(h)<=exp(|h|) and log 2>=1/2. Haar chart density is >=1/32 (pi<4 and (1+|x|^2)^3<8), and (1+|x|^2)^(-2d)>=4^(-d). Combining all bounds gives

    E_mu[ |p(q)|^2 | other links ] >= kappa_d(beta) sup_(S^3)|p|^2,
    kappa_d(beta)=r^(4d+3) g^3/(64*4^d*N)>0.

The bound is uniform in the fixed exterior, the volume, the polynomial coefficients and the direction of h. No numerical approximation to the Wilson measure is used. It is very conservative, but kappa_d(beta) is bounded below by a positive d-dependent constant times (1+6 beta)^(-(2d+3/2)). For any marginal over a subset of links, the conditional law of one retained link given the other retained links is a mixture of the full one-link conditionals. The same evaluation inequality holds by the tower property for polynomials whose coefficients depend on those retained links. Iterating over k coordinates proves, for any fixed tuple z* and any polynomial P of degree <=d separately in each of k link variables,

    E_mu |P(Z)|^2 >= kappa_d(beta)^k |P(z*)|^2.

The iteration applies the evaluation inequality to one coordinate at a time, evaluates it at the corresponding fixed coordinate of z*, and integrates the remaining marginal. It does not assert independence.

## 2. Relative conditional energy bound

For a real observable F and link e, define its Haar-centered dependence

    p_e(q,Z)=F(q,Z)-int F(t,Z) dHaar(t).

Assume p_e depends only on q and at most k other links Z and is a polynomial of degree <=d separately in every one of these k+1 quaternion variables. F itself may be a sum extending throughout the lattice; terms independent of e cancel. Equalities can be taken almost everywhere with the polynomial representative. Write M_e=sup_(q,Z)|p_e(q,Z)|. If M_e=0 the e energy is identically zero.

Let V_e=Var_mu(F|all other links). At fixed exterior, variance is inf_c E_mu |p_e-c|^2. The Haar average of p_e is zero, so |c|<=sup|p_e-c| and sup|p_e|<=2 sup|p_e-c|. Section 1 therefore yields

    (kappa_d/4) sup_q |p_e(q,Z)|^2 <= V_e <= sup_q |p_e(q,Z)|^2.

The upper uses c=0. Choose a maximizing tuple (q*,Z*) for M_e, which exists on the compact product. Apply the marginal evaluation inequality to the polynomial p_e(q*,Z) in the k coordinates to obtain the unconditional lower

    E_mu V_e >= (kappa_d^(k+1)/4) M_e^2.

For ANY event D measurable off link e, with Pr_mu(D)<=p, the upper gives E_mu[1_D V_e]<=p M_e^2. In combination,

    E_mu[1_D V_e] <= eta E_mu V_e,
    eta=min(1,4 p/kappa_d^(k+1)).

This bound is relative, not an absolute bound by an assumed global oscillation of F. It holds without a bound on the coefficients, their spatial variability or the total number of terms in F. The locality and degree of the Haar-centered dependence, however, are essential.

## 3. Application to the Stage96 exceptional pair energy

For every unordered neighboring pair {e,f}, the bad exterior D_ef is independent of both links, so the preceding result applies separately to V_e and V_f. For beta>=8 and extents divisible by four, insert the Stage96 actual Wilson tail p=min(1,10 exp[-(7 beta delta/160-24 B_ent)_+]) at any fixed 0<delta<=2. If d,k are fixed uniformly over e and B_ent=o(beta), the relative factor eta tends to zero exponentially up to a polynomial prefactor in beta (the explicit polynomial exponent is (k+1)(2d+3/2)). This holds at fixed volume and along sequences satisfying the stated entropy condition. The conclusion is not uniform when d or k are allowed to grow without control.

For nonnegative symmetric pair coefficients c_ef and C=max_e sum_(f neighboring e)c_ef, summation gives

    sum_{e,f} c_ef E_mu[1_(D_ef)(V_e+V_f)]
        <= eta C <F,H F>,    H=sum_e Q_e,

where the pair sum is unordered. In particular the Stage96 exceptional correction, with good-exterior angle rho_good, is at most (1-rho_good) eta C <F,H F>. This is a genuine relative collective correction on the specified class. It can be inserted into the weighted Stage95 second-moment comparison on this class, if its other hypotheses hold; no spectral conclusion follows from that restricted inequality alone.

Example: arbitrary finite linear combinations of traced Wilson loops of length <=L, with any coefficients, are covered at every fixed L. Only loops containing e survive Haar centering in e. Their support is within graph distance L of e, hence a bounded number k of nearby links independent of volume. Quaternion multiplication and inversion on S^3 are polynomial (inversion is conjugation), and each link degree is at most L, even when a loop revisits a link. Products of a bounded number of bounded-length loops are covered if each product's support is within a fixed neighborhood of every link it contains (disconnected products with arbitrarily distant factors need not qualify). Gauge invariance is compatible with the bound but not required.

## 4. Remaining obstruction, not a proof of the gap

The Stage96 localized invariant trial is not constrained to have fixed degree and fixed local dependence. The union over increasing degrees and neighborhoods is not a class with one uniform eta<1. Density of polynomial observables does NOT extend this estimate to all L2; the constants can diverge or saturate at one. Nor has it been shown that heatbath low-energy eigenvectors, or approximants with sufficiently controlled relative energy, belong to this class. Even applying the heatbath conditional expectations to polynomials generally introduces nonpolynomial functions of staples. The typical pair angle itself does not give a collective contraction (18 neighbors), and the Stage95 local gap threshold remains a separate issue. The rate-one stochastic heatbath spectrum is not the physical transfer spectrum; physical scale setting and the continuum construction remain open.

Next: prove a quantitative approximation or regularity estimate for low-energy invariant vectors with explicit beta/volume dependence, or build a collective comparison not relying on that approximation. An adequate result must control the energy of the approximation error, not merely its L2 distance.

## 5. Implementation

local-polynomial-energy.mjs computes exact BigInt rational Gram determinant/trace bounds, the dyadic cap and kappa, relative eta and the weighted correction. The implemented degree and neighborhood limits are numerical resource guards, not hypotheses of the theorem. The CLI uses the conservative dyadic Stage96 probability upper (which is capped at 4096 decay bits in that implementation; the analytic tail is not capped). Arithmetic tests do not independently verify the analytic arguments or evaluate full Wilson integrals. No novelty or formal verification claim.
