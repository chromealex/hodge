# QM-45 — physical transfer comparison to a six-color Wilson cylinder sweep

Baseline db816993fb10b9cb84ccdfecb118fabfb625ed8d, 2026-12-10. Follow QM-44. We prove a volume- and slab-thickness-independent bounded collective comparison for the actual Wilson theory on an extended Hilbert space, with an explicit marginal Markov operator on the vacuum measure. This is NOT a comparison to the single-slice vacuum heat bath of QM-44; its gap remains open.

## 1. Stationary path, cancellation of the unknown vacuum, and physical form

Use the unprojected temporal-gauge positive transfer T0 and its unique gauge-invariant vacuum Omega from QM-44. K denotes its vacuum-transformed normalized Markov operator on L^2(nu), nu=Omega^2 dU. On invariant functions K is unitarily equivalent to exp(-a H_a). At fixed finite periodic spatial N^3 lattice with even N>=4, let n>=1. Let pi_n denote the stationary path probability of U_{-n},...,U_n, with U_t a spatial slice. Its exact density is

    lambda0^(-2n) Omega(U_-n) Omega(U_n) product_(t=-n)^(n-1) T0(U_t,U_(t+1)).

By cancellation of consecutive vacuum factors this follows from the Markov transition in QM-44. Integrating out intermediate slices gives the usual powers of K. Conditional on the two endpoint slices, the interior has density proportional to

    exp[-beta sum_(t=-n+1)^(n-1) E_sp(U_t)]
       product_(t=-n)^(n-1) product_l exp[-beta (1-Re(U_(t,l) U_(t+1,l)^-1))].

Both endpoint spatial half weights and both vacuum factors cancel from this conditional law. For n=1 this is the three-layer bridge. No locality assumption for Omega or gauge fixing of any physical observable is made. The conditional law is in temporal gauge; simultaneous site-gauge transformations on all slices preserve it, and all operators below preserve the invariant sector. Positivity, strict continuity and finite normalization hold at each cutoff.

Let J:L^2(nu)->L^2(pi_n), Jf=f(U_0), an isometry, and F the orthogonal conditional expectation onto both endpoint slices. Let F_+ condition on U_n only. For a physical psi=Omega f,

    <Jf,(I-F_+)Jf> = ||f||_nu^2-||K^n f||_nu^2
                      = <psi,(I-exp(-2na H_a))psi>.

Since F_+<=F as projections, the physical form is >= <Jf,(I-F)Jf>. This is the direction needed below; no reverse bound is assumed.

## 2. Exact six-color factorization over an arbitrary cylinder

Write a positive spatial link as (t,x,i), x in (Z/N)^3, i in {0,1,2}. Only interior t are updated. Give it color

    c(t,x,i)=(i, (t+sum_(j!=i) x_j) mod 2).

Parity is well-defined across every spatial seam because N is even. Each spatial plaquette has four distinct colors: opposite parallel links differ in one transverse coordinate, and adjacent links have different directions. Every temporal pair has different colors because t changes by one. Therefore, conditional on all other colors and the endpoint slices, the links within a given color have an exact product law. No factor of the number of links or time slices occurs in this assertion. The single-link conditional has at most four spatial and two temporal staples, hence a positive Haar density proportional to exp(beta q dot h) with |h|<=6. A uniform local-field direction or small coupling is not assumed.

For every interior link v let P_v be conditional expectation in pi_n given all other coordinates (including both endpoints). Put A_v=I-P_v. Each is an orthogonal projection. For v,w that share no interaction, conditional independence given the rest implies P_v,P_w commute by Fubini. In particular P_c=product_(v in c) P_v equals joint conditional expectation given the exterior of color c, because of exact conditional product factorization. Set L=sum_v A_v, the bounded nonnegative interior heat-bath generator. The number of potentially noncommuting neighbors of any A_v is at most g=14: four spatial plaquettes, each with at most three other links, and two temporal neighbors (endpoint variables are fixed, not updated). This degree bound holds regardless of slab thickness and beta.

