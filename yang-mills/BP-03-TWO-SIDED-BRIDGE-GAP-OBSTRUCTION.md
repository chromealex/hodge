# BP-03 — a gapped positive transfer can have a nearly deterministic middle-layer bridge

Baseline acfbd2859d3dd334e8fcbd53c70099a5b1e087f4, 2026-12-09. Follow BP-03-PERIODIC-PHYSICAL-CHANNEL-SPECTRAL-TEST.md. Test whether a conditional middle-slice update can replace the physical transfer Dirichlet form. There is an exact one-sided variance comparison, but the corresponding two-sided bridge can have a vanishing gap even when the transfer gap tends to one. The counterexample uses high-girth generalized hexagons; it is NOT a Wilson counterexample.

## 1. Exact stationary transfer identities

Use the reversible nonnegative ground-state-transformed physical Wilson transfer P and its stationary marginal pi from the preceding note. Consider its stationary three-slice chain X0,X1,X2. For every real L2(pi) function f put
    D(f)=<f,(I-P)f>_pi,
    A(f)=E Var(f(X1)|X0),
    B(f)=E Var(f(X1)|X0,X2).
Since E[f(X1)|X0]=Pf(X0), stationarity and selfadjointness give
    A(f)=<f,(I-P^2)f>_pi.
By spectral calculus on [0,1],
    D(f)<=A(f)<=2D(f),    0<=B(f)<=A(f).              (1)
The second inequality is total conditional variance. More precisely
    A(f)-B(f)=E Var(E[f(X1)|X0,X2]|X0).
For Wilson, the two-sided conditional spatial-slice density on orbit coordinates is proportional to K(X0,x) K(x,X2) relative to quotient Haar: the ground-state factors cancel. This is the actual integrated Wilson bridge, not an auxiliary frozen gauge model. In contrast the one-sided transition still contains the ground-state factor psi_0(x).

A uniform lower on B relative to variance at the appropriate scale would suffice for a transfer gap via (1), but (1) does NOT prove that such a lower is necessary. We next show that even strictly positive, positive-definite finite transfer kernels cannot support a universal converse B>=c D, or a dimension-free bridge gap bound from a transfer gap.

## 2. A high-girth reversible chain with nearly maximal transfer gap

For each prime power q>=2 take a generalized hexagon of order (q,q). Its incidence graph is bipartite, regular of degree d=q+1, diameter 6 and girth 12; the number n of vertices on each side is (q^3+1)(q^2+q+1). Existence and parameters are classical (Exoo and Jajcay, Dynamic Cage Survey, Electronic Journal of Combinatorics 18 (2011), DS16, section 2.2.3, p.14, inspected page image). The state space is the point side, with uniform pi. Let R be normalized incidence from points to lines, and P=RR* the two-step simple random walk from points to points. Thus P is symmetric, stochastic and nonnegative as an operator. Write A_G for the adjacency matrix of the point graph, where distinct points sharing a line are adjacent. Girth excludes multiple common lines, giving
    P=(d I+A_G)/d^2.

For completeness the point graph has distance layers 0,1,2,3 and intersection array b=(q(q+1),q^2,q^2), c=(1,1,q+1). To see this, for an incidence distance 2i with i=1,2 there is exactly one shortest path from the root (otherwise a cycle of length at most 8). The unique preceding line has one preceding point and q-1 other points in the same layer. Each of the remaining q lines has q other points in the next layer: a shorter or equal-layer return would give a cycle of length at most 10. For distance 6 every incident line has distance 5 from the root by bipartiteness and diameter 6. Each such line has a unique preceding point at distance 4 (two paths of length 5 would yield a cycle of length at most 10); the q-1 remaining other points have distance 6. This gives c_3=q+1, a_3=q^2-1. Thus the quotient matrix, in row-by-layer convention, is
    [0, q(q+1), 0, 0;
     1, q-1, q^2, 0;
     0, 1, q-1, q^2;
     0, 0, q+1, q^2-1].
Its characteristic roots are q(q+1),2q-1,-1,-q-1 by the tridiagonal determinant recurrence. They comprise the full adjacency spectrum: the distance matrices A_i are polynomials of degree i in A_G by the intersection recurrence, with a degree-four annihilating polynomial; the four-dimensional distance-layer restriction has all four distinct roots. Consequently the largest centered eigenvalue of P is
    l_q=3q/(q+1)^2,
