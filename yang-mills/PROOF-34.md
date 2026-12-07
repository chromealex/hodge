# Stage 34 — relative physical fiber energy and exact spatial-projection memory

Scope: pure SU(2) Wilson ground-state Markov transfer at finite periodic spatial volume. Section 1–3 give an actual all-beta conditional-variance/energy estimate for a specified set of raw spatial links. Its UV consequence is conditional on Stage 17 H_UV. Sections 4–5 give an abstract relative full-space spectral bridge, not a proof of its collective hypotheses at weak coupling. No new uniform weak-coupling mass gap, continuum construction, novelty or formal verification claim.

## 1. Conditional cross-odds imply a sharp squared-correlation bound

We first prove a general joint-law lemma. Let X,Y have a strictly positive joint density p(x,y) relative to a product of reference probabilities. Suppose
    p(x,y)p(x',y')/[p(x,y')p(x',y)] <= exp(4t)
for all relevant pairs (essential bounds suffice), t>=0. This ratio is unchanged by multiplying the density by a function of x or a function of y. For two conditional rows of Y given X, the normalized likelihood ratio has essential range [l,u], with l<=1<=u and u/l<=exp(4t). For any likelihood ratio Z in [l,u] with mean one, the convex chord upper on (Z-1)_+ yields TV<= (u-1)(1-l)/(u-l) if u>l. With R=u/l, this expression equals (R+1-Rl-1/l)/(R-1)<= (sqrt(R)-1)/(sqrt(R)+1), by AM-GM. The equality case R=1 is TV=0. Hence both conditional row diameters (in the forward and backward directions) are <=theta=tanh(t).

For the conditional expectation operator B:L2(Y)->L2(X), B f=E[f(Y)|X], the adjoint is the reverse conditional expectation. Both preserve constants. On bounded functions the oscillation of B f is <=theta osc(f), and the reverse operator has the same contraction. The positive selfadjoint Markov operator B*B on L2(Y) consequently has oscillation contraction theta^2. For a bounded centered f its autocorrelation at power n is at most a finite prefactor times theta^(2n), by invariance of the marginal and the oscillation estimate. The positive spectral theorem excludes spectral mass above theta^2. Bounded centered functions are dense in L2, so the bound holds on the full centered subspace; no compactness of the conditional kernel is needed. Thus
    Var(E[f(Y)|X]) <= theta^2 Var(f(Y)),
    E Var(f(Y)|X) >= (1-theta^2) Var(f(Y)).
This is stronger than using a single product-density minorant exp(-4t). All conditional statements can be made almost everywhere using regular conditional distributions on the compact standard Borel field spaces below. The finite rational table diagnostic verifies the two TV bounds and the resulting centered spectral inequality by weighted PSD tests; it does not calculate an SU(2) joint integral.

## 2. Apply the lemma to the actual Wilson transfer, conditioning on retained links

Use the full auxiliary ground-state Markov transform P of Stage 25 on X=SU(2)^M, stationary law mu=h^2 Haar. Its reversible joint law of consecutive slices U,V has density proportional to
    w(U)h(U) w(V)h(V) exp(beta sum_e U_e dot V_e)
relative to product Haar. The vacuum h is strictly positive continuous at fixed volume. The physical restriction is exactly the orbit Markov transfer of Stage 27.

Fix a set F of m distinct spatial links. Condition on V outside F, denoted Z. More generally Z may also include specified measurable gauge-equivariant functions of V, provided that on every conditional fiber only the m links of F can vary. Disintegrate the stationary V law along Z, and use the actual joint density on U and the resulting V fiber; this is legitimate since at fixed finite volume the two-slice density relative to mu times mu is strictly positive bounded and bounded away from zero. The one-variable weight factors and the fixed contributions from links outside F cancel in every joint cross ratio. Its logarithm is exactly
    beta sum_(e in F) (U_e-U'_e) dot (V_e-V'_e)
up to sign, bounded in absolute value by 4 beta m. This uses the chord diameter two of a unit quaternion, not a perturbation or a small-field approximation. The preceding lemma, applied for almost every Z, gives
    E Var(f(V)|U,Z) >= sech^2(beta m) E Var(f(V)|Z).
The law of total variance gives E Var(f(V)|U)>=E Var(f(V)|U,Z). Stationarity and reversibility imply
    E Var(f(V)|U)=||f||^2-||P f||^2=<f,(I-P^2)f>.
Let Pi=E[.|Z] in the stationary L2 space and Q_F=I-Pi. The last two displays prove the actual form inequality
    I-P^2 >= kappa Q_F,  kappa=sech^2(beta m).
It holds also for noncentered functions. Since 0<=P<=I, I-P^2<=2(I-P), hence
    I-P >= (kappa/2) Q_F.
For f in ran Q_F, ||P f||<=tanh(beta m)||f||. In particular its compressed fiber operator R=Q_F P Q_F obeys
    0<=R<=tanh(beta m) I_F,
    I_F-R>= [1-tanh(beta m)] I_F.