F has range in the range of every P_v, and FP_v=P_vF=F. In fact their common fixed space is ran F: conditional on endpoints the interior law is equivalent to finite product Haar, with bounded positive density for each fixed slab, so a function independent of each coordinate is constant on that fibre. No uniform bound on the density is used. For each c,

    <Jf,(I-P_c)Jf> <= <psi,(I-exp(-2na H_a))psi>.

In particular the sum of all six color conditional variances is at most six times the physical form. This controls simultaneous conditional updates of arbitrarily many links, unlike a raw joint cross-ratio for that many coordinates. The conditional variances here are in pi_n, NOT nu.

## 3. Bounded collective spectral comparison and sweep

Choose a deterministic ordering of the six colors and arbitrary ordering within each. R=P_last ... P_first is one complete sweep, equivalently a product of the six P_c. Define the actual marginal operator on L^2(nu)

    S_n=J* R*R J.

It is a positive self-adjoint Markov contraction (conditional expectations, their products and J,J* preserve nonnegativity and constants). Its construction samples the stationary conditional path given its midpoint, applies a palindromic conditional sweep with endpoints frozen and marginalizes back to the midpoint. This is an exact definition, not an efficient sampling algorithm for the unknown vacuum. It preserves the physical invariant subspace by gauge covariance. Since R fixes ran F and leaves its orthogonal complement invariant,

    0 <= I-R*R <= I-F.

Thus the exact all-state comparison on invariant f is

    <f,(I-S_n)f> <= <psi,(I-exp(-2na H_a))psi>.

We also give a cutoff-independent estimate relating the sweep defect to a bounded spectral function of L. The following projection estimate is a standard detectability-lemma argument (Anshu, Arad, Vidick 2016), supplied here with constants.

For the ordered projections let w_0=h, w_j=P_j w_(j-1), ell_j=||A_j w_(j-1)||^2. The total loss D=sum_j ell_j=||h||^2-||Rh||^2. Fix i. A_i w_i=0. For a later j commuting with A_i, ||A_i w_j||<=||A_i w_(j-1)||. For a noncommuting j the triangle inequality gives an increase at most sqrt(ell_j). Therefore

    ||A_i Rh||^2 <= g sum_(j>i, noncommuting with i) ell_j.

Summing over i gives <Rh,L Rh><=g^2 D because each j has at most g earlier noncommuting neighbors. Also ||h-Rh||^2<=6D by the triangle inequality and Cauchy-Schwarz over the six color layers, each an orthogonal projection; the loss of each layer equals the sum of ell_j within it. Hence

    <h,L(I+L)^(-1) h>
      = inf_z (||h-z||^2+<z,L z>)
      <= ||h-Rh||^2+<Rh,L Rh> <= (6+g^2) D <=202 D.

The variational identity follows by completing the square with minimizer z=(I+L)^(-1)h. This proof assumes no spectral gap of L. Combining with the previous inequality yields

    (1/202) <Jf,L(I+L)^(-1) Jf>
          <= <f,(I-S_n)f>
          <= <psi,(I-exp(-2na H_a))psi>.

Also, directly, 0<=L(I+L)^(-1)<=I-F by functional calculus, so its compressed form is bounded by the physical form with coefficient 1. The factor 202 is useful for comparison specifically to the sweep defect; it is not the best direct comparison to physical energy. All constants are independent of N, n and beta. For s>0, 1-exp(-s x)<=min(1,s x)<= (1+s) x/(1+x) for x>=0 (or directly <=1 on the complement of the kernel). Thus the corresponding bounded semigroup function of L is controlled as well. Unlike the additive all-state target in QM-43, these bounded forms do not diverge on high-degree observables.

## 4. Physical time, low band, and the precise missing marginal estimate

