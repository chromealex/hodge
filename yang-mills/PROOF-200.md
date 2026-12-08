# Stage 200 — exact full-orbit loop feature kernel and quantitative diagonal obstruction

Scope: finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0. Complete the kinetic gauge integration of Stage199, now on the full vertex group (even spatial extents not needed). Derive an absolutely convergent real loop feature expansion with a positive universal reference probability, characterize exactly the maximizers of the diagonal, and bound a local loss of diagonal overlap by marked-loop insertion. The interacting spatial weights and true ground state remain in the physical transfer. The reference loop probability is not the physical vacuum or a positive posterior of the physical pair. Independent analytic review required.

## 1. Full orbit kernel as a quaternion spin integral

Use normalized Haar on every spatial vertex gauge g_x, and write s(q)=Re(q). For raw spatial configurations U,V, define the unnormalized fully averaged kinetic kernel
    Kbar_beta(U,V)=int prod_x dg_x exp[beta sum_(e=(x,y)) s(U_e g_y V_e^-1 g_x^-1)].
This is exactly Stage27's full kinetic projection, before the spatial half weights and the ground-state normalization. Gauge averaging over the two sublattices in either order gives the same integral as completing Stage199. Under the identification of a unit quaternion with a unit vector in R^4 put O_e(q)=U_e q V_e^-1, an orthogonal matrix. The exponent is beta sum g_x dot O_e g_y. On a backwards traversal use O_e^T(q)=U_e^-1 q V_e. At U=V=I the partition Z0=Kbar_beta(I,I)>0 is the ferromagnetic O(4) unit-vector spin integral on the original spatial graph.

## 2. Positive reference expansion and the exact loop features

Expand every exponential into its Taylor series with edge occupation n_e>=0. Regard each of the n_e copies of an edge as a distinct labelled strand, with one endpoint at either vertex. At a vertex of total incident strand degree d, odd moments of uniform S^3 vanish. For d=2k the exact moment tensor is
    int g_(i1)...g_(i_(2k)) dg
      = [4*6*...*(4+2k-2)]^-1 sum_pairings prod_(a,b) delta_(i_a,i_b).
The empty factor for k=0 is one. This identity follows by writing a standard R^4 Gaussian as its independent radial norm times its uniform direction, using the Gaussian pairing formula and radial moment E R^(2k)=4*6*...*(4+2k-2). Thus only even degrees survive, and each choice of vertex pairings connects all strands into disjoint unoriented circuits. Repeated edges, immediate backtracks and multiple traversals are permitted. A loop is a connected circuit of strands, not merely its underlying geometric walk.

Contracting matrix indices along one such circuit gives the trace of the ordered O matrices with transpose on reverse traversal. If U_l,V_l are the respective ordered closed holonomies (same path and base), the product map is q -> U_l q V_l^-1. Its real trace is exactly 4 s(U_l)s(V_l). This follows by expanding the left and right multiplication matrices on the orthonormal basis 1,i,j,k: the identity-identity term has trace four, the linear imaginary terms and each imaginary-imaginary product have trace zero. Changing the orientation or base of a closed circuit preserves both scalar traces.

Let L be a complete occupation/pairing configuration with c(L) circuits and d_x its vertex strand degrees. Put
    W_beta(L)= [prod_e beta^(n_e)/n_e!] *
               [prod_x (4*6*...*(d_x+2))^-1] * 4^c(L).
For d_x=0 the denominator is one. These are nonnegative weights. At identity all the normalized loop traces are one, so their sum is exactly Z0. The expansion at identity is justified by absolute convergence: at the level of Taylor occupations, abs(product of the scalar spin dot powers) <=1, so the sum of absolute integrals is <=exp(beta M). The moment contraction identity at identity has only nonnegative terms, and for arbitrary U,V the absolute value of each trace contraction is bounded by the identity contraction with the same pairings. Therefore the expanded arbitrary-field series is absolutely convergent and all regroupings are justified. At beta=0 it consists just of the empty configuration.

