# Stage 231 — uniform locality of source responses in exact conditional Wilson block integration

Baseline 99504e1b64de9c1fd9f170946f336d0ce7cbde0f. Actual finite SU(2) Wilson law with the retained boundary construction of Stage87 or nested stepped skeleton of Stage218. Also applies to a finite restored stationary window with the actual endpoint vacuum factors fixed outside the integrated groups, as in Stage218. No external constructive RG theorem is imported here. Establish a beta- and volume-independent source-response estimate for the EXACT conditional integrations, including bounded sources that couple multiple previously independent groups. Distinguish this local result from the unproved collective correlation of the retained law. Independent analytic review required.

## 1. Conditional product base and bounded source interactions

Fix the retained variables R. The deleted variables are partitioned into finitely many groups indexed by I as in Stage87 or Stage218. Every original Wilson factor involving deleted variables belongs to one group. Thus at fixed R their exact conditional probability pi_R is product_i pi_(i,R), with the original Wilson weights and Haar integrations within each group. Each factor is strictly positive on its compact product of link spaces. No small-field approximation, fixed-boundary mixing within a group or independence of R is assumed.

Introduce finitely many real continuous gauge-invariant source observables f_l(R,U) with |f_l|<=1, each depending on deleted variables only in a specified set A_l subset I and on arbitrary retained variables. A source may involve many fine links inside a group; only the number of groups matters below. Sources with A_l empty are retained functions and can be factored out. For real coefficients t_l write
    Z_R(t)= E_pi_R exp(sum_l t_l f_l),
    pi_(R,t)=exp(sum_l t_l f_l) pi_R / Z_R(t).
This is an exact normalized conditional integration in the original theory. For fixed R, derivatives of log Z_R in finitely many real t variables are justified by boundedness.

Define a symmetric nonnegative matrix on I, with zero diagonal:
    C_ij=sum_(l: i,j in A_l) |t_l|    (i!=j),
    alpha=max_i sum_j C_ij
          =max_i sum_(l: i in A_l) (|A_l|-1)|t_l|.
For example if each source meets at most k groups, at most d sources meet any one group, and |t_l|<=t, then alpha<=d(k-1)t. Assume alpha<1. Sources confined to single groups do not enter alpha, no matter how many such sources or how strong their bounded real coefficients are. They can equally be absorbed into the independent base factors.

## 2. Conditional influence and comparison, with no Wilson-coupling budget

At fixed R, the one-group conditional law of i given the other deleted groups is the base pi_(i,R) multiplied by the source factors that touch i. Changing only group j changes the log weight as a function of the i variable by an oscillation at most 4 C_ij, since each f_l lies in [-1,1]. For any two normalized positive weights with log-weight difference of oscillation D, interpolate linearly in the log weight. The derivative of the probability of an event is its indicator covariance with that difference, bounded in absolute value by D/4: use the conditional means on the event and its complement and p(1-p)<=1/4. Integration proves TV (supremum of event differences) <=D/4. Thus the actual conditional influence of group j on i is <=C_ij. This argument makes no assertion about the raw single-link influence inside a group, and in particular does not contradict Stage219.

Here is a direct proof of the required comparison. Fix a subset J of groups to two arbitrary boundary values. On the other groups H=I minus J run random-scan exact one-group conditional updates in two copies, with the same uniformly chosen group and a maximal coupling of its two conditional laws. The conditional measures given the respective J values are stationary for these updates. Start the two copies with those marginals. At every update, changing disagreeing exterior coordinates one by one and the preceding TV bound give the mismatch probability inequality
    z_next <= [(1-1/|H|)I+C_HH/|H|] z
                    + C_HJ 1/|H|.
