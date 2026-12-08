# Stage 184 — exact posterior noise identities, temporal defect bound and spectral-state covariance tails

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, stationary restored Euclidean path, beta>0 (beta=0 limit for the defect identity). Use Stage183's exact interacting Gaussian augmentation of the stationary temporal-gauge pair, restricted to physical invariant states when considering the transfer. Prove an all-beta volume-independent temporal-face mean-defect upper and actual posterior covariance tails including physical low-energy states. These are unconditional probability and spectral-state estimates, NOT the covariance-weighted collective Poincare inequality of Stage183. Independent analytic review required.

## 1. Exact independent noise and total covariance identities

Retain Stage183 notation: U,V have the exact stationary raw pair density b(U)b(V) exp(beta U dot V)/lambda against product Haar, with b=w h from the actual vacuum. At fixed xi their conditional laws are independent identical pi_xi. Equivalently, on the full augmented probability space,
    xi=sqrt(beta)(U+V)+G,
where G is a standard independent Gaussian vector in R^(4M), M the number of spatial links. Independence here is of G from the ENTIRE pair (U,V), not from xi. Let m(xi)=E_pi U, C(xi)=Cov_pi(U,U). The posterior noise moments are
    E[G|xi]=xi-2 sqrt(beta) m(xi)=S(xi),
    Cov(G|xi)=2 beta C(xi).                              (1)
The second equality uses conditional independence of U,V given xi, not a factorization over links. S is exactly the score grad Phi of the latent negative log density Phi=|xi|²/2-2log Z(xi) (Stage183), with the sign convention for negative log density. In particular
    E S=0,  E[S S^T]+2 beta E C=I.                     (2)
This is the law of total covariance for the actual independent Gaussian noise. No log-concavity or spatial mixing is needed. It implies E C<=I/(2 beta), a volume-independent matrix upper for deterministic directions. It does NOT imply a pointwise upper on the random covariance C.

At every finite spatial lattice the positive smooth latent density has Gaussian tails up to an exponential linear in |xi|: since U has length sqrt(M), Z(xi) is bounded above and below by constants times exp(+-sqrt(beta M)|xi|). Its score is bounded in norm by |xi|+2sqrt(beta M). Thus all integrations by parts below are justified by radial cutoffs with errors tending to zero. Alternatively the identity E[xi S^T]=I follows directly from independence of G and the pair and (1). Indeed E[xi G^T]=I. Gauge invariance implies E xi=0.

## 2. Temporal plaquette mean defect: a sharper exact bound

For a fixed spatial edge e put d_e=E(1-U_e dot V_e), which equals the mean of the corresponding ORIGINAL temporal plaquette defect in the stationary restored path. This equality uses the exact temporal-gauge restoration of Stage35, not equality of temporal and spatial defects. The simultaneous vertex gauge action and the distinct unordered endpoint pairs imply block diagonality of the covariance matrices as in Stage183: a center gauge at an endpoint of one but not the other flips precisely one link vector, and independent left/right endpoint rotations make each diagonal block scalar. In particular
    E C_ee=(d_e/4) I_4,
    E[xi_e xi_e^T]=(1+beta(1-d_e/2)) I_4.
The second identity follows from independence of G and |U_e+V_e|²=4-2(1-U_e dot V_e). By (2),
    E[S_e S_e^T]=(1-beta d_e/2) I_4.
For a fixed unit vector v in that four-dimensional block, E[(v dot xi_e)(v dot S_e)]=1. Cauchy-Schwarz therefore gives
    1 <= (1+beta-beta d_e/2)(1-beta d_e/2).               (3)
This is a finite-dimensional information inequality for the actual latent law. It does not assume Gaussianity of xi. Set x=beta d_e/2. The score covariance and (3) force 0<=x<1. Rearrangement gives x²-(beta+2)x+beta>=0, hence x is no greater than the smaller root [(beta+2)-sqrt(beta²+4)]/2 (the larger root exceeds one for beta>0). Rationalizing yields the actual all-beta upper
    d_e <= 4/[beta+2+sqrt(beta²+4)] <= min(1,2/beta).    (4)