and the transfer gap 1-l_q tends to ONE as q grows.

## 3. Midpoint reconstruction defeats the two-sided variance

Realize X0,X1,X2 by four consecutive simple random-walk edges on the incidence graph, with X1 the point after two edges. At each of the last three choices of edge, immediate backtracking has conditional probability 1/d. With probability at least 1-3/d the walk has no immediate reversal. By girth 12 such a four-edge walk is simple, is a geodesic, and is the unique four-edge path between its endpoints: any distinct competing path of length at most four would create a cycle of length at most eight. Hence on that event X1 is determined by X0,X2. The event that the endpoints have graph distance four is itself measurable in those endpoints and guarantees unique reconstruction.

Choose f taking values +/-1 with counts as balanced as possible on the point set. Its variance is at least 1-1/n^2. Predict f(X1) by the unique midpoint value when the endpoints are distance four, and zero otherwise. The conditional expectation minimizes mean-square prediction error, so
    B(f)<=3/d,
    inf B(f)/Var_pi(f) <= 3/[d(1-1/n^2)] -> 0.          (2)
In contrast D(f)>= (1-l_q) Var_pi(f). This is not a metastable small-transfer-gap phenomenon: the original gap tends to one.

## 4. Strict positivity and positive definiteness do not cure the obstruction

Let J be uniform resampling and eta=1/d. Put
    P_eta=(1-2eta)P+eta I+eta J.
For q>=2 this is symmetric stochastic, with every entry >=eta/n>0, and positive definite, with eigenvalues on the centered space at least eta. Its centered norm is exactly (1-2eta)l_q+eta, which still tends to zero. Sample each of its two transitions by independently choosing its mixture component. With probability at least 1-4eta both use P; conditional on this, the four-edge realization has no immediate reversal with probability at least 1-3/d. On their intersection the same midpoint predictor is exact. Elsewhere its squared error is at most 4 because f is +/-1 and the predictor lies in [-1,1]. Therefore
    B_eta(f)/Var_pi(f) <= 4(4eta+3/d)/(1-1/n^2)
                        =28/[d(1-1/n^2)] -> 0.          (3)
Thus no universal positive constant c can satisfy B>=c D for strictly positive reversible positive-definite finite transfer matrices. Nor does a transfer gap bounded away from zero imply a dimension-free bridge gap. The construction uses finite geometry, not a local four-dimensional gauge action. It disproves only generic implications based on transfer positivity/reversibility, not a Wilson-specific comparison.

## 5. Decision for the original Yang-Mills problem

Equation (1) identifies the one-sided conditional form A as equivalent to D with absolute factors one and two, on the full physical function space. A bound A>=2 c a Var would imply D>=c a Var; a bound D>=c a Var implies A>=c a Var. But this is a target, not a new collective estimate. The two-sided Wilson bridge is attractive because psi_0 cancels; (2)-(3) show why this convenience can introduce a strictly stronger and generically false reverse comparison. An independent Wilson-specific conditional innovation estimate, or a genuinely collective estimate of the one-sided form accounting for the ground-state weight, is necessary if using this strategy. In particular neither positivity improvement, finite-volume reflection positivity, nor non-Abelian local fluctuations prove this comparison by themselves. A direct continuum separated-word estimate remains another route. No BP-03 completion, historical continuum gate closure or mass gap.

Prior art: G. Exoo and R. Jajcay, Dynamic Cage Survey, Electronic Journal of Combinatorics 18 (2011), DS16, section 2.2.3, https://www.combinatorics.org/files/Surveys/ds16/ds16v2-2011.pdf (p.14 inspected). The generalized hexagon parameters, distance-regular spectrum, prediction-as-conditional-expectation, and elementary transfer identities are established tools. The candidate negative contribution is the use of unique midpoint reconstruction on these high-degree positive transfers, including the strictly positive perturbation, to disprove a generic bridge-gap comparison in the BP route. No exhaustive novelty audit or independent correctness review; priority not claimed.

Diagnostics: 72 scalar/algebra checks for q=2,3,4,5,7,8,11,16,31,64,127,256: 48 exact BigInt checks of characteristic roots, 12 layer count identities and 12 perturbed transfer gap checks. All passed. These checks do not construct the full incidence graphs or compute a Wilson ensemble. No executable files changed or full repository suite run. Archive this negative result in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
