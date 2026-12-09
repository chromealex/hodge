# BP-03 — local neutral sector and quantitative quotient recovery

Baseline 5a063a06c630a53e0042de97827259fb2170174a, 2026-12-09. Follow BP-03-CENTER-FIBRE-OBSTRUCTION.md. The global center-odd counterexample in that note does not automatically obstruct local center-neutral probes. Here we prove a recovery estimate on the actual original Wilson measure for regular local observables given only the local SO(3) links, and quantify its error in the original normalized block form. This does not give a collective block gap, nor recovery of arbitrary normalized L2 functions at fixed physical support.

## 1. Setting and exact local identification

Use the original periodic four-dimensional isotropic SU(2) Wilson law mu on side N divisible by four, beta>=8. Assume the PROOF-18/19 entropy parameter B=1+(6+2/N^4)log 2+log(beta/8)/N is bounded by B0. This holds on the logarithmically tuned sequence. Inherit the single-face bad-defect bound of PROOF-19 section 3, at defect threshold d=1:

    mu(Re U_p<=0) <= exp[-(7 beta/8-96 B)_+]
                     <= exp(96 B0-7 beta/8).                 (1)

The last upper may exceed one. The single-face use of the ceiling in PROOF-19 is important: no extra factor 1/4 is needed. No independent proof of the inherited reflection-positive estimates is claimed.

Let C be an embedded closed coordinate cube with R unit steps in each direction, 1<=R<N; its vertex coordinates are 0,...,R in a coordinate lift, and we use only edges and elementary faces internal to that open-boundary cubical complex (no seam identifications within the complex). To avoid ambiguity at R=N-1 we take R<=N-2. Let V_C=(Ad U_e) for those edges. A local physical observable f is a measurable function of these edges invariant under the original vertex SU(2) gauges. All gauge transformations on the cube extend to the periodic lattice by arbitrary choices outside the cube.