Under the normalized universal probability L_beta with weights W_beta/Z0, define the real gauge-invariant loop feature
    F_L(U)=prod_(l in L) s(U_l).
Then the exact formula is
    Kbar_beta(U,V)/Z0 = E_(L_beta) F_L(U) F_L(V).          (1)
In particular this is a positive semidefinite Gram kernel on the full orbit space. Its pointwise value is strictly positive by the original integral, although individual features or products in (1) may be negative. No positivity of each off-diagonal loop weight is claimed. Each feature is bounded by one; it is invariant under every local gauge transformation without any residual gauge variables. It may transform by a sign under a spatial center seam. The full physical kinetic restriction preserves the common center symmetries.

## 3. Exact diagonal maximum and marked simple-cycle insertion

Equation (1) implies
    0<Kbar_beta(U,U)/Z0=E F_L(U)^2<=1.
For beta>0 equality holds iff every closed holonomy is central (+/-I). One direction is immediate. Conversely any simple closed graph cycle has positive weight as a configuration consisting of one strand on its edges, paired cyclically, with no other strands. If its scalar trace has magnitude less than one this term causes strict loss. If every simple cycle has central holonomy then every closed walk does, by splitting at repeated vertices and removing backtracking, with conjugation of subloops preserving centrality. This includes noncontractible cycles. Central holonomies are not necessarily trivial SU(2) holonomies. Thus the maximum includes center-valued flat adjoint connections, not only the identity.

We quantify this with a positive reference loop insertion, without a total-volume entropy factor. Fix one unoriented simple cycle p of length ell>=3 with distinct vertices and distinct edges. Let N_p count those strand circuits whose underlying walk runs around p exactly once, in either orientation; count each unoriented circuit once. For beta>0 mark one such circuit and remove its strands and their associated vertex pairs, relabelling surviving strands in their original order. This produces a unique unmarked configuration L with two fewer incident strands at each vertex of p. Conversely at every edge of p choose one of n_e+1 insertion slots in its ordered labels, and pair the two new endpoints at each cycle vertex together. This creates one marked circuit; it leaves all other pairings unchanged. These constructions are inverse on marked configurations and unmarked configurations with insertion slots. Edge factorial ratios are cancelled exactly by the n_e+1 slot choices. The moment denominators acquire the factor 4+d_x at each cycle vertex, and the number of circuits increases by one. Summing this weight ratio gives
    E N_p = E R_p(L),
    R_p(L)=4 beta^ell prod_(x in p) (4+d_x)^-1.            (2)
A second distinct marked p-circuit can be retained during deletion of the first because the circuits are disjoint as strands, though they can share graph edges and vertices. Thus the identical counting with one remaining mark gives
    E[N_p(N_p-1)] = E[N_p R_p(L)]
                    <= r_max E N_p, r_max=4(beta/4)^ell.    (3)
These factorial moment identities count marks, not just occupancy of a plaquette in the underlying graph.

At identity permit separate nonnegative edge couplings beta_e for a moment. Positivity of the occupation expansion and the derivative of the original spin integral give E n_e = beta_e E(g_x dot g_y) <= beta_e, since dot products are bounded above by one. Thus E d_x<=6 beta for the degree-six torus. By Jensen twice, first exp(-sum log(4+d_x)) and then concavity of log,
    E R_p >= 4 beta^ell exp[-sum_(x in p) E log(4+d_x)]
            >= 4 beta^ell/(4+6beta)^ell.
The moments are finite, as follows also by increasing the finite couplings slightly in the absolutely convergent generating function. Cauchy-Schwarz for N_p and the indicator of its positive event, together with (3), yields
    Pr(N_p>=1) >= (E N_p)^2/E N_p²
       >= [4 beta^ell/(4+6beta)^ell]/[1+4(beta/4)^ell]
       = c_ell(beta).                                   (4)
