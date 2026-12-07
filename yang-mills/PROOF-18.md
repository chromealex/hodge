# Stage 18 — unconditional weak-field bounds and an open axial-gauge chart

Scope: pure SU(2) full four-dimensional Wilson lattice on a periodic rectangular torus with all extents >=2. Haar is normalized, E(U)=sum_p d_p, d_p=1-Re Tr(U_p)/2=||U_p-1||^2/2 with the Euclidean unit-quaternion norm, Z(beta)=integral exp(-beta E) dU. The norm is multiplicative and invariant under multiplication by unit quaternions. The weak-coupling bound below is nonperturbative; no assumption on a running coupling or scaling limit is used. It is not a new mass-gap result or a claim of novelty. The open-block chart and bounds are finite geometric and analytic arguments, not a renormalized Gaussian construction.

## 1. Exact tree gauge and an independent set of open plaquettes

Let the periodic torus have extents L_0,...,L_3, V=product L_i sites, 4V positive links and P=6V plaquettes. Cut all wrap links to obtain an open rectangle. Write W=sum_i V/L_i for the number of removed links. In open coordinates let the root be the origin. Connect every vertex x!=0 to its parent obtained by reducing its highest nonzero coordinate by one. This defines a spanning tree T of V-1 links: the parent decreases the sum of coordinates, every vertex eventually reaches the root, and there is exactly one parent per nonroot. The tree links in direction nu have all coordinates of index higher than nu equal to zero.

Set g_x equal to the ordered tree-path product from root to x, and use U'_xy=g_x U_xy g_y^-1. Every tree link is now identity. Conditional on the original tree links, each non-tree link is changed by a fixed left and right multiplication; independent normalized Haar remains independent Haar. Gauge invariance therefore allows integrating the original tree variables out with factor one. The independent non-tree link count on the full torus is D=3V+1. This is an exact change of variables, not a small-field approximation.

For a positive open non-tree link e=(x,mu), some coordinate of x of index higher than mu is nonzero. Let nu>mu be the highest such coordinate and y=x-e_nu. The open plaquette (y,mu,nu) has both its nu-directed links on T. In tree gauge its holonomy is U'_mu(y) U'_mu(x)^-1. Thus it determines the link e relative to its predecessor e'=(y,mu), closer to the tree. Repeated predecessors end at a tree link in at most sum_(nu>mu)(L_nu-1) steps. Different non-tree open links choose different plaquettes (recover x=y+e_nu and mu). The number of selected plaquettes is D_open=(4V-W)-(V-1)=D-W.

Drop all other plaquette factors from the integrand exp(-t E), since they are at most one for real t>=0. In tree gauge integrate the selected link factors in reverse predecessor order, starting at greatest coordinate sum. Each variable then occurs only in its own chosen plaquette factor, because all factors for its descendants have already integrated to constants. Haar invariance gives the same integral z(t)=integral exp[-t(1-q_0)]dq for each selected factor, regardless of its predecessor value. Wrap links and unused variables integrate to one. Hence
    Z(t) <= z(t)^(D-W).
This is an exact upper bound. It includes the cost of the missing wrapping sector explicitly; it is not asserted that all periodic plaquettes are independent.

## 2. A matching bulk lower bound on Z and a weak-coupling energy bound

For a Haar SU(2) variable on S^3 the positive hemisphere can be parametrized by y in the unit ball of R^3, q=(sqrt(1-|y|^2),y), with normalized area density (2 pi^2)^-1 /sqrt(1-|y|^2). For chord radius 0<delta<=1, the cap ||q-1||<=delta contains the positive-hemisphere ball |y|<=delta sqrt(1-delta^2/4). Its Haar probability is at least
    (2/(3 pi)) delta^3 (1-delta^2/4)^(3/2) >= sqrt(3)/(4 pi) delta^3 >= delta^3/8.
The last inequality uses pi<2 sqrt(3), e.g. pi<22/7<2 sqrt(3).

Restrict all D non-tree links in tree gauge to that cap. Tree links already equal identity. For every plaquette, telescoping a product of four unit factors gives ||U_p-1||<=4 delta, including inverse links and seams. Thus E<=8P delta^2. Choose delta=(8 beta)^-1/2 for beta>=8. Integrating this event with independent Haar gives
    Z(beta) >= exp(-P) [delta^3/8]^D,
    -log Z(beta) <= P+D[log 8+(3/2)log(8 beta)].