Both kappa and 1-tanh(beta m) are >=exp(-2 beta m). These are relative bounds on the full conditional-mean-zero subspace, not merely probabilities of local rare events.

For the specified retained raw links the conditional-expectation projection commutes with the spatial vertex gauge action: mu is invariant and the retained sigma algebra is stable under that action, so the unique orthogonal projection onto it is equivariant. The same holds for any additionally retained gauge-equivariant coordinates whose sigma algebra is stable. Thus on invariant f the projection maps to physical invariant functions, identifiable with invariant functions of the retained data. All displayed form inequalities restrict to the actual physical Hilbert space in the ground-state representation. We have not replaced a physical orbit bridge by a fixed representative bridge. The proof uses the auxiliary consecutive-slice joint law, whose ground-state transfer restricts to the physical one, and gauge-equivariance of the projection. For more general nonequivariant coordinate choices this restriction would require a separate justification.

Every exact time power P^B, B>=1, also obeys I-P^(2B)>=I-P^2 and I-P^B>=I-P. This gives the same relative form bounds on those powers, not the false bound obtained by exponentiating a noninvariant compression. The estimates are uniform in the surrounding volume for a FIXED m. They do not give a collective Poincare inequality for the range of Pi.

## 3. Low-energy spectral localization and a scale-compatible one-link estimate

Let a>0 be the fine temporal step, and let psi be a unit physical vector in the energy band H_phys<=E, E>=0, where H_phys=-log(P)/a on the physical ground-state representation (include the vacuum). It may be an arbitrary superposition of eigenvectors in this band. Spectral calculus gives <psi,(I-P^2)psi><=1-exp(-2aE)<=2aE. By section 2,
    ||Q_F psi||^2 <= min(1, (1-exp(-2aE))/kappa)
                   <= min(1, 2aE exp(2 beta m)).
This is a norm estimate for physical low-energy states after removing a specified fiber, not a statement that all their configurations are close or that the surviving observable algebra is complete after extensive spatial blocking.

Under the conditional H_UV of Stage 17, a/a0 is comparable to beta^(51/121) exp(-s beta), s=3 pi^2/11. For fixed E,a0 and m=1, the last upper tends to zero since s-2>0. It is uniform in the surrounding finite volume wherever the specified scale relation holds uniformly. For m>=2 this particular upper is not asymptotically small, since 2m>s. Failure of an upper estimate does not show that an actual residual stays nonzero. Even for m=1, a sum over all M~a^-3 eliminated links cannot be bounded uniformly just by summing these estimates. Nor does an arbitrary sequence of conditional projections commute, or preserve the earlier energy bound after applying a projection. A simultaneous spatial coarse variable usually has fibers where many links can vary. Thus the local result does not establish a uniform physical gap or justify throwing away a collective slow mode.

The rational calculator uses k=ceil(2 beta m / log2_lower) and p=2^-k<=exp(-2 beta m), rather than the much coarser conversion k=ceil(4 beta m) which would lose the useful s-2 slope. The logarithm enclosure comes from Stage 17. It reports k symbolically if enormous, a fiber deficit lower p and form coefficient p/2. For finite-spacing bands it also uses the analytic upper in logarithmic form. For H_UV the interval of t=log(a0/a) gives the upper log(2 E a0)+2 beta m-t_lower, with outward rational rounding. Finite-precision probability estimates are rounded upward, not to zero. The UV hypothesis remains unproved.

## 4. Exact spatial projection generates memory, not a Markov time power

Consider any positive selfadjoint Markov contraction P on L2(mu) fixing the constant vacuum, e.g. the actual physical P or P^B at the chosen time step L. Let Pi be an orthogonal projection fixing that vacuum, for example conditional expectation onto coarse physical variables, and Q=I-Pi. In the retained/fiber decomposition write
    P = [[C, L_c*],[L_c,R]].
Here L_c denotes the off-diagonal operator, not the physical time L. C is a compression, and for conditional expectation it is the one-step coarse stationary pair-law Markov operator. The exact coarse path generally is NOT Markov; Pi P^n Pi need not equal C^n. Define X_n=Pi P^n Pi restricted to retained space, X_0=I, X_1=C. Multiplying blocks and eliminating the lower-left recurrence gives
    X_(n+1)=C X_n+sum_(j=0)^(n-1) K_j X_(n-1-j),
    K_j=L_c* R^j L_c   (n>=1).
Indeed the lower-left block Y_(n+1)=L_c X_n+R Y_n with Y_0=0, and X_(n+1)=C X_n+L_c*Y_n. These identities are exact finite-spacing operators. K_j>=0 because R>=0; they annihilate the retained vacuum. If I-R>=eta I with eta>0,
    M=sum_(j>=0) K_j=L_c*(I-R)^-1 L_c,
    0<=sum_(j>=n) K_j <= (1-eta)^n K_0/eta.
