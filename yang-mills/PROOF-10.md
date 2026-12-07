# Stage 10 — centered plaquette polymer expansion and exact closed-surface activities

Scope: full four-dimensional SU(2) Wilson Euclidean lattice with periodic extents >=16 in every direction, including temporal links; unlike the previous comparison stages, temporal gauge is not fixed here. Product normalized Haar over all links. Classical strong-coupling character expansions and the Kotecky–Preiss theorem are dependencies. This is a new research tool in this branch, not a novelty claim. We establish convergence of a normalized pressure expansion, not a new physical spectral-gap interval.

## 1. Exact polymer identity and the singleton-edge cancellation

Write s(U)=Tr(U)/2 (real for SU(2)), Z_1(beta)=integral exp(beta s(U))dU. Near beta=0 it is nonzero. Define the centered plaquette factor f_p=exp(beta s(U_p))/Z_1(beta)-1. Normalizing the Wilson partition by its constant exp(-beta |P|) and the product Z_1(beta)^|P| gives Xi=integral product_p(1+f_p)dU.

Two plaquettes are adjacent if they share an unoriented link. Expand the finite product into face subsets and split each into connected components of this adjacency graph. Different components use disjoint link sets, so their integrals factor exactly. Thus Xi is the hard-core polymer partition function with polymers nonempty connected face sets gamma, activities z_gamma=integral product_{p in gamma} f_p dU, and incompatibility if their supports overlap or share an edge across supports. This relation includes self-incompatibility. No sign assumption on the activities is needed.

If a selected link belongs to precisely one face of gamma, integrate it first. Its holonomy, conditional on all other links, is Haar, because multiplication and inversion preserve Haar. The centered factor integrates to zero, so z_gamma=0. This cancels any connected face set having a singleton link. It does not say all remaining sets have nonzero activity; additional cancellations are possible.

## 2. Exhaustive small-support certificate

On the infinite unit hypercubic grid in Z^4, encode faces by integer basepoint and ordered axis pair and positive links by basepoint and axis. Every link lies on six elementary faces. The deterministic search starts with a fixed root face. If a partial set has a singleton link, any larger closed support containing it must add at least one of the other five incident faces. Branch over all those not yet present for a selected singleton, until size six. Deduplicate unordered face sets. If no singleton remains, record the terminal set.

The search is complete for first-closed extensions of size <=6: for any such target, at every nonterminal subset there exists a branch adding a target face because the target covers every singleton at least twice. If a target is not first-closed, the search instead records a smaller closed subset. The replay visits 3878 distinct partial sets for the root face at the origin in plane (0,1), finds no terminal below six and exactly four of size six. Hence no closed support of size <=5 exists and every closed support of size six is one of these four terminals. The four recorded face sets agree exactly with the elementary cube boundaries through the root face: choose either of the remaining two axes and either side. Translation and axis permutation give the statement for every root. Tests also enumerate each root orientation. This is a finite exhaustive algorithmic certificate, with its completeness argument above, not an independently formalized theorem.

On a torus with all extents >=16, any connected set of <=6 faces can be lifted by following a spanning tree of shared-link adjacency from its root. Each lift changes basepoint coordinates by at most one per step, so all lifted vertices lie within a box of coordinate widths <=11. As each period is larger than this width, coincident torus vertices or links among the lifts coincide already on the grid. In particular any extra adjacency and all singleton incidence counts are preserved. No additional wrapping support of size <=6 is missed. There are four elementary 3-cubes per lattice site (choose three of four axes), and six plaquettes per site.

## 3. Exact activity of a closed orientable quadrangulated surface

The Stage 04 character expansion gives f_p=sum_{n>=1} d_n r_n chi_n(U_p) with d_n=n+1 and r_n=I_(n+1)(beta)/I_1(beta). For positive real beta this series converges uniformly absolutely by the factorial bound in Stage 04. Let gamma be a connected closed orientable combinatorial surface: every edge incident to exactly two faces, consistent face orientations exist, and the link of each vertex within the surface is one cycle. The surface() checker tests these conditions by incidence, orientation propagation and vertex-link connectivity. The SU(2) trace characters are unchanged by reversal, so choose the consistent orientations.

Expand the character traces into matrix entries and integrate along every surface edge. Schur orthogonality for a representation and its adjoint identifies the two labels, contracts the adjacent matrix indices and contributes 1/d_n. Face connectivity forces the same n on all faces. At each vertex, the index identifications form one closed cycle because the vertex link is a single circle, leaving one freely summed index and a factor d_n. With F faces, E edges and V vertices the result is
    z_gamma = sum_{n>=1} d_n^(V-E+F) r_n^F.
Uniform absolute convergence justifies termwise integration. This formula applies to the checked surfaces only, not singular self-intersecting or branched face complexes. An elementary cube has V=8,E=12,F=6, Euler characteristic 2, hence
    z_cube = sum_{n>=1} (n+1)^2 r_n^6.
It is positive at all beta>0. More generally rectangular box surfaces have the same Euler characteristic but a larger face count.

For rational real beta, enclose r_n by the positive Bessel series intervals from Stage 04/06. For the omitted surface terms use r_n<=x^n/(n+1)!, x=beta/2, and Euler characteristic <=2 for connected closed orientable surfaces. The first omitted term of the upper majorant is (n+1)^2 [x^n/(n+1)!]^F, n=N+1. Successive ratios are ((n+2)/(n+1))^2 [x/(n+2)]^F; they decrease with n. If the first ratio is <1, the geometric remainder bounds all omitted representations. Exact rational arithmetic gives the interval. This is a genuine surface activity, not an upper bound on arbitrary branched-polymer activities.

