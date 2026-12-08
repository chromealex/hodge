# Stage 196 — polynomial joint raw-link/Gaussian star comparison on the actual spacetime law

Scope: finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0, ordinary temporal-gauge cyclic auxiliary Wilson probability with even time circumference N>=4, or finite time intervals with both endpoint spatial slices fixed. The same local star identity holds in the interior of actual stationary finite windows of Stage191. Augment each temporal bond exactly as Stage191. Prove a polynomial-in-beta comparison for full-sphere joint refresh of one spacetime link and its incident two Gaussian variables, tensorize on independent spacetime colors, and establish an actual equivalence of raw and augmented unnormalized heatbath gaps up to a polynomial comparison. This comparison does not supply the missing weak-coupling raw or augmented collective gap. Independent analytic review required.

## 1. Local joint law without truncation

Write X for the entire raw path, i=(t,e) for a free spatial link at time t. The original auxiliary cyclic measure has spatial half-trace weight beta per spatial plaquette and temporal weight beta X_(t,e) dot X_(t+1,e). The same interior conditional law holds in the ordinary stationary path when other raw variables, including outer slices, are fixed. Every raw one-link conditional is a tilted normalized Haar law on S^3, pi_h(dq) proportional to exp(h dot q) Haar(dq), with |h|<=6 beta for an interior link. Let Xi_b denote the four-dimensional Gaussian observation on each temporal link-pair bond b=(t,e), as in Stage191:
    Xi_(t,e)=sqrt(beta)(X_(t,e)+X_(t+1,e))+G_(t,e).
Given X all observations are independent identity-covariance Gaussians. The augmented measure has exactly the original raw marginal, and the latent conditional factorization of Stage191 holds for the cyclic law as well (all slices interior in that case).

For a free site i let S_i contain X_i and its two incident Gaussian observations, on the bonds to its previous and next slice. Freeze all raw variables except X_i and all observations outside S_i. The latter observations do not depend on X_i given the frozen raw variables. The exact conditional joint law of S_i therefore has input q~pi_h and outputs Y=(Y_-,Y_+) conditional on q independent standard four-dimensional Gaussians with means sqrt(beta)(q+x_-), sqrt(beta)(q+x_+), where x_-,x_+ are the frozen temporal neighbors. This uses the ORIGINAL raw one-link law, not its conditional law at fixed Y. It remains valid for arbitrary values of the frozen observations and raw variables; the Gaussian variables are unbounded and the sphere is not cut into caps. At finite intervals with fixed endpoint slices apply the argument to interior free sites. Neither the cyclic approximation nor endpoint fixation is needed for this local conditional identity on stationary windows with full fixed outer slices.

## 2. Conditional angle of raw and Gaussian variables

For each fixed star exterior, let T g(q)=E[g(Y)|q], a contraction from the output marginal L2 to the tilted-Haar input L2. For bounded smooth real g, differentiation of the Gaussian likelihood along a round unit tangent v at q gives
    d_v T g = Cov(g(Y), sqrt(beta) v dot (G_-+G_+) |q).
The scalar score has conditional variance 2 beta |v|². Covariance Cauchy-Schwarz, with v aligned to the real gradient, gives
    |grad T g|² <= 2 beta Var(g(Y)|q).
For complex g apply the real estimate to its real and imaginary parts and sum; the same constant holds. Stage41's all-field tilted Haar Poincare lower is at least 3. Consequently, with alpha=2beta/3,
    Var(Tg) <= alpha E Var(g(Y)|q)
             = alpha [Var(g(Y))-Var(Tg)].
Hence the squared centered norm of T is <=alpha/(1+alpha). Bounded smooth tests are dense in the output marginal L2 (positive smooth Gaussian mixtures), and conditional expectation is continuous in L2, so the bound extends to all functions without regularity. At beta=0 the output is independent of q, so the bound is zero as required. This argument uses no assumed posterior covariance of the full spatial slice, no estimate on worst spatial plaquette angles, and no small-field assumptions.

Let E_x integrate X_i conditional on the two Gaussian variables, and E_y integrate the two Gaussian variables conditional on X_i, in this fixed star law. On its centered L2 space these are the two orthogonal projections onto the centered output-only and input-only functions. Their range angle is at most
    rho=sqrt(2beta/(3+2beta)).
