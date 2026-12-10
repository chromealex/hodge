# QM-79 — Complete loop coordinates and finite-noise physical observability budget

Baseline b1709b6a9982152d59cb54ece4dad493b2348c0e (QM-78).
Goal: distinguish exact completeness of magnetic observations from uniform quantitative observation of the physical low-energy band. We give a finite-volume complete loop coordinate construction, a dimension-free trace budget for bounded noisy observations and a two-sided relation with the hidden physical compression of QM-78. The trace budget forces hidden modes in a growing-volume massless Gaussian singlet comparison, even if the noiseless observation is complete. No interacting low-band exclusion is proved.

## 1. Complete gauge-invariant loop coordinates at fixed lattice

For a finite connected spatial graph, choose a fixed rooted spanning tree. Write W_i for the based non-tree chord holonomies, i=1,...,m, using tree transport. In tree gauge, the physical configuration is exactly the tuple W_i modulo simultaneous SU(2) conjugation. This is the full gauge quotient, not just its principal stratum. Let W_i=(s_i,v_i) be unit quaternions. The half-traces of W_i, W_i W_j, and W_i W_j W_k give

    s_i=Re W_i,
    g_ij=v_i dot v_j=s_i s_j-Re(W_i W_j),
    det(v_i,v_j,v_k)=s_i s_j s_k-s_i g_jk-s_j g_ik-s_k g_ij
                     -Re(W_i W_j W_k).

The pair Gram determines the vectors up to an orthogonal transformation of R^3: the correspondence on their span preserves all linear relations and inner products. If the span has dimension 3, the triple determinants fix the orientation; if the span has dimension <3, the isometry can be extended to a proper rotation by the choice on its orthogonal complement. Every proper rotation lifts to SU(2) conjugation. Hence these loop traces separate every physical orbit, including commuting and central configurations. Taking only distinct pairs/triples and all individual traces suffices, as |v_i|^2=1-s_i^2. The finite continuous observation is an embedding of the compact gauge quotient into Euclidean space by compactness and Hausdorffness. This is the elementary quaternion form of classical invariant theory. For a contractible spatial box the loops lie in the box; on a periodic spatial lattice the chosen generators may include winding loops. Do not equate this full quotient family with the contractible local continuum algebra or with the link-center-even subalgebra.

Let F be this complete vector multiplied coordinatewise by strictly positive deterministic sqrt(w_i), with sum w_i<=1 (the index now runs over all chosen word traces). Then |F|<=1 and diameter d<=2. The weights can vary with lattice size. Completeness is unchanged by any positive weights, but the conditioning of the inverse can degrade. Let pi be the actual stationary finite spatial Wilson vacuum measure on the physical quotient (QM-78), and Y=F(X)+sigma Z with independent standard finite-dimensional Gaussian noise, sigma>0. All the probabilistic results below hold for this actual pi without any replacement of its law.

Define O f=E[f(X)|Y] on the centered physical L2 space. If F is injective on the physical quotient then O is injective at every fixed cutoff. Indeed Of=0 means the convolution of the finite signed measure F_*(f pi) with the Gaussian density is zero almost everywhere. Since the Gaussian Fourier multiplier is everywhere nonzero, uniqueness of Fourier transforms of finite signed measures gives F_*(f pi)=0; the inverse of the compact embedding is measurable, hence f=0 almost surely. This uses f in L2(pi) subset L1(pi), and the same argument applies to real and imaginary parts. Thus dense range of O* and absence of an exact physical dark kernel do not require low noise. They do not imply a bounded inverse of O, as the trace bound shows.

## 2. Dimension-free trace budget for any bounded observation

Write q_x(y) for the Gaussian density centered at F(x), and p(y)=int q_x(y) pi(dx)>0. On the full L2 spaces the conditional expectation is the integral operator with kernel q_x(y)/p(y) relative to pi(dx) and output measure p(y)dy. Its Hilbert-Schmidt norm squared is

    integral pi(dx) integral q_x(y)^2/p(y) dy.

The constant functions contribute exactly one to this squared norm and decouple from the centered subspaces. Set H=O*O on the centered input and let I_obs=tr H. This is the chi-squared dependence measure of X and Y (when finite), equivalently the sum of squared centered singular values of conditional expectation. It is not Shannon mutual information.

