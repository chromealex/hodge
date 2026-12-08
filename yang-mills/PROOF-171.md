# Stage 171 — exact tree-reduced replica exchange, quadratic activation and flat holonomy obstruction

Scope: actual finite periodic four-dimensional SU(2) Wilson law, extents >=4, beta>=0. Apply Stage170's replica expansion in exact rooted tree coordinates, prove an all-field quadratic mismatch bound and an actual unconditional activation estimate on nonwrapping faces. Exhibit a sharp remaining physical flat-holonomy obstruction, invariant under residual root conjugations. This is not a weak-coupling bound on the conditioned connectivity or the full physical gap. Independent analytic review required.

## 1. Exact gauge reduction without changing the measure

Choose the open axial spanning tree T of Stage18 in all four dimensions (including time): each nonroot vertex has a parent obtained by reducing its highest nonzero coordinate. Equivalently a positive direction-mu edge belongs to T exactly when it is nonwrapping and its base has all coordinates of index >mu zero. For each configuration use root-to-vertex tree products as gauges so every tree edge is I. Denote the resulting non-tree quaternion coordinates by Q. Conditional on the original tree links, the transformation of every non-tree link is left/right multiplication by fixed group elements, hence product Haar in these variables is unchanged. Gauge invariance of the Wilson action and of physical observables lets us integrate out the original tree links with factor one. The exact reduced probability is
    dnu(Q) = Z^-1 product_p exp(beta s_p(Q)) product_(e not in T) dHaar(Q_e),
where s_p inserts I on tree edges. The remaining global root conjugation is not fixed; invariant functions are independent of it. No gauge-orbit Jacobian or gauge-fixed approximation is introduced.

Any gauge-invariant observable originally supported on a set of raw links can be evaluated on the tree-gauged configuration and therefore depends only on the non-tree coordinates of that same set, with I on its tree edges. Although the map to tree gauge itself uses other links, this support statement follows from invariance of the OBSERVABLE, not locality of the map. In particular disjoint retained invariant windows of Stage170 are represented by functions of disjoint reduced-coordinate subsets. Their maximal correlation is bounded by the maximal correlation on all functions of those reduced-coordinate subsets; equality is not asserted because the larger space can contain root-gauge-dependent functions.

Now apply Stage170's positive replica expansion to nu in its product Haar coordinates. For each face use the support of non-tree edges only, with fixed identities elsewhere. Its minimum R_p is taken over swaps of just these pairs. The factor W_p and its decomposition R_p+(W_p-R_p) obey exactly the component-swap invariance of Stage170. Conditional replicas are now the actual reduced-law conditionals given the respective reduced boundary assignments, not original raw boundary conditionals. Stage170's row-summed connectivity criterion applies to these new conditional probabilities, with the same upper on number of incident face steps. This construction removes the pure vertex gauge redundancy; it is not a fully root-invariant coordinate chart, and no global alignment chosen from both replicas is assumed. The finite cyclic bounds could be passed to the stationary physical windows in the same fixed-volume order as Stage170 if uniform in the time extent. No locality of the tree selection in physical time or of its limit is needed for this conditional statement.

In particular the Stage170 pair U all I and V all -I on even periodic extents is gauge equivalent. Their tree representatives are identical, so ALL reduced activation probabilities for that pair are zero, not maximal. This is an exact removal of that specific artificial obstruction.

## 2. Quadratic activation in the difference of the two replicas

In any face, let u_e,v_e denote the two unit quaternions in the corresponding positive link variables (including I on T), and delta_e=|u_e-v_e|. Inversion is linear and orthogonal in quaternion coordinates. The scalar plaquette function s is real multilinear in the four oriented quaternion factors, with its multilinear absolute value bounded by the product of their norms. For a subset S of swapped positions and its complement C, write U_S V_C for the configuration restricted to these face factors, not a product of two fields. Consider the four-point difference
    D_S=s(U_S U_C)+s(V_S V_C)-s(U_S V_C)-s(V_S U_C).
For a proof of the bound, interpolate linearly between the two replica factors on S with scalar parameter x in [0,1] and independently on C with y in [0,1]. Each interpolated factor has norm at most one by convexity, whether or not it is unit. The mixed partial of the multilinear polynomial is a sum over i in S,j in C of products containing one difference factor from each set and the other factors of norm at most one. Integrating over the unit square yields
    |D_S| <= (sum_(i in S) delta_i)(sum_(j in C) delta_j)
           <= sum_(e in p) delta_e^2.                   (1)
For the last inequality use Cauchy-Schwarz, then 2ab<=a²+b² and sqrt(|S||C|)<=2. If either set is empty the difference is zero. This argument also applies with fewer than four non-tree variables.

The logarithmic ratio log(W_p/R_p) is beta times the maximum D_S, which is nonnegative since the empty swap is included, and is <=4 beta by the unit trace bound. Thus
    Pr(omega_p=1|U,V)
       <= 1-exp[-beta min(4,sum_(e in p) delta_e²)]
       <= min(1,beta sum_(e in p) delta_e²).              (2)
Unlike a first-order chord estimate, the mixed exchange cost is quadratic. This is a pointwise inequality for the actual positive replica representation, valid for arbitrary field values and also for conditional replica fields. It is not by itself a bound on connection probabilities under their conditional law.

## 3. Actual unconditional weak-field input for nonwrapping faces

