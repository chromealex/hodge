# Stage 108 — internal holonomy-bridge refresh via redundant reservoirs

Scope: actual finite periodic spatial SU(2) Wilson theory, beta>=0, positive normalized physical transfer P in stationary L2(mu), exact restored three-slice path of Stages35/73 and private conflict-independent selected links of Stages104–105. New relative conditional-energy comparison for ALL functions of the internal links with their products held fixed. This is a path-conditioned reference form, not a single-slice full-complement spectral lower. Independent analytic review required.

## 1. Conditional bridge law and a redundant reservoir

Let F=union_i F_i be the private once-traversed independent selected links in k paths (open or closed); let Z be both full neighboring slices, intervening temporal links and all central raw links outside F. Let X=(X_i) be the actual path products at the center. Conditional on Z the raw F variables have an exact product of tilted Haar densities with |h_e|<=6 beta by Stage73. The fixed-environment law conditional also on X is called the internal bridge here; it does not mean a physical-time transition. All products and raw sigma algebras are gauge covariant. All path conditional laws can be disintegrated on compact standard Borel spaces; the density formula below gives versions for almost every product.

Partition F deterministically into p>=3 groups G_1,...,G_p, each consisting of selected links from the different paths. The groups are disjoint and exhaust F. Require that after revealing any two groups, every path still has at least m>=1 selected links not revealed. These remaining private links are an independent reservoir under the original conditioning Z and the revealed groups. For distinct a,b, the original marginal of (G_a,G_b) given Z is a product probability pi_a pi_b (all within-group variables can be correlated with X after conditioning; not before). The actual conditional density of X given Z,G_a,G_b is a translate of a product of convolutions, since the remaining link variables are independent and every remaining selected link occurs once in its own path and nowhere else. The order of revealed versus unrevealed factors is immaterial for this density comparison by central convolution as in Stage103; no commutation of actual group-valued random variables is assumed.

Put q=exp[-m/(4 beta+2)] for beta>0 and q=0 at beta=0, s(q)=(1+q)/(1-q)^3-1. Let S=k s(q), or any sharper valid sum of individual density errors. If S<1, Stage105 gives the uniform joint density interval relative to product Haar sigma^k

    A<=rho_(Z,g_a,g_b)(x)<=B,   A=1-S, B=1/A.

The argument also works if a pair leaves unequal reservoir lengths, using the worst certified S over pairs. By Bayes' formula the conditional joint law of G_a,G_b given Z,X=x has density relative to pi_a pi_b proportional to rho_(Z,g_a,g_b)(x). The normalizer depends on Z,x only. Its cross odds are thus bounded by (B/A)^2 uniformly over group configurations. Apply the maximal-correlation lemma of Stage34 section1 with 4t=2 log(B/A). This yields an actual conditional centered maximal correlation upper for each distinct pair:

    theta=(B-A)/(B+A)=(1-A^2)/(1+A^2).                       (1)

At S>=1 use the trivial theta=1. This bound applies to arbitrary functions of each raw group, not just its product or low representations. No smallness of a global density on the full bridge support is asserted (the bridge is supported on product constraints and is singular relative to the original product law). The cross-odds argument is only for the pair marginal, which has a positive density relative to pi_a pi_b thanks to the remaining reservoir.

## 2. Simultaneous all-function comparison on the internal bridge

Fix (Z,X) where the bounds hold. In its conditional L2 let C be projection onto constants and let P_a be conditional expectation onto G_a (the fixed Z,X are implicit). On the orthogonal complement of C, write U_a=ran(P_a-C). Equation (1) means that for u_a in U_a, u_b in U_b with a!=b,

    |<u_a,u_b>|<=theta ||u_a|| ||u_b||.

Consider the sum map from the Hilbert direct sum of the U_a to the centered conditional L2. For its input (u_1,...,u_p),

    ||sum_a u_a||^2 <= [1+(p-1)theta] sum_a ||u_a||^2,