The first inequality is sharper than the last for beta>0. At beta=0 the stationary pair consists of independent Haar slices and d_e=1, consistent with the limit. The estimate is independent of every spatial extent and needs no entropy estimate of Stage18, no limit beta->infinity at fixed volume, and no assumed physical mass. It applies to temporal faces, not to spatial plaquette mean defects in an anisotropic infinite-time geometry. In particular no equality of those orientations or continuum restoration of Euclidean symmetry is presumed.

This also gives the uniform bound E C_ee<=1/[beta+2+sqrt(beta²+4)] per coordinate, in every deterministic ambient direction by block diagonality. A state-dependent gradient can still be strongly correlated with C, so this statement alone does not give the covariance-weighted Poincare lower of Stage183.

## 3. Actual posterior covariance trace moments on prescribed link sets

For any deterministic nonempty set F of m distinct spatial links, denote C_FF the principal covariance submatrix on the corresponding 4m ambient coordinates, and write G_F for the corresponding noise. From (1),
    2 beta tr(C_FF)=E[|G_F|²|xi]-|E[G_F|xi]|²
                  <=E[|G_F|²|xi].
Thus for 0<t<1/2, conditional Jensen and the exact Gaussian squared-norm integral give
    E_nu exp(2 beta t tr(C_FF))
        <= E exp(t |G_F|²)=(1-2t)^(-2m).                (5)
There is no independence assumption on the posterior C or its link blocks. The right side has only the dimension of F, not the surrounding volume. For eta in (0,1] let A={tr(C_FF)>=eta m}. Each single-link trace is <=1, hence larger thresholds are trivial. For t=1/4, (5) gives
    nu(A)<=min(1, 4^m exp(-beta eta m/2)).               (6)
The actual event A is invariant under vertex gauges (the relevant blocks transform orthogonally). It controls a specified set's average posterior variance, not all of its off-diagonal correlations or the spectral norm of C on the entire lattice. It is not valid to insert (6) unweighted into the Dirichlet form for an arbitrary physical state.

## 4. Physical-state covariance tail via an independent-noise test