Use Stage18's open axial reconstruction in the same four-dimensional tree. For a nonwrapping direction-mu edge at base x, repeatedly reduce the highest nonzero transverse coordinate nu>mu by one. The two nu links of the connecting mu,nu plaquette both lie in T, so the current non-tree edge differs from the preceding edge by multiplication by the tree-gauged plaquette (or inverse). The sequence reaches a tree edge after ell_e=sum_(nu>mu) x_nu steps. Consequently
    |Q_e-I| <= sum_(p in this strip) |Q_p-I|.
Here Q_p is the tree-gauged original plaquette; conjugation preserves its chord from I. This bound holds without a chart assumption and even if Q_e is far from I. If all relevant face defects are <=d_loc, then |Q_e-I|<=ell_e sqrt(2d_loc).

For two independent UNCONDITIONED Wilson replicas, let d_* be an actual upper on the expected defect of every plaquette of the original finite cyclic law (Stage18 gives one in its stated regime, otherwise use 2). Cauchy-Schwarz gives
    E|Q_e-I|² <= 2 ell_e² d_*,
    E delta_e² <= 8 ell_e² d_*.
For a face containing only nonwrapping links with ell_e<=ell, (2) therefore implies
    Pr(omega_p=1) <= min(1,32 beta ell² d_*).             (3)
This is a genuine unconditional probability bound on the exact reduced augmented law. It is also possible to use the sum of individual ell_e² instead of 4ell². It removes the artificial flat pure-gauge activation and needs no assumption that the curvature coordinates are independent. If the fields are both flat, every nonwrapping link in this particular tree is I, so all such face activation probabilities vanish exactly.

There are two essential limitations. First the strip length ell can grow with the torus size, and even for fixed ell the available d_*=O(1/beta) does not make the right side small uniformly as beta grows. Second (3) is an unconditional first moment; it supplies neither the all-exterior conditional row bound of Stage170 nor a product estimate for prescribed chains of active faces. The fields correlate the indicators after averaging. We do not substitute (3) into a Bernoulli path count. In particular a long tree coordinate is not a local independent curvature variable just because its probability reference is Haar.

## 4. A physical obstruction survives all residual root rotations

Choose a periodic flat pair U,V in tree gauge as follows. U has all links I. V has exactly the positive direction-0 wrapping links equal to -I, and all other links I. Both are legitimate periodic SU(2) fields and every plaquette equals I (each affected face contains precisely two direction-0 wrapping links). Every tree edge is nonwrapping, so both representatives already have all tree links I. They are NOT gauge equivalent: the fundamental direction-0 winding holonomy is +I for U and -I for V. Their values cannot change by vertex gauge transformations, and in particular no residual root conjugation changes any link of these central representatives.

For a face at the direction-0 seam with other direction nu=1,2,3, swap just one of the two wrapping link coordinates. Both new face holonomies become -I. Thus W_p=exp(2 beta) and R_p=exp(-2 beta); the activation probability equals 1-exp(-4 beta), exactly the maximal original bound. Every other face has activation zero for this pair. This is a physically distinct flat pair rather than the gauge-equivalent pair of Stage170. It proves that even exact tree reduction, with arbitrary separate residual root rotations, cannot yield an all-background activation upper tending to zero solely from the individual plaquette defects.

Moreover choose direction 3 as time and a fixed transverse spatial line at the direction-0 seam. The successive 0,3 faces along that line join the consecutive direction-0 wrapping link coordinates. At the specified pair, their indicators are conditionally independent, all with activation p_beta=1-exp(-4 beta). For n consecutive time steps without wrap repetitions,
    Pr(the specified seam path active | this pair) = p_beta^n >=1-n exp(-4 beta).
Hence even a growing temporal separation n with n exp(-4 beta)->0 does not make this particular conditional path unlikely. This is a conditional calculation at a prescribed pair of classical fields, not a probability that the pair is drawn from the actual Wilson law. Finite-volume positive densities and continuity of the activation weights imply the sharp local supremum is also an essential supremum of the unconditioned reduced replica law. They do NOT give a uniform lower on the probability of a neighborhood as the cutoff and volumes vary, or on the actual conditioned connectivity row sums. No conclusion about a quantum winding-sector gap or a neutral physical mass follows.

## 5. Research decision

We have obtained a valid tree-reduced collective exchange representation and improved all-field quadratic mismatch control. The original purely gauge obstruction is removed, but a genuine global flat-holonomy obstruction remains. Neither the local unconditional first-moment input nor the sharp worst-field example resolves the collective conditional connectivity problem. The latter must be addressed with an actual statistical estimate of correlated mismatch chains (including global sectors), or a different exchange mechanism which treats whole winding variables coherently instead of swapping seam links separately. Simply improving the worst-case activation constant in this representation is not viable. Any global-holonomy exchange must preserve the exact probability and be analyzed for its spatial and temporal support before a correlation inference is made.

No independent weak-coupling upper on Stage169's T_k at fixed physical separation has been proved; all six Stage153 continuum gates remain open globally. No scale theorem, continuum reconstruction, all-group extension, novelty claim or formal proof verification. Independent analytic review required.

## 6. Implementation

continuum-tree-replica-exchange.mjs checks the rational local bound (3), all central-sign four-point swap patterns, and finite periodic axial-tree geometry, including the transverse predecessor strips and seam-face counts. The central example is exact modular sign algebra, not a numerical SU(2) integral. The input defect upper must be independently justified for a particular Wilson probability. Diagnostics do not compute actual conditioned connectivity or physical spectra.