No truncation of physical states is implicit here. The zero-energy Schur effective deficit of I-P is A-M with A=I-C. The memory can cancel much of the apparent coarse deficit even if C looks gapped. Thus simply replacing the spatial coarse path by powers of C is not justified. This supplements Stage 17's full-space comparison and Stage 31's exceptional-state trace: here Pi is an orthogonal conditional projection, not a projection onto a configuration subset, and A-M is an effective quadratic form, not assumed to be a Markov generator.

A sufficient relative memory witness is K_0<=kappa_0 A and sum_(j<n) K_j<=sigma A. Then M<=rho A with rho=sigma+kappa_0(1-eta)^n/eta. These are form inequalities on the centered retained space, not ordinary norm errors per time step. Exact rational or symbolic scalar tails can be used, but the actual K_j inequalities need independent proof.

## 5. A full-spectrum relative energy comparison at the fine or coarse step

Work on the orthogonal complement of the vacuum, which respects the decomposition since Pi fixes it. Suppose
    A=I-C>=gamma I on centered retained space,
    F=I-R>=eta I on the fiber,
    M=L_c* F^-1 L_c<=rho A,
with 0<gamma,eta<=1 and 0<=rho<1. These are hypotheses on the ACTUAL projected transfer. They can be used at the fine physical step a or an exact coarse step L=Ba. There is no assumption of independence or that P preserves either block.

For 0<d<eta, F-dI >=(1-d/eta) F, so
    L_c*(F-dI)^-1 L_c <= rho eta/(eta-d) A.
By the Schur quadratic form criterion, I-P-dI is positive if
    [1-rho eta/(eta-d)] gamma >=d
with the prefactor nonnegative. For rho>0 the smaller root
    d_* = 2(1-rho) gamma eta /
      [gamma+eta+sqrt((gamma-eta)^2+4 rho gamma eta)]
lies strictly below eta and gamma and satisfies this inequality at equality (multiply by eta-d). For rho=0 the memory is zero, L_c=0, so d_*=min(gamma,eta). Thus the full excited spectrum of P is <=1-d_* and
    Delta >= -log(1-d_*)/L >= d_*/L.
A convenient weaker lower is (1-rho) gamma eta/(gamma+eta), since the discriminant square root is at most gamma+eta. When gamma,eta are of order a and rho is uniformly bounded below one, the physical gap estimate is of order one. For example gamma=eta=a and rho=1/4 give d_*=a/2, exactly. Unlike the additive one-step transfer norm comparison of Stage 17, this sufficient relative form comparison does not require the dimensionless MEMORY FRACTION rho to be exponentially small in beta. The example is hypothetical, not Wilson spectrum data. The actual coarse gap and memory fraction must still be established.

For a fixed m-link fiber, section 2 already supplies actual eta>=exp(-2 beta m) and the form bound I-P>=c Q with c=kappa/2. There is also an automatic relative memory estimate M<= (1-c) A: since F<=I and I-P>=c Q, the block matrix with A,L_c and F-c I is positive (the off-diagonal sign is immaterial). Increase its lower-right block to (1-c)F>=F-c I, and take its Schur complement. This works also after exact time powers, with the same c. It guarantees a relative fraction below one at finite beta for that fixed fiber, but the available margin c tends to zero. It does NOT prove a uniform relative fraction, an actual coarse spectral gap, or a coarse model governed by the Stage 16 RG. In the UV limit the one-link eta/a lower can grow because s>2, yet the automatic memory margin can still destroy a coarse gap of order a; multiple eliminations require a new quantitative relative estimate. The code reports the automatic dyadic weaker margin p/2 explicitly. This is why the relative bridge is a reduction of the missing spectral transition, not its solution.

## 6. Implementation, tests and open obligations

relative-spectrum.mjs implements the all-beta fiber coefficient, energy-band bound, conditional UV audit, relative spectral bridge, memory tail calculator, exact finite symmetric positive contraction audit and finite joint-odds audit. The matrix audit checks positivity and contraction, the common vacuum, all coarse/fiber/memory hypotheses with rational PSD elimination, the exact memory recurrence against direct powers, a rigorous finite memory tail, and the resulting full gap inequality independently. These matrices and joint tables are illustrative models, not computed Wilson transfer spectra. All arithmetic is exact BigInt rational or outward dyadic; diagnostic and symbolic exponent budgets are explicit. Tests are not independent mathematical or Lean verification.

The remaining task is actual collective coarse deficit and relative memory control at bounded physical time, or an alternative uniform physical spectrum theorem, including exceptional sectors and winding modes. Stage 34 proves local relative energy control without large-field hypotheses; it does not prove that the local estimate composes into that collective result. Nonperturbative physical scale, continuum existence/nontriviality, reconstruction and extension beyond SU(2) remain open. No Millennium solution or novelty claim.

References: PROOF.md and PROOF-25.md (positive transfer and stationary joint density), PROOF-17.md (conditional UV scaling and full-space spectral comparison), PROOF-23.md (physical observable space), PROOF-27.md (actual physical ground-state restriction), PROOF-31.md (relative Schur energy), PROOF-33.md (UV audit). The cross-odds, conditional energy and memory comparison arguments are proved directly here.
