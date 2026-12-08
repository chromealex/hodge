# Stage 110 — effective action mixed response and an unconditional retained-window criterion

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial extents >=4, beta>=0, stationary restored infinite time path of Stages35–36. Delete a fixed plaquette-independent spatial set F at every slice, retaining every temporal link and every other spatial link. We establish all-field local mixed derivatives for the free-end integrated action, pass the resulting cross-odds bounds to the exact retained stationary specification, and give an unconditional maximal-correlation bound when a weighted Dobrushin criterion is verified. The explicit universal row budget only works at small beta; no new weak-coupling gap, nonperturbative scale or continuum construction. Independent analytic review required.

## 1. Mixed response of the exact free-end column integral

On a finite time interval the free-end retained weight of Stage36 has logarithm

    V_ret + sum_(e in F) log Z_e,

where V_ret is the sum of beta times the traces of original plaquettes containing no deleted variable, and Z_e is the exact partition integral over the one spatial-link column e. At fixed retained fields its chain density consists of site factors exp(beta times the sum of the four spatial incident plaquette traces) and bonds exp(beta q_t dot O_t q_(t+1))/z(beta). Normalization constants are independent of retained fields. Denote the logarithm of its unnormalized chain density by V_e.

For a retained link x and a unit tangent direction at x, vary x along a round S^3 geodesic. For distinct x,y choose independent such variations. Let n_e(x) count the original plaquette factors in V_e that contain x, and n_e(x,y) count those containing both. The time anchor t(x) is the slice of a spatial link or the initial slice of a positive temporal link. The score U_x=partial_x V_e, if nonzero, depends on hidden coordinates in the interval I_x=[t(x),t(x)] for a spatial link, or I_x=[t(x),t(x)+1] for a temporal link. Each original plaquette trace is multilinear in its distinct unit quaternion factors and their conjugates. A unit directional derivative in a factor or mixed derivatives in distinct factors therefore have magnitude <=1. In particular

    |U_x|<= beta n_e(x),   |partial_x partial_y V_e|<= beta n_e(x,y).

Compact finite integration and smooth positive densities permit differentiation twice under the integral. The exact mixed derivative identity is

    partial_x partial_y log Z_e
      = E_e[partial_x partial_y V_e] + Cov_e(U_x,U_y).       (1)

Here E_e is the actual free-end column-chain conditional probability at the fixed retained fields, not Haar or a Gaussian approximation.

Put theta=tanh(beta). At fixed retained fields the adjacent hidden pair density after integrating other hidden sites consists of one bond times positive one-site messages. Its centered maximal correlation is <=theta by Stage34 (the log cross-odds is <=4 beta). The chain is inhomogeneous but Markov, so composition of the conditional expectations between consecutive sites gives a bound theta^d for functions of the left and right intervals at distance d>=1: condition each function on its closest endpoint, use L2 contractions and then compose the centered site-to-site maps. For overlapping intervals take the trivial bound one. In particular with d_e(x,y)=dist(I_x,I_y),

    |Cov_e(U_x,U_y)| <= beta^2 n_e(x)n_e(y) theta^d_e(x,y).

The variance bound used here is simply Var(U_x)<=sup |U_x|^2. The case theta=0 and d=0 uses 0^0=1. Equation (1) gives a genuine all-field mixed-Hessian bound, uniform in the column's endpoint choices if those are fixed, and in its length. It is not a derivative of a fitted effective action.

For distinct retained links x,y define the following deterministic majorant, with incidences from the infinite temporal strip:

    H_xy = beta n_dir(x,y)
           + sum_(e in F) [beta n_e(x,y)
                    + beta^2 n_e(x)n_e(y) theta^max(0,|t(x)-t(y)|-1)],     (2)

where n_dir counts direct retained original plaquettes. Set H_xx=0 for influence purposes. The bound holds on every finite free-end interval (use its subset of the incidences). In particular pairs separated spatially so as to share neither an original factor nor an eliminated column have exactly zero mixed response in this specification. Unlike a per-link temporal interaction tail, (2) records which two variables can interact through a deleted column.

## 2. From finite derivatives to actual stationary conditional influences

For fixed values of all other retained variables, compare two possible values of x and two of y. Integrate the mixed derivative along minimizing round geodesics in the two coordinates, each of length at most pi. The log cross-odds of the finite free-end joint density, or equivalently the cross difference of its log weight, is bounded in absolute value by pi^2 H_xy. Normalization of the single-site conditional cancels in this cross ratio. All fixed-field values are included, including rare exteriors.