For vectors in the two ranges the absolute inner product is at most rho times the product of their norms, by the conditional channel norm. The direct-sum range map then has squared norm <=1+rho by 2ab<=a²+b². Taking its adjoint yields E_x+E_y<=(1+rho)I on centered functions. Therefore the rate-one sum of the two conditional projection deficits has gap >=1-rho:
    Var(F|outside S_i)
       <= (1-rho)^-1 [E Var(F|Y,outside S_i)+E Var(F|q,outside S_i)].
Using 1-sqrt(z) >= (1-z)/2 for 0<=z<=1 gives the simpler comparison
    C_beta=2(1+2beta/3),   gamma_star>=C_beta^-1=3/(6+4beta).     (1)
The original inequality is exact at beta=0 with constant one; the simpler bound is deliberately weaker. A more favorable field h can improve the Poincare constant, but is unnecessary. The comparison has only polynomial cost and holds on the actual conditional full-sphere star with all values of the extra variables. It does NOT imply a polynomial bound for a raw spatial ribbon with all its neighbors free; the conditional block and dynamics are different from Stage195.

## 3. Parallel stars without a size multiplier

Take a deterministic independent set C of free raw sites in the spacetime interaction graph: no two share a spatial plaquette at the same time and no two are temporal neighbors at the same spatial edge. The corresponding stars S_i are disjoint, and conditional on their common exterior the exact joint law is a product of the star laws of section1. Indeed the raw interactions contain at most one free site, and no observed Gaussian outside the stars depends on any free raw variable. In a cyclic system with even time circumference, spatial conflict graph degree<=12 gives a partition into <=13 spatial colors, then time parity splits each into two independent spacetime colors; at most 26 in total.

At fixed exterior of such a color let Q_X be the conditional projection deficit refreshing ALL its raw variables at fixed Gaussian variables, and Q_Y the deficit refreshing ALL its incident Gaussian variables at fixed raw variables. These are grouped updates, not sums of site rates. The input/output channels of the stars tensorize. In each factor the constant and centered subspaces are orthogonal; the full tensor product decomposes over subsets of centered factors, and on every nonempty subset the centered channel norm is bounded by the largest individual norm rho. This follows by the tensor norm on simple tensors, extension by density and orthogonality of the decomposition. Applying the same two-range argument yields
    Var(F|outside union S_i)
        <= C_beta ( <F,Q_X F>_conditional + <F,Q_Y F>_conditional ).     (2)
This is a genuine simultaneous color update comparison without a factor equal to the number of stars, beta-independent in spatial size. It also bounds the comparison in the invariant subspace by equivariance under simultaneous vertex gauges (and common seam transformations). It is not a collective lower across different interacting colors.

## 4. Actual raw/augmented global gap comparison

At a fixed finite cyclic geometry let pi_X be the actual original auxiliary raw Wilson law, pi_A the exact Gaussian-augmented law. The proof also applies to fixed-outer-slice finite intervals. Write D_i(F)=E Var(F|all variables except raw X_i) and N_b(F)=E Var(F|all variables except Gaussian Xi_b) under pi_A. Set the unnormalized single-coordinate rate-one augmented energy
    E_A(F)=sum_i D_i(F)+sum_b N_b(F).
Use the analogous raw rate-one energy E_X(g)=sum_i E Var_piX(g|raw outside i).
For stationary windows with both outer raw slices fixed the same comparison applies to the free interior and all internal observations. A Gaussian variable can touch one or two free sites, so the incidence bound used below still holds.

Let g(X)=E[F|X]. Given X, Gaussian observations are independent, hence
    Var_piA(F)=E Var(F|X)+Var_piX(g)
               <= sum_b N_b(F)+Var_piX(g).                 (3)
For each raw i, fix all other raw variables. The distribution of the Gaussian variables outside S_i depends only on these fixed raw variables; conditional on them, the star law is exactly section1. Write W_i for the exterior of S_i. To verify the variance lift, first average F over incident Gaussian variables at fixed raw X and nonincident observations, obtaining a function H_i(X_i,W_i). Averaging H_i over nonincident observations with their law independent of X_i (given raw outside i) gives g. Jensen for squared differences of two independent copies of X_i at fixed raw outside i gives
    E Var_piX(g|raw outside i) <= E Var(H_i(X_i,W_i)|W_i)
                               <= E Var(F|W_i).
