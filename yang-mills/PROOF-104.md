# Stage 104 — joint holonomy innovations and simultaneous parallel winding families

Scope: actual finite periodic spatial SU(2) Wilson theory with extents >=4, beta>=0, positive normalized physical transfer P in stationary L2(mu). Uses exact restored three-slice law and conditional color factorization (Stages35,73), and representation damping (Stages04,24,103). Joint density and physical spectral-weight bounds for arbitrary functions of a family of bare holonomies, including conditional innovations over retained central data. The family may grow, subject to explicit length/count budgets. NOT a full physical spectral gap or continuum construction. Independent analytic review required.

## 1. Private selected links and conditional product law

Let C_1,...,C_k be oriented closed spatial paths. For each C_i select a nonempty set F_i of m_i distinct links with the following properties:
- each link in F_i is traversed exactly once by C_i (either orientation);
- no link in F_i occurs at all in another path C_j;
- no two distinct links in F=union_i F_i belong to a common spatial plaquette.

These assumptions permit overlaps of paths on unselected links. They do NOT permit counting a shared selected link as independent noise in two holonomies. Let Z be the two full neighboring spatial slices, the two intervening sets of temporal links, and all central spatial links outside F. Let Y be any subcollection of the retained central links, or any central-slice measurable function of them. Set X_i to the actual ordered loop holonomy at the central slice. Conditional on Z, the F links are independent tilted Haar with field magnitudes H_e<=6 beta by Stage73. Because the selected links of distinct paths are disjoint and private, the X_i are independent under this conditional law, even when fixed unselected portions overlap. Stage103 identifies each conditional density rho_i relative to Haar as a translate of a convolution of m_i central tilted kernels.

Write sigma for normalized Haar on SU(2), sigma^k for its product. Put q_i=exp[-m_i/(4 beta+2)] for beta>0, and q_i=0 at beta=0. From Stage103,

    ||rho_i-1||_infinity <= eps_i = s(q_i),
    s(q)=(1+q)/(1-q)^3-1.

There is a sharper L2 bound for density errors. The Fourier coefficients of a central convolution are scalar multiples of the identity with scalar prod_(e in F_i) r_n(H_e) in representation n. Translation multiplies by a unitary matrix, preserving the Hilbert-Schmidt norm of each block. Plancherel, with dimension d_n=n+1, gives

    integral |rho_i-1|^2 d sigma
      = sum_(n>=1) d_n^2 prod_(e in F_i) r_n(H_e)^2
      <= s(q_i^2)=t_i.

Equivalently apply character orthogonality to the central convolution before its translate. The absolute Fourier convergence was established by Stage103. Both bounds are uniform over Z.

For the conditional joint density rho_Z=prod_i rho_i, independence with respect to the REFERENCE product Haar implies the exact identity

    integral rho_Z^2 d sigma^k = prod_i (1+ integral |rho_i-1|^2 d sigma).

Since each density integrates to one, this proves a joint chi-square divergence bound X=prod_i(1+t_i)-1. If all eps_i<1, the joint density is at least A=prod_i(1-eps_i)>0. Thus

    rho_Z>=A,    integral |rho_Z-1|^2 d sigma^k<=X.             (1)

These are conditional statements uniform in the exterior; the actual stationary law of X need not be product Haar or even a product measure. Conditional on Y the same lower and chi-square upper hold by the tower property and Jensen (mixtures of densities satisfying (1)). Integrating over Y yields the same unconditional estimates. On finite lattice at finite beta all these conditional densities also have a finite common upper (e.g. product_i(1+eps_i)), so the relevant L2 domains coincide with those of the product reference times the actual marginal of Y.

For scalable arithmetic define S=sum_i eps_i, T=sum_i t_i. When S<1 and T<1, the elementary product lower and exponential upper give

    A>=1-S,    X<= exp(T)-1 <= T/(1-T).                         (2)

The last inequality follows by comparing the exponential power series to the geometric series. These conservative bounds avoid materializing large product exponents for groups of identical m_i.

## 2. Arbitrary joint functions: a relative physical spectral projection estimate