using 2||u_a||||u_b||<=||u_a||^2+||u_b||^2 and counting each unordered pair. The product of this map with its adjoint is sum_a(P_a-C). Therefore on the full conditional L2,

    sum_a(I-P_a) >= (p-1)(1-theta)(I-C).

The upper sum_a(I-P_a)<=p(I-C) follows from nesting of the projections. Integrating over the ACTUAL (Z,X) marginal gives for any square-integrable physical slice f (or complex f)

    B_int(f)=E Var(f(V_0)|Z,X),
    D_a(f)=E Var(f(V_0)|Z,X,G_a),
    [(p-1)/p](1-theta) B_int(f)
        <= D_avg(f)=(1/p) sum_a D_a(f) <= B_int(f).             (2)

The form D_a is the conditional variance of a simultaneous refresh of every other group under the exact internal bridge, keeping the total products fixed. It includes all correlations inside the constrained bridge, and no Markov property of the retained process is assumed. The conditional expectation operators are bounded orthogonal projections on path L2; compressing with the isometric central-slice embedding gives bounded nonnegative physical forms. Each fixes the vacuum in its associated refresh and annihilates it in its deficit. Gauge covariance follows from the raw coordinate and endpoint transformation rules (all conditioning algebras are stable). Formula (2) is relative to the FULL conditional internal variance, not just a small absolute error for a finite set of trial functions. The coefficient is independent of the total number of raw variables except through the stated reservoir budget. The reference does not require the groups themselves to be contiguous; only the selected-link conditions and counts enter.

For two contiguous groups alone the construction is unavailable: conditional on Z,X, their ordered subproducts (folding the fixed intervening factors into the two group products) obey an exact deterministic relation, one being determined by the other and X. At finite beta with at least one free link in each group, these products have positive continuous densities before conditioning and a nondegenerate conditional marginal after fixing X, by convolution of positive densities. Thus their centered maximal correlation is one for raw group functions at that fixed environment; a small marginal Haar error for each unconstrained product does not give a two-group conditional angle. This is a structural reason to keep a reservoir outside each pair. A three-binary-variable parity example at uniform measure also shows sharpness of the factor (p-1)/p for p=3 and theta=0: pairwise independent signs conditional on their total parity still have nontrivial individual-coordinate functions. It is not Wilson spectral data.

## 3. Actual physical relative form and an exact missing posterior term

Let L=I-P and q_L(f)=<f,L f>. Stage73 applies to all f, and since Z contains V_1,

    B_F(f)=E Var(f(V_0)|Z) <= <f,(I-P^2)f> <= 2 q_L(f).

By variance decomposition at the nested conditioning algebras,

    B_F(f)=B_int(f)+B_prod(f),
    B_prod(f)=E Var(E[f(V_0)|Z,X] | Z).

Hence with c_p=(p-1)(1-theta)/p, define the bounded reference form

    B_ref(f)=B_prod(f)+D_avg(f).

It satisfies the actual full-physical-Hilbert-space form inequalities

    c_p B_F <= B_ref <= B_F <= I-P^2 <= 2L.                   (3)

These are statements on every physical slice vector, including arbitrary omitted internal modes. The first uses c_p<=1. B_prod is a conditional prediction variance, not just the norm of the stationary projection onto product observables. The internal part has been quantitatively reconstructed from overlapping product-preserving refreshes; no numerical Wilson integration or assumption of a bridge mixing time is used. Nor does (3) assert a lower on B_F by the norm of all centered slice vectors.

To isolate exactly what remains, take Y to be all raw central links outside F (or any gauge-stable central data measurable in Z). Let K be the physical stationary subspace measurable in (Y,X), and Pi_K its orthogonal projection (Stage106). Since sigma(Y,X) is contained in sigma(Z,X), the law of total variance gives on the full physical space

    ||(I-Pi_K)f||^2 = B_int(f) + B_post(f),
    B_post(f)=E Var(E[f(V_0)|Z,X] | Y,X).                      (4)