This comparison extends to the actual infinite-time retained specification at fixed finite spatial lattice. Indeed Stage36 identifies that specification as the direct terms plus the absolutely summable induced interval terms. On a growing finite time interval the stationary retained weight differs from the free-end integrated weight by the positive correlated vacuum boundary factor. For modifications at x,y away from its endpoints, the oscillation of its log correction tends uniformly to zero by Stage36 section4 (only finitely many affected columns); the tails of omitted interval terms touching x or y also tend uniformly to zero. Alternatively use the limiting single-site conditional density ratios in that section. The finite mixed cross-difference bound therefore holds in the limiting specification. This argument transfers the bound on finite differences, and does not assume differentiability of an unknown infinite-volume vacuum. The temporal strip limit is taken at fixed spatial lattice, exactly as Stage36.

By the TV part of the Stage34 cross-odds lemma, for any two retained exteriors differing only at y, the TV distance between their conditional laws at x is <=tanh(pi^2 H_xy/4)<=min(1,4 H_xy), using pi<4. Let C_xy=min(1,4 H_xy), C_xx=0. These form a deterministic Dobrushin influence matrix for the actual retained law. It is symmetric as a majorant, though the true influences need not be symmetric. For infinitely many changed coordinates, sum the individual bounds by telescoping finite changes and continuity of the absolutely summable specification; the sum is finite at fixed beta. Conditioning additionally on arbitrary fixed finite subsets just fixes coordinates of the same specification. No product assumption on the actual retained marginal is involved.

## 3. Weighted row estimate with no spatial-volume multiplier

Let w>1 be a temporal weight and assume w theta<1. Use w^|t(x)-t(y)| in the row sums. Each raw retained spacetime link belongs to at most six original plaquettes; each plaquette contributes at most three other retained links. Each common factor in the first two terms of (2) is counted once (a spatial factor touches at most one deleted link, and a temporal factor at most one deleted column). The anchor separation inside an original face is <=1. Thus the direct mixed-derivative part has weighted row <=18 beta w.

For one deleted column and a given anchor time u, the sum of n_e(y) over retained y anchored at u is <=14: four incident spatial faces give at most twelve retained occurrences, and one temporal bond gives two retained temporal-link occurrences. Also sum_e n_e(x)<=6 because only original plaquettes containing x can contribute. Hence the covariance part of the weighted row is <=

    84 beta^2 sum_(j in Z) w^|j| theta^max(0,|j|-1)
      =84 beta^2 [1+2w/(1-w theta)].

Combining,

    sup_x sum_y C_xy w^|t(x)-t(y)| <=
    alpha=4[18 beta w+84 beta^2 (1+2w/(1-w theta))].         (3)

This is valid at every fixed surrounding spatial volume. One can also use any independently certified smaller weighted row upper for the actual specification. No covariance under the stationary retained marginal was replaced by the free-end conditional covariance; (1)–(2) are conditional action response bounds and section2 is the precise passage to the stationary specification.

## 4. Unconditional window maximal correlation under alpha<1

We give the needed comparison argument explicitly. Suppose an actual deterministic influence matrix C has weighted row sum <=alpha<1 as above. Let B be a finite fixed set of retained variables and consider two laws conditional on different B values. First restrict to a finite time strip of all remaining variables with arbitrary fixed outer boundary, allowing the two boundary assignments to differ. For each law use the finite-region conditional Gibbs law defined by the exact summable specification. On the finite set of unfixed variables construct a coupling by updating a uniformly chosen coordinate in both configurations with a maximal coupling of their respective conditional laws. Each marginal Gibbs probability is stationary for this random-scan heatbath. The probability of disagreement at an updated site is at most the sum of C_xy over currently differing coordinates (including fixed boundary differences); measurable maximal couplings exist from the positive densities relative to Haar.

Write d_x for the disagreement probabilities, and b_x=sum_(y in fixed differences) C_xy, including the outer boundary. For a finite region of M unfixed variables the vector after one random update obeys

    d_new <= (1-1/M)d+(1/M)(C_region d+b).