First take Y trivial. For any square-integrable function f(X) that is physical (gauge invariant), center it by its actual stationary expectation, g=f-E_mu f. Write f0=f-integral f d sigma^k. Equation (1) gives

    ||g||_mu^2 = inf_c E_mu |f-c|^2 >= A ||f0||_(sigma^k)^2,
    |E[f0|Z]|^2 <= X ||f0||_(sigma^k)^2.

The second inequality is Cauchy-Schwarz against rho_Z-1; it uses the JOINT density and handles arbitrary cancellations or nonlinear dependence among the loop observables. Since Z contains the neighboring full slice V_1, the exact stationary physical Markov path identity and contraction of conditional expectation yield

    ||P g||^2 = ||E[g(V_0)|V_1]||^2
               <= ||E[g(V_0)|Z]||^2
               <= (X/A)||g||^2.

Here subtracting the global mean from E[f0|Z] decreases its norm. Let v=min(1,X/A) (if A unavailable use v=1). For the actual positive spectral projection E_r=1_[r,1](P), 0<r<=1,

    ||E_r g||^2 <= min(1,v/r^2)||g||^2,      <g,(I-P)g> >=(1-v)||g||^2/2.   (3)

The last displayed inequality denotes the lower bound on the deficit form; it follows from I-P >= (I-P^2)/2. This is a whole-subspace bound on the centered joint holonomy observables, not a sum of individual overlap bounds. It applies to arbitrary functions of traces, products, simultaneous-conjugation invariants for loops with common base, and neutral observables. Gauge invariance must be imposed when the loops have different bases; no raw function is automatically physical.

## 3. Conditional innovations over retained central data

Now allow nontrivial Y as above. Let g=g(Y,X) be a physical square-integrable central slice function satisfying E_mu[g|Y]=0. No condition on its degree, support size or dependence on Y is imposed. Write

    f0(Y,X)=g(Y,X)-integral g(Y,x) d sigma^k(x).

For almost every Y this Haar mean exists and f0 has Haar mean zero; equivalence of the conditional density and product reference justifies the construction. All statements hold for complex functions using absolute squares. Using the conditional density lower (1) given Y and the variance minimization over constants on each fiber,

    ||g||^2 = E_mu Var(g|Y) >= A E_Y integral |f0(Y,x)|^2 d sigma^k(x).

For fixed Z the value Y is known. Thus

    |E[f0(Y,X)|Z]|^2 <= X E_(sigma^k)|f0(Y,x)|^2

pointwise in Z. Since E[g|Y]=0 and Y is a function of Z,

    E[g|Z]=E[f0|Z]-E[f0|Y].

The right hand side is the orthogonal residual of E[f0|Z] under conditioning on Y; its norm is no larger. Therefore the exact same transfer and spectral bounds (3) hold for every such conditional innovation g. This conclusion requires no Markov property for Y or X, and no independence of Y and the holonomies under the stationary law.

More explicitly, on the full stationary central-slice L2 let Pi_Y and Pi_YX be the nested conditional projections onto sigma(Y) and sigma(Y,X). Their difference J=Pi_YX-Pi_Y is an orthogonal projection. For raw retained links Y, or any Y whose generated sigma algebra is stable under vertex gauges, these projections commute with the gauge action, since the measure is invariant and holonomies transform by conjugation at their bases. Restrict them to the physical Hilbert space; alternatively use the orthogonal projector onto the closed physical innovation subspace directly. Equation (3) now gives

    ||J E_r||^2=||E_r J||^2<=min(1,v/r^2).

Thus for every unit physical band vector psi, the difference between its predictions from (Y,X) and from Y alone is small. This is a relative spectral bound on the information supplied by the holonomies beyond retained data, not a conclusion that ||psi-Pi_Y psi|| is small: information in the selected links beyond their loop products is not included in J. In particular no replacement of the physical transfer by a holonomy-only Markov chain is made. The estimate does not require the projector J to commute with P.

## 4. Simultaneous construction for ALL straight parallel winding loops