At beta=0, r_1=beta/4+O(beta^3), while r_n=O(beta^n); the cube activity has leading coefficient beta^6/1024. Since every nonzero polymer has >=6 faces and the six-face ones are cubes, the Taylor coefficient of degree six of log Xi is number_of_cubes/1024. Higher Mayer clusters (two or more polymers) start at degree >=12. All polymers of size >=7 start at order >=7 since f_p=O(beta). Thus the normalized pressure per plaquette has expansion
    (log Xi)/|P| = beta^6/1536 + O(beta^7).
Per lattice site its degree-six coefficient is 1/256. These are coefficients after the normalization above, not of the unnormalized Wilson partition. Section 4 controls the uniform analytic remainder near zero. No claim is made about the exact degree-seven coefficient.

## 4. A rigorous volume-uniform complex KP disk and cluster-size tail

Each face touches at most 20 distinct other faces: 4 edges, at most 5 others per edge. A connected set of m faces containing a prescribed root admits a rooted ordered spanning tree. Choose one canonically, order children by a fixed neighbor ordering, and encode its tree shape (at most Catalan_(m-1)<=4^(m-1) choices) and each parent-child step (<=20 choices). Reconstruction recovers the set, so the rooted count is <=80^(m-1). At m=6 the exact count of possibly nonzero supports is four; m<6 vanishes.

For complex beta with |beta|<=b, let E be a rational upper bound on exp(b). Haar symmetry implies |Z_1(beta)-1|<=exp(b)-1-b<=E-1-b (the linear integral vanishes). Therefore |Z_1|>=2+b-E. Also |exp(beta s)-Z_1|<= (E-1)+(E-1-b)=2E-2-b. If the denominator is positive, a uniform factor bound is
    u=(2E-2-b)/(2+b-E).
All activities satisfy |z_gamma|<=u^|gamma| and are holomorphic in this disk and a neighborhood if strict bounds hold.

Apply the classical Kotecky–Preiss sufficient condition (Kotecky and Preiss, Commun. Math. Phys. 103 (1986), 491–498, DOI 10.1007/BF01211762), with a(gamma)=a |gamma|, a=1/8, and g(gamma)=log(w)|gamma| for rational w>=1. Let t=u w/(1-a), which majorizes u w exp(a). The sum of weighted absolute activities rooted at a prescribed face is at most
    B=4 t^6 + t (80t)^6/(1-80t), if 80t<1.
The second term sums the bound for all m>=7. For any polymer gamma, incompatible polymers intersect the closed face-neighborhood of its support (at most 21 |gamma| faces). The weighted KP condition follows if 21 B<a. To apply the pinned cluster bound at a single face, add zero-activity singleton polymers for every face, with their geometric incompatibility relation and a,g as above; their KP conditions obey the same bound. These auxiliary polymers contribute nothing to Xi or its log.

The weighted KP theorem yields absolute convergence of the connected-cluster expansion for log Xi (branch equal to zero at beta=0), and bounds the sum of absolute weighted cluster terms incompatible with any one singleton by a. In particular all clusters whose total size (sum of polymer sizes counting repeated polymers) is >=M contribute in absolute value at most |P| a w^(-M), because each cluster touches at least one face and is counted in the sum of the singleton bounds. This is an upper bound, not a sharp asymptotic. Uniform holomorphy and zero-freeness follow on the certified disk. With w>1, the pressure has an analytic thermodynamic limit on the interior: fixed total-size rooted clusters depend only on a finite neighborhood, and by assigning each cluster equally among the distinct faces in its union one obtains an absolutely summable rooted expression for pressure per face. Translation invariance reduces its average to the six root orientations. Fixed-size rooted neighborhoods agree with the infinite grid for all sufficiently large periods. The uniform weighted tail just proved permits taking the volume limit in the expression. This does not require an infinite-volume Gibbs uniqueness theorem.

The implementation uses only positive Taylor bounds for E and exact rational tests of the sufficient criterion. A failed test does not show divergence of the actual series. This conservative animal count gives a very small beta interval, much smaller than the Stage 09 uniform physical spectral gap interval. The purpose is to validate the cancellation and cluster machinery, not to advertise a stronger beta threshold.

## 5. What is still missing

This stage does NOT derive a new physical mass-gap estimate from the cluster expansion. That would require a uniform source-insertion/connected-correlation argument for a sufficiently rich class of gauge-invariant time-slice observables, a precise temporal transfer trace bridge in the unfixed model (physical projector), and the limits in the correct order. Pressure analyticity alone is insufficient. Neither the isolated surface formula nor small-beta expansion controls beta tending to infinity. Need improved weighted bounds for general singular polymers, source-marked clusters, and ultimately a method compatible with weak coupling and the continuum limit.

Tests check arithmetic, combinatorial enumeration and finite identities; the paper derivations and the KP application are not independently reviewed or Lean-checked.

References: Kotecky–Preiss https://doi.org/10.1007/BF01211762 ; Stage 04 PROOF-04.md (character coefficients); standard Schur orthogonality and surface index contractions.
