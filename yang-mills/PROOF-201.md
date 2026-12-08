# Stage 201 — positive orbit channel and conditional simple-loop reservoirs

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0 (the positive-channel identity includes beta=0). Resolve positivity of a feature representation on the FULL orbit space by averaging the Stage183 Gaussian features, without pretending that the Stage200 signed loop products are positive. Derive exact conditional count laws in the Stage200 universal reference loop ensemble and strengthen its diagonal suppression to a beta-uniform local coefficient and an extensive multi-cycle bound. These latter estimates concern the bare kinetic kernel divided by its identity diagonal, not the normalized interacting transfer. No weak-coupling physical gap. Independent analytic review required.

## 1. A strictly positive feature representation on the full orbit space

Let X be the raw spatial link product, M its link count, G the full compact vertex gauge group acting orthogonally on the ambient quaternion coordinates, and m normalized product link Haar. On standard Gaussian gamma in R^(4M) define the orbit feature
    phi_xi(U)=int_G exp(sqrt(beta) xi dot (g.U)) dg.
It is strictly positive and smooth for finite xi. Haar invariance gives phi_xi(g.U)=phi_xi(U) and phi_(g.xi)(U)=phi_xi(U), including at orbits with stabilizers. The Gaussian moment identity, unit length of every link, and Fubini give
    Kbar_beta(U,V)
       = exp(-beta M) int phi_xi(U) phi_xi(V) gamma(dxi).       (1)
Indeed expand both gauge integrals and integrate the exponential of the sum of the two rotated fields; this gives exp(beta (g.U) dot (k.V)), whose simultaneous gauge invariance reduces the double Haar average to Stage200's single relative gauge integral. Positivity justifies the interchanges, and all integrals are finite at fixed geometry. This is a positive feature factorization, not merely a positive semidefinite Gram identity.

Write w,h,lambda,b=w h for the original spatial half weight, actual positive normalized ground state, its eigenvalue and their product, as in Stage183. All are gauge invariant; lambda is also the maximal eigenvalue of the full orbit restriction. Let
    Z_o(xi)=int b(U) phi_xi(U) m(dU).
Since b and m are invariant, Z_o equals the original Z(xi)=int b(U) exp(sqrt(beta) xi dot U) m(dU). The actual normalized stationary physical orbit-pair law therefore has the positive augmentation
    nu(dxi)= exp(-beta M) Z_o(xi)^2 gamma(dxi)/lambda,
    pi_xi^o(dU)=b(U) phi_xi(U) m(dU)/Z_o(xi),
with U,V independent identically distributed conditional on xi. Equivalently push all three coordinates to their respective compact-field and Euclidean gauge orbit spaces. Their posterior kernel is invariant in xi, so pushing xi to its orbit loses ZERO information about U,V orbits. This statement needs no global gauge section. For every physical f, integration against pi_xi^o gives exactly the Stage183 Jf by invariance of f. Thus P=J*J and E Var_(pi_xi^o)(f)=<f,(I-P)f> with the original vacuum. No improved contraction constant follows just from this identity. The positive channel is the orbit version of the previously established Gaussian channel, not an asserted new physical spectrum. In particular it does not turn the signed loop products of Stage200 into positive posterior probabilities. The following estimates use only the positive UNIVERSAL reference loop law at identity, not pi_xi^o.

## 2. Exact reservoir law for counts of prescribed simple cycles

Retain Stage200 notation for the positive labelled-strand ensemble L_beta at identity, with edge occupations n_e, even vertex degrees d_x, circuit count c and unnormalized weight
    W(L)=prod_e beta^(n_e)/n_e! * prod_x [4*6*...*(d_x+2)]^-1 *4^c.
The empty denominator is one. Fix an unoriented simple cycle p of length ell>=3 with distinct vertices and edges. Let N_p count the circuits that traverse precisely its edges once in cyclic order (either orientation, counted only once as an unoriented circuit). Delete ALL such circuits, preserving every remaining pairing and the relative order of the surviving strand labels at each edge, and relabel them consecutively. Denote the resulting complete residual configuration by R. It contains no circuit of the specified type p. Its degrees d_x^R may be arbitrary nonnegative even integers.

