# Stage 227 — uniform polynomial approximation of exact star actions and relative correlation transfer under subsequent elimination

Baseline a01d0ea9fe4a1c196158f8579c4b8886f1bba169. Actual finite SU(2) Wilson law with the conflict-independent star decimation of Stage226. The estimates here are pointwise, so they apply with arbitrary fixed central twist signs and do not use Stage53. They also apply on rectangular periodic lattices with compatible even extents >=4. We replace the exact local star LOG potential, not the original exponential plaquette weights used in Stage86. Obtain global normalized measure comparison at logarithmic coupling, stable under arbitrary subsequent exact integrations, and relative comparison of two-observation maximal-correlation deficits. No assertion of an iterated local polynomial RG closure, actual coarse contraction or physical mass gap. Independent review required.

## 1. Exact positive coefficient Chebyshev expansion of the integrated star action

Use the notation of Stage226: D=(36-h^2)/2 in [0,18], z(t)=integral exp(t q0) dHaar on S^3, W_beta(D)=log z(6 beta)-log z(beta sqrt(36-2D)). For beta=0 this action is zero; assume beta>0. The scalar Haar density (2/pi)sqrt(1-x^2) on [-1,1] gives z(t)=2 I_1(t)/t with continuous value one at zero. For example integrating its even power series yields z(t)=sum_(k>=0) (t^2/4)^k/[k!(k+1)!].