The last step is total variance over the conditional star. This comparison has no likelihood ratio cost. By the local star inequality,
    E Var(F|W_i) <= C_beta [D_i(F)+E Var(F|all variables except the two incident observations)].
Given all raw variables the Gaussian pair is independent, so its grouped deficit is at most the sum of its two single-Gaussian deficits by product tensorization. Each Gaussian bond occurs in at most two stars. Summing yields
    E_X(g) <= C_beta [sum_i D_i(F)+2 sum_b N_b(F)]
            <= 2 C_beta E_A(F).                           (4)
All identities extend to L2 by conditional contraction or nonnegative variance identities, including complex functions.

Assume a raw collective Poincare lower gamma_X>0, i.e. Var_piX(g)<=E_X(g)/gamma_X for the sector considered. Then (3)-(4) give
    Var_piA(F) <= (1+2 C_beta/gamma_X) E_A(F).
Thus the augmented rate-one gap satisfies the CONDITIONAL lower
    gamma_A >= gamma_X/(gamma_X+2 C_beta).                 (5)
For the reverse comparison use any raw-only test F=g(X). All Gaussian deficits vanish, and additional conditioning on all Gaussian observations can only decrease each raw-site conditional variance after expectation. Thus E_A(g)<=E_X(g) and Var_piA(g)=Var_piX(g), giving gamma_A<=gamma_X for the optimal gaps. The two inequalities hold on the full raw/augmented spaces and on common invariant or center-even sectors: averaging over the Gaussian conditional law preserves these symmetries, and the raw-only embedding is isometric and equivariant. All constants are uniform in time circumference and spatial volume IF the supplied raw gap is uniform. At finite geometry positivity supplies a raw lower by crude minorization, but we make no improved finite-volume or uniform weak-coupling claim from that observation.

This comparison is for the unnormalized single-coordinate heatbath sums of the auxiliary Euclidean measures. It is not a comparison of the physical transfer energy with the raw-site gradient energy, nor a statement that the augmented local dynamics is the physical Hamiltonian. For physical gap inference one can use the previously proved Stage74 spacetime gap bridge, conditional on a uniform raw gap, or equivalently on a proved uniform augmented gap using gamma_X>=gamma_A. Equations (1)-(5) remove any need for an exponential local comparison between raw and Gaussian variables in transferring SUCH a collective gap. They do not prove that either collective gap has a useful weak-coupling lower. The result uses the cyclic ordinary temporal-gauge auxiliary measure; no exchange of spatial and temporal limits, or assertion for unrelated independent time-dependent gauges without restoration, is made.

## 5. Remaining obstruction and next target

The new result assembles raw and Gaussian variables with controlled local cost, and allows parallel independent colors. It is stronger than treating every incident field by an arbitrary density-ratio bound, but not a solution of the joint collective variance problem. Conditional temporal factorization of raw slices at fixed latent path does not control the marginal latent path variance. Similarly, the color comparison cannot be applied as if overlapping colors were independent. In particular (5) is a conditional equivalence, not an unconditional lower: supplying a gamma_X of the desired physical size would already solve a significant part of the original problem.

The next genuine mathematical task is an independently established lower for the collective augmented dynamics, or an actual finite-physical-time correlation upper, rather than an improved local star constant. The exact augmented density is local with Gaussian single-site conditionals and Wilson spatial interactions, so this is a well-defined target without the unknown vacuum weight in interior conditionals. No Stage169 contraction, Stage183 collective weighted Poincare bound, nonperturbative cutoff law, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Independent review required, including the inherited Stage41 tilted Poincare inequality.

## 6. Implementation

continuum-joint-gaussian-star.mjs computes exact rational conservative budgets using C_beta=2(1+2beta/3), the squared conditional channel norm upper, and (5) from a supplied positive raw gap. It never certifies that input. Diagnostics check the square-root inequality, exact binary two-range example, tensor-product centered norm and space-time star incidence including odd spatial periods and even temporal circumference. These are arithmetic/combinatorial tests, not Wilson integration, actual spectral computation or independent proof verification.