At fixed R, reconstruct an extension with k such circuits. At each edge of p choose k of its n_e^R+k labelled positions for inserted strands, and preserve the order of the original strands in the remaining positions. At each vertex pair new strands only with new strands. To ensure exactly k circuits each going once around p, choose arbitrary bijections between the new strands on successive edges at ell-1 vertices, and at the final vertex use the forced inverse composition. This gives exactly (k!)^(ell-1) choices. The residual pairings are untouched, so no additional p-circuit is created from old strands. Every extension reducing to R is counted uniquely in this way. Multiplying the binomial choices by the edge factorial ratios gives (1/k!)^ell, and the bijections reduce this to 1/k!. The moment denominators acquire 4+d_x^R+2j for j=0,...,k-1 at every cycle vertex, and the circuit factor acquires 4^k. Hence the exact conditional law is
    Pr(N_p=k|R)=w_R(k)/sum_(j>=0) w_R(j),
    w_R(k)=(4 beta^ell)^k / [k! prod_(x in p) prod_(j=0)^(k-1) (4+d_x^R+2j)].       (2)
In particular w_R(0)=1 and
    w_R(1)=4 beta^ell / prod_(x in p)(4+d_x^R).
The series converges for finite beta, for example by its ratio bound. This conditional counting includes multiplicities, not just unlabelled geometric occupation. For several pairwise VERTEX-disjoint simple cycles p_1,...,p_m of equal length ell, delete all their specified circuits at once. The same argument applies independently on each cycle, since their vertex denominators and edge labels do not overlap. Conditional on the entire residual R, the counts N_(p_i) are independent with the respective law (2). The residual itself need not factorize; no independence under the original loop law is asserted. For any cycle we have
    Pr(N_p>=1|R)>=w_R(1)/(1+w_R(1)).                  (3)
This replaces Stage200's second factorial moment upper, which degraded polynomially in beta at a fixed cycle length.

## 3. Uniform single-cycle presence lower

The Stage200 exact identity-coupling derivative gives E d_x<=6 beta for the degree-six torus. Since deletion only decreases degrees,
    E sum_(x in p) d_x^R <=6 beta ell.
Markov's inequality gives probability >=1/2 for the residual event sum d_x^R<=12 beta ell. On that event AM-GM bounds prod(4+d_x^R)<=(4+12 beta)^ell. For beta>=1 put
    u=4 [beta/(4+12 beta)]^ell >=4/16^ell.
Equations (2)-(3) and integration over R yield the improved uniform lower
    Pr(N_p>=1) >= u/[2(1+u)] >= 2/(16^ell+4).            (4)
It is independent of beta>=1 and the surrounding volume for a specified cycle length. This is a sufficient bound, not a sharp asymptotic. In particular for an elementary plaquette ell=4 the constant is at least 1/32770. Stage200's diagonal bound now improves to
    Kbar_beta(U,U)/Z0 <= 1-[2/(16^ell+4)] [1-s(U_p)^2].
This controls the noncentral part of the specified holonomy without the vanishing beta^-ell factor of Stage200. It remains insensitive to its center sign.

## 4. Collective suppression for disjoint cycles

Fix m vertex-disjoint cycles of length ell and let E_touch be all original edges incident to their vertices. Then |E_touch|<=6 ell m. For the positive reference loop law, increasing only those edge couplings from beta to e^t beta gives exactly the generating function of their total occupation, by the nonnegative Taylor expansion. The derivative of log of the original identity spin integral in ANY individual nonnegative coupling is the expected spin dot product, bounded above by one. Integrating these derivatives along the coupling change gives for t>=0
    E exp(t sum_(e in E_touch) n_e)
       <= exp[beta |E_touch| (e^t-1)].                  (5)