Use the classical Bessel infinite product, NIST DLMF 10.21.15 (https://dlmf.nist.gov/10.21.E15), and I_1(t)=-i J_1(i t). Writing j_k for the positive zeros of J_1, this gives
    z(t)=prod_(k>=1)(1+t^2/j_k^2).
All factors are positive for real t and the product converges. No new Bessel-zero theorem is claimed. The first positive zero is >1: for 0<x<=1 the alternating series for 2 J_1(x)/x has first term one and second term -x^2/8, decreasing subsequent term magnitudes, so the sum is positive. Thus every j_k>=1.

Set x=D/9-1 in [-1,1], and define
    r_k=(sqrt(j_k^2+36 beta^2)-j_k)/(sqrt(j_k^2+36 beta^2)+j_k).
Each r_k belongs to (0,1). Direct algebra gives
    (j_k^2+36 beta^2)/(j_k^2+18 beta^2(1-x))
      =(1+r_k)^2/(1-2r_k x+r_k^2).
Writing x=cos theta and expanding log(1-r exp(i theta)) yields
    W_beta(D)=2 sum_(n>=1) a_n [T_n(x)-(-1)^n]/n,
    a_n=sum_(k>=1) r_k^n,                                  (1)
where T_n is the degree-n Chebyshev polynomial of the first kind. The constant term is chosen so that the action vanishes at D=0. Although a_n are positive, the basis terms need not all be nonnegative for a general x.

To justify the sum exchanges and obtain a quantitative majorant, evaluate the individual log-product contribution at x=1:
    log[(1+r_k)^2/(1-r_k)^2]
       =4 sum_(n odd>=1) r_k^n/n >=4 r_k.
Summing gives 4 sum_k r_k <= W_beta(18)=log z(6 beta)<=6 beta. Further,
    1-r_k=2j_k/(sqrt(j_k^2+36 beta^2)+j_k)
        >=1/(1+3 beta).
The inequality uses sqrt(j_k^2+36 beta^2)<=j_k+6 beta and j_k>=1. Hence r_k<=r_*:=1-1/(1+3 beta)<1. The bound a_n<=r_*^(n-1) (3 beta/2) proves absolute uniform convergence of (1). All coefficients are independent of L, and the argument needs no asymptotic estimate of the large-index Bessel zeros.

## 2. Global action error with logarithmic-scale polynomial degree

Let W_beta,N be the partial sum of (1) through n=N, N>=1. It is an actual real polynomial in D of degree <=N and thus a finite local polynomial in the same fifteen pair-staple defects. It is exactly gauge invariant, with W_beta,N(0)=0. Its uniform error satisfies
    sup_(D in [0,18]) |W_beta(D)-W_beta,N(D)|
      <=4 sum_k sum_(n>N) r_k^n/n
      <=6 beta (1+3 beta) exp[-N/(1+3 beta)]/(N+1)
      =: delta_N.                                         (2)
Here use the geometric tail, sum r_k<=3 beta/2 and r_*^N<=exp[-N/(1+3 beta)]. The polynomial may have either sign of pointwise error; no unjustified upper-envelope assumption is needed.

For the m deleted stars of Stage226 replace each exact W_beta by W_beta,N and keep all untouched Wilson plaquettes. Let A and A_N denote the total exact and approximate actions in the same additive convention. Then on EVERY retained configuration
    |A-A_N|<=m delta_N.
For desired total action error epsilon in (0,1], it suffices to choose the integer
    N>=max(1, ceil((1+3 beta) log(max(1,6 beta (1+3 beta)m/epsilon)))).
With this choice m delta_N<=epsilon. For an L^4 lattice m=L^4/8, beta=O(log L), and epsilon=L^(-p) for any fixed p>0, the sufficient degree is O((log L)^2). This is a conservative global budget with a rigorously defined coefficient series. It is not a claim that a fixed degree works globally, that the polynomial has a small Stage16 interaction norm, or that its coefficients have already been computed to numerical precision. To evaluate the polynomial in a certified implementation one must also enclose the coefficient sums; the theorem uses the exact mathematical coefficients.

Let nu and nu_N be the corresponding normalized retained marginals, and use the same normalized Haar reference. Integrating exp(-A) and exp(-A_N) and using the pointwise comparison gives
    exp(-epsilon)<=Z_N/Z<=exp(epsilon),
    exp(-2epsilon)<=dnu_N/dnu<=exp(2epsilon).               (3)
In particular TV(nu_N,nu)<=min(1,(exp(2epsilon)-1)/2) in the supremum-of-events convention. Both directed KL divergences are <=2epsilon. In contrast with Stage226's fixed-degree entropy density estimate, this is a full normalized probability comparison, tending to zero even with volume L^4 at the specified growing degree.

## 3. Exact subsequent elimination does not amplify the global error

Let Y be any subsequent deterministic retained observation, in particular any sequence of exact marginal integrations, including merging the original deleted components as in Stage86 or restricting to invariant loop variables. More generally let the same Markov observation kernel act on both laws. The pushforward likelihood ratio is the conditional expectation of dnu_N/dnu on the observed output under the exact augmented law; thus (3) remains true for the resulting marginals. This proves that the global error of the INITIAL polynomial substitution does not grow under any number of further exact eliminations. The observation can depend on L, provided it is identical for the two laws. For raw retained exterior conditionals the same elementary normalization argument compares directly the restricted actions; any pointwise action error on that conditional support gives twice the error in the conditional log-density ratio.

For multiple actual approximate stages there is a separate, precise sufficient budget: if at stage j the new approximate law has a density ratio in [exp(-2 epsilon_j),exp(2 epsilon_j)] relative to the exact pushforward of the preceding approximate law, then positivity of the common marginalization and multiplication of successive density ratios give a final ratio in [exp(-2 sum_j epsilon_j),exp(2 sum_j epsilon_j)] relative to the exact pushforward of the initial law. This follows by induction. It does NOT prove that the local polynomial star construction remains applicable after the next integration. Generated interactions need not retain the single-star form. Only the one initial substitution and arbitrary subsequent EXACT integrations have been justified unconditionally here. Fubini regrouping is not an efficient computational RG algorithm.

## 4. Relative comparison of collective correlation deficits, not just TV

There is a useful stronger consequence of (3) at any finite volume. Consider any two observations X,Y measurable on the common retained configuration space (or obtained through an identical joint observation kernel). For f(X) of finite variance, conditional expectation is the optimal L2 predictor:
    R_nu(f;Y)=inf_g E_nu |f(X)-g(Y)|^2
             =E_nu Var_nu(f(X)|Y),
    Var_nu f=inf_c E_nu |f(X)-c|^2.
The infimum ranges are the same under both laws, because (3) makes their L2 norms equivalent; constants c are included and complex functions may be treated by real and imaginary parts. For each nonnegative squared error the density comparison gives multiplicative factors exp(+-2epsilon). Taking infima therefore gives those factors for BOTH R_nu and Var_nu. For every nonconstant f,
    exp(-4epsilon) R_nu(f;Y)/Var_nu f
       <= R_nu_N(f;Y)/Var_nu_N f
       <= exp(4epsilon) R_nu(f;Y)/Var_nu f.                 (4)

Let rho_nu be the maximal correlation between the two observations, i.e. the centered conditional expectation norm from X functions to Y functions. By the total-variance identity, 1-rho_nu^2=inf_(f nonconstant) R_nu(f;Y)/Var_nu f. If either observation space is trivial, take rho=0 and the comparison is immediate. Otherwise take the infimum of (4):
    exp(-4epsilon)(1-rho_nu^2)
      <=1-rho_nu_N^2
      <=exp(4epsilon)(1-rho_nu^2).                        (5)
This is a relative comparison of the potentially small correlation deficit, not an additive TV bound, and requires no a priori mixing or bounded test observables. It applies to gauge-invariant observations, including all their square-integrable functions. The result is on the SAME finite law and the SAME observation maps. In particular it would transfer an independently established uniform maximal-correlation deficit for a polynomial reference on such a finite retained law. It does not supply that deficit.

For physical spectra of the vacuum stationary path, one must first identify the required actual observation law and justify the stationary limit. The current finite periodic Wilson estimates have an error budget involving the full number of replaced stars; at growing temporal circumference one can increase N accordingly, but then the reference actions vary with that circumference. We have not proved that they define a fixed reference physical transfer, preserve reflection positivity or yield a stationary contraction. Nor has the specific star deletion been proved to retain all physical low-energy modes. Stage218's different stepped-skeleton observability theorem cannot be silently transferred to this geometry. The finite-law statement (5) is not itself a mass-gap bridge.

## 5. Handoff and decision

Compared with Stage226 we now have a global approximation of the exact effective LOG action with a sufficient polynomial degree O(log^2 L) at logarithmic coupling and polynomially vanishing total error. The initial error does not amplify under further exact integrations; (5) gives a relative collective-correlation comparison, should a reference contraction be proved. The only external mathematical input used here is the classical Bessel product, with reference above. The polynomial action retains strong interactions and no stable multiscale low-mode class has yet been established. Original positive-polynomial weight integration from Stage86 is a different earlier approximation route; neither is a proof of infrared entrance.

Next acceptance target: identify a reference law on an observation with proven physical spectral retention and obtain an independent collective correlation estimate there. Alternatively prove an actual iterated local action control with a norm that implies that correlation estimate. Improving the Chebyshev degree alone will not close a global gate. All six continuum gates remain open. No numerical Wilson integral, coefficient computation, full test run, formal proof verification, or independent review is claimed; no novelty or Millennium solution claim.
