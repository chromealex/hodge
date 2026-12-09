# Direct long-path upward comparison: the coarse Dirichlet term is controlled

Baseline 12d98b6d9cb39b290973f604910f4dacdf5778fa, 2026-12-09.
This is an actual finite-volume Wilson estimate for one of the two terms in the upward step of the cube program. It reduces the missing estimate on a specified large-block joint-limit route to a single fibre inequality. The fibre inequality, joint continuum convergence and mass gap are NOT proved. No new numbered milestone or closed internal gate is claimed.

## 1. The specific open input

Bhattacharjee, Bhattacharya, Lockwood and Romanov, One Cube Estimate Implies the Yang–Mills Mass Gap, v7 (4 Nov 2026), https://hexagonmath.org/pdf/2610.00341v7, Remark 97, Lemma 98, Definition 99, Theorems 100–101 and Corollary 102 (printed pp. 55–57) separate two estimates for upward passage from a coarse marginal to the fine law. One controls the conditional variance in the fine fibre (A); the other controls the coarse Dirichlet form of the conditional mean (B). Their joint split inequality controls repeated scale losses. The authors give special results at strong coupling and for Haar refinements, but not the needed complete estimate on the tuned Wilson measures. We inspected these statements, including page images of pp. 56–57; we do not claim independent verification of the full 385-page preprint.

Instead of composing one-step estimates through intermediate effective laws, use a single straight-path block of large factor b on the ORIGINAL Wilson law. Stage208 supplies a uniform conditional smoothing estimate on the private interior links of these paths. Below we use it to prove an upward bound on (B), with a small additional multiple of the fibre variance (A), on large finite tori. This is not a proof of (A).

## 2. Original Wilson geometry and notation

Let mu be the actual isotropic SU(2) Wilson probability on a periodic four-dimensional lattice of side N=bL, with integer b>=4, even L>=2n+6, integer n>=2, and beta>=0 in the normalized trace convention. All link variables refer to the original fine lattice. Let Y be the collection of all 4 L^4 coarse link products, along the b consecutive positive fine links from each coarse vertex in its direction. These paths share no fine link. Write mu_c for the exact pushforward and P_H=E[ . | H] where H=sigma(Y). All norms in what follows use mu unless a different measure is indicated. Conditional expectation onto any sigma algebra A is denoted P_A. The law and all the indicated raw-link observations are gauge equivariant; conditional expectations take invariant functions to invariant functions in the corresponding variables. Indeed coarse gauge transformations extend to fine ones and Y is equivariant, so the conditional mean given Y of a fine invariant f is a coarse invariant function. The estimates below actually hold for every raw L2 function, with the coarse BP assumption needed only on the sector to which the conditional mean belongs.

For every fine cube of side m=b(n+1) with positive-link membership determined by the link base, define
    E_m^fine(f)=m^(-4) sum_(x in fine torus) E Var(f | links outside x+[0,m)^4).
For each coarse cube of side n similarly define E_n^coarse(g) in the exact marginal mu_c, using coarse-link bases. These are the normalized block forms in the cube criterion. The geometry assumptions ensure both cubes fit the torus in the required ranges. No physical scale relation is used here.

Write
    g=P_H f, h=f-g,
    A(f)=||h||^2=E Var(f|Y).
Identify g with its coarse function when writing E_n^coarse(g).

At coarse cube y, set I_y to be all K_n=4n^4 coarse links with base in y+[0,n)^4. Let G_y=sigma(Y outside I_y). In each selected coarse path leave free only the b-2 fine links with longitudinal bases 1,...,b-2 along that path. Denote their union R_y and let F_y be the sigma algebra of every fine link outside R_y. Every unselected coarse path is disjoint from R_y, so G_y is contained in both F_y and H. We do not assert either F_y contained in H or the reverse.

No two distinct links of R_y share an elementary face. Parallel selected links in the same face would have distinct transverse coordinates one fine step apart, impossible on the coarse grid; orthogonal selected links meeting in a face would share a vertex, which could occur at a coarse-grid vertex only, and the chosen interior links exclude such endpoints. This is the Stage208 private-path geometry, also valid across the periodic seams.

Conditioned on F_y, the original Wilson density gives independent tilted Haar laws on R_y, fields of magnitudes <=6 beta. Consequently the K_n selected path products are independent given F_y, with conditional density relative to product Haar satisfying the inherited Stages103–104,208 bounds:
    rho >= A_n=(1-eps)^K_n,
    int |rho-1|^2 dHaar^K_n <= X_n=(1+s(u^2))^K_n-1,
    u=exp[-(b-2)/(4 beta+2)],
    s(u)=(1+u)/(1-u)^3-1, eps=s(u).
