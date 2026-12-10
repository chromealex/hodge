# QM-47 — spatial-staple-conditioned physical transfer comparison for small link sets

Baseline 66f5434043cec81a2cacb5c4bac598ca31377745, 2026-12-10. Follow QM-46; return to one-sided physical energy. This is an exact finite-cutoff Wilson vacuum estimate on aligned spatial staple exteriors. It improves the arbitrary-vacuum-tilt bound of QM-44 and gives translation-averaged low-band invariance for up to five plaquette-independent links on the inherited trajectory. It is not a macroscopic block gap or an exclusively nonabelian mass mechanism.

## 1. Use the actual vacuum eigenfunction, not an arbitrary tilt

Use the temporal-gauge T0=M C M and its gauge-invariant positive normalized ground state Omega from QM-44. Set A=M Omega, lambda0=||T0||, with M(U)=exp(-beta E_sp(U)/2). The exact eigenfunction equation is

    A(U)=lambda0^(-1) M(U)^2 integral C(U,W) A(W) dW.

Here C is the product of temporal factors exp[-beta(1-Re U_l W_l^-1)]. The two-slice stationary law is pi(dU,dV)=lambda0^(-1) A(U) C(U,V) A(V) dU dV. Thus inserting the eigenfunction equation is equivalent to adjoining one previous slice W. The conditional law of U given W,V is the ordinary Wilson midpoint conditional law: no unknown vacuum factor depending on U remains.

Let S be a fixed set of m spatial links with no spatial plaquette containing two members (plaquette-independent). Fix U outside S, called exterior e. For each l in S, write the four spatial staples in the endpoint convention of U_l as unit quaternions; h_l(e) is their sum, with |h_l|<=4. All four depend only on e. Then conditional on e,V,W the law of U_S factors over l in S into normalized SU(2) Haar densities

    p_B(q)=exp(beta B dot q)/Z_beta(B),
    B=h_l(e)+v_l+w_l,

where v_l=V_l,w_l=W_l are unit quaternions in the same convention. This follows by cycling real traces in spatial plaquettes and quaternion inversion in the temporal factor. Spatial half weights combine into full M^2, so the four spatial staples have coefficient beta, not beta/2. Integration over the actual conditional law of W given e,V expresses the law of U_S given e,V as a mixture of these normalized products. The mixing distribution can be arbitrary and correlated, and may depend on e,V. It is not assumed to be a product or a known vacuum ansatz. Under site gauge transformations all three vectors and q transform by the same orthogonal endpoint action; norms and the following cap construction are gauge covariant.

## 2. A common spherical cap for all temporal neighbors

Suppose beta>=1 and |h_l|=h>=h0>2. Put n=h_l/h, B=h n+b with |b|<=2. The elementary tangent inequality sqrt(1+t)<=1+t/2 for t>=-1 gives

    |B|-B dot n <= |b|^2/(2h) <= 2/h.

For any q in the S^3 geodesic cap of radius 1/beta about n, Euclidean |q-n|<=1/beta and |B|<=6. Hence |B|-B dot q<=2/h0+6/beta. Since normalized Haar implies Z_beta(B)<=exp(beta|B|),

    p_B(q) >= exp(-2 beta/h0-6)

throughout the cap, for EVERY v,w. Its Haar mass is at least (8/(3 pi^3)) beta^-3, using the normalized radial density (2/pi) sin^2(theta) and sin(theta)>=2theta/pi on [0,pi/2]. Let sigma_l be normalized Haar on this cap and set

    delta=(8/(3 pi^3)) exp(-6) beta^-3 exp(-2 beta/h0).

Then p_B dq >= delta sigma_l as measures, uniformly over both temporal neighbors. For a good exterior e (all |h_l|>=h0), the full normalized product conditional dominates delta^m tensor_l sigma_l. Integration over W preserves this lower bound, even though its conditional distribution depends on V. The common probability sigma_e=tensor_l sigma_l depends only on the frozen exterior. No pointwise good assumption on all configurations or on both endpoint slices is used.

## 3. Exact conditional physical variance estimate

For any family of conditional laws p_y of X given Y=y with p_y>=c sigma (same probability sigma, 0<c<=1), write p_y=c sigma+(1-c) q_y. With p_bar and q_bar denoting the respective marginals, the law of total variance gives

    Var_Y(E_pY f)=(1-c)^2 Var_Y(E_qY f)
                 <= (1-c)^2 Var_qbar(f)
                 <= (1-c) Var_pbar(f).

The c=1 case is immediate. Therefore E_Y Var_pY(f)>=c Var_pbar(f). This holds for arbitrary real or complex square-integrable f; the decomposition is legitimate because c sigma and (1-c) q_bar are dominated by p_bar.

Apply this on each good exterior with X=U_S, Y=V, c=delta^m, and integrate. Let nu=Omega^2 dU, E_S the nu conditional expectation onto the exterior, and G_S the indicator of the good exterior. By the QM-44 exact physical identity and monotonicity of expected variance under extra conditioning,

    delta^m ||G_S (I-E_S)f||_nu^2
       <= E_pi Var(f(U)|U_outside_S,V)
       <= E_pi Var(f(U)|V)
       = <psi,(I-exp(-2a H_a))psi>,  psi=Omega f,