We can transfer control of A to arbitrary physical states without assuming that C and the state are independent. At fixed xi draw an independent second pair U',V' from pi_xi times pi_xi, and put G'=xi-sqrt(beta)(U'+V'). The conditional law of G' is that of G given xi. Thus
    E[|G_F-G'_F|²|xi]=4 beta tr(C_FF),
    |G_F-G'_F|²<=16 beta m
pointwise, by unit link lengths. On A the first is >=4 beta eta m. Put B={|G_F|>=sqrt(beta eta m/2)} and let b(xi)=Pr(B|xi). If neither G nor G' lies in the corresponding tail, their squared difference is <=2 beta eta m. Otherwise it is at most 16 beta m and the conditional union probability is <=2b(xi). Therefore on A,
    4 beta eta m<=2 beta eta m+32 beta m b(xi),
    b(xi)>=eta/16.                                     (7)
Unlike (6), this comparison expresses the high posterior covariance event through a BOUNDED conditional probability of an independent-noise event. In the actual augmented law B depends only on G, independent of both endpoints. Its probability p satisfies, by the Gaussian moment at t=1/4,
    p=Pr(B)<=min(1,4^m exp(-beta eta m/8)).              (8)
The weaker exponent than (6) pays for a different use of the event. In particular this is not a conditional probability bound on A given the pair itself.

For any physical f in L2(mu), write g=Jf and q(f)=<f,(I-P)f>. Stage183's exact identity says ||g(xi)-f(U)||² in augmented L2 is q(f). Since B is independent of U,
    ||1_B g|| <= ||1_B f(U)||+||g-f(U)||
                =sqrt(p)||f||+sqrt(q(f)).
On the other hand (7) gives ||1_B g||²=E_nu b(xi)|g|² >= (eta/16)||1_A g||². Thus
    ||1_A Jf|| <= (4/sqrt(eta)) [sqrt(p)||f||+sqrt(q(f))].          (9)
This is an actual all-function relative-to-vacuum estimate with an additive energy term; it is not based on replacing a weighted probability by its vacuum value. Another triangle inequality gives
    ||1_A f(U)|| <= (4/sqrt(eta))sqrt(p)||f||
                       +(1+4/sqrt(eta))sqrt(q(f)).
The same holds for V by the identical conditional copies. For every normalized physical state in the spectral band H_phys=-log(P)/a<=E, q(f)<=1-exp(-aE)<=aE. In particular, with p from (8),
    E_nu[1_A |Jf|²] <= min(1,(32/eta)(p+aE)),
    E[1_A |f(U)|²]  <= min(1,(66/eta)(p+aE)).             (10)
For the second use ||1_A f(U)||²<=2||1_A g||²+2q(f) and eta<=1. These estimates include arbitrary superpositions and every physical center sector. There is no factor equal to the full spatial volume. The state weight in the second line lives on the actual augmented pair, not a multiplication operator on the single-slice Hilbert space alone. The bound is absolute for the exceptional mass; it is NOT a relative inequality with a small coefficient times q(f) alone.

In a sequence beta->infinity with fixed eta>0 and bounded aE->0, the right side tends to zero for every prescribed finite link set, and uniformly for growing m if the exponential in (8) decreases. This statement needs no assumption on a particular beta-to-a relation. At fixed positive aE the energy error in (10) need not vanish. A union over many candidate F still requires its own counting or a distinct weighted energy argument; we do not claim a uniform anywhere-event estimate.

## 5. Remaining collective obstruction

This is progress on the actual probability in the latent representation: the temporal defect bound (4) and posterior covariance bounds (5)-(10) require neither a guessed Gaussian vacuum nor the missing physical gap. However a small trace per link does not imply a bound on the largest collective covariance eigenvalue. For example the positive matrix with all entries epsilon has every diagonal epsilon but an eigenvalue M epsilon. This algebraic example is not asserted to be an actual Wilson posterior. It explains why (10) cannot justify replacing C by a deterministic diagonal bound in Stage183's weighted metric. Nor does an upper on posterior covariance itself prove a weighted variance inequality for the collective latent law.

The precise remaining Stage183 requirement is the actual gauge-invariant covariance-weighted Poincare estimate
    Var_nu(G0) <= C_* int (grad G0)^* C^-1 (grad G0) dnu
on the range of J or a suitable larger space, with beta C_* at most of order 1/a for the physical gap criterion. None of the estimates here proves that bound, or an independent spatially uniform collective heatbath gamma of Stage176. The independent physical scale, continuum reconstruction, and all-group extension remain open. No novelty or formal proof verification claim. Independent analytic review required.

Next investigate the off-diagonal posterior covariance and actual collective variance (including neutral excitations), rather than infer a physical gap from small local posterior traces. In particular any spatial factorization must preserve the true b=w h and the physical vacuum and must control arbitrary invariant functions, not only finite collections of local observables.

## 6. Implementation

continuum-gaussian-posterior-noise.mjs computes exact outward rational defect budgets using a dyadic lower square-root approximation, and conservative dyadic noise and physical-band upper bounds from (8)-(10). For x=beta eta m/8, exp(-x)<=2^-floor(x), so the probability is bounded by 2^-max(0,floor(x)-2m). Materialization cap 4096 only weakens an upper. A finite rational independent-noise example checks the total covariance identity, and tests verify the scalar information inequality root and event constants. These are arithmetic diagnostics, not a Wilson integration, actual latent spectrum calculation or independent analytic proof verification.