At beta=0 use u=eps=X_n=0, A_n=1 by exact Haar independence. For beta>0 assume eps<1. The representation coefficient bound and convolution argument are in those earlier stages and remain subject to independent review. Arbitrary correlations of the frozen staples are allowed. The same density lower holds after conditioning just on G_y, by averaging. In particular these are uniform conditional estimates at the original beta, not approximations of the intermediate RG actions.

Put
    alpha^2=min(1,X_n/A_n).
We use the nontrivial regime alpha<1 below. For 32 K_n u<=1/2 the elementary Stage208 budgets give A_n>=1/2, X_n<=64 K_n u^2, so alpha^2<=128 K_n u^2. The constants are independent of L.

## 3. A conditional angle estimate

For any a in L2(H) satisfying P_(G_y) a=0, we prove
    ||P_(F_y) a|| <= alpha ||a||.                         (1)
At each value of Y outside I_y, write a as a function of the selected coarse products and subtract its product-Haar mean, giving a_0 with zero Haar mean on that fibre. These operations are defined almost everywhere by the conditional density lower and finite upper at fixed beta. Since P_(G_y) a=0, the lower A_n and minimization over constants give
    ||a||^2 >= A_n E int |a_0|^2 dHaar^K_n.
For fixed F_y, the outside coarse products are known, and Cauchy-Schwarz against rho-1 gives
    |P_(F_y) a_0|^2 <= X_n int |a_0|^2 dHaar^K_n.
The difference P_(F_y) a equals P_(F_y) a_0-P_(G_y) a_0 because G_y is contained in F_y and the Haar mean is G_y-measurable. Subtracting that orthogonal projection cannot increase the squared norm. Integrate and combine the inequalities to prove (1) with sqrt(X_n/A_n), or use contraction of P_(F_y) when that number exceeds one. This is an estimate on arbitrary nonlinear functions of the selected path products beyond the information in the remaining coarse variables, not just on individual path characters. It is the conditional-innovation form of the inherited density argument.

## 4. Reverse coarse energy comparison for arbitrary fine functions

For fixed y set
    a_y=g-P_(G_y) g=P_H f-P_(G_y) f.
Thus ||a_y||^2 is the coarse cube energy of g for this cube, and P_(G_y) a_y=0. Since h is orthogonal to H, we have
    <a_y,f>=||a_y||^2.
Decompose this pairing using the fine projection P_(F_y). Its complement gives at most ||a_y|| ||(I-P_(F_y))f|| in absolute value. For the other part use the orthogonal projection identity:
    <P_(F_y) a_y,P_(F_y) f>
      =||P_(F_y) a_y||^2 + <P_(F_y) a_y,P_(F_y) h>.
The omitted component P_(G_y)f is orthogonal to P_(F_y) a_y by the tower property. Therefore (1) gives
    (1-alpha^2)||a_y|| <= ||(I-P_(F_y))f||+alpha||h||.     (2)
If a_y=0 the inequality is immediate. The proof uses real parts of pairings for complex functions. In particular the error multiplies ONLY the fibre residual, not the entire variance of f.

The private reservoir R_y is contained in each fine cube of side m=b(n+1) with base x=by-w for w in {0,...,b-1}^4. Indeed a selected link base is by+b d+k e_mu, with d in {0,...,n-1}^4 and 1<=k<=b-2. Its coordinate relative to by-w is nonnegative and at most bn+b-3, strictly less than m. Periodic lifts give the same inclusion across a seam. The exterior of any such fine cube is a sub-sigma-algebra of F_y. Thus its conditional variance form dominates ||(I-P_(F_y))f||^2. The pairs (y,w) give every fine cube base exactly once, by Euclidean division of coordinates modulo bL.

Average the squared fine reservoir energy over these b^4 offsets, then sum over y. This yields
    n^(-4) sum_y ||(I-P_(F_y))f||^2
       <= (m/(bn))^4 E_m^fine(f)=(1+1/n)^4 E_m^fine(f).  (3)
Apply the Euclidean triangle inequality to the collection (2) over all y, normalized by n^-2, and use (3). The resulting actual Wilson estimate is
    sqrt(E_n^coarse(P_H f))
       <= [ (1+1/n)^2 sqrt(E_m^fine(f))
                    +alpha (L/n)^2 sqrt(A(f)) ]/(1-alpha^2).         (4)
No fine-fibre gap, coarse BP, or uniform small-field probability is used to prove (4). It is one direct long-block reverse estimate, not the summability of split constants along a tower of small blocks. In particular this is a bound for arbitrary f, not just functions of Y.

Squaring with (x+y)^2<=2x^2+2y^2 gives
    E_n^coarse(P_H f) <= C_B E_m^fine(f)+epsilon_B A(f),
    C_B=2(1+1/n)^4/(1-alpha^2)^2,
    epsilon_B=2 alpha^2 (L/n)^4/(1-alpha^2)^2.             (5)