All operations are at fixed finite graph and exact. The sum of residual degrees over cycle vertices is bounded by the original degrees there, at most twice this total occupation. For the residual event T={sum_(x in union cycles) d_x^R>24 beta ell m}, (5) with t=log2 gives
    Pr(T)<=exp[6 beta ell m-12 beta ell m log2]
          <=exp(-2 beta ell m),
using log2>=2/3, e.g. Jensen on the integral of 1/x on [1,2].

Outside T at least m/2 cycles satisfy sum_(x in p_i) d_x^R<=48 beta ell (otherwise the total exceeds its threshold). These will be called good RESIDUAL cycles, a criterion depending only on R. For each of these the exact conditional presence bound (3) and AM-GM give
    Pr(N_(p_i)>=1|R)>=v/(1+v)=c,
    v=4[beta/(4+48 beta)]^ell,
    c>=4/(52^ell+4) at beta>=1.                       (6)
The m/2 lower is valid for odd m using integer rounding. There is no selection depending on the remaining counts. By the conditional independence of section2, for any deterministic U,V and fixed eta in [0,1] such that
    |s(U_(p_i)) s(V_(p_i))| <=1-eta for EVERY i,
the absolute value of the Stage200 feature product is bounded by prod_i (1-eta)^(N_(p_i)), with 0^0 interpreted as one. All other loop factors have absolute value <=1. On a good residual cycle the expectation of its factor is <=1-c eta, since it is <=1-eta on positive count. On the other cycles use one. The conditional product then has expectation <=exp(-c eta m/2) outside T; on T use one. Equation (1) of Stage200 (the signed loop Gram identity), the triangle inequality and integration yield
    0<Kbar_beta(U,V)/Z0
       <=min(1, exp(-2 beta ell m)+exp(-c eta m/2)).      (7)
For diagonal U=V the condition reads 1-s(U_(p_i))²>=eta. The rate in m is strictly positive at every eta>0 and bounded below uniformly in beta>=1 for fixed ell. It is an actual pointwise kinetic suppression for arbitrarily many such disjoint cycles, not a union bound. For example on an even spatial torus choose xy faces with both base x,y even and any z: their vertices partition the lattice into m=V/4 disjoint four-cycles. The bound applies if those faces in a specified pair meet the displayed trace condition. No assertion is made that actual typical weak-coupling endpoints have any fixed positive eta on that extensive family.

## 5. Scope and unresolved physical comparison

The two representations have distinct roles. The Gaussian orbit features in section1 furnish a genuine positive probability of conditional independent physical endpoint orbits, with the exact unknown interacting vacuum retained. The universal contour ensemble in sections2-4 yields explicit local and collective bounds on the bare gauge-averaged kinetic kernel relative to Z0=Kbar(I,I). It does not furnish a nonnegative loop posterior for the actual pair because its off-diagonal products can have either sign. In particular Z0 is NOT the actual normalizing eigenvalue and the diagonal Kbar(U,U) is not constant. Equation (7) does not bound Kbar(U,V)/sqrt(Kbar(U,U)Kbar(V,V)) by the same upper, nor the normalized interacting physical transfer spectrum. The spatial factors and vacuum might compensate the pointwise suppression; their actual joint law has not been controlled here.

The substantive new result is the exact conditional count law (2) and the beta-uniform collective kernel suppression (4)-(7), complementing Stage200's diagonal obstruction, together with the explicit positive full-orbit channel. The missing step is a vacuum-relative collective variance or contraction estimate, not further diagonal suppression alone. In particular no positive contour-only conditional independence of physical endpoints, no Stage169 finite-physical-time contraction, no Stage183 weighted Poincare estimate, independent scale law, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All Stage153 global gates remain open. Independent analytic review required.

## 6. Implementation

continuum-positive-orbit-loop-reservoir.mjs computes exact rational local and collective rates, using exp(-x)<=2^-floor(x) and a conservative materialization cap on upper probability exponents. The diagnostics check the labelled extension factorial cancellation, a finite conditional product-count model, periodic disjoint-face geometry and uniform-beta bounds. No sampling of the infinite reference loop ensemble, actual Wilson integration, physical spectral computation or independent analytic proof verification.