Write G_C={Re U_p>0 for every internal face p of C}. If two original local link assignments U,U' have identical V_C and both belong to G_C, then U'_e=s_e U_e with signs s_e in Z2. On each face, Re U'_p=(d s)_p Re U_p, so d s=1 on every internal face. A closed sign cochain on the ordinary cube is exact. Explicitly define g_x by multiplying signs along a root-to-x coordinate path. Products do not depend on path because any two such paths differ by elementary square interchanges and cancellation of opposite steps, or by filling their closed difference with elementary faces of the cube. One may use the monotone coordinate paths and commute the last extra step to its proper coordinate position to check each edge. Thus s_e=g_x g_y for e=(x,y); multiplying U by these vertex center gauges produces U'. Consequently f(U)=f(U').

This is local lifting uniqueness for positive traces, not a claim of global flatness. The same proof shows that for arbitrary local fields, the pair consisting of V_C and the signs of all local plaquette traces determines every local gauge-invariant observable, up to measure-zero zero traces. Indeed equality of trace signs suffices for d s=1. The zero-trace events have zero measure by conditioning on any one face edge and using its absolutely continuous tilted Haar law. The local sign data are necessary in general; no assumption that all quotient configurations admit all-positive lifts is made.

Every gauge-invariant observable supported in C is also center-neutral under global closed Z2 link multiplications: their restriction to C is exact, regardless of curvature. Thus the previous nonlocal center-odd winding witness cannot be realized by these functions. This is the familiar local/topological distinction of center symmetry.

## 2. Actual Wilson recovery bound

There are exactly M_R=6 R^2 (R+1)^2 internal elementary faces, at most 24 R^4 for R>=1. Let p_C=mu(G_C^c). A union bound using (1) gives

    p_C <= min(1,M_R exp(96 B0-7 beta/8)).              (2)

Define the local quotient proxy g=E_mu[f|V_C]. This is a local gauge-invariant function of the quotient links: joint gauge invariance gives equivariance of conditional expectations, and averaging a representative over the compact vertex gauge group gives an invariant representative if necessary. The law of V_C need not be a Wilson SO(3) law or have any simple density.

Disintegrate the actual local U_C law over V_C, and sample X,X' conditionally independently given this quotient. Each has the original local marginal. By the conditional variance identity for real or complex functions,

    ||f-g||_2^2 = (1/2) E |f(X)-f(X')|^2.

On the event that both belong to G_C the difference is zero by section 1. The complementary event has probability <=2p_C, with no conditional independence of plaquettes assumed. For bounded f this proves

    ||f-g||_2^2 <=4 ||f||_infty^2 p_C
                <=96 exp(96 B0) ||f||_infty^2 R^4 exp(-7 beta/8).  (3)

More generally for p>2, Holder and Minkowski give

    ||f-g||_2 <= sqrt(2) ||f||_p min(1,2p_C)^(1/2-1/p).  (4)

Also E g=E f and ||g||_p<=||f||_p. These bounds require a control on the observable norms. They are unconditional estimates for the actual original Wilson law, including its nontrivial center constraints; they do not impose an arbitrary fixed exterior alignment or assert a uniform conditional probability of G_C.

For beta=(kappa+o(1))log N, kappa=11/(3 pi^2), and R=O(N^alpha), (2) tends to zero if

    alpha < 7 kappa/32 = 77/(96 pi^2) = approximately 0.081268.

For a fixed p>2 and bounded Lp family, (4) then gives vanishing L2 recovery error. This is a lattice-mesoscopic region that shrinks in physical size on the usual tuning. In particular no recovery statement for R proportional to N follows. If observable norms grow, their growth must be charged explicitly to (3) or (4).

## 3. Stability of the original block form under local recovery

Let D_n(h)=n^(-4) sum_B ||(I-E_B)h||_2^2 be the original normalized translated n-cube form, where E_B conditions on all original links outside B, using the positive-link-base membership. This notation does NOT refer to a quotient-only sampler.

Both f and g depend only on links within C. Therefore h=f-g is measurable in the exterior for every block whose positive-link bases do not intersect those of C. The number of potentially intersecting translated blocks is at most min(N,n+R)^4: in each coordinate the bases of C lie in an interval of R+1 consecutive vertices, and an n-position cyclic interval can intersect it for at most min(N,n+R) translations. Counting all vertices rather than actual edges only increases this bound. Since each I-E_B is an orthogonal projection,

    D_n(f-g) <= (1+R/n)^4 ||f-g||_2^2.

The square root of D_n is the norm of the direct-sum linear map h -> (n^(-2)(I-E_B)h)_B, so the triangle inequality gives

    |sqrt(D_n(f))-sqrt(D_n(g))|
        <= (1+R/n)^2 ||f-g||_2.                      (5)

The orthogonal projection identity also gives

    Var(f)=Var(g)+||f-g||_2^2.                       (6)

In particular, for centered unit L2 probes with a bounded Lp norm, a support side R<=C n and R in the mesoscopic regime above, both their variance and square-root block energy are approximated by those of their local quotient proxy. No sum over all N^4 blocks is lost in the error. This is a positive local observation comparison, but not a lower bound on D_n(g).

Caution: if one defines the natural quotient-only block form D_n^V(g)=n^(-4) sum_B E Var(g|V outside B) for a function of V, the original outside-U sigma algebra contains outside-V. Thus D_n(g)<=D_n^V(g), not the direction that would lift a lower Poincare bound for the quotient marginal to the original form. The exact difference consists of the squared norms of the differences of those two conditional means. Control of that difference would require an actual comparison of conditional laws. It is not furnished by (3), which is local and involves the observable rather than the entire exterior. In particular replacing the coupled dynamics by the marginal SO(3) sampler at this stage is unjustified.

## 4. Why the norm condition cannot be dropped even in the local neutral sector

Fix one elementary plaquette p inside C and put X=sgn(Re U_p), ignoring its measure-zero zeros. Define the local centered residual f_0=X-E[X|V_C]. This is invariant under vertex gauges and global closed center flips. It has strictly positive variance at every finite N,beta. Indeed at each quotient configuration outside a null set there is positive conditional probability for each sign assignment on the cube, since the finite Wilson marginal density on the local link product relative to Haar is everywhere strictly positive (integrate the strictly positive continuous global density), and Haar disintegrates into equiprobable lifts. Flipping one edge of p while holding the quotient fixed changes X, so neither value has conditional probability zero. Therefore E Var(X|V_C)>0.

After dividing by ||f_0||_2, this is a local unit-variance physical function with E[f_0|V_C]=0. Its relative quotient recovery error is exactly one, independent of beta. There is no contradiction with (3)-(4): its normalized Lp norms need not stay bounded as beta grows. Thus one cannot obtain an all-function relative variance approximation by simply deleting the discrete center information, even after excluding winding observables. This counterexample concerns local recovery, not slow dynamics or failure of BP. It also shows why the proposed all-function multilevel closure cannot follow from a mere absolute estimate of rare defects.

## 5. Decision and next acceptance condition

We have separated the global center-odd witness from local neutral observables and obtained a quantitative original-measure mesoscopic recovery and block-energy comparison for regular probes. The center/quotient decomposition is standard, and this result also has no distinctly non-Abelian gap-generating content: a corresponding central lifting argument works for suitable Abelian covering groups. It is an auxiliary reduction, not a passage of the strengthened U(1) mass-gap filter. The remaining targets are a coupled comparison of the actual block conditional means, recovery or a different treatment of rare normalized functions, a block-scale estimate with a genuinely non-Abelian ingredient, and control at fixed physical support. None is proved. We must not treat a small absolute probability of bad plaquettes as a uniform functional inequality. Nor can an independently established lower bound for the SO(3) marginal block form be substituted for an original Wilson BP without the missing direction of comparison.

BP-03 collective, BP-04 through BP-07 and all six historical continuum gates remain open. Do not iterate local center estimates as main-proof progress. A useful next test is a coupled SU(2) block variance mechanism on the original conditional kernel, retaining the non-Abelian variables and covering the actual slow physical sector.

## 6. Prior art and diagnostics

The quotient/plaquette-sign description is established, e.g. Alexandru and Haymaker, Vortices in SO(3) x Z(2) simulations, arXiv:hep-lat/0009012, and Vortices and monopole distributions in Z(2) x SO(3) lattice gauge theory, arXiv:hep-lat/0009013. The public abstracts were checked on 2026-12-09; no complete specialist comparison was made. Local cochain exactness and conditional variance identities are elementary. Candidate technical increment is the actual-Wilson local recovery and original block-form stability (3)-(6), with explicit tuned support restriction and the normalized neutral counterexample. No claim of scientific novelty or independent correctness review.

Diagnostics in JS: 79,768 cochain reconstruction and face incidence checks at R=1,2,3,4,6,8 using exact sign coboundaries; 1,984 cyclic interval intersection counts at N=4,8,12,16,24,32; scalar computation of the exponent 77/(96 pi^2). These are geometry/arithmetic checks only, not a proof review, Wilson simulation, or full repository suite. No executable files changed. Preserve the candidate technical result and limitation in ORIGINAL-PROOFS.md without incrementing the continuum progress ledger.