For fixed n, alpha->0 and alpha^2 L^4->0 suffice to make C_B bounded and epsilon_B vanish. These conditions can hold on polynomially growing coarse tori when b/beta grows faster than log L. The estimate has explicit finite-volume dependence in its error; it is not uniform for arbitrary L at fixed b,beta.

## 5. The remaining fibre inequality is the only missing variance estimate in this direct comparison

Suppose first that the exact coarse marginal satisfies BP(n,omega_c) on invariant functions, with omega_c>0. The total variance identity and (5) give
    Var_mu(f)
      =A(f)+Var_mu_c(g)
      <= (1+epsilon_B/omega_c) A(f)
                            +(C_B/omega_c) E_m^fine(f).  (6)
If an independent estimate A(f)<=C_A E_m^fine(f) on every fine invariant f is proved, then the original fine cube inequality holds with
    omega_f=[(1+epsilon_B/omega_c) C_A+C_B/omega_c]^(-1).  (7)
Conversely any original fine BP with constant omega_f implies A(f)<=omega_f^(-1) E_m^fine(f), by A(f)<=Var_mu(f). Thus in the stated finite-volume regime with uniform positive omega_c, bounded C_B and epsilon_B, the missing fine BP is equivalent, up to explicit constants, to the single fibre inequality (A). The two estimates of Remark 97 have not both been proved; (4)-(6) eliminate the need for a separately conjectured coarse-mean comparison in this direct regime.

For completeness, on a subrange one need not even invoke the preprint's coarse BP theorem. Apply Stage208 to ALL 4 L^4 paths. If 32(4 L^4)u<=1/2, their unconditional joint density relative to product Haar lies between A_all=(1-eps)^(4 L^4) and U_all=(1+eps)^(4 L^4), with A_all>=1/2 and U_all<=exp(1/2). On product Haar the cube BP has constant one: the orthogonal product decomposition by nonempty sets of active links assigns each variance component to all cubes touching its set, and any one link belongs to n^4 cubes. A two-sided density comparison preserves BP with constant A_all/U_all, since conditional variance integrated against a law is the infimum over exterior-measurable approximants of squared L2 error, and the same minimization applies to total variance over constants. Thus omega_c>=1/(2 exp(1/2)) on this subrange. This is a finite-torus comparison, not a thermodynamic entrance theorem.

This subrange also makes alpha^2 L^4 tend to zero when u tends to zero, at fixed n. For a hypothetical joint sequence with b a tending to a positive physical length, beta=O(log(1/a)) and L polynomial in 1/a, the inherited exponential in b/(4 beta+2) dominates every power of L. The fine cube has physical size m a bounded by (n+1) times that block length, so (7) would supply the missing BP in CUBE-JOINT-LIMIT.md if C_A were uniform. Joint convergence of the actual renormalized probes on such a sequence and its prefactor condition remain to be shown; the externally reviewed iterated continuum limit does not give that automatically. No particular continuum tuning or convergence rate is proved here.

## 6. Failure to close the fine fibre

The missing statement is now explicit:
    E_mu Var(f|Y) <= C_A m^(-4) sum_x E_mu Var(f|fine exterior of cube x)
for every invariant f, with C_A uniform as a tends to zero and the physical volume grows in the above regime.

Fixing the straight-path products does not fix a separating boundary skeleton. The unobserved links in neighboring blocks still participate in common original plaquette interactions, and fixing a product imposes an additional constraint on its path variables. Therefore the exact conditional law on the whole fibre is not a product of physical-cube measures. The old independent-star/ribbon results do not prove this inequality. Treating the unobserved links as independent, or applying the conditional gap of an isolated cube to the entire fibre, would be incorrect.

There is also a reason not to infer the fibre estimate from the strong Haar smoothing used here: the same private reservoirs of Stage208 erase the overlap of bare paths with any surviving low-energy fine states in the stationary transfer setting. This is an information-loss observation, not an assertion that the light states exist. It explains why (4) can be strong while A(f) is almost the entire variance for certain probes. The hard physical collective behaviour is still in the discarded field.

The new finite-law estimate (4) is a direct, area-normalized reverse coarse-mean comparison using the conditional angle and b^4 translated fine cubes. It resolves that comparison only with the stated small residual coefficient on a finite growing-volume range, not on all tori at each cutoff or across an arbitrary RG tower. Conditional expectation geometry, density comparison and the Haar private-path convolution are known or previously derived ingredients. No originality certification or independent verification is claimed. No new numbered milestone, original-proof dossier entry or closed global gate is awarded. No numerical or formal tests were run. The next acceptance target is the uniform fibre inequality above, or a genuinely independent fine Wilson infrared estimate; another reformulation alone is not progress toward proving it.