The scalar-coordinate density is (2/pi)sqrt(1-x^2) on [-1,1]. Changing variables to d=1-x and extending a positive integral to infinity gives, for t>0,
    z(t) <= (2 sqrt(2)/pi) integral_0^infty exp(-t d) sqrt(d) dd
         = sqrt(2/pi) t^(-3/2) <= t^(-3/2).
Here the elementary gamma integral follows from the Gaussian integral. With t=beta/8>=1, combine the upper and lower bounds to obtain
    log Z(beta/8)-log Z(beta)
      <= P +12 D log 2 +(3/2) W log(beta/8)
      = P B(beta,L).
The constants follow from log 8+(3/2)log(8 beta) -(3/2)log(beta/8)=12 log 2. Convexity of log Z (its second derivative is Var_beta E>=0) and -d log Z/d beta=E_beta E give
    E_beta E/P <= [log Z(beta/8)-log Z(beta)]/[(7 beta/8) P]
                <= (8/(7 beta)) B(beta,L).
For isotropic extents L, invariance under translations and axis permutations makes every plaquette defect expectation equal to this mean. Here (3/2)W/P=1/L, D/P=(3 L^4+1)/(6 L^4), and
    E_beta d_p <= (8/(7 beta))[1 +12 (3 L^4+1)/(6 L^4) log 2 + log(beta/8)/L].
For arbitrary rectangles translations give equal expectations within an orientation, but not necessarily across all orientations. Nonnegativity bounds each orientation by six times the mean. Every defect is <=2, which can be used as an extra cap. Along any sequence with all extents tending to infinity at fixed beta, the limsup of the mean is <= (8/7)(1+6 log 2)/beta <5.896/beta; for isotropic boxes this is the individual plaquette estimate. The finite-volume formula is also O(1/beta) along joint limits with min_i L_i growing at least as fast as log beta. At fixed small volume the displayed upper bound instead contains a log(beta)/beta boundary correction. These are bounds, not asserted asymptotic equalities or a continuum construction.

A Chernoff consequence: for mean defect E/P>=u,
    P_beta(E/P>=u) <= exp[-P((7 beta/8)u-B)]
whenever the exponent is nonnegative, by inserting exp[(7 beta/8) E] into the Gibbs expectation. Otherwise use probability <=1. If at least fraction f of plaquettes have chord >=delta, the mean defect is >=f delta^2/2; the same bound applies at this threshold. This is an exponential bound for a positive density of bad plaquettes above the stated threshold, not a conditional suppression estimate for sparse connected bad clusters. It provides no bound uniform in arbitrary exterior fields on the probability that a given plaquette is bad.

## 3. Local open-block gauge and small-field probability