Iterate from any coupling of the stationary marginals. Since the unweighted row is <=alpha, the homogeneous part contracts in sup norm by 1-(1-alpha)/M. Taking the number of updates to infinity gives the upper sum_(j>=0) C_region^j b on each limiting disagreement upper, without requiring convergence of the coupling itself. Equivalently bound by all influence paths from x to the differing fixed sites, with at least one step. Along any such path, w raised to the sum of its anchor distances is at least w raised to the distance between its endpoints. The weighted row bound and geometric series thus imply

    d_x <= min(1, [alpha/(1-alpha)] w^(-dist_time(x,B)))
            + [alpha/(1-alpha)] w^(-dist_time(x,outer boundary)),

where each contribution can separately be capped at one. Summing d_x over a finite set A disjoint from B gives a TV bound for its entire joint marginal by the coupling union bound. Let the outer strip expand at fixed spatial lattice; the second term vanishes uniformly in all exterior values. The actual conditional law given B is a mixture of these finite conditional laws over the true outer boundary, by the DLR property (Stage36); the uniform pairwise comparison survives arbitrary such mixtures. Thus the conditional row diameter of A given B, when their anchor separation is >=ell>=1, is at most

    u_A=min(1, |A| alpha w^-ell/(1-alpha)).

Exchanging A,B gives u_B. This is now an UNCONDITIONAL pair-law result, not a correlation at fixed retained separator. It includes all raw variables in the two windows. For completeness, if the two conditional-expectation operators between the A and B marginal L2 spaces have row TV diameters u_A,u_B, they contract oscillation of bounded real functions by these respective constants. The product of the two adjoint channels is a positive selfadjoint Markov contraction with oscillation contraction u_A u_B. On bounded centered functions iterate and use invariance of the marginal to bound its nth quadratic moment by a finite function-dependent prefactor times (u_A u_B)^n. The spectral theorem excludes spectral support above u_A u_B, and bounded centered functions are dense. Consequently the maximal L2 correlation is <=sqrt(u_A u_B); the complex case follows by linear extension of the real operator bound. This uses all centered L2 functions and not just their sup norm as a final norm. In particular if both windows contain at most N raw retained variables,

    rho_{n,ell} <= min(1,N alpha w^-ell/(1-alpha)).          (4)

The invariant window subspaces of Stage109 are smaller than the raw window spaces, so the same upper applies to their correlations. The argument does not require the retained path to be Markov. It relies on actual conditional specifications and the contraction criterion, not on independent exterior histories.

## 5. Physical criterion, verified range, and actual remaining obstruction

For a Stage35-certified n,c and w-window of 2n+1 temporal intervals, use N=4V(2n+2) as an upper on raw retained variables in either window (V spatial vertex count). Apply (4) and the Stage109 full physical bridge:

    Delta_phys >= (1-rho_upper)/[a(ell+4n+3/c)].

For example, the universal budget with beta=1/1000, w=2 and theta<=beta has alpha<1/5; increasing ell makes the finite-volume rho bound small. This is an actual sufficient unconditional estimate in a previously accessible strong-coupling regime. The displayed window estimate has a size prefactor N, not a volume-uniform gap at arbitrary volume and fixed beta; choosing ell logarithmic in N can compensate it at that fixed beta but then the physical lower deteriorates with ell. No improved strong-coupling threshold is claimed.

At weak coupling the universal row budget (3) fails: even its first term grows linearly in beta, and admissible w approaches one for theta close to one. The conditional memory or short physical support of induced terms does not make their weighted influence sum small. The upper failing is not a lower on the true influence sum and does not prove that the criterion is impossible to close by a different block choice. To obtain the Stage109 uniform correlation target, one needs an independently proved block influence or collective contraction estimate at physical scales, for the ACTUAL retained law, with the window-size prefactors also controlled. The local mixed response (2) supplies concrete coefficients and a spatially sparse starting point for such an estimate, not the estimate itself. Neither nonperturbative running nor continuum construction nor a weak-coupling physical mass gap is obtained.

## 6. Implementation and review

retained-action-response.mjs implements exact rational bounds for (2)–(4), conservative theta upper min(beta,1-2^-ceil(2beta/(69/100))) using log 2>69/100 (as in Stage109); for unmaterializably large exponents use the trivial theta<=1. It also accepts a separately certified theta upper as a programmatic input. The code clips the materialized lag exponent to 4096, weakening the upper, and returns trivial results if the sufficient criterion fails. A finite inhomogeneous binary chain diagnostic checks the covariance product bound with arbitrary site tilts. It is not Wilson numerical data. The tests verify arithmetic and a finite model, not independent validation of the analytic lemmas. No novelty or formal verification claim.