The finite comparison matrix has row sum <=1-(1-alpha)/|H|<1. Iteration and stationarity of each marginal give, in the limit of arbitrarily many updates, a bound on expectation differences of any bounded function F on groups A subset H:
    |E[F|J=y]-E[F|J=y']|
      <= sum_(i in A) osc_i(F) [(I-C_HH)^(-1) C_HJ 1]_i.  (1)
Here osc_i is the supremum of differences when changing only coordinate group i. The function can depend parametrically on R, which is held fixed. The inequality follows from telescoping F over differing coordinates in each coupling and then letting the transient matrix term tend to zero; no convergence of joint couplings is needed. Measurable maximal couplings can be constructed from the pointwise minimum of the two conditional densities relative to their common product Haar reference. If H is empty there is no nonempty A disjoint from J.

Let the group dependency graph join distinct i,j if C_ij>0. For disjoint nonempty A,J with graph distance D>=1 (infinity for disconnected sets), every path term of the Neumann expansion in (1) has length at least D. Its row sum is bounded by the corresponding full C^n row sum <=alpha^n. Hence
    |E[F|J=y]-E[F|J=y']|
      <= (sum_(i in A) osc_i(F)) alpha^D/(1-alpha).       (2)
Disconnected sets have exactly zero response by factorization over graph components; alpha=0 is interpreted likewise. All constants are independent of beta, the lattice size, R and the internal sizes of groups.

## 3. Uniform connected response to a second source

Let F,G be real bounded continuous gauge-invariant probes, depending on deleted groups in disjoint A,J, respectively (retained dependence arbitrary at fixed R). Under the tilted conditional law pi_(R,t), E[F|J] has oscillation bounded by (2). The covariance identity
    Cov_(R,t)(F,G)=Cov_(R,t)(E[F|J],G)
and the general oscillation covariance bound |Cov(X,Y)|<=osc(X) osc(Y)/4 (by Cauchy-Schwarz and variance <=osc^2/4) therefore give
    |Cov_(R,t)(F,G)|
       <= (osc(G)/4) (sum_(i in A) osc_i(F))
                         alpha^D/(1-alpha).              (3)
In particular for |F|,|G|<=1 this is <= |A| alpha^D/(1-alpha). It can be capped by one. The bound is uniform for every retained exterior. Interchange A,J to use the smaller of the two analogous bounds.

Equation (3) is a mixed derivative bound for the actual conditional log partition when independent probe strengths s,u are introduced:
    partial_s partial_u log E_pi_R exp(sum_l t_l f_l+sF+uG)
           evaluated at s=u=0 equals Cov_(R,t)(F,G).
At nonzero s,u the same estimate holds with the enlarged source matrix, provided its row-sum condition holds. When F and G have disjoint deleted group sets, adding either of their internal source factors cannot create a path between A and J shorter than the original distance between these sets: take the last departure from A and the first arrival in J on any candidate shortest path. Internal edges of A or J cannot occur on that subpath. The alpha value must nevertheless include all source factors present. At zero background sources and disjoint groups the covariance is exactly zero for any s,u, by the original conditional product structure.

If every source can connect groups whose centers are within distance R0 in some specified block metric, D is at least the metric separation divided by R0 (rounded upward). Thus (3) supplies an actual uniform exponential localization bound on the generated conditional mixed source potential. It is not a bound for unconditioned physical-time correlations: the retained coordinates have NOT been integrated.

## 4. Exact two-level source propagation and localization of the conditional part

Write nu for the true retained marginal at zero sources. Let the full tilted law at background t have retained marginal
    dnu_t(R) = Z_R(t) dnu(R) / E_nu Z_R(t).
For any probes F,G define the exact conditional first insertions F_t(R)=E_(R,t) F and G_t(R)=E_(R,t) G and mixed insertion H_t(R)=Cov_(R,t)(F,G). Differentiate the full log generating function, or use the law of total covariance, to obtain
    Cov_full,t(F,G)=E_nu_t H_t + Cov_nu_t(F_t,G_t).          (4)
The first term is bounded by (3), uniformly even after averaging over the exact tilted retained marginal. The second term is not controlled by the product-group argument. In particular at zero background sources, if the probes touch disjoint deleted groups, H_0=0 exactly and all connected response is carried by the retained first insertions. If a probe is entirely retained, H_t is zero as well.

This identity can be iterated over nested retained sigma algebras using the original full tilted measure. At each step the covariance of the conditional means splits into the conditional covariance on the next coarser variables and the covariance of the next conditional means. The effective source functions need not remain bounded-local in the next group graph with uniformly bounded incidence, and the next conditional law need not be product if source interactions join groups. The present estimate must be re-established at each chosen integration using the original Wilson group factorization and the stated source incidence budget; it cannot be automatically iterated as a closed RG estimate.

## 5. Relation to the physical target and handoff

The new result is (3), a uniform connected-source bound in the actual conditional Wilson integrals for a specified class of bounded weak intergroup sources. It requires no control of the unknown vacuum mixing, no Taylor approximation of Wilson weights, and no small beta. Conditional correlation localization is exact at zero background and stable under a quantified nonzero background. This supplies one ingredient of a source-inserted blocking argument, not the independent physical correlation decay in Stage207.

At time-separated Wilson-walk probes with disjoint original hidden groups, equation (4) makes the remaining obstacle precise: the retained measure must control the covariance of the exact conditional source insertions. Stage218's relative observability is about the full physical spectrum and does not provide this retained mixing. In fact Stage219 rules out obtaining it from product-Haar small-norm estimates for that raw skeleton. Even small intergroup source strengths do not make the zero-source retained law weakly coupled.

Next acceptance target: independently bound the second term of (4) at growing physical time separation for a spectrally complete family of probes, or construct a different retained observation with both a verified spectral-retention estimate and an independently controlled collective law. Do not iterate source localization alone as evidence of a mass gap. The audited Balaban source hypotheses remain to be fully checked before invoking any external constructive RG estimates. All six global continuum gates remain open. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed.