Apply the open-tree construction on any rectangular non-wrapping block of vertex extents B_i<=L_i; periodic seams of the surrounding lattice may be removed by choosing coordinates. Let F_* be the selected independent plaquettes in this block (the open non-tree count). Put S=sum_(nu>0)(B_nu-1), H=product_(nu>0)B_nu, C=S H. In tree gauge the predecessor identity from section 1 implies
    ||U'_e-U'_(e')|| = ||U_p-1||
for the selected plaquette p; this uses conjugacy invariance of the chord and multiplication by unit quaternions. Following predecessors to a tree link gives
    ||U'_e-1|| <= sum_(p on predecessor chain) ||U_p-1|| <= S delta
if every selected plaquette has chord <=delta. Only those selected faces need to be good for this deterministic implication. The same bound holds for every open link; it does not constrain wrap links outside the open chart.

Markov's inequality and a union bound give
    P_beta(some p in F_* has chord>delta)
         <= min(1, |F_*| min(1,2 E_beta[d_p]_upper/delta^2)).
Use the one-face bound appropriate to the shape of the surrounding torus. This holds for every fixed block; no independence or conditional concentration is asserted. For an isotropic thermodynamic limit and delta=beta^(-gamma) with 0<gamma<1/2 the failure probability tends to zero for a fixed block as beta->infty. For growing blocks this estimate may be useless. In particular it cannot justify removing all large-field regions on an exponentially large continuum-scaling lattice. If S delta<=1, each gauge-fixed open link admits its principal imaginary-quaternion logarithm A_e. Since |A_e|=2 arcsin(||U'_e-1||/2)<=2||U'_e-1|| in this range, all |A_e|<=t=2 S delta. Tree logs are exactly zero. The chart and error estimates below are conditional only on this deterministic good event, whose probability is estimated above.

## 4. Controlled quadratic approximation in the open chart

For each open plaquette let the four signed logarithms be X_i=+/- A_e in the order of its oriented boundary, and S_p=sum_i |X_i|. Its holonomy is U_p=product_i exp(X_i), and its linear curl is F_p=sum_i X_i. To control noncommutativity without dropping terms, set f(s)=product_i exp(s X_i), 0<=s<=1. All exponential factors are unit quaternions. Differentiating twice, triangle inequality and multiplicativity of the norm yield ||f''(s)||<=S_p^2 (including every ordered cross term). Hence Taylor with integral remainder gives
    ||U_p-1-F_p|| <= S_p^2/2.
Moreover ||U_p-1||<=S_p by integrating ||f'||<=S_p, and ||F_p||<=S_p. Consequently
    |d_p - |F_p|^2/2| <= S_p^3/2 <=32 t^3.
For the Wilson action on the open block the additive error is at most 32 beta times (number of open plaquettes) times t^3. There is also a relative bound using tree-gauge coercivity.

For a real imaginary-quaternion algebra field with A_e=0 on the tree, each selected plaquette linear curl equals A_(e')-A_e. Along every predecessor chain, A_e is the sum (with signs) of these differences, so |A_e|^2<=S sum_chain |F_p|^2 by Cauchy-Schwarz. A selected plaquette is used by at most H different chains: all such chains must have the same mu and coordinates of index <=mu, and at most product_(nu>mu) B_nu<=H possible initial higher coordinates. Sum over open links to get
    sum_e |A_e|^2 <= C sum_(p selected) |F_p|^2 <= 2 C Q(A),
    Q(A)= (1/2) sum_(open p) |F_p|^2.
In particular Q is strictly positive definite on the finite real vector space of non-tree open links. This is not a positive physical mass term uniform in block diameter: the constant C grows with block size.

When |A_e|<=t, S_p^3/2 <= 2t S_p^2 <= 8t sum_(e in p)|A_e|^2. Each open link meets at most six open plaquettes, so
    |E_open(exp A)-Q(A)| <=48t sum_e |A_e|^2 <=96 C t Q(A).
If 96 C t<1 this yields a two-sided relative bound (1-96 C t)Q <= E_open <=(1+96 C t)Q. The constants are conservative; no Gaussian determinant or infinite-volume covariance bound is proved. These estimates concern the bare open action with no omitted-boundary terms. They do not prove that the full conditional measure in a block is Gaussian, nor control the integration over large fields.

## 5. Global flat sectors and missing weak-coupling estimates

A periodic connection can be flat but have nontrivial holonomy around a winding loop. For instance set every wrap link in direction zero to one fixed nonidentity SU(2) element, and every other link to identity. All plaquettes are identity since each affected plaquette has the same wrap link and its inverse. A loop winding once in direction zero has the prescribed nonidentity holonomy. Its conjugacy class is gauge invariant. Thus one cannot apply the open-chart conclusion to all links of a torus using only small plaquette curvature. The code checks this counterexample.

What is still needed for the Stage 17 spectral bridge: conditional/localized large-field estimates strong enough to control arbitrarily many bad blocks in the full multiscale measure; a weak-field effective action with controlled relevant and marginal terms, including boundary and topological sectors; and a uniform bound on the full physical time-decimated transfer including the omitted sector. Small mean curvature, open-block Gaussian coercivity, and a volume-density Chernoff bound do not prove those statements. In particular no new mass gap at weak coupling, no running-coupling remainder theorem, no continuum result.

## 6. Exact arithmetic and diagnostics

The certificate computes volume counts with BigInt even for symbolic huge volumes, logs with the Stage 17 exact series, and rational upper bounds on defect mean, block failure probability, and action error. For the Chernoff upper bound exp(-x) with x>=0 it can report 2^-floor(x), since log 2<1; large exponents remain symbolic rather than allocating a huge integer. Geometry diagnostics enumerate finite open graphs embedded in the existing periodic quaternion representation, ignoring wrap edges except in the explicit flat-holonomy counterexample. They check the tree/selected plaquette counts, triangular relation, random gauge transforms and quadratic estimates numerically. These tests are not formal verification of the probability or analytic lemmas.

References and context: Stage 01 Wilson action and Haar conventions; PROOF-17.md (exact logarithms and spectral bridge); S. Chatterjee, The leading term of the Yang-Mills free energy, arXiv:1602.01222 (weak-coupling free energy context); T. Balaban, Renormalization group approach to lattice gauge field theories I, Commun. Math. Phys. 109 (1987), 249–301, DOI 10.1007/BF01215223 (small-field effective actions; this stage does not reproduce that RG construction). All derivations require independent review and formal verification.