Fix one spatial direction i with length L_i; let j,l be the two transverse directions. There are exactly k=L_j L_l distinct straight winding loops in direction i, one at each transverse site (x_j,x_l). On a periodic one-dimensional cycle of length L>=4 define c_L(x)=x mod 2, except that for odd L the last site x=L-1 has color 2. Every adjacent pair including the wrap has different colors. Color the transverse site by

    c(x_j,x_l)=[c_(L_j)(x_j)+c_(L_l)(x_l)] mod 3.

Adjacent transverse sites have distinct colors. On the loop with color c, select exactly its longitudinal links with base coordinate x_i congruent to c modulo 3, using representatives 0,...,L_i-1. Every loop has at least m=floor(L_i/3)>=1 selected links. Each is private since the loops are distinct and disjoint. A spatial plaquette can contain at most two links in direction i; when it contains two, they have the SAME longitudinal base coordinate and are at adjacent transverse sites. The coloring/residue rule prohibits selecting both. Hence the whole selected family is conflict independent. This works also for odd extents without a bipartite assumption and needs no condition on the exterior. The finite geometry diagnostic enumerates every spatial plaquette and verifies this rule.

We may therefore use (2) with

    S<=k s(q),   T<=k s(q^2),   q=exp[-floor(L_i/3)/(4 beta+2)].

When q<=1/2, s(q)<=32q: using s(q)=(4q-3q^2+q^3)/(1-q)^3, its numerator is <=4q and denominator >=1/8. Thus S<=32 k q and T<=32 k q^2. In particular if

    floor(L_i/3)/(4 beta+2) - log k -> +infinity,                (4)

then S,T->0 and the joint spectral overlap in (3) goes to zero at any r bounded away from zero. The same holds for the conditional innovation estimate with arbitrary retained central links. This is genuinely a growing-dimensional joint observable space, with no bound on the number of coefficients or functions in a basis. For fixed physical side lengths bounded above and below, a->0, L_i proportional to 1/a, condition (4) follows from a(1+beta) log(1/a)->0. It is compatible with Stage17's UNPROVED asymptotically free trajectory. At bounded physical E use r=exp(-aE)->1. The proof does not establish that trajectory or the physical scaling. No uniformity for arbitrary growth of transverse area relative to longitudinal length is claimed.

The construction treats all parallel loops in any ONE direction at once. It does not assert a conflict-independent private selection simultaneously for all three directions. More general overlapping loops are covered only by the explicit private-link hypothesis in section1. For example, two copies of the same path have identical holonomies, each may be close to Haar individually, yet the pair law is supported on the diagonal and cannot satisfy a positive density lower against product Haar. Long common arcs can likewise cancel in relative loops; marginal mixing alone is not joint mixing. This is a structural obstruction, not a Wilson spectral counterexample.

## 5. Remaining obligations

The estimates exclude large normalized overlap of bounded physical-energy states with the specified bare joint holonomy innovations under (4), and give direct relative information on the true physical transfer. They do not prove that the span of these spaces is the full centered physical Hilbert space, that separate directional families have an energy-stable joint decomposition, or that retained/dressed observables cannot carry low energy. Even the full family of parallel products discards most individual selected link information. No uniform physical gap, nonperturbative scale, or continuum existence/nontriviality is established. Next target: a genuine retained-space spectral comparison or a conditional representation decomposition controlling the internal degrees of freedom of the selected lines, with explicit scale budgets; do not infer global spectral coercivity from this innovation estimate alone.

## 6. Implementation

joint-holonomy-innovations.mjs uses exact rational budgets S,T and (2)–(3) with q rounded upward by 2^-floor(m/(4 beta+2)) and exponent materialization capped at 4096. At beta=0 exact Haar is returned. Grouped multiplicities avoid enumeration of enormous families; the arithmetic may return the trivial bound when the conservative budget fails. The parallel helper uses the analytic 3-color construction; finite geometry tests check it on mixed and odd tori. A binary conditional-product example checks the chi-square identity and innovation algebra only; it is not Wilson numerical data. No spectral diagonalization, external novelty, or formal verification claim.