Fix physical tau>0 and take n=max(1,floor(tau/(2a))) so 2na tends to tau. The inequality for S_n has coefficient 1 at fixed physical time. A cutoff- and volume-uniform positive gap epsilon in (0,1) of S_n on the physical centered subspace of L^2(nu) would imply

    gap(H_a) >= -log(1-epsilon)/(2na)

and therefore a strictly positive limiting lower along any trajectory for which the estimate holds. This is a sufficient criterion, not a proof of epsilon. Equivalently a uniform lower on the compressed resolvent form J*L(I+L)^(-1)J on that same subspace would suffice by the direct comparison. The relevant compressed gap is not the gap of L at a fixed pair of endpoints.

For any physical f from the band [0,Lambda] one has

    ||(I-F)Jf||^2 <= [1-exp(-2na Lambda)] ||f||_nu^2,
    ||Jf-RJf||^2 <=6 [1-exp(-2na Lambda)] ||f||_nu^2.

For any eta>0 the spectral projection of L onto [eta,infinity) is <=I-F, so its squared norm on Jf has the same first upper bound. These estimates apply simultaneously to the entire cylinder without a loss by the number of coordinates. In particular any normalized putative sequence of physical energies tending to zero becomes conditionally endpoint-measurable in L^2 of a cylinder of fixed physical duration, and is asymptotically invariant under its full interior sweep. The issue is precisely whether nonconstant centered midpoint observables can retain such endpoint information.

Do not infer a physical gap from a uniform conditional-fibre gap alone. Explicit control: a stationary reversible symmetric binary chain X_t in +/-1 with one-step sign eigenvalue r in (0,1). Given endpoints Y=X_-1,Z=X_1, the midpoint single-coordinate heat bath has conditional gap 1 for every endpoint. Yet

    E[X_0|Y,Z]=r(Y+Z)/(1+r^2 YZ),
    E Var(X_0|Y,Z)=(1-r^2)/(1+r^2).

Its compressed sweep gap on the midpoint sign is this last quantity, tending to zero as r->1, whereas the physical transfer gap in dimensionless energy is -log r. The same issue persists in products of independent such chains, even though the entire conditional interior heat bath at n=1 has gap 1. This is not a Wilson counterexample; it shows why estimating only the fixed-endpoint generator does not close the gap. It also shows why the lifted comparison cannot silently be identified with the QM-44 generator L_nu.

Next acceptance target: establish a uniform strictly positive lower on the compressed endpoint/sweep form for centered physical midpoint observables, using actual spatial interactions and gauge constraints, or prove a quantitative comparison between the compressed sweep and a bounded collective vacuum-block operator with an independently controlled gap. Mere conditional product structure, fixed-endpoint gap, or gauge-blind argument is insufficient. No BP, IR, SSC or continuum gate closure.

## 5. Prior art and controls

The stationary path/bridge representation, heat-bath projections, and variational resolvent identity are standard. The sweep energy estimate is the detectability lemma, see Anurag Anshu, Itai Arad, Thomas Vidick, Simple proof of the detectability lemma and spectral gap amplification, Phys. Rev. B 93, 205142 (2016), https://arxiv.org/abs/1602.01210 (abstract inspected); the proof above is included with its own constants. The candidate incremental application is the exact six-color temporal-gauge slab geometry, marginal physical comparison and explicit distinction between fibre and midpoint gap in the QM-44 setting. No originality or priority claim, no exhaustive literature audit or independent review.

Executed 578486 deterministic finite control cases in an isolated JS runtime: 302400 periodic spatial/temporal coloring checks, 768 stationary binary-cylinder variance/physical identities, 272512 conditional factorization checks, 6 binary obstruction identities, 2800 sweep projection algebra checks. The binary controls use exact finite path enumeration with floating-point weights and numerically computed vacuum vectors; they are not SU(2) simulations. The accompanying qm45-test.mjs reproduces the controls. No full repository suite, interacting continuum construction, or mass-gap verification was run.