for invariant f. The first inequality integrates only good exteriors, while the subsequent quantities integrate all exteriors. G_S commutes with E_S since it is exterior-measurable. This is an all-state finite-cutoff physical form inequality, not a heat-bath energy substitution.

For a normalized state on a fixed physical band [0,Lambda], the good part of the conditional variance is <=delta^-m [1-exp(-2a Lambda)]. Along beta=(kappa+o(1))log(1/a), kappa=11/(3 pi^2), the RHS is O(Lambda) a^(1-2m kappa/h0+o(1)) for fixed Lambda and m,h0. In particular with h0=3.9 and m<=5 the minimum positive exponent is 1-10 kappa/3.9=0.0474076751...; the m=6 estimate does not give a positive exponent. The polynomial prefactor in beta is included in o(1). Compared with the QM-44 raw arbitrary-tilt estimate sech^2(m beta), this improves the exponent using the actual spatial field and vacuum equation. It does not imply a cutoff-independent estimate for a growing physical block.

## 4. Control the bad exteriors in spatial average on the actual low band

On even power-of-two N>=4 use the simultaneous good-line domain of QM-39/40, defined with paired real plaquette deficits D and threshold s=(2 C_beta+u)/beta, u>0 fixed, C_beta=6 log(beta)+4 log(24 pi^3)+3. Its complement Q obeys ||Q E_[0,Lambda](H_a)||^2<=d exp(a Lambda), d=min(1,6N^2 exp(-Nu)). Use this already derived spectral bound; no assumption of a mass gap is made.

For link direction i and each of the two remaining spatial directions j, the paired deficit D_ij sums two plaquette deficits adjacent to that link in the j-normal plane. On the good-line domain, the sum of D_ij over all N^3 links of direction i is <=N^3 s, by partition into N^2 lines along the third spatial direction. The total four-staple defect for a link is D_l=sum_j D_ij=4-U_l dot h_l>=4-|h_l|. Therefore, for each direction i, the fraction of its links with |h_l|<h0 is <=min(1,2s/(4-h0)) on the good domain, whenever h0<4. This is a deterministic statement about the configuration. It is not a uniform pointwise link estimate.

Fix a plaquette-independent template S of m distinct links and translate it by all N^3 spatial shifts z. Each S+z is still plaquette-independent. The union bound over the m template links, counted over all translations, shows that the fraction of bad translated exteriors is at most min(1,2ms/(4-h0)) on the good domain. The bound is 1 on its complement. Since each bad exterior indicator is measurable outside S+z, its weighted conditional variance is <= the weighted norm of f on that bad exterior (conditional expectation is an orthogonal contraction on that part). Thus for every physical psi=Omega f of norm 1 in the fixed energy band,

    (1/N^3) sum_z ||(I-E_(S+z)) f||_nu^2
       <= delta^(-m) [1-exp(-2a Lambda)]
          + min(1,2ms/(4-h0)) + d exp(a Lambda).

The cap and delta are the same for all translates; no translation invariance of the STATE is assumed. The estimate holds for every such template, even one depending on N with m bounded. Along N>=W_min/a eventually and the stated logarithmic trajectory, with h0=3.9 and m<=5, all terms vanish. The slowest explicit bad-exterior term is O(log(beta)/beta), not a pure power of a. A fixed good exterior has the stronger localized estimate of section 3; an individual bad exterior need not be rare on every low-band state. The proof uses the earlier QM-39 bound; its independent review remains pending.

## 5. Scope, Abelian test, and next acceptance target

The proof genuinely uses the Wilson vacuum eigenfunction and local staple geometry, not an arbitrary product reference. Nevertheless the same cap geometry applies to a U(1) circle with an adjusted Haar cap mass. It therefore fails the nonabelian-specific mass-mechanism test: this result cannot exclude massless collective modes. It controls at most five plaquette-independent links at a time at the stated constants, averaged over translations, not O(a^-3) coordinates in a fixed physical block. No uniform tensorization, collective spectral coercivity, or physical mass lower follows. The next acceptance target should be an actual nonabelian-specific collective comparison using curvature/holonomy or representation mixing, rather than iterating the small-set inequality and claiming a gap. No BP, IR, SSC or continuum gate closure.

## 6. Prior art and controls

Standard background: Wilson SU(2) staple conditional heat bath in DeGrand and DeTar, Lattice Methods for Quantum Chromodynamics, section 7.2.1 (indexed passage inspected); Doeblin/common-component contraction is classical, see also Aryeh Kontorovich, Obtaining measure concentration from Markov contraction, Markov Processes Relat. Fields 18 (2012), 613-638 (indexed lemma inspected, https://www.cs.bgu.ac.il/~karyeh/mark-conc2.pdf). The elementary common-component variance proof is included. Candidate technical increment is the exact vacuum-equation mixture, spatial cap comparison with exponent 2m/h0, and the low-band translation average using QM-39. No exhaustive novelty audit or independent review; no priority claim.

Executed 21381 deterministic JS checks in an isolated runtime: 12000 cap/tangent inequalities on sampled quaternion fields, 1800 finite common-component variance checks, 7560 spatial plaquette coloring checks, 21 scale arithmetic checks. They do not sample the actual interacting vacuum or verify the analytic proof, and the full repository suite was not run. Companion qm47-test.mjs reproduces these controls.