All bounds are independent of total volume, even for an arbitrary fixed simple winding cycle (the coefficient then depends on its length). They extend at beta=0 with zero lower. The large-beta plaquette lower is only of order beta^-4; this is a sufficient probability lower, not its true asymptotic.

Whenever N_p>=1 the product F_L(U)^2 is at most s(U_p)^2 since all other factors are in [0,1]. Consequently
    Kbar_beta(U,U)/Z0 <= 1-c_ell(beta)[1-s(U_p)^2].         (5)
For an elementary spatial plaquette ell=4 this is a local, volume-independent quantitative nonconstant-diagonal certificate after completing the gauge average. It measures the adjoint curvature, insensitive to a center sign. It does NOT control the normalized transfer spectral gap.

## 4. Exact collective second variation at the maximal diagonal

For a fixed finite graph let U_e(t)=exp(t a_e) with a_e imaginary quaternions, and for an oriented circuit let j_l(a) be the sum of its signed link generators with multiplicity. At identity the holonomy first derivative is j_l, and unit length implies s(U_l(t))=1-t²|j_l|²/2+O(t³) at each fixed circuit. Hence the second derivative of F_L(U(t))² at zero is -2 sum_l |j_l(a)|², with zero first derivative. Termwise differentiation is justified at fixed finite geometry: the first two derivatives are bounded by a constant depending on a times a polynomial of total strand count (of degree at most two); all its moments under L_beta are finite by the generating-function argument above. Thus
    -d²/dt² log Kbar_beta(U(t),U(t))|0 = 2 E sum_l |j_l(a)|².
In particular retaining all elementary plaquette circuits and using (2) gives the lower
    -d²/dt² log Kbar_beta(U(t),U(t))|0
       >= [8 beta^4/(4+6beta)^4] sum_(p spatial) |(d_1 a)_p|².     (6)
The elementary circuits are counted without double counting, one unoriented plaquette per geometric face. This is the curvature of the exact fully averaged kinetic DIAGONAL, not of the normalized physical transfer or its interacting ground state. It has a curl lower, not a local transverse mass lower. No spatial-uniform control of long-wavelength neutral excitations follows; even the discrete curl lower vanishes on harmonic and gradient modes.

## 5. Relation to the actual neutral physical spectrum

The interacting physical transfer kernel is w(U)w(V) Kbar_beta(U,V) on orbit reference measure, with normalization by its true maximal eigenvalue and positive ground-state transform as Stage27. Formula (1) gives a genuine gauge-invariant feature factorization for this bare operator, retaining w and h. For example in its stationary pair density the factors b(U)b(V) multiply (1). But F_L(U) F_L(V) can be negative, so the universal positive probability L_beta is NOT a conditional mixing probability for the original interacting endpoints. It is not legitimate to sample L by reweighting with a signed product and then apply conditional independence or probability inequalities to it. The diagonal reweighting F_L(U)^2 is positive but is a DIFFERENT law, not the physical pair. The diagonal maximum and curvature (5)-(6) cannot be interpreted as a Poincare lower for the physical quotient or as a bound on its second eigenvalue.

The new exact feature representation and insertion bounds are useful for assessing a fully gauge-integrated blocking or positive comparison. The outstanding requirement is an independent collective estimate for the actual gauge-invariant physical operator with the spatial interactions and vacuum intact. No Stage169 physical-time contraction, Stage183 collective weighted Poincare estimate, independent scale relation, continuum existence/reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 continuum gates remain open. Independent analytic review required.

## 6. Implementation

continuum-full-orbit-loop-kernel.mjs computes exact rational coefficients for (2)-(5). Diagnostics check the quaternion left/right trace identity, sphere moment pairing normalization, insertion factorial and moment denominators, and periodic simple plaquette geometry. They do not sample the infinite strand ensemble, integrate the actual Wilson measure, compute physical spectra or independently verify the analytic proofs.