By convexity of reciprocal on positive numbers and Tonelli,

    1/p(y)<=int 1/q_x'(y) pi(dx'),
    integral q_x(y)^2/q_x'(y) dy
       =exp(|F(x)-F(x')|^2/sigma^2).

The second identity follows by completing the Gaussian square. Therefore

    I_obs <= E_(X,X') exp(|F(X)-F(X')|^2/sigma^2)-1
          <= exp(d^2/sigma^2)-1 = H_d.                     (1)

Here X,X' are independent with law pi and d is essential diameter. This is dimension-free in observation dimension, lattice size, volume, beta, and the number of probes, conditional only on d/sigma. The first estimate also applies when the exponential pair moment is finite without a bounded diameter. An alternative centered moment estimate follows from Jensen for exp: writing m=E F, v=E|F-m|^2, one has p(y)>=q_m(y)exp(-v/(2sigma^2)), so

    I_obs <= exp(v/(2sigma^2)) E exp(|F(X)-m|^2/sigma^2)-1.

For every finite orthonormal family f_1,...,f_D in centered physical L2,

    sum_i ||Of_i||^2 <= I_obs <= H_d.                     (2)

In particular a uniform observability lower ||Of||^2>=kappa||f||^2 on a D-dimensional subspace requires kappa D<=H_d. Fixed noise and bounded normalized trace budget cannot yield uniform positive visibility on arbitrarily high-dimensional subspaces. For an infinite-dimensional physical L2 at fixed finite lattice (nontrivial continuous quotient), O is compact, and even an injective O cannot have a positive lower bound on the entire space. This is an observation limitation, not a physical spectral statement. For example, the low-energy subspace at a fixed finite cutoff may be finite dimensional.

## 3. Exact relation to the actual hidden physical compression

Use QM-78 notation: K is the centered positive stationary physical Wilson transfer at duration ell, J lifts physical states to joint input/output space, T=J K J*, P is projection onto observation-measurable centered functions, Q=I-P, and C=QTQ on range Q. The visibility satisfies ||P J f||^2=||Of||^2. Thus J*QJ=I-H. The operator Q J K^(1/2) and its adjoint show that

    ||C||=||K^(1/2)(I-H)K^(1/2)||,                       (3)

and their two positive products have the same nonzero spectrum (by polar decomposition). This expresses the hidden norm exactly in terms of actual transfer and the observation residual; the observation is not an artificial physical dynamics.

Let E be the physical spectral projection of K for [lambda,1], 0<lambda<=1. If its range has dimension at least D, take any D orthonormal physical vectors in it. By (2) some unit f in range E has r=||Of||^2<=H_d/D. For r<1 use g=QJ f, with ||g||^2=1-r and <f,J*g>=1-r. By K>=lambda E,

    <g,Cg>=<J*g,K J*g> >=lambda ||E J*g||^2
             >=lambda |<f,J*g>|^2=lambda(1-r)^2.

After dividing by ||g||^2 this yields the actual finite-cutoff implication

    ||C|| >= lambda [1-H_d/D]_+.                         (4)

When H_d/D>=1 the bound is trivial and does not require the nonzero g. The same proof allows replacement by I_obs or the tighter moment estimates. If a QM-78 hidden-complement target is ||C||<=c<lambda, a necessary budget is

    H_d>=D(1-c/lambda), or
    d^2/sigma^2>=log(1+D(1-c/lambda)).                    (5)

No actual interacting lower bound on D at fixed physical energy is asserted here. If the underlying theory is already gapped above the selected band, that band can be empty, and the obstruction is then irrelevant.

Conversely, suppose independently one establishes a physical low-band visibility lower

    ||Of||^2>=kappa ||f||^2 on range E, 0<kappa<=1.

Then ||Q J E||^2<=1-kappa, and by adjoints ||E J*Q||^2<=1-kappa. For unit g in range Q, since K<=E+lambda(I-E) and J* is a contraction,

    <g,Cg> <= lambda ||J*g||^2+(1-lambda)||E J*g||^2
            <=1-kappa(1-lambda).                          (6)

This is a noncircular sufficient bound for the hidden compression if the visibility lower is obtained independently on the band. It is not itself a mass-gap bound: the observed component and return memory of QM-78 still need a separate strict estimate, and for (5) of that stage one needs c<z. For an actual empty E one may simply use C<=lambda I. These facts identify the exact scale of the needed visibility estimate, beyond finite-cutoff density.

## 4. Explicit growing-volume free singlet filter

Use the three-color transverse quadratic Wilson comparison of QM-70, on an n^3 spatial periodic lattice with spacing a, physical side L=na. For each distinct nonzero pair of lattice momenta +/-m (integer vectors with |m_i|<=R<n/2), choose a real cosine spatial oscillator and one unit transverse polarization. Its real field coordinates X_(m,c), c=1,2,3, have independent centered stationary Gaussian laws with the same variance within that mode and independent between different chosen pairs. There is no spatial zero mode. The scalar

    f_m = normalized (sum_c X_(m,c)^2 - E sum_c X_(m,c)^2)

is a global-color singlet and a physical state of the specified linearized gauge quotient. It is not asserted invariant under the full nonlinear local SU(2) gauge theory. These f_m are orthonormal. Their dimensionless one-step energy is 2 omega_m, where omega_m=2 asinh(sqrt(q_m)/2) and q_m=4 sum_i sin^2(pi m_i/n), so their physical energies satisfy

    E_m=2 omega_m/a <=4 pi |m|/L.

For any fixed physical Lambda>0 choose R=min(floor(Lambda L/(4 pi sqrt(3))),floor((n-1)/2)). The D=((2R+1)^3-1)/2 distinct momentum pairs provide D orthonormal eigenstates with E_m<=Lambda. For the fixed physical transfer duration ell their eigenvalues are >=lambda=exp(-ell Lambda). Along infinite physical volume L->infinity with a->0, D grows at order L^3 at fixed Lambda. The argument also works for sufficiently fine fixed a.

Consequently any bounded-diameter noisy observation with d/sigma bounded, even one whose noiseless version is injective, has a hidden norm satisfying (4) and liminf ||C||>=exp(-ell Lambda) in this free comparison for each fixed positive Lambda. Taking Lambda down to zero AFTER that liminf yields hidden norm tending to one. This is a dimension-based obstruction to this finite-noise completeness route even without an exactly invisible mode. It is not a Wilson low-band counting theorem, and does not rule out an extensive information budget or a local-cyclic continuum proof instead of a uniform global hidden-complement bound. Equation (5) requires at least logarithmic growth of squared signal-to-noise ratio in D for the stated global hidden target; it is a necessary, not sufficient, condition.

## 5. Decision, prior art, handoff

The full finite-lattice physical orbit is observable in an exact, injective sense; the noise channel can remain injective even as its conditioning becomes arbitrarily poor. This rules out using algebraic completeness as a uniform lower bound on physical visibility. The useful new step is the dimension-sensitive necessary budget and conditional sufficient estimate for the actual hidden compression; both use the same physical K of QM-78. The actual interacting input still missing is a uniform observation frame on the low band, or a different strictly interacting bound for the neutral observed cyclic dynamics that avoids global hidden coverage. Do not count density, compactness or growing numbers of probes as a proof of a mass gap. In particular an independent proof of all the required low-band estimates would still need the physical continuum bridge. No BP, IR, SSC or continuum gate closed.

Prior art: the quaternion Gram and orientation reconstruction is standard SO(3) invariant theory, and tree-gauge loop coordinates are standard. The conditional expectation singular-value / principal inertia component framework is established: Calmon et al., Principal Inertia Components and Applications, IEEE Trans. Inf. Theory 63 (2017), https://doi.org/10.1109/TIT.2017.2700857, https://dspace.mit.edu/entities/publication/68531d35-14ea-42d9-9b4a-719830aab603 (indexed abstract inspected). Also Calmon, Varia, Medard, https://arxiv.org/abs/1405.1472. Gaussian Fourier uniqueness, Jensen, trace inequalities and the projection angle are standard. Candidate technical combination: explicit bounded-observation trace budget applied to the actual QM-78 physical hidden compression, the dimension/noise necessary condition and its converse conditional visibility estimate, with the growing-volume free singlet filter. No claim that these general ingredients are original, and no exhaustive novelty or independent correctness review.

Tests: qm79-test.mjs: 54702 deterministic auxiliary checks PASS in isolated JS runtime, including quaternion pair/triple trace invariants on 10000 samples, 120 finite-prior scalar Gaussian channel quadratures, trace budgets, orthonormal-family visibility arithmetic and free momentum counts. Maximum scaled numerical residual 3.07e-15 (rounded upward). The hidden-norm implication is proved analytically; the tests check trace and Rayleigh-bound arithmetic rather than full Wilson spectral calculations. No interacting vacuum simulation, independent proof verification or full repository suite. Reproduce: node yang-mills/qm79-test.mjs.

Changed files: this proof/handoff, qm79-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