Thus for any normalized actual physical band vector of energy <=E at time spacing a>0, B_int<=1-exp(-2aE)<=2aE, and

    ||(I-Pi_K)f||^2 <= min(1,2aE+B_post(f)).

In particular the entire unresolved possible internal spectral weight at bounded physical energy is, up to 2aE, the collective posterior prediction term B_post. A genuine lower of L on the full omitted O=K^perp would follow if, for example, one could prove B_post(f)<=C_post q_L(f) for all f, giving ||(I-Pi_K)f||^2<=(2+C_post)q_L(f). No such C_post is derived here. On O itself the same identity says B_post(f)=||E[f(V_0)|Z,X]||^2, because E_mu[f|Y,X]=0. Consequently controlling (or showing smallness of) the posterior norm on O is a separate collective issue, not accomplished by the bridge angle. This is closely related to the retained-posterior obstruction of Stage80, now for the exact internal product-constrained decomposition. Stage107 removes J at physical resolution but retains O; (3)–(4) do not justify additionally discarding O. A lower on a reference conditional variance is not a stationary slice gap. No propagation of the original Wilson formula to a previously eliminated Schur form is assumed.

## 4. Balanced grouping and physical-scale budget

For each path with M_i selected links, choose p<=min_i M_i and distribute its selected links cyclically in path order among the p groups. For M_i=p b_i+r_i, 0<=r_i<p, the group sizes on that path are b_i or b_i+1, with r_i groups of size b_i+1. The largest two sizes sum to 2 b_i+min(2,r_i). Hence every pair leaves at least

    m=min_i [M_i-2 floor(M_i/p)-min(2,M_i mod p)]>=1.

If only a common certified lower M on M_i is known, use the same expression at M: the function is nondecreasing for integers M>=p (verify increments inside a residue cycle and at rollover). Stage105 provides M>=min_i floor((b_segment_i-2)/6) minus any deterministic reveals, with the selected union conflict independent across all directions. Use this balanced grouping on the remaining selected links; if Y includes previously revealed links, they belong to the exterior Z. The geometry is exact and works on odd tori. For p=3 the remaining count is floor(M/3), and for p=M it is M-2.

If m/(4 beta+2)-log k -> +infinity, S->0 and theta->0 (s(q)<=32q for q<=1/2). At fixed p this makes c_p tend to (p-1)/p; if also p->infinity with p<=M then c_p->1, so the averaged overlapping bridge refresh approximates the full internal conditional energy in relative form. For example take p=floor(sqrt(M)) for large M, with M of order a^-1 and k=O(a^-2) for the fixed positive physical-length segments of Stage105. Then m is of order M, and a(1+beta) log(1/a)->0 suffices. These are conditional scale hypotheses compatible with Stage17, not a proof of running scale or continuum construction. Many groups and large refreshes may be computationally expensive: this is a form comparison and not a sampling-complexity theorem. In particular no need to evaluate all conditional bridge densities numerically is implied by the proof.

## 5. Status and implementation

internal-bridge-refresh.mjs implements exact rational angle and relative reference-form budgets, balanced group/reservoir counts, the exact posterior decomposition error budget for supplied certified posterior upper, and a binary parity diagnostic. It uses q rounded upward by 2^-floor(m/(4 beta+2)), with downward exponent cap 4096 for materialization; beta=0 is exact. The arithmetic returns a trivial coefficient when the sufficient reservoir bound fails. Tests cover exact finite grouping and algebra, not actual Wilson spectra or independent proof validation. The new result controls all internal conditional bridge observables and identifies the precise additional stationary posterior estimate required for full-space coercivity. No positive physical mass gap, continuum existence/nontriviality or nonperturbative running scale is established. No novelty or formal verification claim.
